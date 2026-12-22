import {
  computeSixteenByNineCrop,
  htmlToPortableTextBlocks,
  type ImportedPortableTextNode,
  type PortableTextBlock,
  type UploadedDocxImageRef,
} from './docxToPortableText'
import { parseBulkFaqsText, type ParsedFaqItem } from './parseBulkFaqs'
import { CASE_STUDY_CATEGORY_KEYS, type CaseStudyCategoryKey } from '@/app/case-studies/categoryConfig'

export type ExtractedCaseStudyHighlight = {
  _key: string
  value: string
  label: string
  icon?: string
}

export type ExtractedCaseStudyCard = {
  _key: string
  title: string
  description: string
}

export type ExtractedTechItem = {
  _key: string
  name: string
  role?: string
}

export type ExtractedImageItem = {
  _type: 'image'
  _key?: string
  asset: { _type: 'reference'; _ref: string }
  alt: string
  crop?: Record<string, unknown>
  hotspot?: Record<string, unknown>
}

export type ExtractedCaseStudyData = {
  title?: string
  heroTitleHighlight?: string
  slug?: string
  category?: CaseStudyCategoryKey
  industry?: string
  useCase?: string
  projectType?: string
  region?: string
  engagementType?: string
  client?: string
  clientDetails?: string
  servicesProvided?: string
  excerpt?: string
  challengeContent?: PortableTextBlock[]
  challengeCards?: ExtractedCaseStudyCard[]
  approachContent?: PortableTextBlock[]
  solutionSummary?: string
  solutionFeatures?: string[]
  outcomeContent?: PortableTextBlock[]
  highlights?: ExtractedCaseStudyHighlight[]
  architectureDiagram?: {
    inputs?: Array<{ _key: string; title: string; subtitle?: string }>
    hubTitle?: string
    hubSteps?: string[]
    outputs?: Array<{ _key: string; title: string; subtitle?: string }>
  }
  technologies?: string[]
  techStackSummary?: string
  techStackItems?: ExtractedTechItem[]
  faqs?: ParsedFaqItem[]
  relatedServicePrefix?: 'Explore' | 'Discover'
  relatedServiceTitle?: string
  relatedServiceUrl?: string
  ctaHeadline?: string
  ctaSubtext?: string
  ctaButtonText?: string
  metaTitle?: string
  metaDescription?: string
  mainImage?: ExtractedImageItem
  gallery?: ExtractedImageItem[]
}

function makeKey(prefix = 'cs'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

function slugifyTitle(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 96)
}

function blockPlainText(block: ImportedPortableTextNode): string {
  if (block._type !== 'block') return ''
  return (block.children || [])
    .map((c) => c.text || '')
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
}

function makeTextBlock(text: string, style: 'normal' | 'h2' | 'h3' = 'normal', listItem?: 'bullet' | 'number'): PortableTextBlock {
  return {
    _type: 'block',
    _key: makeKey('blk'),
    style,
    ...(listItem ? { listItem, level: 1 } : {}),
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: makeKey('spn'),
        text: text.trim(),
        marks: [],
      },
    ],
  }
}

function inferCaseStudyCategory(haystack: string): CaseStudyCategoryKey {
  const lower = haystack.toLowerCase()
  const counts: Array<{ cat: CaseStudyCategoryKey; regex: RegExp }> = [
    { cat: 'power-platform', regex: /power\s*platform|power\s*apps|power\s*automate|dataverse|power\s*pages|canvas\s*app/g },
    { cat: 'ai', regex: /\bai\b|copilot|openai|llm|rag|agentic|chatbot|machine\s*learning|document\s*ai/g },
    { cat: 'data-analytics', regex: /power\s*bi|microsoft\s*fabric|synapse|databricks|tableau|ssrs|warehouse|lakehouse|analytics|etl/g },
    { cat: 'sharepoint', regex: /sharepoint|spfx|microsoft\s*365|m365|teams\s*app|intranet/g },
    { cat: 'mobile', regex: /\bmobile\s*app\b|react\s*native|ios|android|flutter/g },
    { cat: 'web', regex: /next\.?js|react|angular|\.net|web\s*app|portal|modernization|migration/g },
  ]
  let best: CaseStudyCategoryKey = 'power-platform'
  let bestScore = 0
  for (const item of counts) {
    const matches = lower.match(item.regex)?.length || 0
    if (matches > bestScore) {
      bestScore = matches
      best = item.cat
    }
  }
  return CASE_STUDY_CATEGORY_KEYS.includes(best) ? best : 'power-platform'
}

type LabelField =
  | 'title'
  | 'heroTitleHighlight'
  | 'slug'
  | 'category'
  | 'industry'
  | 'useCase'
  | 'projectType'
  | 'region'
  | 'engagementType'
  | 'client'
  | 'clientDetails'
  | 'servicesProvided'
  | 'excerpt'
  | 'technologies'
  | 'techStackSummary'
  | 'solutionSummary'
  | 'relatedServiceTitle'
  | 'relatedServiceUrl'
  | 'ctaHeadline'
  | 'ctaSubtext'
  | 'ctaButtonText'
  | 'metaTitle'
  | 'metaDescription'

