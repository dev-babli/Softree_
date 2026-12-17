import crypto from 'node:crypto'
import { parseBulkFaqsText, type ParsedFaqItem } from './parseBulkFaqs'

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

export type PortableTextImageBlock = {
  _type: 'image'
  _key: string
  asset: { _type: 'reference'; _ref: string }
  alt?: string
}

export type ImportedPortableTextNode = PortableTextBlock | PortableTextImageBlock

function uid(prefix = 'k'): string {
  return `${prefix}${crypto.randomBytes(4).toString('hex')}`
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
  uploadedImageRefs: Map<string, { assetRef: string; alt?: string }> = new Map(),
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

    if (tag === 'p' || tag === 'tr') {
      const current = getActiveBlock()
      if (isClosing) {
        closeBlock()
      } else if (!current || current.tag !== 'li') {
        openBlock(tag, 'normal')
      }
      continue
    }

    if (tag === 'td' || tag === 'th') {
      const current = getActiveBlock()
      if (isClosing && current && current.state.spans.length > 0) {
        pushSpan(current.state, ' | ')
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
        blocks.push({
          _type: 'image',
          _key: uid('img'),
          asset: { _type: 'reference', _ref: imgEntry.assetRef },
          ...(attrs.alt || imgEntry.alt ? { alt: attrs.alt || imgEntry.alt } : {}),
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

export type ExtractedDocxFields = {
  title?: string
  excerpt?: string
  keyTakeaway?: string
  metaTitle?: string
  metaDescription?: string
  focusKeyword?: string
  faqs?: ParsedFaqItem[]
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

const FAQ_HEADING_RE = /^(?:frequently asked questions|faqs?|q\s*&\s*a)$/i
const SEO_SECTION_HEADING_RE = /^(?:seo(?:\s+information|\s+metadata)?|metadata|meta\s+information)$/i
const KEY_TAKEAWAY_HEADING_RE = /^key\s+takeaway$/i

type FieldTarget = keyof Omit<ExtractedDocxFields, 'faqs'>

const INLINE_LABEL_PATTERNS: Array<{ field: FieldTarget; pattern: RegExp }> = [
  { field: 'title', pattern: /^(?:blog\s+title|title|h1)\s*:\s*(.+)$/i },
  {
    field: 'excerpt',
    pattern:
      /^(?:introduction\s*\(short\s+description\)|short\s+description|excerpt|meta\s+intro)\s*:\s*(.+)$/i,
  },
  { field: 'keyTakeaway', pattern: /^(?:key\s+takeaway|executive\s+takeaway)\s*:\s*(.+)$/i },
  { field: 'metaTitle', pattern: /^(?:seo\s+title|meta\s+title)\s*:\s*(.+)$/i },
  { field: 'metaDescription', pattern: /^(?:meta\s+description|seo\s+description)\s*:\s*(.+)$/i },
  { field: 'focusKeyword', pattern: /^(?:focus\s+keyword|primary\s+keyword)\s*:\s*(.+)$/i },
]

/**
 * Extracts labeled blog metadata fields (Title, Short Description, Key Takeaway,
 * FAQs, SEO Title, Meta Description, Focus Keyword) from parsed Word blocks
 * while keeping the main article sections cleanly arranged in `body`.
 */
export function extractBlogFieldsFromDocx(
  nodes: ImportedPortableTextNode[],
  rawHtml?: string,
): { body: ImportedPortableTextNode[]; extracted: ExtractedDocxFields } {
  const extracted: ExtractedDocxFields = {}
  const skipIndices = new Set<number>()

  // 1. If the Word document starts with an explicit <h1> (not "Introduction"), promote it to Blog Title
  if (rawHtml && /^\s*<h1\b/i.test(rawHtml) && nodes[0]) {
    const firstText = blockPlainText(nodes[0])
    if (
      firstText &&
      firstText.length <= 140 &&
      !/^(?:introduction|key\s+takeaways?|frequently asked questions|faqs?)\b/i.test(firstText)
    ) {
      extracted.title = firstText.replace(/^(?:blog\s+title|title)\s*:\s*/i, '').trim()
      skipIndices.add(0)
    }
  }

  // 2. Scan for labeled inline fields (e.g. "SEO Title: ...", "Short Description: ...", "Key Takeaway: ...")
  for (let i = 0; i < nodes.length; i++) {
    if (skipIndices.has(i)) continue
    const node = nodes[i]
    const text = blockPlainText(node)
    if (!text) continue

    // Handle standalone "Key Takeaway" heading followed by a single non-list paragraph
    if (isHeadingBlock(node) && KEY_TAKEAWAY_HEADING_RE.test(text)) {
      const next = nodes[i + 1]
      if (next && next._type === 'block' && next.style === 'normal' && !next.listItem) {
        const nextText = blockPlainText(next)
        if (nextText) {
          extracted.keyTakeaway = nextText
          skipIndices.add(i)
          skipIndices.add(i + 1)
          continue
        }
      }
    }

    // Handle labeled metadata lines (split on line breaks if Mammoth combined <br> lines into one <p>)
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)
    let matchedAllLines = lines.length > 0
    const pendingMatches: Array<{ field: FieldTarget; value: string }> = []

    for (const line of lines) {
      let matched = false
      for (const { field, pattern } of INLINE_LABEL_PATTERNS) {
        const m = line.match(pattern)
        if (m?.[1]?.trim()) {
          pendingMatches.push({ field, value: m[1].trim() })
          matched = true
          break
        }
      }
      if (!matched) {
        matchedAllLines = false
        break
      }
    }

    if (matchedAllLines && pendingMatches.length > 0) {
      for (const { field, value } of pendingMatches) {
        if (!extracted[field]) extracted[field] = value
      }
      skipIndices.add(i)
    }
  }

  // 3. Extract a dedicated FAQ / Frequently Asked Questions section into `faqSchema`
  for (let i = 0; i < nodes.length; i++) {
    if (skipIndices.has(i)) continue
    const node = nodes[i]
    if (!isHeadingBlock(node)) continue
    const headingText = blockPlainText(node)
    if (!FAQ_HEADING_RE.test(headingText)) continue

    let end = i + 1
    const faqLines: string[] = []
    while (end < nodes.length) {
      const candidate = nodes[end]
      const candidateText = blockPlainText(candidate)
      // Stop if another top-level H2 section starts (e.g. SEO Information, Conclusion, Next Steps)
      if (
        candidate._type === 'block' &&
        candidate.style === 'h2' &&
        !candidateText.endsWith('?') &&
        !/^q(?:uestion)?\s*\d*\s*[:.-]/i.test(candidateText)
      ) {
        break
      }
      if (!skipIndices.has(end) && candidateText) {
        if (candidate._type === 'block' && (candidate.style === 'h3' || candidate.style === 'h4')) {
          faqLines.push(`### ${candidateText}`)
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

  // 4. Remove dangling empty "SEO Information" / "Metadata" heading if all its children were extracted
  for (let i = 0; i < nodes.length; i++) {
    if (skipIndices.has(i)) continue
    const node = nodes[i]
    if (!isHeadingBlock(node) || !SEO_SECTION_HEADING_RE.test(blockPlainText(node))) continue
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

  const body = nodes.filter((_, idx) => !skipIndices.has(idx))
  return {
    body: body.length > 0 ? body : nodes,
    extracted,
  }
}

export function estimateReadingTimeFromBlocks(
  nodes: ImportedPortableTextNode[],
): number {
  const words = nodes
    .flatMap((n) => (n._type === 'block' ? n.children.map((c) => c.text) : []))
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.ceil(words / 220))
}
