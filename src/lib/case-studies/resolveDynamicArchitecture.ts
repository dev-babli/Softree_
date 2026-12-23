export type DynamicArchNode = {
  title: string
  subtitle?: string
}

export type DynamicArchitectureDiagram = {
  diagramImageUrl?: string
  diagramImageAlt?: string
  inputs: DynamicArchNode[]
  hubTitle: string
  hubSteps: string[]
  outputs: DynamicArchNode[]
}

export type DynamicArchitectureInput = {
  title?: string
  category?: string
  industry?: string
  projectType?: string
  client?: string
  technologies?: string[]
  servicesProvided?: string
  challengeCards?: Array<{ title?: string; description?: string }>
  solutionFeatures?: string[]
  approachSteps?: string[]
  highlights?: Array<{ value?: string; label?: string; description?: string }>
  challengeText?: string
  solutionText?: string
  outcomeText?: string
  existingDiagram?: {
    diagramImageUrl?: string
    diagramImageAlt?: string
    inputs?: DynamicArchNode[]
    hubTitle?: string
    hubSteps?: string[]
    outputs?: DynamicArchNode[]
  } | null
}

function compactArchLabel(raw: string, maxWords = 6): string {
  const cleaned = raw
    .replace(/^[-•*\d.)]+\s*/, '')
    .replace(/[:.;|]+$/, '')
    .trim()
  if (!cleaned) return ''

  // If formatted as "Label | Description" or "Label: Description", keep only the concise label cleanly
  const sep = cleaned.match(/^([^:|—\-]{3,52}?)\s*(?:\||:|—|\s+-\s+)\s*(.+)$/)
  if (sep && sep[1]) {
    return sep[1].replace(/[,.;:&|\-]+$/, '').trim()
  }

  // Convert prose sentence opener like "Built a mobile barcode..." into a clean noun phrase
  const deVerbed = cleaned
    .replace(/^(?:we\s+)?(?:built|developed|designed|created|implemented|deployed|delivered|established|enabled)\s+(?:a|an|the)?\s*/i, '')
    .trim()
  const base = deVerbed.length >= 6 ? deVerbed.charAt(0).toUpperCase() + deVerbed.slice(1) : cleaned

  const words = base.split(/\s+/).filter(Boolean)
  const sliced = words.length <= maxWords ? words : words.slice(0, maxWords)
  while (
    sliced.length > 2 &&
    /^(and|or|to|for|with|in|of|the|a|an|as|on|by|&|\/|-|\|)$/i.test(sliced[sliced.length - 1])
  ) {
    sliced.pop()
  }
  return sliced.join(' ').replace(/[,.;:&|\-]+$/, '').trim()
}

function extractSentences(raw?: string, maxItems = 6): string[] {
  const clean = (raw || '').replace(/\r/g, '').trim()
  if (!clean) return []
  return clean
    .split(/\n+|(?<=[.!?])\s+(?=[A-Z0-9])/)
    .map((s) => s.replace(/^[-•*\d.)]+\s*/, '').trim())
    .filter((s) => s.length >= 16)
    .slice(0, maxItems)
}

function conciseSentenceSubtitle(raw: string, maxChars = 48): string {
  const trimmed = raw.replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim()
  if (trimmed.length <= maxChars) return trimmed
  return `${trimmed.slice(0, maxChars - 3).replace(/\s+\S*$/, '').trim()}...`
}

function isGenericHubTitle(title?: string): boolean {
  const t = (title || '').trim().toLowerCase()
  return (
    !t ||
    t === 'softree solution engine' ||
    t === 'enterprise automation engine' ||
    /automation engine$/.test(t)
  )
}

