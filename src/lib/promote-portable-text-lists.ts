type ListSpanLike = {
  _type?: string
  _key?: string
  text?: string
  marks?: string[]
  [key: string]: unknown
}

type ListBlockLike = {
  _type?: string
  _key?: string
  style?: string
  listItem?: string
  level?: number
  children?: ListSpanLike[]
  markDefs?: unknown[]
  [key: string]: unknown
}

const BULLET_PREFIX_RE = /^\s*(?:[•●▪◦▸▹✓]|[-*](?=\s+\S))\s+/
const NUMBER_PREFIX_RE = /^\s*(\d{1,2})[.)]\s+(?=\S)/

function getBlockPlainText(block: ListBlockLike): string {
  if (!Array.isArray(block.children)) return ''
  return block.children.map((c) => (typeof c?.text === 'string' ? c.text : '')).join('')
}

function isPlainNormalBlock(node: ListBlockLike): boolean {
  return (
    Boolean(node) &&
    typeof node === 'object' &&
    node._type === 'block' &&
    (!node.style || node.style === 'normal') &&
    !node.listItem &&
    Array.isArray(node.children)
  )
}

function stripLeadingCharsFromSpans(
  children: ListSpanLike[],
  removeLen: number,
): ListSpanLike[] {
  let remaining = removeLen
  const next: ListSpanLike[] = []
  for (const span of children) {
    const text = typeof span?.text === 'string' ? span.text : ''
    if (remaining <= 0) {
      next.push(span)
      continue
    }
    if (text.length <= remaining) {
      remaining -= text.length
      continue
    }
    next.push({
      ...span,
      text: text.slice(remaining),
    })
    remaining = 0
  }
  return next.length > 0 ? next : [{ _type: 'span', _key: 's0', text: '', marks: [] }]
}

function splitNewlineListBlock(block: ListBlockLike): ListBlockLike[] {
  if (!isPlainNormalBlock(block) || !Array.isArray(block.children)) {
    return [block]
  }
  const plain = getBlockPlainText(block)
  if (!plain.includes('\n')) return [block]

  const lines = plain
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
  if (lines.length < 2) return [block]

  const allAreListLines = lines.every(
    (l) => BULLET_PREFIX_RE.test(l) || NUMBER_PREFIX_RE.test(l),
  )
  if (!allAreListLines) return [block]

  // Rebuild separate normal blocks per line; numbering/bullet promotion runs right after
  const baseKey = block._key || 'blk'
  return lines.map((line, idx) => ({
    ...block,
    _key: `${baseKey}_l${idx}`,
    markDefs: idx === 0 ? block.markDefs || [] : [],
    children: [
      {
        _type: 'span',
        _key: `${baseKey}_s${idx}`,
        text: line,
        marks: [],
      },
    ],
  }))
}

/**
 * Promotes plain-text paragraphs prefixed with bullets (`• `, `- `, `* `)
 * or sequential numbers (`1. `, `2. `, ...) into native Portable Text list
 * items so `.softree-blog-body` renders them with Softree orange markers.
 */
export function promotePlainTextListBlocks<T extends ListBlockLike>(nodes: T[]): T[] {
  if (!Array.isArray(nodes) || nodes.length === 0) return nodes

  const expanded: ListBlockLike[] = []
  for (const node of nodes) {
    expanded.push(...splitNewlineListBlock(node))
  }

  // Classify each candidate normal block
  type Candidate =
    | { kind: 'bullet'; stripLen: number }
    | { kind: 'number'; num: number; stripLen: number }
    | null

  const candidates: Candidate[] = expanded.map((node) => {
    if (!isPlainNormalBlock(node)) return null
    const text = getBlockPlainText(node)
    if (!text.trim()) return null

    const bulletMatch = text.match(BULLET_PREFIX_RE)
    if (bulletMatch) {
      return { kind: 'bullet', stripLen: bulletMatch[0].length }
    }

    const numMatch = text.match(NUMBER_PREFIX_RE)
    if (numMatch) {
      const n = parseInt(numMatch[1], 10)
      if (n >= 1 && n <= 30) {
        return { kind: 'number', num: n, stripLen: numMatch[0].length }
      }
    }
    return null
  })

  // Only convert numbered paragraphs that participate in a real list run (>= 2 numbered items nearby)
  const confirmedNumberIndices = new Set<number>()
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i]
    if (c?.kind !== 'number') continue
    const hasPrev =
      (i - 1 >= 0 && candidates[i - 1]?.kind === 'number') ||
      (i - 2 >= 0 && candidates[i - 2]?.kind === 'number')
    const hasNext =
      (i + 1 < candidates.length && candidates[i + 1]?.kind === 'number') ||
      (i + 2 < candidates.length && candidates[i + 2]?.kind === 'number')
    if (hasPrev || hasNext) {
      confirmedNumberIndices.add(i)
    }
  }

  return expanded.map((node, i) => {
    const c = candidates[i]
    if (!c) return node as T
    if (c.kind === 'bullet') {
      return {
        ...node,
        style: 'normal',
        listItem: 'bullet',
        level: node.level || 1,
        children: stripLeadingCharsFromSpans(node.children || [], c.stripLen),
      } as T
    }
    if (c.kind === 'number' && confirmedNumberIndices.has(i)) {
      return {
        ...node,
        style: 'normal',
        listItem: 'number',
        level: node.level || 1,
        children: stripLeadingCharsFromSpans(node.children || [], c.stripLen),
      } as T
    }
    return node as T
  })
}
