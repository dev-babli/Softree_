import { mergeUniqueKeywords, splitKeywordsList } from './parseKeywords'
import { parseBulkFaqsText, type ParsedFaqItem } from './parseBulkFaqs'
import { promotePlainTextListBlocks } from '@/lib/promote-portable-text-lists'
import {
  normalizeServiceUrl,
  resolveDynamicRelatedServices,
} from '@/lib/services/resolveDynamicRelatedServices'

export type PortableTextSpan = {
  _type: 'span'
  _key: string
  text: string
  marks: string[]
}

export type PortableTextLinkDef = {
  _type: 'link'
  _key: string
  href: string
  blank?: boolean
}

export type PortableTextBlock = {
  _type: 'block'
  _key: string
  style: 'normal' | 'h2' | 'h3' | 'h4' | 'blockquote'
  listItem?: 'bullet' | 'number'
  level?: number
  markDefs: PortableTextLinkDef[]
  children: PortableTextSpan[]
}

export type SanityImageCrop = {
  _type: 'sanity.imageCrop'
  top: number
  bottom: number
  left: number
  right: number
}

export type SanityImageHotspot = {
  _type: 'sanity.imageHotspot'
  x: number
  y: number
  width: number
  height: number
}

export type PortableTextImageBlock = {
  _type: 'image'
  _key: string
  asset: { _type: 'reference'; _ref: string }
  alt?: string
  crop?: SanityImageCrop
  hotspot?: SanityImageHotspot
}

export type ExtractedMainImage = {
  _type: 'image'
  asset: { _type: 'reference'; _ref: string }
  alt: string
  crop?: SanityImageCrop
  hotspot?: SanityImageHotspot
}

export type UploadedDocxImageRef = {
  assetRef: string
  alt?: string
  width?: number
  height?: number
}

const TARGET_ASPECT_16_9 = 16 / 9

export function computeSixteenByNineCrop(
  width?: number,
  height?: number,
): { crop?: SanityImageCrop; hotspot: SanityImageHotspot } {
  const hotspot: SanityImageHotspot = {
    _type: 'sanity.imageHotspot',
    x: 0.5,
    y: 0.5,
    width: 1,
    height: 1,
  }
  if (!width || !height || width <= 0 || height <= 0) {
    return { hotspot }
  }
  const actual = width / height
  if (Math.abs(actual - TARGET_ASPECT_16_9) < 0.015) {
    return { hotspot }
  }
  if (actual > TARGET_ASPECT_16_9) {
    const keepWidth = TARGET_ASPECT_16_9 / actual
    const side = Number(((1 - keepWidth) / 2).toFixed(4))
    return {
      crop: { _type: 'sanity.imageCrop', top: 0, bottom: 0, left: side, right: side },
      hotspot,
    }
  }
  const keepHeight = actual / TARGET_ASPECT_16_9
  const vert = Number(((1 - keepHeight) / 2).toFixed(4))
  return {
    crop: { _type: 'sanity.imageCrop', top: vert, bottom: vert, left: 0, right: 0 },
    hotspot,
  }
}

export type PortableTextTableRow = {
  _type: 'tableRow'
  _key: string
  cells: string[]
}

export type PortableTextTableBlock = {
  _type: 'contentTable'
  _key: string
  caption?: string
  hasHeaderRow: boolean
  rows: PortableTextTableRow[]
}

export type ImportedPortableTextNode =
  | PortableTextBlock
  | PortableTextImageBlock
  | PortableTextTableBlock

function uid(prefix = 'k'): string {
  const cryptoObj = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined
  if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
    const bytes = new Uint8Array(4)
    cryptoObj.getRandomValues(bytes)
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
    return `${prefix}${hex}`
  }
  return `${prefix}${Math.floor(Math.random() * 0xffffffff)
    .toString(16)
    .padStart(8, '0')}`
}

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
}