function deriveContextualHubTitle(
  input: DynamicArchitectureInput,
  techs: string[],
  corpus: string,
): string {
  const title = (input.title || '').trim()

  // Pattern: "<Source> to <Target> Migration / Modernization"
  const migrationMatch = title.match(/^(.+?)\s+to\s+([A-Za-z0-9.\s&+-]+?)\s+(?:Data\s+Warehouse\s+)?(?:Migration|Modernization)\b/i)
  if (migrationMatch && migrationMatch[2]) {
    const target = compactArchLabel(migrationMatch[2], 3)
    if (target.length >= 3) {
      return `${target} Architecture Core`
    }
  }

  // Domain + explicit study technologies
  if (/fabric|onelake/i.test(corpus)) {
    return techs.some((t) => /power\s*bi/i.test(t))
      ? 'Microsoft Fabric & OneLake Core'
      : 'Microsoft Fabric Lakehouse Core'
  }
  if (/tableau\s+cloud/i.test(corpus) && !/power\s*bi/i.test(corpus)) {
    return 'Tableau Cloud Migration Hub'
  }
  if (/power\s*bi|dax/i.test(corpus)) {
    return 'Power BI & Semantic Analytics Core'
  }
  if (/barcode/i.test(title) && /power\s*apps/i.test(corpus)) {
    return 'Power Apps Barcode & ERP Core'
  }
  if (/power\s*apps|power\s*platform|dataverse/i.test(corpus)) {
    return techs.some((t) => /dynamics/i.test(t))
      ? 'Power Platform & Dynamics 365 Core'
      : 'Power Platform & Dataverse Core'
  }
  if (/\bai\b|copilot|openai|rag|agent/i.test(corpus)) {
    const aiStack = techs.find((t) => /copilot|openai|agent|rag|langchain|langgraph|foundry/i.test(t))
    return aiStack ? `${aiStack} Orchestration Core` : 'Enterprise AI & Agent Core'
  }
  if (/sharepoint|spfx/i.test(corpus)) {
    return 'SharePoint & M365 Architecture Core'
  }

  const stackPair = techs.slice(0, 2).join(' & ')
  if (stackPair) return `${stackPair} Core`
  if (input.projectType) return `${compactArchLabel(input.projectType, 3)} Core`
  return 'Solution Architecture Core'
}

function deriveContextualInputs(
  input: DynamicArchitectureInput,
  techs: string[],
  corpus: string,
): DynamicArchNode[] {
  const nodes: DynamicArchNode[] = []
  const seen = new Set<string>()
  const pushNode = (title: string, subtitle?: string, preserveExact = false) => {
    const cleanTitle = preserveExact ? title.trim() : compactArchLabel(title, 5)
    const key = cleanTitle.toLowerCase()
    if (!cleanTitle || seen.has(key)) return
    seen.add(key)
    nodes.push({ title: cleanTitle, ...(subtitle ? { subtitle } : {}) })
  }

  // 1. Source systems actually present in this case study
  const sourceMatchers: Array<{ test: RegExp; title: string; subtitle: string }> = [
    { test: /\bsql\s+server\b|\bt-sql\b/i, title: 'SQL Server & T-SQL', subtitle: 'Legacy tables, views & procedures' },
    { test: /\bazure\s+data\s+factory\b|\badf\b/i, title: 'Azure Data Factory ETL', subtitle: 'Existing pipelines & datasets' },
    { test: /\bazure\s+synapse\b|\bsynapse\b/i, title: 'Azure Synapse Workloads', subtitle: 'Dedicated SQL & Spark pools' },
    { test: /\btableau\s+server\b/i, title: 'On-Premises Tableau Server', subtitle: 'Workbooks, sites & extracts' },
    { test: /\btableau\b/i, title: 'Tableau Workbooks & Logic', subtitle: 'Dashboards & calculated fields' },
    { test: /\bssrs\b/i, title: 'Legacy SSRS Reports', subtitle: 'Paginated RDL definitions' },
    { test: /\bcognos\b/i, title: 'IBM Cognos Models', subtitle: 'Framework Manager & reports' },
    { test: /\bdatabricks\b/i, title: 'Databricks Notebooks & Jobs', subtitle: 'Delta tables & Spark ETL' },
    { test: /\bbarcode\b|\bscanner\b/i, title: 'Mobile Barcode Scanning', subtitle: 'Serial numbers & asset tags' },
    { test: /\bdynamics\s*365\b|\bd365\b|\bf&o\b/i, title: 'Dynamics 365 F&O ERP', subtitle: 'Master inventory & journals' },
    { test: /\bsharepoint\b/i, title: 'SharePoint Sites & Libraries', subtitle: 'Documents, lists & metadata' },
    { test: /\brag\b|\bdocument\s+ai\b|\bknowledge\b|\bpdfs?\b/i, title: 'Enterprise Knowledge & Docs', subtitle: 'Structured & unstructured files' },
    { test: /\binventory\b|\bstock\b|\bphysical\s+warehouse\b/i, title: 'Multi-Location Inventory', subtitle: 'Inbound & outbound movements' },
  ]

  for (const matcher of sourceMatchers) {
    if (nodes.length >= 2) break
    if (matcher.test.test(corpus)) {
      pushNode(matcher.title, matcher.subtitle, true)
    }
  }

  // 2. Pull concrete challenge cards / challenge bullets from THIS case study
  for (const card of input.challengeCards || []) {
    if (nodes.length >= 3) break
    if (card?.title) {
      pushNode(card.title, card.description ? conciseSentenceSubtitle(card.description, 44) : undefined)
    }
  }

  const challengeSentences = extractSentences(input.challengeText, 4)
  for (const sentence of challengeSentences) {
    if (nodes.length >= 2) break
    const title = compactArchLabel(sentence, 4)
    if (title.length >= 6) {
      pushNode(title, input.industry ? `${input.industry} workflow gap` : 'Core operational challenge')
    }
  }

  // 3. Fill remaining slots cleanly from this study's unmentioned techs, security rules, or domain workflows
  if (nodes.length < 2) {
    const unusedTech = techs.find(
      (t) => !nodes.some((n) => n.title.toLowerCase().includes(t.toLowerCase())),
    )
    if (unusedTech) {
      pushNode(
        `${unusedTech} Layer`,
        input.industry ? `${input.industry} platform` : 'Source integration & sync',
        true,
      )
    }
  }
  if (nodes.length < 3 && /rbac|security|permission|governance|entra|compliance|dlp|audit|role|access/i.test(corpus)) {
    pushNode('Security & Access Rules', 'Roles, permissions & governance', true)
  } else if (nodes.length < 2) {
    pushNode(
      input.industry ? `${compactArchLabel(input.industry, 2)} Workflows` : 'Operational Workflows',
      'Business rules & input sources',
      true,
    )
  }

  return nodes.slice(0, 3)
}