const LABEL_MAP: Array<{ pattern: RegExp; field: LabelField }> = [
  { pattern: /^(?:case\s*study\s*)?(?:title|headline|project\s*title)\s*[:\-]\s*(.+)$/i, field: 'title' },
  { pattern: /^(?:hero\s*(?:title\s*)?(?:highlight|accent)|highlight\s*phrase)\s*[:\-]\s*(.+)$/i, field: 'heroTitleHighlight' },
  { pattern: /^(?:url\s*)?slug\s*[:\-]\s*(.+)$/i, field: 'slug' },
  { pattern: /^(?:service\s*)?category\s*[:\-]\s*(.+)$/i, field: 'category' },
  { pattern: /^industry(?:\s*sector)?\s*[:\-]\s*(.+)$/i, field: 'industry' },
  { pattern: /^use\s*case\s*[:\-]\s*(.+)$/i, field: 'useCase' },
  { pattern: /^project\s*type\s*[:\-]\s*(.+)$/i, field: 'projectType' },
  { pattern: /^(?:region|geography|location)\s*[:\-]\s*(.+)$/i, field: 'region' },
  { pattern: /^engagement(?:\s*model|\s*type)?\s*[:\-]\s*(.+)$/i, field: 'engagementType' },
  { pattern: /^client(?:\s*name|\s*organization)?\s*[:\-]\s*(.+)$/i, field: 'client' },
  { pattern: /^(?:client\s*(?:details|overview|background)|about\s*(?:the\s*)?client)\s*[:\-]\s*(.+)$/i, field: 'clientDetails' },
  { pattern: /^services?(?:\s*provided|\s*offered|\s*delivered)?\s*[:\-]\s*(.+)$/i, field: 'servicesProvided' },
  { pattern: /^(?:scope\s*of\s*services|key\s*services)\s*[:\-]\s*(.+)$/i, field: 'servicesProvided' },
  { pattern: /^(?:excerpt|executive\s*summary|overview\s*summary|summary)\s*[:\-]\s*(.+)$/i, field: 'excerpt' },
  { pattern: /^(?:technologies(?:\s*used)?|tech\s*stack|tools\s*(?:&|and)\s*technologies)\s*[:\-]\s*(.+)$/i, field: 'technologies' },
  { pattern: /^(?:tech(?:nology)?\s*stack\s*(?:summary|intro))\s*[:\-]\s*(.+)$/i, field: 'techStackSummary' },
  { pattern: /^solution\s*summary\s*[:\-]\s*(.+)$/i, field: 'solutionSummary' },
  { pattern: /^related\s*service(?:\s*title|\s*label)?\s*[:\-]\s*(.+)$/i, field: 'relatedServiceTitle' },
  { pattern: /^related\s*service\s*(?:url|link)\s*[:\-]\s*(.+)$/i, field: 'relatedServiceUrl' },
  { pattern: /^cta\s*(?:headline|heading|title)\s*[:\-]\s*(.+)$/i, field: 'ctaHeadline' },
  { pattern: /^cta\s*(?:subtext|description|copy)\s*[:\-]\s*(.+)$/i, field: 'ctaSubtext' },
  { pattern: /^cta\s*button(?:\s*text)?\s*[:\-]\s*(.+)$/i, field: 'ctaButtonText' },
  { pattern: /^(?:seo\s*)?meta\s*title\s*[:\-]\s*(.+)$/i, field: 'metaTitle' },
  { pattern: /^(?:seo\s*)?meta\s*description\s*[:\-]\s*(.+)$/i, field: 'metaDescription' },
]

function inferHeroHighlight(title: string): string | undefined {
  const prepMatch = title.match(/\b(?:for|to|with|using)\s+([A-Z][A-Za-z0-9&/\s]{4,36})$/)
  if (prepMatch) {
    const words = prepMatch[1].trim().split(/\s+/)
    if (words.length >= 2 && words.length <= 4) return prepMatch[1].trim()
  }
  const colonMatch = title.match(/:\s*(.{6,38})$/)
  if (colonMatch) return colonMatch[1].trim()
  return undefined
}

function inferIndustryFromCorpus(corpus: string): string {
  const lower = corpus.toLowerCase()
  const rules: Array<[string, RegExp]> = [
    ['Healthcare & Life Sciences', /\bhospital\b|\bhealthcare\b|\bpatient\b|\bclinic\b|\bmedical\b|\bpharma\b/],
    ['Manufacturing', /\bmanufacturing\b|\bfactory\b|\bplant\b|\baudio\s*equipment\b|\bwarehouse\b|\binventory\b|\bsupply\s*chain\b/],
    ['Banking & Financial Services', /\bbank\b|\bfinance\b|\bfintech\b|\binsurance\b|\bpayment\b|\blending\b|\btreasury\b/],
    ['Transportation & Logistics', /\blogistics\b|\btransportation\b|\bshipping\b|\bfleet\b|\bfreight\b|\bcarrier\b/],
    ['Retail & E-Commerce', /\bretail\b|\be-?commerce\b|\bstore\b|\bshopping\b|\bmerchandise\b/],
    ['Education & EdTech', /\beducation\b|\bschool\b|\buniversity\b|\bstudent\b|\bedtech\b/],
    ['Energy & Utilities', /\benergy\b|\butility\b|\boil\b|\bgas\b|\bsolar\b|\bpower\s*grid\b/],
    ['Telecommunications & Media', /\btelecom\b|\bmedia\b|\bbroadcast\b|\bolympics\b|\bevent\b/],
  ]
  for (const [label, regex] of rules) {
    if (regex.test(lower)) return label
  }
  return 'Enterprise Technology'
}

