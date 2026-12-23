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

function compactArchLabel(raw: string, maxWords = 4): string {
  const cleaned = raw
    .replace(/^[-•*\d.)]+\s*/, '')
    .replace(/[:.;]+$/, '')
    .trim()
  if (!cleaned) return ''

  // If formatted as "Label: Description", keep only the concise label cleanly
  const sep = cleaned.match(/^([^:—\-]{3,42}?)\s*(?::|—|\s+-\s+)\s*(.+)$/)
  if (sep && sep[1]) {
    return sep[1].trim()
  }

  const words = cleaned.split(/\s+/).filter(Boolean)
  const sliced = words.length <= maxWords ? words : words.slice(0, maxWords)
  while (
    sliced.length > 2 &&
    /^(and|or|to|for|with|in|of|the|a|an|as|on|by)$/i.test(sliced[sliced.length - 1])
  ) {
    sliced.pop()
  }
  return sliced.join(' ').replace(/[,.;:]+$/, '')
}

function isGenericHubTitle(title?: string): boolean {
  const t = (title || '').trim().toLowerCase()
  return !t || t === 'softree solution engine' || t === 'enterprise automation engine' || /automation engine$/.test(t)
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
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  const featuresAsSteps = (input.solutionFeatures || [])
    .map((f) => compactArchLabel(f, 4))
    .filter((s) => s.length >= 4)
    .slice(0, 4)

  const approachAsSteps = (input.approachSteps || [])
    .map((s) => compactArchLabel(s, 4))
    .filter((s) => s.length >= 4)
    .slice(0, 4)

  const highlightOutputs: DynamicArchNode[] = (input.highlights || [])
    .filter((h) => h?.value && h.value !== '-' && h.value !== '—')
    .slice(0, 2)
    .map((h) => ({
      title: compactArchLabel(h.label || h.description || h.value || '', 4),
      subtitle: h.value ? `Target KPI: ${h.value}` : undefined,
    }))
    .filter((o) => Boolean(o.title))

  let defaults: Omit<DynamicArchitectureDiagram, 'diagramImageUrl' | 'diagramImageAlt'>

  if (/fabric|onelake|lakehouse|synapse|databricks|data\s+factory|sql\s+server|teradata|snowflake/.test(corpus)) {
    const sourceLabel = /sql\s+server/i.test(corpus)
      ? 'SQL Server & Legacy DBs'
      : /synapse/i.test(corpus)
        ? 'Azure Synapse Workloads'
        : /azure\s+data\s+factory|\badf\b/i.test(corpus)
          ? 'Azure Data Factory ETL'
          : /databricks/i.test(corpus)
            ? 'Databricks & Delta Jobs'
            : 'Enterprise Source Systems'

    defaults = {
      inputs: [
        { title: sourceLabel, subtitle: 'Structured & transactional feeds' },
        { title: 'Operational & Cloud Apps', subtitle: 'ERP, CRM & streaming APIs' },
        { title: 'Governance & Security', subtitle: 'RBAC & schema contracts' },
      ],
      hubTitle: /fabric|onelake/i.test(corpus)
        ? 'Microsoft Fabric & OneLake Core'
        : /databricks/i.test(corpus)
          ? 'Databricks Delta Lakehouse Hub'
          : 'Cloud Data Lakehouse Engine',
      hubSteps: [
        'Automated Ingestion Pipelines',
        'Bronze-Silver-Gold Medallion',
        'Unified Delta & OneLake',
        'Governed Data Quality Checks',
      ],
      outputs: [
        {
          title: /power\s*bi/i.test(corpus) ? 'DirectLake Power BI' : 'Executive Analytics',
          subtitle: 'Real-time self-service KPIs',
        },
        highlightOutputs[0] || { title: 'Automated ETL Pipelines', subtitle: 'Scheduled & event-driven sync' },
        highlightOutputs[1] || { title: 'Purview Data Governance', subtitle: 'Lineage & compliance control' },
      ],
    }
  } else if (/tableau/i.test(corpus) && /tableau\s+cloud/i.test(corpus) && !/power\s*bi/i.test(corpus)) {
    defaults = {
      inputs: [
        { title: 'On-Premises Tableau Server', subtitle: 'Sites, workbooks & schedules' },
        { title: 'Users, Groups & Rules', subtitle: 'Permissions & governance' },
      ],
      hubTitle: 'Tableau Cloud Migration Hub',
      hubSteps: [
        'Site & Content Inventory',
        'Migration SDK Automation',
        'Tableau Bridge Sync',
        'Validation & Cutover',
      ],
      outputs: [
        { title: 'Tableau Cloud Workspaces', subtitle: 'Governed cloud analytics' },
        highlightOutputs[0] || { title: 'Tableau Bridge Refresh', subtitle: 'Hybrid data connectivity' },
        highlightOutputs[1] || { title: 'Verified Cloud Cutover', subtitle: 'Permissions & parity intact' },
      ],
    }
  } else if (/power\s*bi|tableau|ssrs|cognos|qlik|crystal\s+reports/.test(corpus)) {
    const legacyBi = /tableau/i.test(corpus)
      ? 'Tableau Workbooks'
      : /ssrs/i.test(corpus)
        ? 'Legacy SSRS Reports'
        : /cognos/i.test(corpus)
          ? 'IBM Cognos Models'
          : 'Scattered Data & Sheets'

    defaults = {
      inputs: [
        { title: legacyBi, subtitle: 'Existing logic & calculations' },
        { title: 'Cloud & ERP Warehouses', subtitle: 'Unified source tables' },
      ],
      hubTitle: 'Power BI Semantic & DAX Hub',
      hubSteps: [
        'Star-Schema Modeling',
        'Optimized DAX Measures',
        'Row-Level Security Rules',
        'Incremental Data Refresh',
      ],
      outputs: [
        { title: 'Executive BI Dashboards', subtitle: 'Interactive drill-through views' },
        highlightOutputs[0] || { title: 'Paginated & Mobile Reports', subtitle: 'Scheduled stakeholder delivery' },
        highlightOutputs[1] || { title: 'Single Source of Truth', subtitle: 'Certified KPI definitions' },
      ],
    }
  } else if (/power\s*apps|power\s*automate|power\s*platform|dataverse|dynamics\s*365|barcode/.test(corpus)) {
    const primaryApp = /barcode/i.test(corpus) ? 'Mobile Barcode Scanner' : 'Canvas & Mobile Apps'
    defaults = {
      inputs: [
        { title: primaryApp, subtitle: 'Field & frontline capture' },
        {
          title: /dynamics\s*365|d365|f&o/i.test(corpus) ? 'Dynamics 365 ERP' : 'Core Enterprise Systems',
          subtitle: 'Master records & APIs',
        },
      ],
      hubTitle: 'Power Platform & Dataverse Hub',
      hubSteps: [
        'Power Apps Responsive UI',
        'Power Automate Cloud Flows',
        'Dataverse Relational Store',
        'Real-Time API Connectors',
      ],
      outputs: [
        highlightOutputs[0] || { title: 'Automated Operations', subtitle: 'Eliminated manual transfers' },
        { title: 'Instant Audit Traceability', subtitle: 'Live stock & activity logs' },
        highlightOutputs[1] || { title: 'Enterprise DLP Governance', subtitle: 'Role-based security & compliance' },
      ],
    }
  } else if (/\bai\b|copilot|openai|agent|rag|chatbot|foundry|langchain|langgraph|document\s+ai/.test(corpus)) {
    defaults = {
      inputs: [
        { title: 'Enterprise Knowledge Base', subtitle: 'Docs, PDFs & SharePoint' },
        { title: 'Business APIs & Systems', subtitle: 'CRM, ERP & ticketing tools' },
        { title: 'Guardrails & Identity', subtitle: 'Entra ID & content filters' },
      ],
      hubTitle: /copilot/i.test(corpus)
        ? 'Microsoft Copilot & Agent Hub'
        : /rag/i.test(corpus)
          ? 'Enterprise RAG & LLM Engine'
          : 'Intelligent AI Orchestration Hub',
      hubSteps: [
        'Vector Indexing & Retrieval',
        'Context-Grounded Reasoning',
        'Tool & API Execution',
        'Human-in-the-Loop Audit',
      ],
      outputs: [
        highlightOutputs[0] || { title: 'Citation-Backed Answers', subtitle: 'Verified enterprise responses' },
        { title: 'Automated Case Workflows', subtitle: 'Accelerated team throughput' },
        highlightOutputs[1] || { title: 'Telemetry & Evaluations', subtitle: 'Latency & accuracy tracking' },
      ],
    }
  } else if (/sharepoint|spfx|microsoft\s*365|\bm365\b/.test(corpus)) {
    defaults = {
      inputs: [
        { title: 'M365 Sites & Libraries', subtitle: 'Department workspaces' },
        { title: 'Microsoft Entra ID', subtitle: 'Roles & retention policies' },
      ],
      hubTitle: 'SharePoint & SPFx Digital Hub',
      hubSteps: [
        'Custom SPFx React Web Parts',
        'Power Automate Approvals',
        'Metadata & Search Schema',
        'Governed Permission Model',
      ],
      outputs: [
        { title: 'Modern Intranet Portal', subtitle: 'Personalized team experience' },
        highlightOutputs[0] || { title: 'Compliant Document Control', subtitle: 'Versioned workflows' },
        highlightOutputs[1] || { title: 'Unified Enterprise Search', subtitle: 'Faster knowledge discovery' },
      ],
    }
  } else {
    const stackLabel = techs.slice(0, 2).join(' & ') || input.projectType || 'Cloud-Native'
    defaults = {
      inputs: [
        { title: 'Legacy Portals & Data', subtitle: 'Operational records & APIs' },
        { title: 'User & Partner Workflows', subtitle: 'Role-based business rules' },
      ],
      hubTitle: `${stackLabel} Platform Core`,
      hubSteps: [
        'Modular Service Layer',
        'Secure REST Integration',
        'Automated CI/CD Pipelines',
        'Observability & QA Gates',
      ],
      outputs: [
        highlightOutputs[0] || { title: 'High-Availability Platform', subtitle: 'Resilient cloud runtime' },
        { title: 'Streamlined Workflows', subtitle: 'Reduced manual effort' },
        highlightOutputs[1] || { title: 'Executive Visibility', subtitle: 'Real-time audit & KPIs' },
      ],
    }
  }

  const resolvedInputs =
    existing?.inputs && existing.inputs.length > 0 ? existing.inputs : defaults.inputs
  const resolvedHubTitle =
    existing?.hubTitle && !isGenericHubTitle(existing.hubTitle)
      ? existing.hubTitle
      : defaults.hubTitle
  const chosenSteps =
    existing?.hubSteps && existing.hubSteps.length > 0
      ? existing.hubSteps.map((s) => compactArchLabel(s, 4)).filter(Boolean)
      : featuresAsSteps.length >= 2
        ? featuresAsSteps
        : approachAsSteps.length >= 2
          ? approachAsSteps
          : defaults.hubSteps

  const mergedSteps = [...chosenSteps]
  for (const fallbackStep of defaults.hubSteps) {
    if (mergedSteps.length >= 4) break
    if (!mergedSteps.some((s) => s.toLowerCase() === fallbackStep.toLowerCase())) {
      mergedSteps.push(fallbackStep)
    }
  }
  const resolvedHubSteps = mergedSteps.slice(0, 4)
  const resolvedOutputs =
    existing?.outputs && existing.outputs.length > 0 ? existing.outputs : defaults.outputs

  return {
    inputs: resolvedInputs.slice(0, 3),
    hubTitle: resolvedHubTitle,
    hubSteps: resolvedHubSteps.slice(0, 4),
    outputs: resolvedOutputs.slice(0, 3),
  }
}