function parseAttributes(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {}
  const re = /([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g
  let match: RegExpExecArray | null
  while ((match = re.exec(raw)) !== null) {
    attrs[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? '')
  }
  return attrs
}

type InlineState = {
  marks: string[]
  markDefs: PortableTextLinkDef[]
  spans: PortableTextSpan[]
}

function pushSpan(state: InlineState, rawText: string) {
  const text = decodeEntities(rawText)
  if (!text) return
  const prev = state.spans[state.spans.length - 1]
  const marksKey = state.marks.join('|')
  if (prev && prev.marks.join('|') === marksKey) {
    prev.text += text
    return
  }
  state.spans.push({
    _type: 'span',
    _key: uid('s'),
    text,
    marks: [...state.marks],
  })
}

function finalizeBlock(
  style: PortableTextBlock['style'],
  state: InlineState,
  listItem?: 'bullet' | 'number',
  level?: number,
): PortableTextBlock | null {
  const hasVisibleText = state.spans.some((s) => s.text.trim().length > 0)
  if (!hasVisibleText) return null
  const block: PortableTextBlock = {
    _type: 'block',
    _key: uid('b'),
    style,
    markDefs: state.markDefs,
    children: state.spans,
  }
  if (listItem) {
    block.listItem = listItem
    block.level = Math.max(1, level ?? 1)
  }
  return block
}

/** Converts Mammoth HTML output into Sanity blockContent Portable Text blocks. */
export function htmlToPortableTextBlocks(
  html: string,
  uploadedImageRefs: Map<string, UploadedDocxImageRef> = new Map(),
): ImportedPortableTextNode[] {
  const blocks: ImportedPortableTextNode[] = []
  const tokenRe = /<\/?([a-zA-Z0-9]+)([^>]*)>|([^<]+)/g

  const listStack: Array<'bullet' | 'number'> = []
  type ActiveBlock = {
    tag: string
    style: PortableTextBlock['style']
    listItem?: 'bullet' | 'number'
    level?: number
    state: InlineState
  }

  let activeBlock: ActiveBlock | null = null
  const getActiveBlock = (): ActiveBlock | null => activeBlock

  let tableState: {
    rows: string[][]
    currentRow: string[] | null
    currentCell: string[] | null
    firstRowHadTh: boolean
    inThead: boolean
  } | null = null

  const inlineMarkStack: Array<{ tag: string; mark: string }> = []

  const openBlock = (
    tag: string,
    style: PortableTextBlock['style'],
    listItem?: 'bullet' | 'number',
    level?: number,
  ) => {
    if (activeBlock) closeBlock()
    activeBlock = {
      tag,
      style,
      listItem,
      level,
      state: { marks: [], markDefs: [], spans: [] },
    }
    inlineMarkStack.length = 0
  }

  const closeBlock = () => {
    if (!activeBlock) return
    const built = finalizeBlock(
      activeBlock.style,
      activeBlock.state,
      activeBlock.listItem,
      activeBlock.level,
    )
    if (built) blocks.push(built)
    activeBlock = null
    inlineMarkStack.length = 0
  }

  const ensureParagraph = () => {
    if (!activeBlock) {
      const currentList = listStack[listStack.length - 1]
      openBlock(
        currentList ? 'li' : 'p',
        'normal',
        currentList,
        currentList ? listStack.length : undefined,
      )
    }
  }

  let match: RegExpExecArray | null
  while ((match = tokenRe.exec(html)) !== null) {
    const [, rawTag, rawAttrs = '', textChunk] = match

    if (textChunk !== undefined) {
      if (tableState) {
        if (tableState.currentCell) {
          const normalized = textChunk.replace(/\s+/g, ' ')
          if (normalized.trim().length > 0 || tableState.currentCell.length > 0) {
            tableState.currentCell.push(normalized)
          }
        }
        continue
      }
      if (textChunk.trim().length > 0 || getActiveBlock()) {
        ensureParagraph()
        const current = getActiveBlock()
        if (current) {
          pushSpan(current.state, textChunk.replace(/\s+/g, ' '))
        }
      }
      continue
    }

    const fullTag = match[0]
    const tag = rawTag.toLowerCase()
    const isClosing = fullTag.startsWith('</')
    const isSelfClosing = fullTag.endsWith('/>') || tag === 'br' || tag === 'img'

    if (tag === 'table') {
      if (isClosing) {
        if (tableState) {
          if (tableState.currentCell && tableState.currentRow) {
            tableState.currentRow.push(
              decodeEntities(tableState.currentCell.join('')).replace(/\s+/g, ' ').trim(),
            )
          }
          if (tableState.currentRow && tableState.currentRow.some((c) => c.length > 0)) {
            tableState.rows.push(tableState.currentRow)
          }
          if (tableState.rows.length > 0) {
            const colCount = Math.max(...tableState.rows.map((r) => r.length), 1)
            const normalizedRows: PortableTextTableRow[] = tableState.rows.map((row) => {
              const padded = [...row]
              while (padded.length < colCount) padded.push('')
              return {
                _type: 'tableRow',
                _key: uid('row'),
                cells: padded,
              }
            })
            blocks.push({
              _type: 'contentTable',
              _key: uid('tbl'),
              hasHeaderRow: tableState.firstRowHadTh || normalizedRows.length > 1,
              rows: normalizedRows,
            })
          }
          tableState = null
        }
      } else {
        closeBlock()
        tableState = {
          rows: [],
          currentRow: null,
          currentCell: null,
          firstRowHadTh: false,
          inThead: false,
        }
      }
      continue
    }

    if (tableState) {
      if (tag === 'thead') {
        tableState.inThead = !isClosing
        continue
      }
      if (tag === 'tr') {
        if (isClosing) {
          if (tableState.currentCell && tableState.currentRow) {
            tableState.currentRow.push(
              decodeEntities(tableState.currentCell.join('')).replace(/\s+/g, ' ').trim(),
            )
            tableState.currentCell = null
          }
          if (tableState.currentRow && tableState.currentRow.some((c) => c.length > 0)) {
            tableState.rows.push(tableState.currentRow)
          }
          tableState.currentRow = null
        } else {
          tableState.currentRow = []
          tableState.currentCell = null
        }
        continue
      }
      if (tag === 'td' || tag === 'th') {
        if (isClosing) {
          if (tableState.currentRow && tableState.currentCell) {
            tableState.currentRow.push(
              decodeEntities(tableState.currentCell.join('')).replace(/\s+/g, ' ').trim(),
            )
          }
          tableState.currentCell = null
        } else {
          if (!tableState.currentRow) tableState.currentRow = []
          tableState.currentCell = []
          if ((tag === 'th' || tableState.inThead) && tableState.rows.length === 0) {
            tableState.firstRowHadTh = true
          }
        }
        continue
      }
      if (tag === 'img' && tableState.currentCell) {
        const attrs = parseAttributes(rawAttrs)
        const imgEntry = attrs.src ? uploadedImageRefs.get(attrs.src) : undefined
        if (imgEntry?.assetRef) {
          tableState.currentCell.push(`__DOCX_TABLE_IMG:${imgEntry.assetRef}__END__`)
        }
        continue
      }
      if (tag === 'br' || tag === 'p' || tag === 'li') {
        if (tableState.currentCell && tableState.currentCell.length > 0) {
          tableState.currentCell.push(' ')
        }
        continue
      }
      continue
    }

    if (tag === 'ul' || tag === 'ol') {
      closeBlock()
      if (isClosing) {
        listStack.pop()
      } else {
        listStack.push(tag === 'ol' ? 'number' : 'bullet')
      }
      continue
    }

    if (tag === 'li') {
      if (isClosing) {
        closeBlock()
      } else {
        const listType = listStack[listStack.length - 1] || 'bullet'
        openBlock('li', 'normal', listType, Math.max(1, listStack.length))
      }
      continue
    }

    if (tag === 'h1' || tag === 'h2') {
      if (isClosing) closeBlock()
      else openBlock(tag, 'h2')
      continue
    }

    if (tag === 'h3') {
      if (isClosing) closeBlock()
      else openBlock(tag, 'h3')
      continue
    }

    if (tag === 'h4' || tag === 'h5' || tag === 'h6') {
      if (isClosing) closeBlock()
      else openBlock(tag, 'h4')
      continue
    }

    if (tag === 'blockquote') {
      if (isClosing) closeBlock()
      else openBlock(tag, 'blockquote')
      continue
    }

    if (tag === 'p') {
      const current = getActiveBlock()
      if (isClosing) {
        closeBlock()
      } else if (!current || current.tag !== 'li') {
        openBlock(tag, 'normal')
      }
      continue
    }

    if (tag === 'br') {
      const current = getActiveBlock()
      if (current) pushSpan(current.state, '\n')
      continue
    }

    if (tag === 'img') {
      const attrs = parseAttributes(rawAttrs)
      const imgEntry = attrs.src ? uploadedImageRefs.get(attrs.src) : undefined
      if (imgEntry?.assetRef) {
        closeBlock()
        const { crop, hotspot } = computeSixteenByNineCrop(imgEntry.width, imgEntry.height)
        blocks.push({
          _type: 'image',
          _key: uid('img'),
          asset: { _type: 'reference', _ref: imgEntry.assetRef },
          ...(attrs.alt || imgEntry.alt ? { alt: attrs.alt || imgEntry.alt } : {}),
          ...(crop ? { crop } : {}),
          hotspot,
        })
      }
      continue
    }

    if (tag === 'a') {
      if (isClosing) {
        for (let i = inlineMarkStack.length - 1; i >= 0; i--) {
          if (inlineMarkStack[i].tag === 'a') {
            const removed = inlineMarkStack.splice(i, 1)[0]
            const current = getActiveBlock()
            if (current) {
              current.state.marks = current.state.marks.filter(
                (m: string) => m !== removed.mark,
              )
            }
            break
          }
        }
      } else if (!isSelfClosing) {
        const attrs = parseAttributes(rawAttrs)
        const href = attrs.href?.trim()
        if (href && /^(https?:\/\/|mailto:|tel:|\/)/i.test(href)) {
          ensureParagraph()
          const current = getActiveBlock()
          if (current) {
            const key = uid('lnk')
            current.state.markDefs.push({
              _type: 'link',
              _key: key,
              href,
              blank: /^https?:\/\//i.test(href),
            })
            current.state.marks.push(key)
            inlineMarkStack.push({ tag: 'a', mark: key })
          }
        }
      }
      continue
    }

    const markMap: Record<string, string> = {
      strong: 'strong',
      b: 'strong',
      em: 'em',
      i: 'em',
      u: 'underline',
      code: 'code',
      s: 'strike-through',
      del: 'strike-through',
      strike: 'strike-through',
    }
    const mappedMark = markMap[tag]
    if (mappedMark) {
      if (isClosing) {
        for (let i = inlineMarkStack.length - 1; i >= 0; i--) {
          if (inlineMarkStack[i].mark === mappedMark) {
            inlineMarkStack.splice(i, 1)
            const current = getActiveBlock()
            if (current) {
              current.state.marks = current.state.marks.filter(
                (m: string) => m !== mappedMark,
              )
            }
            break
          }
        }
      } else {
        ensureParagraph()
        const current = getActiveBlock()
        if (current && !current.state.marks.includes(mappedMark)) {
          current.state.marks.push(mappedMark)
        }
        inlineMarkStack.push({ tag, mark: mappedMark })
      }
    }
  }

  closeBlock()
  return blocks
}

function isMarkdownDividerRow(line: string): boolean {
  const cleaned = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  if (!cleaned) return false
  const parts = cleaned.split('|').map((c) => c.trim())
  return parts.length >= 2 && parts.every((c) => /^:?-{2,}:?$/.test(c))
}

export function parseTabularClipboardText(raw: string): string[][] | null {
  const lines = raw
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((l) => l.trimEnd())
    .filter((l) => l.trim().length > 0)

  if (lines.length < 2) return null

  // Tab-separated (Excel / Google Sheets / Word copy)
  if (lines.every((l) => l.includes('\t'))) {
    const matrix = lines.map((l) => l.split('\t').map((c) => c.trim()))
    const colCount = Math.max(...matrix.map((r) => r.length), 0)
    if (colCount >= 2) {
      return matrix.map((r) => {
        const padded = [...r]
        while (padded.length < colCount) padded.push('')
        return padded
      })
    }
  }

  // Markdown pipe table
  const pipeLines = lines.filter((l) => l.includes('|'))
  if (pipeLines.length >= 2 && pipeLines.length === lines.length) {
    const filtered = pipeLines.filter((l) => !isMarkdownDividerRow(l))
    const matrix = filtered.map((l) =>
      l
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((c) => c.trim()),
    )
    const colCount = Math.max(...matrix.map((r) => r.length), 0)
    if (colCount >= 2 && matrix.length >= 2) {
      return matrix.map((r) => {
        const padded = [...r]
        while (padded.length < colCount) padded.push('')
        return padded
      })
    }
  }

  return null
}

export function parseMarkdownTableToBlock(raw: string): PortableTextTableBlock | null {
  const matrix = parseTabularClipboardText(raw)
  if (!matrix || matrix.length === 0) return null
  return {
    _type: 'contentTable',
    _key: uid('tbl'),
    hasHeaderRow: true,
    rows: matrix.map((cells) => ({
      _type: 'tableRow',
      _key: uid('row'),
      cells,
    })),
  }
}

export type ExtractedDocxFields = {
  title?: string
  slug?: string
  excerpt?: string
  keyTakeaway?: string
  metaTitle?: string
  metaDescription?: string
  focusKeyword?: string
  secondaryKeywords?: string[]
  mainImageAlt?: string
  mainImage?: ExtractedMainImage
  faqs?: ParsedFaqItem[]
  pillarCta?: { buttonText?: string; url?: string; subtitle?: string }
  subpageCta?: { buttonText?: string; url?: string; subtitle?: string }
  bottomCta?: { headline?: string; description?: string; buttonText?: string; url?: string }
}

function blockPlainText(node: ImportedPortableTextNode): string {
  if (node._type !== 'block') return ''
  return node.children.map((span) => span.text).join('').trim()
}

function isHeadingBlock(node: ImportedPortableTextNode): node is PortableTextBlock {
  return (
    node._type === 'block' &&
    (node.style === 'h2' || node.style === 'h3' || node.style === 'h4')
  )
}

function isBoldOnlyBlock(node: ImportedPortableTextNode): boolean {
  if (node._type !== 'block' || node.listItem) return false
  const nonEmptySpans = node.children.filter((s) => s.text.trim().length > 0)
  if (nonEmptySpans.length === 0) return false
  return nonEmptySpans.every((s) => s.marks.includes('strong'))
}

function isSectionTriggerBlock(node: ImportedPortableTextNode): boolean {
  return isHeadingBlock(node) || isBoldOnlyBlock(node)
}

function stripLeadingNumbering(text: string): string {
  return text.replace(/^\s*(?:section\s*)?\d+\s*[.):\-–—]\s+/i, '').trim()
}

function stripHtmlTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

function extractH1TextsFromHtml(rawHtml?: string): string[] {
  if (!rawHtml) return []
  const matches: string[] = []
  const h1Re = /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi
  let m: RegExpExecArray | null
  while ((m = h1Re.exec(rawHtml)) !== null) {
    const clean = stripHtmlTags(m[1])
    if (clean) matches.push(clean)
  }
  return matches
}

function firstLinkInBlock(node: ImportedPortableTextNode): { text: string; url: string } | null {
  if (node._type !== 'block' || !node.markDefs.length) return null
  const linkDef = node.markDefs.find((d) => d._type === 'link' && Boolean(d.href))
  if (!linkDef) return null
  const linkText = node.children
    .filter((s) => s.marks.includes(linkDef._key))
    .map((s) => s.text)
    .join('')
    .trim()
  return { text: linkText, url: linkDef.href.trim() }
}

const FAQ_HEADING_RE =
  /^(?:frequently\s+asked\s+questions(?:\s*\(faqs?\))?|faqs?(?:\s*&\s*a)?|questions\s*(?:&|and)\s*answers|q\s*&\s*a|common\s+questions)$/i
const SEO_SECTION_HEADING_RE =
  /^(?:seo(?:\s+information|\s+metadata|\s+details|\s*&\s*aeo|\s*&\s*metadata)?|metadata|meta\s+(?:information|tags|details)|search\s+engine\s+optimization)$/i
const KEY_TAKEAWAY_HEADING_RE = /^(?:key\s+takeaways?|executive\s+takeaways?|takeaways?)$/i
const FINAL_CTA_HEADING_RE =
  /^(?:final\s+cta|call\s+to\s+action|bottom\s+cta(?:\s+banner)?|cta\s+section|closing\s+cta)$/i
const SERVICE_LINKS_HEADING_RE =
  /^(?:service\s*(?:&|and)\s*pillar\s*(?:buttons|links)|related\s+services|pillar\s*(?:&|and)\s*subpage\s*(?:links|buttons)|internal\s+links)$/i

type ScalarFieldTarget =
  | 'title'
  | 'slug'
  | 'excerpt'
  | 'keyTakeaway'
  | 'metaTitle'
  | 'metaDescription'
  | 'focusKeyword'

type LabelTarget =
  | ScalarFieldTarget
  | 'secondaryKeywords'
  | 'pillarCtaText'
  | 'pillarCtaUrl'
  | 'subpageCtaText'
  | 'subpageCtaUrl'
  | 'ctaHeadline'
  | 'ctaDescription'
  | 'ctaButtonText'
  | 'ctaUrl'
  | 'genericLink'
  | 'mainImageLabel'
  | 'mainImageAlt'

const STANDALONE_LABEL_MAP: Array<{ target: LabelTarget; pattern: RegExp }> = [
  { target: 'title', pattern: /^(?:blog\s+title|article\s+title|post\s+title|page\s+title|title|h1|headline)$/i },
  {
    target: 'mainImageLabel',
    pattern: /^(?:featured\s+image|main\s+image|cover\s+image|hero\s+image|banner\s+image|thumbnail\s+image|blog\s+image)$/i,
  },
  {
    target: 'mainImageAlt',
    pattern: /^(?:alternative\s+text|alt\s+text|image\s+alt(?:\s+text)?|featured\s+image\s+alt(?:\s+text)?|img\s+alt)$/i,
  },
  { target: 'slug', pattern: /^(?:url\s+slug|post\s+slug|page\s+slug|slug|permalink)$/i },
  {
    target: 'excerpt',
    pattern:
      /^(?:introduction\s*\(short\s+description\)|short\s+description|excerpt|meta\s+intro|article\s+excerpt|blog\s+summary|short\s+summary)$/i,
  },
  { target: 'keyTakeaway', pattern: /^(?:key\s+takeaways?|executive\s+takeaways?|takeaway)$/i },
  { target: 'metaTitle', pattern: /^(?:seo\s+title|meta\s+title|title\s+tag)$/i },
  { target: 'metaDescription', pattern: /^(?:meta\s+description|seo\s+description)$/i },
  {
    target: 'focusKeyword',
    pattern: /^(?:focus\s+keyword|primary\s+keyword|target\s+keyword|main\s+keyword)$/i,
  },
  {
    target: 'secondaryKeywords',
    pattern: /^(?:secondary\s+keywords?|related\s+keywords?|target\s+keywords?|keywords?|tags?)$/i,
  },
  {
    target: 'pillarCtaText',
    pattern: /^(?:pillar\s*(?:page)?(?:\s+(?:button|cta|label|title|text))?|main\s+service(?:\s+(?:button|label))?|primary\s+service(?:\s+(?:button|label))?)$/i,
  },
  {
    target: 'pillarCtaUrl',
    pattern: /^(?:pillar\s+(?:page\s+)?(?:url|link)|main\s+service\s+(?:url|link)|primary\s+service\s+(?:url|link))$/i,
  },
  {
    target: 'subpageCtaText',
    pattern: /^(?:sub[- ]?pages?(?:\s+(?:button|cta|label|title|text))?|related\s+sub[- ]?services?(?:\s+(?:button|label))?|secondary\s+service(?:\s+(?:button|label))?)$/i,
  },
  {
    target: 'subpageCtaUrl',
    pattern: /^(?:sub[- ]?pages?\s+(?:url|link)|related\s+sub[- ]?services?\s+(?:url|link)|secondary\s+service\s+(?:url|link))$/i,
  },
  { target: 'ctaHeadline', pattern: /^(?:cta\s+headline|final\s+cta\s+headline)$/i },
  { target: 'ctaDescription', pattern: /^(?:cta\s+description|final\s+cta\s+description)$/i },
  { target: 'ctaButtonText', pattern: /^(?:cta\s+(?:button|label|text)|button\s+(?:text|label))$/i },
  { target: 'ctaUrl', pattern: /^(?:cta\s+(?:url|link)|button\s+(?:url|link)|target\s+url)$/i },
  { target: 'genericLink', pattern: /^(?:link|url|page\s+link|service\s+link|href)$/i },
]

function matchLabelName(rawLabel: string): LabelTarget | null {
  const cleaned = stripLeadingNumbering(rawLabel)
    .replace(/^[-*•]\s*/, '')
    .replace(/[:\-–—|]+$/, '')
    .trim()
  if (!cleaned || cleaned.length > 60) return null
  for (const { target, pattern } of STANDALONE_LABEL_MAP) {
    if (pattern.test(cleaned)) return target
  }
  return null
}

function parseInlineLabeledLine(line: string): { target: LabelTarget; value: string } | null {
  const trimmed = line.trim()
  if (!trimmed) return null

  // Word 2-column table format converted by htmlToPortableTextBlocks: "Label | Value |"
  const tableMatch = trimmed.match(/^([^|\n]{2,55}?)\s*\|\s*(.+?)\s*\|?$/)
  if (tableMatch) {
    const target = matchLabelName(tableMatch[1])
    const val = tableMatch[2].replace(/\|+$/, '').trim()
    if (target && val) return { target, value: val }
  }

  // Inline "Label: Value", "Label -: Value", "Label-: Value", "Label — Value", "Label - Value"
  const inlineMatch = trimmed.match(
    /^(?:[-*•]\s*)?([^:\n–—]{2,55}?)(?:\s*[-–—]?\s*:\s*|\s+[-–—]\s+)(.+)$/,
  )
  if (inlineMatch && !/^(?:https?|mailto|tel)$/i.test(inlineMatch[1].trim())) {
    const target = matchLabelName(inlineMatch[1])
    const val = inlineMatch[2].trim()
    if (target && val) return { target, value: val }
  }

  return null
}

function normalizeExtractedUrl(raw: string): string {
  return normalizeServiceUrl(raw) || raw.trim()
}

function cleanBulletPrefix(text: string): string {
  return text.replace(/^\s*(?:[•●▪◦▸▹✓]|[-*](?=\s+\S))\s+/, '').trim()
}

function parseValuePairWithPipeOrParen(raw: string): { label: string; url?: string } {
  const trimmed = raw.trim()
  const isUrlToken = (token: string) =>
    /^(?:https?:\/\/|(?:www\.)?softreetechnology\.com\/|\/|services\/|case-studies\/|blog\/)/i.test(token.trim())

  const pipeParts = trimmed.split('|').map((s) => s.trim()).filter(Boolean)
  if (pipeParts.length >= 2) {
    const urlCandidate = pipeParts.find(isUrlToken)
    const textCandidate = pipeParts.find((p) => p !== urlCandidate) || pipeParts[0]
    return { label: textCandidate, url: urlCandidate }
  }
  const urlMatch = trimmed.match(
    /^(.*?)\s*\(((?:https?:\/\/|(?:www\.)?softreetechnology\.com\/|\/|services\/)[^)\s]+)\)\s*$/i,
  )
  if (urlMatch) {
    return { label: urlMatch[1].trim() || urlMatch[2], url: urlMatch[2].trim() }
  }
  const dashUrlMatch = trimmed.match(
    /^(.+?)\s+[-–—]\s+((?:https?:\/\/|(?:www\.)?softreetechnology\.com\/|\/|services\/)\S+)$/i,
  )
  if (dashUrlMatch) {
    return { label: dashUrlMatch[1].trim(), url: dashUrlMatch[2].trim() }
  }
  if (isUrlToken(trimmed)) {
    return { label: '', url: trimmed }
  }
  return { label: trimmed }
}

