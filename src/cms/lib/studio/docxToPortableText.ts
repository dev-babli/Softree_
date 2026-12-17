import crypto from 'node:crypto'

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