function inferRegionFromCorpus(corpus: string): string {
  const lower = corpus.toLowerCase()
  if (/\b(usa|united states|north america|canada)\b/.test(lower)) return 'North America'
  if (/\b(uk|united kingdom|europe|emea|lithuania|germany|france|italy)\b/.test(lower)) return 'Europe'
  if (/\b(australia|apac|singapore|india)\b/.test(lower)) return 'APAC'
  if (/\b(uae|dubai|saudi|middle east)\b/.test(lower)) return 'Middle East'
  return 'Global'
}

function inferMetadataByCategory(category: CaseStudyCategoryKey, techs: string[]): {
  projectType: string
  servicesProvided: string
  relatedServiceTitle: string
  relatedServiceUrl: string
  hubTitle: string
  inputs: string[]
  outputs: string[]
} {
  switch (category) {
    case 'data-analytics':
      return {
        projectType: 'Data Platform & BI Modernization',
        servicesProvided: 'Data Platform Migration, Microsoft Fabric Engineering, Cloud Lakehouse Architecture, Power BI Modernization',
        relatedServiceTitle: 'Microsoft Fabric Development Services',
        relatedServiceUrl: '/services/microsoft-fabric-development-services',
        hubTitle: 'Microsoft Fabric & Lakehouse Engine',
        inputs: ['Legacy Data Warehouses', 'Enterprise Operational Systems'],
        outputs: ['OneLake & Delta Architecture', 'Automated ETL Pipelines', 'Executive BI & Governance'],
      }
    case 'ai':
      return {
        projectType: 'AI Automation & Intelligent Workflows',
        servicesProvided: 'AI Agent Engineering, Copilot Integration, Workflow Automation, Enterprise Security',
        relatedServiceTitle: 'AI Copilot Development Services',
        relatedServiceUrl: '/services/ai-copilot-development',
        hubTitle: 'AI Orchestration & Automation Engine',
        inputs: ['Enterprise Content & APIs', 'Business Rules & Guardrails'],
        outputs: ['Automated AI Workflows', 'Real-Time Analytics', 'Auditable Governance'],
      }
    case 'sharepoint':
      return {
        projectType: 'SharePoint & Microsoft 365 Modernization',
        servicesProvided: 'SharePoint Development, SPFx Engineering, Microsoft 365 Integration, Governance Automation',
        relatedServiceTitle: 'SharePoint Development Services',
        relatedServiceUrl: '/services/offshore-sharepoint-development',
        hubTitle: 'Microsoft 365 & SharePoint Core',
        inputs: ['Team Sites & Document Libraries', 'Identity & Permissions'],
        outputs: ['SPFx Digital Workspace', 'Automated Compliance', 'Enterprise Search & Insights'],
      }
    case 'mobile':
      return {
        projectType: 'Enterprise Mobile Application',
        servicesProvided: 'Mobile App Engineering, API Integration, Real-Time Sync, QA Testing',
        relatedServiceTitle: 'Mobile App Development Services',
        relatedServiceUrl: '/services/offshore-mobile-app-development',
        hubTitle: 'Mobile Application Engine',
        inputs: ['Field & User Requests', 'Core ERP / Cloud APIs'],
        outputs: ['Cross-Platform Mobile App', 'Offline & Live Sync', 'Production Telemetry'],
      }
    case 'web':
      return {
        projectType: 'Cloud & Web Application Modernization',
        servicesProvided: 'Web Application Modernization, Full-Stack Engineering, API Architecture, Cloud Deployment',
        relatedServiceTitle: 'Application Modernization Services',
        relatedServiceUrl: '/services/legacy-application-modernization',
        hubTitle: 'Modern Web & API Platform',
        inputs: ['Legacy Portals & Databases', 'User & Role Workflows'],
        outputs: ['Scalable Web Platform', 'Automated CI/CD Delivery', 'High-Availability Cloud Hosting'],
      }
    default: {
      const hasPowerApps = techs.some((t) => /power\s*apps/i.test(t))
      return {
        projectType: 'Power Platform Business Application',
        servicesProvided: 'Power Apps Development, Power Automate Workflow Automation, Dataverse Architecture, ERP Integration',
        relatedServiceTitle: hasPowerApps ? 'Power Apps Development Services' : 'Power Platform Development Services',
        relatedServiceUrl: hasPowerApps ? '/services/power-apps-developers' : '/services/offshore-power-platform-development',
        hubTitle: 'Power Platform Automation Engine',
        inputs: ['Core Enterprise Systems', 'Operational Workflows & Rules'],
        outputs: ['Power Apps Interface', 'Power Automate Orchestration', 'Dataverse Governance'],
      }
    }
  }
}