type ServiceExtractionContext = {
  lastGroup: 'pillar' | 'subpage' | 'cta' | null
}

function applyLabelMatch(
  extracted: ExtractedDocxFields,
  target: LabelTarget,
  rawValue: string,
  nodeLink?: { text: string; url: string } | null,
  context?: ServiceExtractionContext,
) {
  if (target === 'mainImageLabel') return
  const val = rawValue.trim()
  if (!val && !nodeLink?.url) return

  if (target === 'mainImageAlt') {
    if (!extracted.mainImageAlt && val) {
      extracted.mainImageAlt = val
    }
    if (extracted.mainImage && val) {
      extracted.mainImage.alt = val
    }
    return
  }

  if (target === 'keyTakeaway') {
    const cleaned = cleanBulletPrefix(val)
    if (!extracted.keyTakeaway && cleaned) {
      extracted.keyTakeaway = cleaned
    }
    return
  }

  if (target === 'secondaryKeywords') {
    const items = splitKeywordsList(val)
    if (items.length > 0) {
      extracted.secondaryKeywords = mergeUniqueKeywords(
        extracted.secondaryKeywords || [],
        items,
      )
    }
    return
  }

  if (target === 'focusKeyword') {
    const items = splitKeywordsList(val)
    if (items.length > 0) {
      if (!extracted.focusKeyword) {
        extracted.focusKeyword = items[0]
      }
      if (items.length > 1) {
        extracted.secondaryKeywords = mergeUniqueKeywords(
          extracted.secondaryKeywords || [],
          items.slice(1),
        )
      }
    }
    return
  }

  if (target === 'slug') {
    if (!extracted.slug) {
      extracted.slug = val
        .replace(/^https?:\/\/[^/]+/i, '')
        .replace(/^\/?blog\//i, '')
        .replace(/^\/+|\/+$/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '')
    }
    return
  }

  if (target === 'pillarCtaText' || target === 'pillarCtaUrl') {
    const next = { ...(extracted.pillarCta || {}) }
    if (target === 'pillarCtaText') {
      const parsed = parseValuePairWithPipeOrParen(val)
      if (parsed.label) next.buttonText = next.buttonText || parsed.label
      const resolvedUrl = parsed.url || nodeLink?.url
      if (resolvedUrl) next.url = next.url || normalizeExtractedUrl(resolvedUrl)
    } else {
      next.url = next.url || normalizeExtractedUrl(nodeLink?.url || val)
    }
    extracted.pillarCta = next
    if (context) context.lastGroup = 'pillar'
    return
  }

  if (target === 'subpageCtaText' || target === 'subpageCtaUrl') {
    const next = { ...(extracted.subpageCta || {}) }
    if (target === 'subpageCtaText') {
      const parsed = parseValuePairWithPipeOrParen(val)
      if (parsed.label) next.buttonText = next.buttonText || parsed.label
      const resolvedUrl = parsed.url || nodeLink?.url
      if (resolvedUrl) next.url = next.url || normalizeExtractedUrl(resolvedUrl)
    } else {
      next.url = next.url || normalizeExtractedUrl(nodeLink?.url || val)
    }
    extracted.subpageCta = next
    if (context) context.lastGroup = 'subpage'
    return
  }

  if (target === 'genericLink') {
    const resolvedUrl = normalizeExtractedUrl(nodeLink?.url || val)
    if (!resolvedUrl) return
    if (context?.lastGroup === 'pillar' && !extracted.pillarCta?.url) {
      extracted.pillarCta = { ...(extracted.pillarCta || {}), url: resolvedUrl }
    } else if (context?.lastGroup === 'subpage' && !extracted.subpageCta?.url) {
      extracted.subpageCta = { ...(extracted.subpageCta || {}), url: resolvedUrl }
    } else if (extracted.pillarCta?.buttonText && !extracted.pillarCta?.url) {
      extracted.pillarCta = { ...extracted.pillarCta, url: resolvedUrl }
    } else if (extracted.subpageCta?.buttonText && !extracted.subpageCta?.url) {
      extracted.subpageCta = { ...extracted.subpageCta, url: resolvedUrl }
    } else if (context?.lastGroup === 'cta' || extracted.bottomCta) {
      extracted.bottomCta = { ...(extracted.bottomCta || {}), url: extracted.bottomCta?.url || resolvedUrl }
    }
    return
  }

  if (
    target === 'ctaHeadline' ||
    target === 'ctaDescription' ||
    target === 'ctaButtonText' ||
    target === 'ctaUrl'
  ) {
    const next = { ...(extracted.bottomCta || {}) }
    if (target === 'ctaHeadline' && !next.headline) next.headline = val
    if (target === 'ctaDescription' && !next.description) next.description = val
    if (target === 'ctaButtonText') {
      const parsed = parseValuePairWithPipeOrParen(val)
      if (parsed.label) next.buttonText = next.buttonText || parsed.label
      const resolvedUrl = parsed.url || nodeLink?.url
      if (resolvedUrl) next.url = next.url || normalizeExtractedUrl(resolvedUrl)
    }
    if (target === 'ctaUrl' && !next.url) {
      next.url = normalizeExtractedUrl(nodeLink?.url || val)
    }
    extracted.bottomCta = next
    if (context) context.lastGroup = 'cta'
    return
  }

  if (!extracted[target]) {
    extracted[target] = val
  }
}

function buildFilteredBlock(
  node: PortableTextBlock,
  remainingLines: string[],
): PortableTextBlock {
  return {
    ...node,
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: uid('s'),
        text: remainingLines.join('\n'),
        marks: [],
      },
    ],
  }
}

