import type { ParsedFaqItem } from './parseBulkFaqs'

export type CaseStudyFaqSource = {
  title?: string
  client?: string
  industry?: string
  projectType?: string
  region?: string
  excerpt?: string
  clientDetails?: string
  challengeSummary?: string
  challengeContent?: unknown[]
  challengeCards?: Array<{ title?: string; description?: string }>
  solutionSummary?: string
  solutionFeatures?: string[]
  approachContent?: unknown[]
  outcomeSummary?: string
  outcomeContent?: unknown[]
  highlights?: Array<{ value?: string; label?: string; description?: string }>
  metrics?: Array<{ value?: string; label?: string; description?: string }>
  technologies?: string[]
  servicesProvided?: string
  architectureDiagram?: {
    inputs?: Array<{ title?: string }>
    hubTitle?: string
    hubSteps?: string[]
    outputs?: Array<{ title?: string }>
  } | null
}

function makeFaqKey(index: number): string {
  return `faq_${Date.now().toString(36)}_${index}_${Math.random().toString(36).slice(2, 6)}`
}

export function extractPlainTextFromContent(nodes: unknown): string {
  if (!nodes) return ''
  if (typeof nodes === 'string') return nodes.replace(/\s+/g, ' ').trim()
  if (Array.isArray(nodes)) {
    return nodes
      .map((item) => extractPlainTextFromContent(item))
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
  }
  if (typeof nodes === 'object') {
    const obj = nodes as { text?: unknown; children?: unknown[] }
    if (typeof obj.text === 'string') return obj.text.replace(/\s+/g, ' ').trim()
    if (Array.isArray(obj.children)) {
      return obj.children
        .map((child) => extractPlainTextFromContent(child))
        .filter(Boolean)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
    }
  }
  return ''
}

function takeCleanSentences(raw: string, maxSentences = 2, maxChars = 320): string {
  const cleaned = raw.replace(/\s+/g, ' ').trim()
  if (!cleaned) return ''

  const sentences = cleaned.split(/(?<=[.!?])\s+/).filter(Boolean)
  const picked: string[] = []
  let total = 0

  for (const s of sentences) {
    if (picked.length >= maxSentences) break
    if (total > 0 && total + s.length + 1 > maxChars) break
    picked.push(s)
    total += s.length + 1
  }

  let out = picked.join(' ').trim()
  if (!out) {
    out =
      cleaned.length <= maxChars
        ? cleaned
        : `${cleaned.slice(0, maxChars - 3).replace(/\s+\S*$/, '').trim()}...`
  }
  if (out && !/[.!?]$/.test(out)) {
    out = `${out}.`
  }
  return out
}

function formatReadableList(items: string[], maxItems = 6): string {
  const unique = Array.from(new Set(items.map((s) => s.trim()).filter(Boolean))).slice(0, maxItems)
  if (unique.length === 0) return ''
  if (unique.length === 1) return unique[0]
  if (unique.length === 2) return `${unique[0]} and ${unique[1]}`
  return `${unique.slice(0, -1).join(', ')}, and ${unique[unique.length - 1]}`
}

function conciseProjectLabel(title?: string): string {
  const clean = (title || '').replace(/\s+/g, ' ').trim()
  if (!clean) return 'enterprise solution'
  return clean.length <= 68 ? clean : `${clean.slice(0, 65).replace(/\s+\S*$/, '').trim()}`
}

function isUsefulClientName(client?: string): boolean {
  const c = (client || '').trim()
  if (!c) return false
  return !/^(no client|n\/a|none|client|confidential|enterprise client)$/i.test(c)
}