type SectionKind =
  | 'overview'
  | 'client'
  | 'highlights'
  | 'challenge'
  | 'solution'
  | 'architecture'
  | 'outcome'
  | 'techStack'
  | 'faqs'
  | 'seo'
  | 'other'

function classifyHeading(heading: string): SectionKind | null {
  const h = heading.toLowerCase().replace(/[^a-z0-9\s&/]/g, '').trim()
  if (/^(client\s*overview|about\s*(the\s*)?client|client\s*background)/.test(h)) return 'client'
  if (/^(key\s*highlights|hero\s*highlights|project\s*highlights)/.test(h)) return 'highlights'
  if (/^(the\s*)?(challenge|problem\s*statement|business\s*challenge|pain\s*points|current\s*challenges?|why\s*migrate)/.test(h)) return 'challenge'
  if (/^(solution\s*architecture|system\s*architecture|architecture(?:\s*overview)?|data\s*flow)/.test(h)) return 'architecture'
  if (/^(the\s*)?(solution|our\s*approach|approach|implementation(?:\s*approach|\s*solution)?|proposed\s*solution|what\s*we\s*built|how\s*softree)/.test(h)) return 'solution'
  if (/^(the\s*)?(outcome|results?|business\s*impact|impact|benefits|outcomes|key\s*benefits)/.test(h)) return 'outcome'
  if (/^(tech(?:nology)?\s*stack|technologies(?:\s*used)?|tools\s*(?:&|and)\s*technologies|platforms?\s*(?:&|and)\s*tools)/.test(h)) return 'techStack'
  if (/^(faqs?|frequently\s*asked\s*questions|questions\s*(?:&|and)\s*answers|q\s*&\s*a)/.test(h)) return 'faqs'
  if (/^(seo|meta\s*data|metadata)/.test(h)) return 'seo'
  if (/^(overview|introduction|executive\s*summary|summary)/.test(h)) return 'overview'
  return null
}

function splitCardsFromLines(lines: string[], maxCards: number): ExtractedCaseStudyCard[] {
  const cards: ExtractedCaseStudyCard[] = []
  for (const line of lines) {
    const cleaned = line.replace(/^[\d]+[.)]\s*|^[-•*]\s*/, '').trim()
    const match = cleaned.match(/^([^:—\-]{3,56}?)\s*(?::|—|\s+-\s+)\s*(.+)$/)
    if (match) {
      cards.push({
        _key: makeKey('card'),
        title: match[1].trim(),
        description: match[2].trim(),
      })
    } else if (cleaned.length > 18) {
      const words = cleaned.split(/\s+/)
      const shortTitle = words.slice(0, Math.min(4, words.length)).join(' ').replace(/[,.;:]+$/, '')
      cards.push({
        _key: makeKey('card'),
        title: shortTitle,
        description: cleaned,
      })
    }
    if (cards.length >= maxCards) break
  }
  return cards
}

function looksLikeProseSentence(txt: string): boolean {
  const words = txt.split(/\s+/).filter(Boolean)
  if (words.length >= 6) return true
  if (/[.!?]$/.test(txt) && words.length >= 3) return true
  if (/^(and|or|the|to|for|with|across|into|using|this|that)\b/i.test(txt)) return true
  if (/\b(solution|workflow|process|tracking|extraction|migration|platform)\b$/i.test(txt) && /^[a-z]/.test(txt)) return true
  return false
}

const KNOWN_TECH_DICTIONARY: Array<[string, RegExp]> = [
  ['Microsoft Fabric', /\bmicrosoft\s+fabric\b/i],
  ['Azure Data Factory', /\bazure\s+data\s+factory\b|\badf\b/i],
  ['Azure Synapse Analytics', /\bazure\s+synapse\b|\bsynapse\s+analytics\b/i],
  ['Azure SQL Database', /\bazure\s+sql\b/i],
  ['Azure Data Lake Storage', /\bazure\s+data\s+lake\b|\badls\b/i],
  ['Azure Databricks', /\b(?:azure\s+)?databricks\b/i],
  ['Microsoft Purview', /\b(?:microsoft\s+)?purview\b/i],
  ['Power BI', /\bpower\s*bi\b/i],
  ['Power Apps', /\bpower\s*apps\b/i],
  ['Power Automate', /\bpower\s*automate\b/i],
  ['Microsoft Dataverse', /\bdataverse\b/i],
  ['Power Pages', /\bpower\s*pages\b/i],
  ['Dynamics 365', /\bdynamics\s*365\b|\bd365\b/i],
  ['SharePoint', /\bsharepoint\b/i],
  ['SPFx', /\bspfx\b|\bsharepoint\s+framework\b/i],
  ['Microsoft 365', /\bmicrosoft\s*365\b|\bm365\b/i],
  ['Azure OpenAI', /\bazure\s+openai\b|\bopenai\b/i],
  ['Microsoft Copilot', /\bcopilot(?:\s+studio)?\b/i],
  ['Azure DevOps', /\bazure\s+devops\b/i],
  ['Azure Functions', /\bazure\s+functions\b/i],
  ['Azure Logic Apps', /\blogic\s+apps\b/i],
  ['Azure Key Vault', /\bkey\s+vault\b/i],
  ['Delta Lake', /\bdelta\s+lake\b/i],
  ['OneLake', /\bonelake\b/i],
  ['Apache Spark', /\b(?:apache\s+)?spark\b|\bpyspark\b/i],
  ['SQL Server', /\bsql\s+server\b|\bt-sql\b/i],
  ['Snowflake', /\bsnowflake\b/i],
  ['Python', /\bpython\b/i],
  ['TypeScript', /\btypescript\b/i],
  ['React', /\breact(?:\.js)?\b/i],
  ['Next.js', /\bnext\.?js\b/i],
  ['Node.js', /\bnode\.?js\b/i],
  ['.NET', /\.net\b/i],
  ['Playwright', /\bplaywright\b/i],
  ['REST APIs', /\brest\s+apis?\b|\bhttp\s+connectors?\b/i],
]

