/**
 * Splits a pasted or typed list of keywords (comma, semicolon, newline, or bullet separated)
 * into clean individual deduplicated keyword strings.
 */
export function splitKeywordsList(raw: string): string[] {
  const normalized = raw.replace(/\r\n/g, '\n').trim()
  if (!normalized) return []

  const rawParts = normalized.split(/[\n,;]+/)
  const seen = new Set<string>()
  const result: string[] = []

  for (const part of rawParts) {
    const cleaned = part
      .trim()
      .replace(/^(?:[-*•–—]|\d+[.)])\s+/, '')
      .trim()
    if (!cleaned) continue
    const key = cleaned.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    result.push(cleaned)
  }

  return result
}

export function mergeUniqueKeywords(existing: string[], additions: string[]): string[] {
  const seen = new Set(existing.map((k) => k.trim().toLowerCase()).filter(Boolean))
  const next = [...existing]
  for (const item of additions) {
    const cleaned = item.trim()
    if (!cleaned) continue
    const key = cleaned.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    next.push(cleaned)
  }
  return next
}