function deriveContextualOutputs(
  input: DynamicArchitectureInput,
  techs: string[],
  corpus: string,
): DynamicArchNode[] {
  const nodes: DynamicArchNode[] = []
  const seen = new Set<string>()
  const pushNode = (title: string, subtitle?: string, preserveExact = false) => {
    const cleanTitle = preserveExact ? title.trim() : compactArchLabel(title, 5)
    const key = cleanTitle.toLowerCase()
    if (!cleanTitle || seen.has(key)) return
    seen.add(key)
    nodes.push({ title: cleanTitle, ...(subtitle ? { subtitle } : {}) })
  }

  // 1. Real Highlights / KPIs from THIS case study
  for (const h of input.highlights || []) {
    if (nodes.length >= 2) break
    if (h?.value && h.value !== '-' && h.value !== '—') {
      const label = h.label || h.description || h.value
      pushNode(label, h.value && h.value !== label ? `Measured Result: ${h.value}` : undefined)
    }
  }

  // 2. Real Outcomes authored in `outcomeContent`
  for (const sentence of extractSentences(input.outcomeText, 4)) {
    if (nodes.length >= 3) break
    pushNode(compactArchLabel(sentence, 4), conciseSentenceSubtitle(sentence, 44))
  }

  // 3. Target deliverables strictly matching this study's tech stack & services
  const targetMatchers: Array<{ test: RegExp; title: string; subtitle: string }> = [
    { test: /\bpower\s*bi\b/i, title: 'DirectLake Power BI Reports', subtitle: 'Interactive executive dashboards' },
    { test: /\bmicrosoft\s+fabric\b|\bonelake\b/i, title: 'Governed Fabric Lakehouse', subtitle: 'Unified Delta & OneLake layer' },
    { test: /\btableau\s+cloud\b/i, title: 'Tableau Cloud Workspaces', subtitle: 'Bridge refresh & governance' },
    { test: /\bpower\s*apps\b|\bbarcode\b/i, title: 'Mobile Execution App', subtitle: 'Real-time scan & sync UI' },
    { test: /\bpower\s*automate\b/i, title: 'Automated Cloud Flows', subtitle: 'Zero-touch ERP approvals' },
    { test: /\bdynamics\s*365\b/i, title: 'Synchronized ERP Journals', subtitle: 'Live Dynamics 365 updates' },
    { test: /\bsharepoint\b|\bspfx\b/i, title: 'Governed M365 Workspace', subtitle: 'Searchable intranet & docs' },
    { test: /\bai\b|\bcopilot\b|\brag\b|\bagent/i, title: 'Auditable AI Outcomes', subtitle: 'Grounded & fast responses' },
  ]
  for (const matcher of targetMatchers) {
    if (nodes.length >= 3) break
    if (matcher.test.test(corpus)) {
      pushNode(matcher.title, matcher.subtitle, true)
    }
  }

  const services = (input.servicesProvided || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  for (const srv of services) {
    if (nodes.length >= 3) break
    pushNode(srv, 'Production-ready delivery')
  }

  if (nodes.length < 2 && techs.length > 0) {
    pushNode(`${techs[techs.length - 1]} Delivery`, 'Scalable enterprise operations')
  }

  return nodes.slice(0, 3)
}

export function resolveDynamicArchitecture(
  input: DynamicArchitectureInput,
): DynamicArchitectureDiagram {
  const existing = input.existingDiagram
  if (existing?.diagramImageUrl) {
    return {
      diagramImageUrl: existing.diagramImageUrl,
      diagramImageAlt: existing.diagramImageAlt || `${input.title || 'Case study'} solution architecture`,
      inputs: existing.inputs || [],
      hubTitle: existing.hubTitle || 'Core Architecture',
      hubSteps: existing.hubSteps || [],
      outputs: existing.outputs || [],
    }
  }

  const techs = Array.from(new Set((input.technologies || []).map((t) => t.trim()).filter(Boolean)))
  const corpus = [
    input.title,
    input.category,
    input.industry,
    input.projectType,
    input.servicesProvided,
    ...techs,
    input.challengeText,
    input.solutionText,
    input.outcomeText,
  ]
    .filter(Boolean)
    .join(' ')

  const featuresAsSteps = [
    ...(input.solutionFeatures || []),
    ...extractSentences(input.solutionText, 6),
  ]
    .map((f) => compactArchLabel(f, 6))
    .filter((s) => s.length >= 5)

  const uniqueSolutionSteps: string[] = []
  const seenStep = new Set<string>()
  for (const step of featuresAsSteps) {
    const key = step.toLowerCase()
    if (!seenStep.has(key)) {
      seenStep.add(key)
      uniqueSolutionSteps.push(step)
    }
    if (uniqueSolutionSteps.length >= 4) break
  }

  const approachAsSteps = (input.approachSteps || [])
    .map((s) => compactArchLabel(s, 6))
    .filter((s) => s.length >= 4)
    .slice(0, 4)

  const fallbackDomainSteps =
    /fabric|onelake|synapse|databricks|sql\s+server/i.test(corpus)
      ? ['Schema Assessment', 'Pipeline Ingestion', 'Lakehouse Modeling', 'Validation & Cutover']
      : /tableau\s+cloud/i.test(corpus) && !/power\s*bi/i.test(corpus)
        ? ['Content Inventory', 'Migration Automation', 'Tableau Bridge Sync', 'Validation & Cutover']
        : /power\s*bi/i.test(corpus)
          ? ['Semantic Modeling', 'DAX Optimization', 'Row-Level Security', 'Automated Refresh']
          : /power\s*apps|power\s*platform|dataverse/i.test(corpus)
            ? ['Barcode & App Input', 'Power Automate Flows', 'Dataverse Storage', 'ERP Sync & Audit']
            : /\bai\b|copilot|openai|rag|agent/i.test(corpus)
              ? ['Knowledge Indexing', 'Grounded Reasoning', 'API & Tool Execution', 'Guardrails & Audit']
              : ['Core Architecture', 'API & Data Integration', 'Security & Governance', 'Production Rollout']

  const contextualInputs = deriveContextualInputs(input, techs, corpus)
  const contextualHubTitle = deriveContextualHubTitle(input, techs, corpus)
  const contextualOutputs = deriveContextualOutputs(input, techs, corpus)

  const resolvedInputs =
    existing?.inputs && existing.inputs.length > 0 ? existing.inputs : contextualInputs
  const resolvedHubTitle =
    existing?.hubTitle && !isGenericHubTitle(existing.hubTitle)
      ? existing.hubTitle
      : contextualHubTitle

  const chosenSteps =
    existing?.hubSteps && existing.hubSteps.length > 0
      ? existing.hubSteps.map((s) => compactArchLabel(s, 6)).filter(Boolean)
      : uniqueSolutionSteps.length > 0
        ? uniqueSolutionSteps
        : approachAsSteps.length > 0
          ? approachAsSteps
          : fallbackDomainSteps

  const mergedSteps = [...chosenSteps]
  for (const fallbackStep of fallbackDomainSteps) {
    if (mergedSteps.length >= 4) break
    const fallbackLead = fallbackStep.split(/\s+/)[0]?.toLowerCase() || ''
    const isDuplicateConcept = mergedSteps.some((s) => {
      const lower = s.toLowerCase()
      return lower === fallbackStep.toLowerCase() || (fallbackLead.length >= 4 && lower.includes(fallbackLead))
    })
    if (!isDuplicateConcept) {
      mergedSteps.push(fallbackStep)
    }
  }
  const resolvedOutputs =
    existing?.outputs && existing.outputs.length > 0 ? existing.outputs : contextualOutputs

  return {
    inputs: resolvedInputs.slice(0, 3),
    hubTitle: resolvedHubTitle,
    hubSteps: mergedSteps.slice(0, 4),
    outputs: resolvedOutputs.slice(0, 3),
  }
}