function detectKnownTechnologies(text: string): string[] {
  const detected: string[] = []
  for (const [label, pattern] of KNOWN_TECH_DICTIONARY) {
    if (pattern.test(text)) detected.push(label)
  }
  return detected
}

function parseTechEntries(lines: string[]): { names: string[]; items: ExtractedTechItem[]; summary?: string } {
  const names: string[] = []
  const items: ExtractedTechItem[] = []
  let summary: string | undefined
  const seen = new Set<string>()

  const addTech = (rawName: string, role?: string) => {
    const clean = rawName.replace(/^[-•*\d.)]+\s*/, '').replace(/[.,;:]+$/, '').trim()
    if (!clean || clean.length < 2 || clean.length > 48) return
    if (looksLikeProseSentence(clean) && detectKnownTechnologies(clean).length === 0) return
    const norm = clean.toLowerCase()
    if (!seen.has(norm)) {
      seen.add(norm)
      names.push(clean)
      items.push({ _key: makeKey('tech'), name: clean, ...(role ? { role } : {}) })
    }
  }

  for (const line of lines) {
    const trimmed = line.replace(/^[-•*]\s*|^\d+[.)]\s*/, '').trim()
    if (!trimmed) continue

    const pairMatch = trimmed.match(/^([^:—\-|]{2,48}?)\s*(?::|—|\s+-\s+|\|)\s*(.+)$/)
    if (pairMatch) {
      const left = pairMatch[1].trim()
      const right = pairMatch[2].trim()
      const leftTechs = detectKnownTechnologies(left)
      if (!looksLikeProseSentence(left) || leftTechs.length > 0) {
        addTech(left, right)
        for (const t of detectKnownTechnologies(right)) addTech(t)
        continue
      }
    }

    if (looksLikeProseSentence(trimmed) && !trimmed.includes('|')) {
      if (!summary && trimmed.length > 40) summary = trimmed
      for (const known of detectKnownTechnologies(trimmed)) {
        addTech(known)
      }
      continue
    }

    const parts = trimmed.split(/[,|•;&/]/).map((s) => s.trim()).filter(Boolean)
    for (const part of parts) {
      addTech(part)
    }
  }

  return {
    names: names.slice(0, 14),
    items: items.slice(0, 12),
    summary,
  }
}