export function generateCaseStudyFaqs(source: CaseStudyFaqSource): ParsedFaqItem[] {
  const title = (source.title || '').trim()
  const topicLabel = conciseProjectLabel(title)
  const clientName = isUsefulClientName(source.client) ? source.client!.trim() : ''
  const industry = (source.industry || '').trim()
  const projectType = (source.projectType || '').trim() || 'enterprise implementation'

  const challengeRaw =
    extractPlainTextFromContent(source.challengeContent) ||
    (source.challengeSummary || '').trim() ||
    (source.challengeCards || [])
      .map((c) => [c.title, c.description].filter(Boolean).join(': '))
      .filter(Boolean)
      .join(' ')

  const solutionRaw =
    extractPlainTextFromContent(source.approachContent) ||
    (source.solutionSummary || '').trim()

  const featuresList = (source.solutionFeatures || []).map((s) => s.trim()).filter(Boolean)
  const outcomeRaw =
    extractPlainTextFromContent(source.outcomeContent) ||
    (source.outcomeSummary || '').trim()

  const kpiItems = [
    ...(source.highlights || []),
    ...(source.metrics || []),
  ]
    .map((h) => [h.value, h.label || h.description].filter(Boolean).join(' ').trim())
    .filter((s) => s && !/^[-—]+$/.test(s))

  const technologies = Array.from(
    new Set((source.technologies || []).map((t) => t.trim()).filter(Boolean)),
  )
  const services = (source.servicesProvided || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const clientContext =
    takeCleanSentences(source.clientDetails || source.excerpt || '', 2, 260)

  const hasMeaningfulContent = Boolean(
    title || challengeRaw || solutionRaw || outcomeRaw || technologies.length || clientContext,
  )
  if (!hasMeaningfulContent) return []

  const faqs: ParsedFaqItem[] = []

  // 1. Challenge / Business Problem FAQ
  if (challengeRaw || clientContext) {
    const challengeAnswer =
      takeCleanSentences(challengeRaw, 2, 340) ||
      takeCleanSentences(
        `${clientName || 'The client'} needed to modernize operations and address bottlenecks described in the ${topicLabel} initiative. ${clientContext}`,
        2,
        320,
      )
    faqs.push({
      _key: makeFaqKey(1),
      question: clientName
        ? `What challenge did ${topicLabel} solve for ${clientName}?`
        : `What business challenge did this ${topicLabel} engagement address?`,
      answer: challengeAnswer,
    })
  }

  // 2. Solution & Architecture FAQ
  if (solutionRaw || featuresList.length > 0 || source.architectureDiagram?.hubTitle) {
    const archHub = source.architectureDiagram?.hubTitle?.trim()
    const archInputs = formatReadableList(
      (source.architectureDiagram?.inputs || []).map((i) => i.title || ''),
      3,
    )
    const archOutputs = formatReadableList(
      (source.architectureDiagram?.outputs || []).map((o) => o.title || ''),
      3,
    )

    let solutionAnswer = takeCleanSentences(solutionRaw, 2, 300)
    if (!solutionAnswer && featuresList.length > 0) {
      solutionAnswer = `Softree Technology implemented a ${projectType.toLowerCase()} delivering ${formatReadableList(featuresList, 3)}.`
    }
    if (archHub) {
      const flowNote =
        archInputs && archOutputs
          ? ` The architecture connects ${archInputs} through ${archHub} to deliver ${archOutputs}.`
          : ` The solution runs on a governed ${archHub} architecture.`
      if (!solutionAnswer.includes(archHub) && solutionAnswer.length + flowNote.length <= 420) {
        solutionAnswer = `${solutionAnswer}${flowNote}`.trim()
      }
    }

    if (solutionAnswer) {
      faqs.push({
        _key: makeFaqKey(2),
        question: `How did Softree Technology architect the ${topicLabel} solution?`,
        answer: solutionAnswer,
      })
    }
  }

  // 3. Technology Stack & Services FAQ
  if (technologies.length > 0 || services.length > 0) {
    const techList = formatReadableList(technologies, 6)
    const serviceList = formatReadableList(services, 4)
    const parts: string[] = []
    if (techList) {
      parts.push(`The solution was built using ${techList} to ensure scalability, security, and maintainability.`)
    }
    if (serviceList) {
      parts.push(`Softree Technology delivered ${serviceList} tailored to the project's operational requirements.`)
    }
    faqs.push({
      _key: makeFaqKey(3),
      question: `Which technologies and services powered this ${projectType.toLowerCase()}?`,
      answer: parts.join(' '),
    })
  }

  // 4. Outcomes / Results FAQ
  if (kpiItems.length > 0 || outcomeRaw) {
    const outcomeParts: string[] = []
    if (kpiItems.length > 0) {
      outcomeParts.push(`Key measured outcomes included ${formatReadableList(kpiItems, 3)}.`)
    }
    if (outcomeRaw) {
      outcomeParts.push(takeCleanSentences(outcomeRaw, 2, 260))
    }
    faqs.push({
      _key: makeFaqKey(4),
      question: `What business outcomes did the ${topicLabel} project deliver?`,
      answer: outcomeParts.join(' ').trim(),
    })
  }

  // 5. Implementation & Rollout FAQ
  if (faqs.length > 0) {
    const industryText = industry && industry !== 'Enterprise Technology' ? `${industry} ` : ''
    const techNote = technologies.length > 0 ? ` leveraging ${formatReadableList(technologies, 3)}` : ''
    faqs.push({
      _key: makeFaqKey(5),
      question: `Can ${industryText}organizations implement a similar ${projectType.toLowerCase()} approach?`,
      answer: `Yes. Softree Technology adapts this phased delivery blueprint—covering discovery and architecture design, core engineering${techNote}, testing, and production rollout—to integrate cleanly with your existing enterprise systems and governance policies.`,
    })
  }

  return faqs.slice(0, 6)
}