function isMajorNonFaqSectionHeader(node: ImportedPortableTextNode): boolean {
  const text = blockPlainText(node)
  if (!text) return false
  const normalized = stripLeadingNumbering(text)
  if (
    FINAL_CTA_HEADING_RE.test(normalized) ||
    SEO_SECTION_HEADING_RE.test(normalized) ||
    KEY_TAKEAWAY_HEADING_RE.test(normalized) ||
    SERVICE_LINKS_HEADING_RE.test(normalized) ||
    matchLabelName(normalized) !== null
  ) {
    return isSectionTriggerBlock(node) || text.length <= 55
  }
  if (
    node._type === 'block' &&
    node.style === 'h2' &&
    !text.endsWith('?') &&
    !/^q(?:uestion)?\s*\d*\s*[:.)\-]/i.test(text)
  ) {
    return true
  }
  return false
}

/**
 * Extracts labeled blog metadata fields (Blog Title, Slug, Short Description,
 * Key Takeaway, FAQs, Final CTA, Service Links, SEO Title, Meta Description,
 * Focus/Secondary Keywords) from parsed Word blocks while keeping the main
 * article sections cleanly arranged in `body`.
 */
export function extractBlogFieldsFromDocx(
  nodes: ImportedPortableTextNode[],
  rawHtml?: string,
): { body: ImportedPortableTextNode[]; extracted: ExtractedDocxFields } {
  const extracted: ExtractedDocxFields = {}
  const skipIndices = new Set<number>()
  const modifiedBlocks = new Map<number, PortableTextBlock>()
  const serviceContext: ServiceExtractionContext = { lastGroup: null }

  // 1. Scan for labeled inline fields, 2-col metadata tables, and standalone "Label:" -> next-block values
  for (let i = 0; i < nodes.length; i++) {
    if (skipIndices.has(i)) continue
    const node = nodes[i]

    // Keep real article content tables in body, while extracting 2-col metadata key-value tables
    if (node._type === 'contentTable') {
      const nonEmptyRows = node.rows.filter((r) => r.cells.some((c) => c.trim().length > 0))
      // Check for table-embedded cover image tokens before evaluating text metadata rows
      for (const row of nonEmptyRows) {
        const joinedRow = row.cells.join(' ')
        const tblImgMatch = joinedRow.match(/__DOCX_TABLE_IMG:([^\s]+?)__END__/)
        if (tblImgMatch && !extracted.mainImage) {
          extracted.mainImage = {
            _type: 'image',
            asset: { _type: 'reference', _ref: tblImgMatch[1] },
            alt: extracted.title || 'Featured blog illustration',
          }
        }
      }
      if (nonEmptyRows.length > 0) {
        let matchedRows = 0
        for (const row of nonEmptyRows) {
          const firstCell = (row.cells[0] || '').trim()
          const restCells = row.cells
            .slice(1)
            .map((c) => c.replace(/__DOCX_TABLE_IMG:[^\s]+?__END__/g, '').trim())
            .filter(Boolean)
            .join(' ')
          const labelTarget = matchLabelName(firstCell)
          if (labelTarget && (restCells || labelTarget === 'mainImageLabel')) {
            matchedRows += 1
          } else if (parseInlineLabeledLine(row.cells.filter(Boolean).join(' | '))) {
            matchedRows += 1
          }
        }
        if (matchedRows > 0 && matchedRows >= Math.ceil(nonEmptyRows.length / 2)) {
          for (const row of nonEmptyRows) {
            const firstCell = (row.cells[0] || '').trim()
            const restCells = row.cells
              .slice(1)
              .map((c) => c.replace(/__DOCX_TABLE_IMG:[^\s]+?__END__/g, '').trim())
              .filter(Boolean)
              .join(' ')
            const labelTarget = matchLabelName(firstCell)
            if (labelTarget && restCells) {
              applyLabelMatch(extracted, labelTarget, restCells, null, serviceContext)
            } else {
              const inlineHit = parseInlineLabeledLine(row.cells.filter(Boolean).join(' | '))
              if (inlineHit) {
                applyLabelMatch(extracted, inlineHit.target, inlineHit.value, null, serviceContext)
              }
            }
          }
          skipIndices.add(i)
        }
      }
      continue
    }

    const text = blockPlainText(node)
    if (!text) continue
    const nodeLink = firstLinkInBlock(node)

    // 1a. Multi-line / single-line inline & table parsing (extracts matched lines without dropping partial blocks)
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)
    const unmatchedLines: string[] = []
    let matchedCount = 0

    for (let li = 0; li < lines.length; li++) {
      const line = lines[li]
      const inlineHit = parseInlineLabeledLine(line)
      if (inlineHit) {
        applyLabelMatch(extracted, inlineHit.target, inlineHit.value, nodeLink, serviceContext)
        matchedCount += 1
        continue
      }

      // Check label-only line inside multi-line paragraph where next line holds value
      if (li + 1 < lines.length) {
        const labelOnly = matchLabelName(line)
        const nextLineIsLabel = matchLabelName(lines[li + 1]) !== null
        if (labelOnly && !nextLineIsLabel && !parseInlineLabeledLine(lines[li + 1])) {
          applyLabelMatch(extracted, labelOnly, lines[li + 1], nodeLink, serviceContext)
          matchedCount += 2
          li += 1
          continue
        }
      }

      unmatchedLines.push(line)
    }

    if (matchedCount > 0) {
      if (unmatchedLines.length === 0) {
        skipIndices.add(i)
      } else if (node._type === 'block') {
        modifiedBlocks.set(i, buildFilteredBlock(node, unmatchedLines))
      }
      continue
    }

    // 1b. Standalone heading or bold/short label block followed by value paragraph(s) or image on the next block
    const standaloneTarget = matchLabelName(text)
    if (standaloneTarget && (isSectionTriggerBlock(node) || /[:\-–—]$/.test(text) || text.length <= 45)) {
      if (standaloneTarget === 'mainImageLabel') {
        const nextImgIdx =
          nodes[i + 1]?._type === 'image'
            ? i + 1
            : !blockPlainText(nodes[i + 1] || ({ _type: 'image', _key: '', asset: { _type: 'reference', _ref: '' } })) &&
                nodes[i + 2]?._type === 'image'
              ? i + 2
              : -1
        if (nextImgIdx !== -1) {
          const imgNode = nodes[nextImgIdx] as PortableTextImageBlock
          extracted.mainImage = extracted.mainImage || {
            _type: 'image',
            asset: imgNode.asset,
            alt: imgNode.alt || extracted.title || 'Featured blog illustration',
            ...(imgNode.crop ? { crop: imgNode.crop } : {}),
            ...(imgNode.hotspot ? { hotspot: imgNode.hotspot } : {}),
          }
          skipIndices.add(i)
          skipIndices.add(nextImgIdx)
          continue
        }
      }

      // Special handling for Key Takeaway heading followed by 1+ paragraphs/bullets
      if (standaloneTarget === 'keyTakeaway') {
        let j = i + 1
        const parts: string[] = []
        while (j < nodes.length) {
          const candidate = nodes[j]
          const candidateText = blockPlainText(candidate)
          if (!candidateText) {
            j += 1
            continue
          }
          if (isSectionTriggerBlock(candidate) || isMajorNonFaqSectionHeader(candidate)) break
          if (candidate._type === 'block' && candidate.listItem && parts.length >= 4) break
          parts.push(candidateText)
          j += 1
          if (candidate._type === 'block' && !candidate.listItem) break
        }
        if (parts.length > 0) {
          extracted.keyTakeaway = extracted.keyTakeaway || cleanBulletPrefix(parts.join(' ').trim())
          for (let k = i; k < j; k++) skipIndices.add(k)
          continue
        }
      }

      const next = nodes[i + 1]
      const nextText = next ? blockPlainText(next) : ''
      if (
        next &&
        nextText &&
        !isSectionTriggerBlock(next) &&
        matchLabelName(nextText) === null &&
        !parseInlineLabeledLine(nextText)
      ) {
        applyLabelMatch(extracted, standaloneTarget, nextText, firstLinkInBlock(next), serviceContext)
        skipIndices.add(i)
        skipIndices.add(i + 1)
        continue
      }
    }
  }

  // 2. Promote explicit <h1> (or Word "Title" style) / top standalone title block into `title`
  if (!extracted.title) {
    const h1Texts = extractH1TextsFromHtml(rawHtml)
    if (h1Texts.length > 0) {
      for (let i = 0; i < nodes.length; i++) {
        if (skipIndices.has(i)) continue
        const text = blockPlainText(nodes[i])
        const normalized = stripLeadingNumbering(text)
        if (
          text &&
          text.length <= 150 &&
          h1Texts.some((h) => h === text || h.toLowerCase() === text.toLowerCase()) &&
          !FAQ_HEADING_RE.test(normalized) &&
          !KEY_TAKEAWAY_HEADING_RE.test(normalized) &&
          !FINAL_CTA_HEADING_RE.test(normalized) &&
          !SEO_SECTION_HEADING_RE.test(normalized) &&
          !/^introduction\b/i.test(normalized)
        ) {
          extracted.title = text.replace(/^(?:blog\s+title|title)\s*:\s*/i, '').trim()
          skipIndices.add(i)
          break
        }
      }
    }
  }

  if (!extracted.title) {
    const firstUnskippedIdx = nodes.findIndex((_, idx) => !skipIndices.has(idx))
    if (firstUnskippedIdx >= 0) {
      const firstNode = nodes[firstUnskippedIdx]
      const firstText = blockPlainText(firstNode)
      const normalized = stripLeadingNumbering(firstText)
      const looksLikeArticleSection =
        /^\d+\s*[.):]/.test(firstText) ||
        /^(?:introduction|overview|summary|what\s+is|why\s+|how\s+to\s+read)/i.test(normalized) ||
        FAQ_HEADING_RE.test(normalized) ||
        KEY_TAKEAWAY_HEADING_RE.test(normalized) ||
        FINAL_CTA_HEADING_RE.test(normalized) ||
        SEO_SECTION_HEADING_RE.test(normalized)

      if (
        firstText.length >= 10 &&
        firstText.length <= 140 &&
        !looksLikeArticleSection &&
        (isSectionTriggerBlock(firstNode) ||
          (!firstText.endsWith('.') &&
            firstUnskippedIdx + 1 < nodes.length &&
            isHeadingBlock(nodes[firstUnskippedIdx + 1])))
      ) {
        extracted.title = firstText.replace(/^(?:blog\s+title|title)\s*:\s*/i, '').trim()
        skipIndices.add(firstUnskippedIdx)
      }
    }
  }

  // 3. Extract dedicated FAQ / Frequently Asked Questions section (including numbered e.g. "10. Frequently Asked Questions")
  for (let i = 0; i < nodes.length; i++) {
    if (skipIndices.has(i)) continue
    const node = nodes[i]
    if (!isSectionTriggerBlock(node)) continue
    const headingText = stripLeadingNumbering(blockPlainText(node))
    if (!FAQ_HEADING_RE.test(headingText)) continue

    let end = i + 1
    const faqLines: string[] = []
    while (end < nodes.length) {
      const candidate = nodes[end]
      const candidateText = blockPlainText(candidate)
      if (!candidateText) {
        end += 1
        continue
      }
      if (isMajorNonFaqSectionHeader(candidate)) {
        break
      }
      if (!skipIndices.has(end)) {
        const isBoldQuestion = isBoldOnlyBlock(candidate)
        const isSubHeadingQuestion =
          candidate._type === 'block' && (candidate.style === 'h3' || candidate.style === 'h4')
        const isQuestionLine =
          candidateText.endsWith('?') ||
          /^(?:q(?:uestion)?\s*\d*\s*[:.)\-]|\d+[.)]\s+.+\?)/i.test(candidateText)

        if (isSubHeadingQuestion || (isBoldQuestion && (isQuestionLine || faqLines.length === 0 || candidateText.length <= 140))) {
          const cleanQuestion = candidateText
            .replace(/^\d+[.)]\s+/, '')
            .replace(/^q(?:uestion)?\s*\d*\s*[:.)\-]\s*/i, '')
            .trim()
          faqLines.push(`### ${cleanQuestion}`)
        } else {
          faqLines.push(candidateText)
        }
      }
      end += 1
    }

    const parsedFaqs = parseBulkFaqsText(faqLines.join('\n\n'))
    if (parsedFaqs.length > 0) {
      extracted.faqs = parsedFaqs
      for (let k = i; k < end; k++) {
        skipIndices.add(k)
      }
    }
    break
  }

  // 4. Extract dedicated Final CTA section (e.g. "11. Final CTA") into `bottomCta`
  for (let i = 0; i < nodes.length; i++) {
    if (skipIndices.has(i)) continue
    const node = nodes[i]
    if (!isSectionTriggerBlock(node)) continue
    const normalized = stripLeadingNumbering(blockPlainText(node))
    if (!FINAL_CTA_HEADING_RE.test(normalized)) continue

    let end = i + 1
    const descParts: string[] = []
    const cta: NonNullable<ExtractedDocxFields['bottomCta']> = { ...(extracted.bottomCta || {}) }

    while (end < nodes.length) {
      const candidate = nodes[end]
      const candidateText = blockPlainText(candidate)
      if (!candidateText) {
        end += 1
        continue
      }
      const normCand = stripLeadingNumbering(candidateText)
      if (
        (isSectionTriggerBlock(candidate) &&
          (SEO_SECTION_HEADING_RE.test(normCand) ||
            SERVICE_LINKS_HEADING_RE.test(normCand) ||
            FAQ_HEADING_RE.test(normCand))) ||
        (candidate._type === 'block' && candidate.style === 'h2' && end > i + 1 && Boolean(cta.headline))
      ) {
        break
      }

      if (!skipIndices.has(end)) {
        const inlineHit = parseInlineLabeledLine(candidateText)
        const candLink = firstLinkInBlock(candidate)
        if (inlineHit) {
          applyLabelMatch(extracted, inlineHit.target, inlineHit.value, candLink)
        } else if (
          !cta.headline &&
          (isHeadingBlock(candidate) || isBoldOnlyBlock(candidate) || (candidateText.length <= 110 && candidateText.endsWith('?')))
        ) {
          cta.headline = candidateText
        } else if (candLink && candidateText.length <= 65 && !candidateText.endsWith('.')) {
          cta.buttonText = cta.buttonText || candLink.text || candidateText
          cta.url = cta.url || candLink.url
        } else if (!/^(https?:\/\/|\/)\S+$/i.test(candidateText)) {
          descParts.push(candidateText)
          if (candLink?.url && !cta.url) {
            cta.url = candLink.url
          }
        }
      }
      end += 1
    }

    if (descParts.length > 0 && !cta.description) {
      cta.description = descParts.join(' ').trim()
    }
    if (cta.headline || cta.description || cta.buttonText || cta.url) {
      extracted.bottomCta = cta
      for (let k = i; k < end; k++) {
        skipIndices.add(k)
      }
    }
    break
  }

  // 5. Remove dangling empty "SEO Information" / "Metadata" / "Service & Pillar Links" headings if children were extracted
  for (let i = 0; i < nodes.length; i++) {
    if (skipIndices.has(i)) continue
    const node = nodes[i]
    const norm = stripLeadingNumbering(blockPlainText(node))
    if (
      !isSectionTriggerBlock(node) ||
      (!SEO_SECTION_HEADING_RE.test(norm) && !SERVICE_LINKS_HEADING_RE.test(norm))
    ) {
      continue
    }
    let j = i + 1
    let hasRemainingContent = false
    while (j < nodes.length) {
      if (nodes[j]._type === 'block' && (nodes[j] as PortableTextBlock).style === 'h2') break
      if (!skipIndices.has(j)) {
        hasRemainingContent = true
        break
      }
      j += 1
    }
    if (!hasRemainingContent) {
      skipIndices.add(i)
    }
  }

  // 5b. Auto-extract first embedded image into Featured Image (`mainImage`), avoiding duplicate hero display
  if (!extracted.mainImage) {
    const firstImgIdx = nodes.findIndex((n, idx) => !skipIndices.has(idx) && n._type === 'image')
    if (firstImgIdx !== -1) {
      const imgNode = nodes[firstImgIdx] as PortableTextImageBlock
      extracted.mainImage = {
        _type: 'image',
        asset: imgNode.asset,
        alt:
          extracted.mainImageAlt ||
          imgNode.alt ||
          extracted.title ||
          extracted.focusKeyword ||
          'Featured blog illustration',
        ...(imgNode.crop ? { crop: imgNode.crop } : {}),
        ...(imgNode.hotspot ? { hotspot: imgNode.hotspot } : {}),
      }
      // If image sits in the lead region before the first article H2 section, extract it out of body so it isn't duplicated under the hero banner
      const firstH2Idx = nodes.findIndex(
        (n, idx) =>
          !skipIndices.has(idx) &&
          n._type === 'block' &&
          n.style === 'h2' &&
          !SEO_SECTION_HEADING_RE.test(stripLeadingNumbering(blockPlainText(n))),
      )
      if (firstH2Idx === -1 || firstImgIdx < firstH2Idx) {
        skipIndices.add(firstImgIdx)
      }
    }
  } else {
    extracted.mainImage.alt =
      extracted.mainImageAlt ||
      extracted.mainImage.alt ||
      extracted.title ||
      extracted.focusKeyword ||
      'Featured blog illustration'
  }

  const body: ImportedPortableTextNode[] = []
  for (let i = 0; i < nodes.length; i++) {
    if (skipIndices.has(i)) continue
    const candidate = modifiedBlocks.get(i) ?? nodes[i]
    // Preserve natural proportions on inline article diagrams/charts without forced 16:9 Sanity crop
    if (candidate._type === 'image' && 'crop' in candidate) {
      const { crop: _omitCrop, ...restImage } = candidate
      void _omitCrop
      body.push(restImage)
    } else {
      body.push(candidate)
    }
  }

  // 6. Fallback excerpt copy (without stripping from body) if doc had no labeled Short Description/Excerpt
  if (!extracted.excerpt) {
    const firstPara = body.find(
      (n): n is PortableTextBlock =>
        n._type === 'block' &&
        n.style === 'normal' &&
        !n.listItem &&
        blockPlainText(n).length >= 40,
    )
    if (firstPara) {
      const rawText = blockPlainText(firstPara)
      extracted.excerpt =
        rawText.length <= 190
          ? rawText
          : `${rawText.slice(0, 187).replace(/\s+\S*$/, '').trim()}...`
    }
  }

  const normalizedBody = promotePlainTextListBlocks(body.length > 0 ? body : nodes)

  // 7. Dynamically populate related service URLs from content if omitted in the document
  const bodyPlainText = normalizedBody
    .map((n) => (n._type === 'block' ? blockPlainText(n) : ''))
    .filter(Boolean)
    .join(' ')
  const dynamicServices = resolveDynamicRelatedServices({
    title: extracted.title,
    focusKeyword: extracted.focusKeyword,
    keywords: extracted.secondaryKeywords,
    summary: extracted.excerpt,
    bodyText: bodyPlainText,
  })
  if (!extracted.pillarCta?.url || !extracted.pillarCta?.buttonText) {
    extracted.pillarCta = {
      buttonText: extracted.pillarCta?.buttonText || dynamicServices.pillar.title,
      url: extracted.pillarCta?.url || dynamicServices.pillar.url,
      subtitle: extracted.pillarCta?.subtitle || dynamicServices.pillar.subtitle,
    }
  }
  if (!extracted.subpageCta?.url || !extracted.subpageCta?.buttonText) {
    extracted.subpageCta = {
      buttonText: extracted.subpageCta?.buttonText || dynamicServices.subpage.title,
      url: extracted.subpageCta?.url || dynamicServices.subpage.url,
      subtitle: extracted.subpageCta?.subtitle || dynamicServices.subpage.subtitle,
    }
  }

  return {
    body: normalizedBody,
    extracted,
  }
}

export function estimateReadingTimeFromBlocks(
  nodes: ImportedPortableTextNode[],
): number {
  const words = nodes
    .flatMap((n) => {
      if (n._type === 'block') return n.children.map((c) => c.text)
      if (n._type === 'contentTable') return n.rows.flatMap((r) => r.cells)
      return []
    })
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.ceil(words / 220))
}