export function extractCaseStudyFromBlocks(
  rawBlocks: ImportedPortableTextNode[],
  uploadedImages?: Map<string, UploadedDocxImageRef>,
): ExtractedCaseStudyData {
  const extracted: ExtractedCaseStudyData = {}
  const sections: Record<SectionKind, ImportedPortableTextNode[]> = {
    overview: [],
    client: [],
    highlights: [],
    challenge: [],
    solution: [],
    architecture: [],
    outcome: [],
    techStack: [],
    faqs: [],
    seo: [],
    other: [],
  }

  let currentSection: SectionKind = 'overview'
  const allPlainLines: string[] = []

  for (const block of rawBlocks) {
    if (block._type === 'contentTable') {
      for (const row of block.rows || []) {
        const cells = (row.cells || []).map((c) => c.replace(/\s+/g, ' ').trim()).filter(Boolean)
        if (cells.length === 0) continue
        if (cells.length >= 2) {
          const joinedPair = `${cells[0]}: ${cells.slice(1).join(' | ')}`
          let matchedRowLabel = false
          for (const { pattern, field } of LABEL_MAP) {
            const m = joinedPair.match(pattern)
            if (m && m[1]) {
              const val = m[1].trim()
              if (field === 'technologies') {
                const parsed = parseTechEntries([val])
                if (parsed.names.length > 0) {
                  extracted.technologies = [...(extracted.technologies || []), ...parsed.names]
                  extracted.techStackItems = [...(extracted.techStackItems || []), ...parsed.items]
                }
              } else if (field === 'category') {
                extracted.category = inferCaseStudyCategory(val)
              } else if (field === 'slug') {
                extracted.slug = slugifyTitle(val)
              } else {
                extracted[field] = val
              }
              matchedRowLabel = true
              break
            }
          }
          if (!matchedRowLabel && currentSection === 'techStack') {
            sections.techStack.push(makeTextBlock(`${cells[0]} | ${cells.slice(1).join(' ')}`))
          } else if (!matchedRowLabel) {
            allPlainLines.push(cells.join(' — '))
          }
        } else {
          allPlainLines.push(cells[0])
        }
      }
      continue
    }

    if (block._type !== 'block') {
      continue
    }
    const text = blockPlainText(block)
    if (!text) continue

    const isHeading = block.style === 'h2' || block.style === 'h3' || block.style === 'h4'
    const cleanHeadingCandidate = text.replace(/[:\-–—]+$/, '').trim()

    if (isHeading && !extracted.title && text.length >= 8 && text.length <= 125 && !classifyHeading(cleanHeadingCandidate)) {
      extracted.title = text
      continue
    }

    let matchedLabel = false
    for (const { pattern, field } of LABEL_MAP) {
      const m = text.match(pattern)
      if (m && m[1]) {
        const val = m[1].trim()
        if (field === 'technologies') {
          const parsed = parseTechEntries([val])
          if (parsed.names.length > 0) {
            extracted.technologies = [...(extracted.technologies || []), ...parsed.names]
            extracted.techStackItems = [...(extracted.techStackItems || []), ...parsed.items]
          }
        } else if (field === 'category') {
          extracted.category = inferCaseStudyCategory(val)
        } else if (field === 'slug') {
          extracted.slug = slugifyTitle(val)
        } else {
          extracted[field] = val
        }
        matchedLabel = true
        break
      }
    }
    if (matchedLabel) {
      allPlainLines.push(text)
      continue
    }

    if (isHeading || (text.length <= 55 && classifyHeading(cleanHeadingCandidate))) {
      const nextSec = classifyHeading(cleanHeadingCandidate)
      if (nextSec) {
        currentSection = nextSec
        continue
      }
    }

    allPlainLines.push(text)
    sections[currentSection].push(block)
  }

  // Fallback title from first concise line if no heading matched
  if (!extracted.title) {
    const firstLine = allPlainLines.find((l) => l.length >= 12 && l.length <= 120)
    if (firstLine) extracted.title = firstLine
  }

  if (extracted.title && !extracted.slug) {
    extracted.slug = slugifyTitle(extracted.title)
  }

  // Excerpt & Client Overview fallback
  const overviewTexts = sections.overview.map(blockPlainText).filter(Boolean)
  if (!extracted.excerpt && overviewTexts.length > 0) {
    extracted.excerpt = overviewTexts[0].slice(0, 295)
  }
  const clientTexts = sections.client.map(blockPlainText).filter(Boolean)
  if (!extracted.clientDetails && clientTexts.length > 0) {
    extracted.clientDetails = clientTexts.join(' ').slice(0, 600)
  } else if (!extracted.clientDetails && overviewTexts.length > 1) {
    extracted.clientDetails = overviewTexts.slice(1).join(' ').slice(0, 600)
  }

  // Challenge
  if (sections.challenge.length > 0) {
    extracted.challengeContent = sections.challenge.filter((b): b is PortableTextBlock => b._type === 'block')
    const bulletLines = extracted.challengeContent
      .filter((b) => Boolean(b.listItem) || blockPlainText(b).includes(':'))
      .map(blockPlainText)
    const cards = splitCardsFromLines(bulletLines, 4)
    if (cards.length > 0) extracted.challengeCards = cards
  } else if (overviewTexts.length > 2) {
    const mid = Math.ceil(overviewTexts.length / 2)
    extracted.challengeContent = overviewTexts.slice(1, mid).map((t) => makeTextBlock(t))
  }

  // Solution / Approach
  if (sections.solution.length > 0) {
    extracted.approachContent = sections.solution.filter((b): b is PortableTextBlock => b._type === 'block')
    const normals = extracted.approachContent.filter((b) => b.style === 'normal' && !b.listItem).map(blockPlainText)
    if (!extracted.solutionSummary && normals.length > 0) {
      extracted.solutionSummary = normals[0]
    }
    const bullets = extracted.approachContent.filter((b) => Boolean(b.listItem)).map(blockPlainText)
    if (bullets.length > 0) {
      extracted.solutionFeatures = bullets.slice(0, 8)
    }
  } else if (overviewTexts.length > 2) {
    const mid = Math.ceil(overviewTexts.length / 2)
    extracted.approachContent = overviewTexts.slice(mid).map((t) => makeTextBlock(t))
    if (!extracted.solutionSummary && overviewTexts[mid]) {
      extracted.solutionSummary = overviewTexts[mid]
    }
  }

  // Outcome
  if (sections.outcome.length > 0) {
    extracted.outcomeContent = sections.outcome.filter((b): b is PortableTextBlock => b._type === 'block')
  }

  // Key Highlights
  if (sections.highlights.length > 0) {
    const hiCards = splitCardsFromLines(sections.highlights.map(blockPlainText), 3)
    if (hiCards.length > 0) {
      extracted.highlights = hiCards.map((c) => ({
        _key: makeKey('hl'),
        value: c.title,
        label: c.description,
      }))
    }
  }

  // Solution Architecture
  if (sections.architecture.length > 0) {
    const archLines = sections.architecture.map(blockPlainText).filter(Boolean)
    const inputs: Array<{ _key: string; title: string; subtitle?: string }> = []
    const outputs: Array<{ _key: string; title: string; subtitle?: string }> = []
    const hubSteps: string[] = []
    let hubTitle: string | undefined

    for (const line of archLines) {
      const mIn = line.match(/^inputs?\s*[:\-]\s*(.+)$/i)
      const mHub = line.match(/^hub(?:\s*title)?\s*[:\-]\s*(.+)$/i)
      const mOut = line.match(/^outputs?\s*[:\-]\s*(.+)$/i)
      if (mIn) {
        mIn[1].split(/[,;|]/).map((s) => s.trim()).filter(Boolean).slice(0, 3).forEach((part) => {
          inputs.push({ _key: makeKey('in'), title: part })
        })
      } else if (mHub) {
        hubTitle = mHub[1].trim()
      } else if (mOut) {
        mOut[1].split(/[,;|]/).map((s) => s.trim()).filter(Boolean).slice(0, 3).forEach((part) => {
          outputs.push({ _key: makeKey('out'), title: part })
        })
      } else if (hubSteps.length < 4 && line.length <= 70) {
        hubSteps.push(line.replace(/^[-•*\d.)]+\s*/, '').trim())
      }
    }

    if (inputs.length > 0 || hubTitle || hubSteps.length > 0 || outputs.length > 0) {
      extracted.architectureDiagram = {
        ...(inputs.length > 0 ? { inputs } : {}),
        ...(hubTitle ? { hubTitle } : {}),
        ...(hubSteps.length > 0 ? { hubSteps } : {}),
        ...(outputs.length > 0 ? { outputs } : {}),
      }
    }
  }

  // Tech Stack section + full-corpus fallback detection
  if (sections.techStack.length > 0) {
    const parsed = parseTechEntries(sections.techStack.map(blockPlainText))
    if (parsed.names.length > 0) {
      extracted.technologies = Array.from(new Set([...(extracted.technologies || []), ...parsed.names]))
      extracted.techStackItems = parsed.items
    }
    if (parsed.summary && !extracted.techStackSummary) {
      extracted.techStackSummary = parsed.summary
    }
  }

  // Fallback: detect well-known technologies from the full document text when Tech Stack is still empty
  const fullTextCorpus = [extracted.title, ...allPlainLines].filter(Boolean).join('\n')
  if (!extracted.technologies || extracted.technologies.length === 0) {
    const inferredTechs = detectKnownTechnologies(fullTextCorpus)
    if (inferredTechs.length > 0) {
      extracted.technologies = inferredTechs.slice(0, 10)
    }
  }

  // FAQs
  if (sections.faqs.length > 0) {
    const faqRawText = sections.faqs.map(blockPlainText).join('\n')
    const parsedFaqs = parseBulkFaqsText(faqRawText)
    if (parsedFaqs.length > 0) {
      extracted.faqs = parsedFaqs
    }
  }

  // Infer category if omitted
  const fullCorpus = [extracted.title, extracted.industry, extracted.useCase, ...(extracted.technologies || []), ...allPlainLines.slice(0, 12)]
    .filter(Boolean)
    .join(' ')
  const resolvedCategory = extracted.category || inferCaseStudyCategory(fullCorpus)
  extracted.category = resolvedCategory

  // Smart fallback population so every visible Studio field extracts cleanly
  const catDefaults = inferMetadataByCategory(resolvedCategory, extracted.technologies || [])

  if (!extracted.heroTitleHighlight && extracted.title) {
    extracted.heroTitleHighlight = inferHeroHighlight(extracted.title)
  }
  if (!extracted.industry) {
    extracted.industry = inferIndustryFromCorpus(fullTextCorpus)
  }
  if (!extracted.region) {
    extracted.region = inferRegionFromCorpus(fullTextCorpus)
  }
  if (!extracted.projectType) {
    extracted.projectType = catDefaults.projectType
  }
  if (!extracted.engagementType) {
    extracted.engagementType = 'Solution Design & Implementation'
  }
  if (!extracted.servicesProvided) {
    extracted.servicesProvided = catDefaults.servicesProvided
  }
  if (!extracted.relatedServiceTitle) {
    extracted.relatedServiceTitle = catDefaults.relatedServiceTitle
  }
  if (!extracted.relatedServiceUrl) {
    extracted.relatedServiceUrl = catDefaults.relatedServiceUrl
  }

  // Fallback Challenge cards from challenge sentences if bullets were absent
  if (extracted.challengeContent?.length && (!extracted.challengeCards || extracted.challengeCards.length === 0)) {
    const plainChallengeLines = extracted.challengeContent
      .map(blockPlainText)
      .flatMap((t) => t.split(/(?<=[.!?])\s+/))
      .map((s) => s.trim())
      .filter((s) => s.length >= 24)
    const fallbackCards = splitCardsFromLines(plainChallengeLines, 4)
    if (fallbackCards.length > 0) extracted.challengeCards = fallbackCards
  }

  // Fallback Architecture Diagram when omitted so Solution Architecture populates richly
  if (!extracted.architectureDiagram) {
    const hubStepsFromSolution = (extracted.solutionFeatures || [])
      .slice(0, 4)
      .map((f) => f.split(/\s+/).slice(0, 5).join(' ').replace(/[,.;:]+$/, ''))
    extracted.architectureDiagram = {
      inputs: catDefaults.inputs.map((title) => ({ _key: makeKey('in'), title })),
      hubTitle: catDefaults.hubTitle,
      hubSteps:
        hubStepsFromSolution.length > 0
          ? hubStepsFromSolution
          : (extracted.technologies || []).slice(0, 4),
      outputs: catDefaults.outputs.map((title) => ({ _key: makeKey('out'), title })),
    }
  }

  // Fallback Hero Highlights (max 3) from outcome KPI percentages or solution bullets
  if (!extracted.highlights || extracted.highlights.length === 0) {
    const metricLines = allPlainLines
      .filter((l) => /\b\d+(?:\.\d+)?%|\b\d+\s*[xX]\b|\bzero\s+downtime\b|\breal-time\b|\b100%\b/i.test(l))
      .slice(0, 3)
    const kpiCards = splitCardsFromLines(metricLines, 3)
    if (kpiCards.length > 0) {
      extracted.highlights = kpiCards.map((c) => ({
        _key: makeKey('hl'),
        value: c.title,
        label: c.description.slice(0, 70),
      }))
    }
  }

  // CTA defaults
  if (!extracted.ctaHeadline && extracted.title) {
    extracted.ctaHeadline = `Ready to scale your ${resolvedCategory === 'data-analytics' ? 'data & analytics' : resolvedCategory.replace('-', ' ')} transformation?`
  }
  if (!extracted.ctaSubtext) {
    extracted.ctaSubtext = `Partner with Softree Technology to architect, build, and scale enterprise ${catDefaults.projectType.toLowerCase()} solutions.`
  }
  if (!extracted.ctaButtonText) {
    extracted.ctaButtonText = 'Schedule a Consultation'
  }

  // SEO defaults
  if (!extracted.metaTitle && extracted.title) {
    extracted.metaTitle = extracted.title.slice(0, 60)
  }
  if (!extracted.metaDescription && extracted.excerpt) {
    extracted.metaDescription = extracted.excerpt.slice(0, 160)
  }

  // Images from .docx
  if (uploadedImages && uploadedImages.size > 0) {
    const refs = Array.from(uploadedImages.values()).filter((r) => Boolean(r.assetRef))
    if (refs.length > 0) {
      const first = refs[0]
      const { crop, hotspot } = computeSixteenByNineCrop(first.width, first.height)
      extracted.mainImage = {
        _type: 'image',
        asset: { _type: 'reference', _ref: first.assetRef },
        alt: first.alt || extracted.title || 'Case study hero visual',
        ...(crop ? { crop } : {}),
        hotspot,
      }
      if (refs.length > 1) {
        extracted.gallery = refs.slice(1, 7).map((img, i) => {
          const dimCrop = computeSixteenByNineCrop(img.width, img.height)
          return {
            _type: 'image' as const,
            _key: makeKey('gal'),
            asset: { _type: 'reference' as const, _ref: img.assetRef },
            alt: img.alt || `${extracted.title || 'Solution'} Visual ${i + 1}`,
            ...(dimCrop.crop ? { crop: dimCrop.crop } : {}),
            hotspot: dimCrop.hotspot,
          }
        })
      }
    }
  }

  return extracted
}

