export type ParsedFaqItem = {
  _key: string
  question: string
  answer: string
}

function makeKey(index: number): string {
  return `faq_${Date.now().toString(36)}_${index}_${Math.random().toString(36).slice(2, 6)}`
}

function cleanLine(line: string): string {
  return line
    .trim()
    .replace(/^#{1,6}\s+/, '')
    .replace(/^\d+[.)]\s+(?=.*\?)/, '')
    .replace(/^\*{1,2}(.+?)\*{1,2}$/, '$1')
    .trim()
}

/**
 * Parses pasted multi-FAQ text (Q:/A:, numbered 1./2., Question/Answer, or question-line + answer paragraphs)
 * into Sanity faqSchema array items.
 */
export function parseBulkFaqsText(rawText: string): ParsedFaqItem[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim()
  if (!normalized) return []

  const lines = normalized.split('\n')
  const items: Array<{ question: string; answerLines: string[] }> = []

  const qPrefixRe =
    /^(?:[-*•]\s*)?(?:\d+[.)]\s*)?(?:\*{1,2})?(?:q(?:uestion)?\s*\d*\s*[:.)\-]\s*|faq\s*\d*\s*[:.)\-]\s*)(.+)$/i
  const aPrefixRe =
    /^(?:[-*•]\s*)?(?:\*{1,2})?(?:a(?:nswer)?\s*\d*\s*[:.)\-]\s*)(.*)$/i
  const numberedQuestionRe =
    /^(?:\*{1,2})?(?:q?\d+[.)]\s+)(.+\?)\*{0,2}$/i
  const headingOrQuestionLineRe =
    /^(?:#{1,6}\s+.+|(?:\*{2})[^*\n]+\?(?:\*{2})|[^\n]{8,}\?)$/

  let current: { question: string; answerLines: string[] } | null = null

  const flush = () => {
    if (!current) return
    const q = cleanLine(current.question)
    const a = current.answerLines.join('\n').trim()
    if (q && a) {
      items.push({ question: q, answerLines: [a] })
    }
    current = null
  }

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i]
    const trimmed = rawLine.trim()
    const prevTrimmed = i > 0 ? lines[i - 1].trim() : ''

    if (!trimmed) {
      if (current && current.answerLines.length > 0) {
        current.answerLines.push('')
      }
      continue
    }

    const qMatch = trimmed.match(qPrefixRe)
    if (qMatch) {
      flush()
      current = { question: qMatch[1], answerLines: [] }
      continue
    }

    const aMatch = trimmed.match(aPrefixRe)
    if (aMatch && current) {
      if (aMatch[1].trim()) {
        current.answerLines.push(aMatch[1].trim())
      }
      continue
    }

    const numMatch = trimmed.match(numberedQuestionRe)
    if (numMatch && (i === 0 || !prevTrimmed || current?.answerLines.length)) {
      flush()
      current = { question: numMatch[1], answerLines: [] }
      continue
    }

    if (
      headingOrQuestionLineRe.test(trimmed) &&
      (i === 0 || !prevTrimmed || (current && current.answerLines.length > 0))
    ) {
      // Only treat as a new question if there is at least one non-empty line after it
      const nextNonEmpty = lines.slice(i + 1).find((l) => l.trim().length > 0)
      if (nextNonEmpty && !qPrefixRe.test(nextNonEmpty.trim())) {
        flush()
        current = { question: trimmed, answerLines: [] }
        continue
      }
    }

    if (current) {
      current.answerLines.push(trimmed)
    }
  }

  flush()

  return items.map((item, idx) => ({
    _key: makeKey(idx),
    question: item.question,
    answer: item.answerLines.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
  }))
}