export function extractCaseStudyFromHtmlAndImages(
  html: string,
  uploadedImages: Map<string, UploadedDocxImageRef>,
): ExtractedCaseStudyData {
  const blocks = htmlToPortableTextBlocks(html, uploadedImages)
  return extractCaseStudyFromBlocks(blocks, uploadedImages)
}

export function extractCaseStudyFromPlainText(rawText: string): ExtractedCaseStudyData {
  const lines = rawText
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean)

  const blocks: PortableTextBlock[] = lines.map((line, index) => {
    const noPrefix = line.replace(/[:\-–—]+$/, '').trim()
    const isSecHeading = Boolean(classifyHeading(noPrefix)) && line.length <= 55
    const isFirstTitle = index === 0 && line.length >= 10 && line.length <= 120 && !line.includes(':')
    const isBullet = /^[-•*]\s+/.test(line)
    const isNum = /^\d+[.)]\s+/.test(line)

    if (isSecHeading || isFirstTitle) {
      return makeTextBlock(line, 'h2')
    }
    if (isBullet) {
      return makeTextBlock(line.replace(/^[-•*]\s+/, ''), 'normal', 'bullet')
    }
    if (isNum) {
      return makeTextBlock(line.replace(/^\d+[.)]\s+/, ''), 'normal', 'number')
    }
    return makeTextBlock(line, 'normal')
  })

  return extractCaseStudyFromBlocks(blocks)
}
