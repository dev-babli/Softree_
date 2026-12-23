export type ServiceCatalogKind = 'pillar' | 'subservice'

export type ServiceDomainKey =
  | 'fabric-data'
  | 'bi-analytics'
  | 'ai-agents'
  | 'power-platform'
  | 'sharepoint-m365'
  | 'app-modernization'

export type ResolvedServiceMatch = {
  title: string
  subtitle: string
  url: string
}

export type DynamicRelatedServicesInput = {
  title?: string
  category?: string
  focusKeyword?: string
  keywords?: string[]
  technologies?: string[]
  summary?: string
  bodyText?: string
}

export type DynamicRelatedServicesResult = {
  /** Single highest-relevance match (prefers exact migration/sub-service when strongly matched). */
  bestMatch: ResolvedServiceMatch
  /** Main pillar service for broad domain exploration. */
  pillar: ResolvedServiceMatch
  /** Complementary specialized / migration sub-service (distinct URL from pillar). */
  subpage: ResolvedServiceMatch
}

type ServiceCatalogEntry = {
  url: string
  title: string
  subtitle: string
  kind: ServiceCatalogKind
  domain: ServiceDomainKey
  /** High-precision phrases (migration pairs, exact platform/framework names). */
  strong: RegExp[]
  /** Supporting domain keywords. */
  context: RegExp[]
}

const DOMAIN_PILLARS: Record<ServiceDomainKey, ResolvedServiceMatch> = {
  'fabric-data': {
    title: 'Microsoft Fabric Development Services',
    subtitle: 'Unified lakehouse architecture, pipelines & analytics platforms',
    url: '/services/microsoft-fabric-development-services',
  },
  'bi-analytics': {
    title: 'Power BI Development Services',
    subtitle: 'Interactive executive dashboards, semantic models & BI modernization',
    url: '/services/power-bi-development-services',
  },
  'ai-agents': {
    title: 'AI Development Services',
    subtitle: 'Enterprise AI agents, Copilot workflows, RAG & automation',
    url: '/services/ai-development-services',
  },
  'power-platform': {
    title: 'Power Platform Development Services',
    subtitle: 'Custom Power Apps, Power Automate workflows & Dataverse solutions',
    url: '/services/offshore-power-platform-development',
  },
  'sharepoint-m365': {
    title: 'SharePoint Development Services',
    subtitle: 'Modern intranets, SPFx components & Microsoft 365 governance',
    url: '/services/offshore-sharepoint-development',
  },
  'app-modernization': {
    title: 'Application Modernization Services',
    subtitle: 'Cloud-native engineering, portals & scalable enterprise modernization',
    url: '/services/legacy-application-modernization',
  },
}

const DOMAIN_DEFAULT_SUBSERVICE: Record<ServiceDomainKey, ResolvedServiceMatch> = {
  'fabric-data': {
    title: 'Data Migration Services',
    subtitle: 'Zero-disruption warehouse, ETL & lakehouse migration accelerators',
    url: '/services/data-migration-services',
  },
  'bi-analytics': {
    title: 'Microsoft Fabric Development Services',
    subtitle: 'Unify semantic models & analytics workloads with OneLake',
    url: '/services/microsoft-fabric-development-services',
  },
  'ai-agents': {
    title: 'AI Copilot Development Services',
    subtitle: 'Domain-grounded Microsoft Copilot & enterprise assistant workflows',
    url: '/services/ai-copilot-development',
  },
  'power-platform': {
    title: 'Power Apps Development Services',
    subtitle: 'Custom mobile & canvas apps tailored for field and enterprise ops',
    url: '/services/power-apps-developers',
  },
  'sharepoint-m365': {
    title: 'SPFx Development Services',
    subtitle: 'Tailored SharePoint Framework web parts, extensions & UI apps',
    url: '/services/offshore-spfx-development',
  },
  'app-modernization': {
    title: 'Offshore Web App Development',
    subtitle: 'Dedicated full-stack React, Next.js & .NET engineering teams',
    url: '/services/offshore-web-app-development',
  },
}

/**
 * Complete verified catalog matching actual routes under `src/app/services/`.
 */
const SERVICE_CATALOG: ServiceCatalogEntry[] = [
  // ── Exact Migration Services (Sub-services / High Precision) ──
  {
    url: '/services/azure-data-factory-to-microsoft-fabric-migration',
    title: 'Azure Data Factory to Microsoft Fabric Migration',
    subtitle: 'Upgrade ADF pipelines into native Fabric Data Factory & OneLake',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/(azure\s+data\s+factory|\badf\b).{0,40}fabric|fabric.{0,40}(azure\s+data\s+factory|\badf\b)/i],
    context: [/\bazure\s+data\s+factory\b|\badf\b/i, /\bmicrosoft\s+fabric\b/i],
  },
  {
    url: '/services/azure-synapse-to-microsoft-fabric-migration',
    title: 'Azure Synapse to Microsoft Fabric Migration',
    subtitle: 'Transition Synapse pools & Spark notebooks cleanly to Fabric',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/(azure\s+)?synapse.{0,40}fabric|fabric.{0,40}synapse/i],
    context: [/\bazure\s+synapse\b|\bsynapse\b/i, /\bmicrosoft\s+fabric\b/i],
  },
  {
    url: '/services/sql-server-to-microsoft-fabric-migration',
    title: 'SQL Server to Microsoft Fabric Migration',
    subtitle: 'Modernize SQL Server warehouses onto Fabric Lakehouse & OneLake',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/sql\s+server.{0,40}fabric|fabric.{0,40}sql\s+server/i],
    context: [/\bsql\s+server\b|\bt-sql\b/i, /\bmicrosoft\s+fabric\b/i],
  },
  {
    url: '/services/databricks-to-microsoft-fabrics',
    title: 'Databricks to Microsoft Fabric Migration',
    subtitle: 'Unify Databricks notebooks & Delta tables on Microsoft Fabric',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/databricks.{0,40}fabric|fabric.{0,40}databricks/i],
    context: [/\bdatabricks\b/i, /\bmicrosoft\s+fabric\b/i],
  },
  {
    url: '/services/alteryx-to-microsoft-fabric',
    title: 'Alteryx to Microsoft Fabric Migration',
    subtitle: 'Convert Alteryx Designer workflows into scalable Fabric pipelines',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/alteryx.{0,40}fabric|fabric.{0,40}alteryx/i],
    context: [/\balteryx\b/i, /\bmicrosoft\s+fabric\b/i],
  },
  {
    url: '/services/power-bi-to-microsoft-fabric-migration',
    title: 'Power BI to Microsoft Fabric Migration',
    subtitle: 'Extend Power BI workspaces with DirectLake & OneLake lakehouses',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/power\s*bi.{0,40}fabric|fabric.{0,40}power\s*bi/i, /\bdirect\s*lake\b/i],
    context: [/\bpower\s*bi\b/i, /\bmicrosoft\s+fabric\b/i],
  },
  {
    url: '/services/information-to-microsoft-fabric',
    title: 'Informatica to Microsoft Fabric Migration',
    subtitle: 'Migrate Informatica ETL mappings into native Fabric data pipelines',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/informatica.{0,40}fabric|fabric.{0,40}informatica/i],
    context: [/\binformatica\b/i, /\bmicrosoft\s+fabric\b/i],
  },
  {
    url: '/services/alteryx-to-databricks-migration',
    title: 'Alteryx to Databricks Migration',
    subtitle: 'Refactor Alteryx workflows into PySpark & Databricks Lakehouse',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/alteryx.{0,40}databricks|databricks.{0,40}alteryx/i],
    context: [/\balteryx\b/i, /\bdatabricks\b/i],
  },
  {
    url: '/services/synapse-to-databricks',
    title: 'Azure Synapse to Databricks Migration',
    subtitle: 'Move Synapse SQL pools & pipelines to Databricks Delta Lake',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/synapse.{0,40}databricks|databricks.{0,40}synapse/i],
    context: [/\bsynapse\b/i, /\bdatabricks\b/i],
  },
  {
    url: '/services/ssis-to-databricks-migration',
    title: 'SSIS to Databricks Migration',
    subtitle: 'Convert legacy SSIS packages into automated Databricks workflows',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/\bssis\b.{0,40}databricks|databricks.{0,40}\bssis\b/i],
    context: [/\bssis\b/i, /\bdatabricks\b/i],
  },
  {
    url: '/services/teradata-to-databricks',
    title: 'Teradata to Databricks Migration',
    subtitle: 'Accelerate Teradata BTEQ & warehouse migration to Databricks',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/teradata.{0,40}databricks|\bteradata\b/i],
    context: [/\bdatabricks\b/i, /\bdata\s+warehouse\b/i],
  },
  {
    url: '/services/ibm-netezza-to-databricks',
    title: 'IBM Netezza to Databricks Migration',
    subtitle: 'Replatform IBM Netezza schemas & NZSQL workloads to Databricks',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/\bnetezza\b/i],
    context: [/\bdatabricks\b/i, /\bmigration\b/i],
  },
  {
    url: '/services/ibm-datastage-to-databricks',
    title: 'IBM DataStage to Databricks Migration',
    subtitle: 'Transform parallel DataStage jobs into Databricks Spark pipelines',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/datastage.{0,40}databricks|databricks.{0,40}datastage/i],
    context: [/\bdatastage\b/i, /\bdatabricks\b/i],
  },
  {
    url: '/services/ibm-datastage-modernization',
    title: 'IBM DataStage Modernization',
    subtitle: 'Modernize legacy IBM DataStage ETL pipelines for cloud scale',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/\bdatastage\b/i],
    context: [/\bmodernization\b|\betl\b/i],
  },
  {
    url: '/services/informatica-to-databricks',
    title: 'Informatica to Databricks Migration',
    subtitle: 'Convert Informatica PowerCenter jobs into Databricks Lakehouse',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/informatica.{0,40}databricks|databricks.{0,40}informatica/i],
    context: [/\binformatica\b/i, /\bdatabricks\b/i],
  },
  {
    url: '/services/informatica-to-alteryx',
    title: 'Informatica to Alteryx Migration',
    subtitle: 'Streamline Informatica workflows on Alteryx analytics pipelines',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/informatica.{0,40}alteryx|alteryx.{0,40}informatica/i],
    context: [/\binformatica\b/i, /\balteryx\b/i],
  },
  {
    url: '/services/informatica-to-talend',
    title: 'Informatica to Talend Migration',
    subtitle: 'Migrate Informatica ETL mappings cleanly onto Talend Cloud',
    kind: 'subservice',
    domain: 'fabric-data',
    strong: [/informatica.{0,40}talend|talend.{0,40}informatica|\btalend\b/i],
    context: [/\binformatica\b/i],
  },
  {
    url: '/services/tableau-to-power-bi-migration',
    title: 'Tableau to Power BI Migration',
    subtitle: 'Convert Tableau workbooks & calculated fields to Power BI cleanly',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/tableau.{0,40}power\s*bi|power\s*bi.{0,40}tableau/i],
    context: [/\btableau\b/i, /\bpower\s*bi\b|\bdax\b/i],
  },
  {
    url: '/services/tableau-server-to-tableau-cloud-migration',
    title: 'Tableau Server to Tableau Cloud Migration',
    subtitle: 'Seamless Tableau Server to Cloud upgrade with permissions intact',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/tableau\s+server.{0,40}tableau\s+cloud/i],
    context: [/\btableau\b/i, /\bmigration\b/i],
  },
  {
    url: '/services/tableau-migration-services',
    title: 'Tableau Migration Services',
    subtitle: 'End-to-end Tableau modernization, governance & BI replatforming',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/\btableau\s+migration\b/i],
    context: [/\btableau\b/i],
  },
  {
    url: '/services/ssrs-to-power-bi',
    title: 'SSRS to Power BI Migration',
    subtitle: 'Modernize paginated SSRS reports into interactive Power BI dashboards',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/\bssrs\b.{0,40}power\s*bi|\bssrs\b/i],
    context: [/\bpower\s*bi\b|\bpaginated\s+reports?\b/i],
  },
  {
    url: '/services/cognos-to-power-bi',
    title: 'Cognos to Power BI Migration',
    subtitle: 'Convert IBM Cognos packages & reports into governed Power BI',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/\bcognos\b/i],
    context: [/\bpower\s*bi\b|\bmigration\b/i],
  },
  {
    url: '/services/qlik-sense-to-power-bi',
    title: 'Qlik Sense to Power BI Migration',
    subtitle: 'Migrate QlikView / Qlik Sense apps & set analysis into Power BI',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/\bqlik(?:\s*(?:sense|view))?\b/i],
    context: [/\bpower\s*bi\b|\bmigration\b/i],
  },
  {
    url: '/services/sap-bobj-migration-to-power-bi-and-microsoft-fabric',
    title: 'SAP BOBJ to Power BI & Fabric Migration',
    subtitle: 'Decommission SAP BusinessObjects universes for Power BI & Fabric',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/\bsap\s*bobj\b|\bbusiness\s*objects\b|\bwebi\b/i],
    context: [/\bpower\s*bi\b|\bmicrosoft\s+fabric\b/i],
  },
  {
    url: '/services/sap-crystal-reports-to-devexpress',
    title: 'SAP Crystal Reports to DevExpress',
    subtitle: 'Replatform Crystal Reports into modern .NET DevExpress reporting',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/crystal\s+reports?.{0,40}devexpress|\bdevexpress\b/i],
    context: [/crystal\s+reports?/i],
  },
  {
    url: '/services/crystal-reports-to-microsoft-power-bi',
    title: 'Crystal Reports to Power BI Migration',
    subtitle: 'Convert legacy Crystal Reports into interactive Power BI analytics',
    kind: 'subservice',
    domain: 'bi-analytics',
    strong: [/crystal\s+reports?/i],
    context: [/\bpower\s*bi\b|\bmigration\b/i],
  },
  {
    url: '/services/uipath-to-power-automate-migration',
    title: 'UiPath to Power Automate Migration',
    subtitle: 'Replace UiPath RPA bots with cloud-native Power Automate flows',
    kind: 'subservice',
    domain: 'power-platform',
    strong: [/\buipath\b/i],
    context: [/\bpower\s*automate\b|\brpa\b/i],
  },

  // ── AI, Agents, Copilots & Frameworks ──
  {
    url: '/services/enterprise-rag-development',
    title: 'Enterprise RAG Development',
    subtitle: 'Grounded retrieval-augmented generation with citation & RBAC controls',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\benterprise\s+rag\b|\brag\s+(?:pipeline|architecture|system)\b|\bretrieval[- ]augmented\s+generation\b/i],
    context: [/\brag\b|\bvector\s+(?:search|database)\b|\bembeddings?\b/i],
  },
  {
    url: '/services/multi-agent-systems-development',
    title: 'Multi-Agent Systems Development',
    subtitle: 'Coordinated AI agent orchestration with deterministic guardrails',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bmulti[- ]agent\b|\bagentic\s+orchestration\b/i],
    context: [/\bai\s+agents?\b|\borchestration\b/i],
  },
  {
    url: '/services/ai-agents-development',
    title: 'AI Agents Development Services',
    subtitle: 'Autonomous enterprise agents connected cleanly to ERP & CRM APIs',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bai\s+agents?\b|\bagentic\s+ai\b|\bmcp\b|\bmodel\s+context\s+protocol\b/i],
    context: [/\bautonomous\b|\btool\s+calling\b|\bclaude\b/i],
  },
  {
    url: '/services/ai-copilot-development',
    title: 'AI Copilot Development Services',
    subtitle: 'Custom Microsoft Copilot Studio & enterprise assistant workflows',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bcopilot\s+studio\b|\bai\s+copilot\b|\benterprise\s+copilot\b/i],
    context: [/\bcopilot\b|\bmicrosoft\s+365\b/i],
  },
  {
    url: '/services/ai-chatbot-development',
    title: 'AI Chatbot Development',
    subtitle: 'Conversational AI assistants for customer support & internal ops',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bai\s+chatbots?\b|\bconversational\s+ai\b|\bvirtual\s+assistant\b/i],
    context: [/\bchatbot\b/i],
  },
  {
    url: '/services/document-ai-solutions',
    title: 'Document AI Solutions',
    subtitle: 'Intelligent document extraction, classification & IDP pipelines',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bdocument\s+ai\b|\bintelligent\s+document\s+processing\b|\bdocument\s+intelligence\b/i],
    context: [/\bocr\b|\binvoice\s+extraction\b|\bidp\b/i],
  },
  {
    url: '/services/azure-openai-development',
    title: 'Azure OpenAI Development',
    subtitle: 'Private GPT deployments with Azure enterprise security & compliance',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bazure\s+openai\b/i],
    context: [/\bopenai\b|\bgpt\b/i],
  },
  {
    url: '/services/microsoft-foundry-development',
    title: 'Microsoft Foundry Development',
    subtitle: 'Build, evaluate & govern enterprise AI models in Azure AI Foundry',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\b(?:microsoft|azure)\s+(?:ai\s+)?foundry\b/i],
    context: [/\bfoundry\b/i],
  },
  {
    url: '/services/amazon-bedrock-agentcore-development',
    title: 'Amazon Bedrock AgentCore Development',
    subtitle: 'Production AWS Bedrock agents with memory, identity & guardrails',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bbedrock\b|\bagentcore\b/i],
    context: [/\baws\b|\bamazon\b/i],
  },
  {
    url: '/services/amazon-nova-2-sonic-solutions',
    title: 'Amazon Nova 2 Sonic Solutions',
    subtitle: 'Real-time speech-to-speech enterprise voice AI experiences',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bnova\s*2\b|\bnova\s+sonic\b/i],
    context: [/\bvoice\s+ai\b|\bspeech-to-speech\b/i],
  },
  {
    url: '/services/lang-graph-development',
    title: 'LangGraph Development Services',
    subtitle: 'Stateful multi-step agent workflows built on LangGraph',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\blanggraph\b|\blang\s*graph\b/i],
    context: [/\bagent\s+workflow\b|\blangchain\b/i],
  },
  {
    url: '/services/lang-chain-development',
    title: 'LangChain Development Services',
    subtitle: 'Modular LLM pipelines, tool integrations & retrieval workflows',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\blangchain\b|\blang\s*chain\b/i],
    context: [/\bllm\b|\brag\b/i],
  },
  {
    url: '/services/generative-ai',
    title: 'Generative AI Development',
    subtitle: 'Custom GenAI applications engineered for reliability & ROI',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bgenerative\s+ai\b|\bgenai\b/i],
    context: [/\bllm\b|\bfoundation\s+model\b/i],
  },
  {
    url: '/services/ai-consulting-services',
    title: 'AI Consulting Services',
    subtitle: 'AI readiness roadmaps, governance policies & architecture strategy',
    kind: 'subservice',
    domain: 'ai-agents',
    strong: [/\bai\s+(?:consulting|strategy|governance|readiness)\b/i],
    context: [/\bai\s+adoption\b/i],
  },

  // ── Core Pillar Services ──
  {
    url: '/services/microsoft-fabric-development-services',
    title: 'Microsoft Fabric Development Services',
    subtitle: 'OneLake lakehouses, Delta tables, pipelines & DirectLake BI',
    kind: 'pillar',
    domain: 'fabric-data',
    strong: [/\bmicrosoft\s+fabric\b|\bonelake\b|\bfabric\s+lakehouse\b/i],
    context: [/\blakehouse\b|\bdelta\s+lake\b|\bmedallion\b|\bdata\s+warehouse\b/i],
  },
  {
    url: '/services/data-migration-services',
    title: 'Data Migration Services',
    subtitle: 'Zero-downtime enterprise database & analytics migration factory',
    kind: 'pillar',
    domain: 'fabric-data',
    strong: [/\bdata\s+migration\b|\bwarehouse\s+migration\b/i],
    context: [/\blegacy\s+data\b|\bmigration\b|\betl\b/i],
  },
  {
    url: '/services/power-bi-development-services',
    title: 'Power BI Development Services',
    subtitle: 'Enterprise semantic models, DAX optimization & executive BI',
    kind: 'pillar',
    domain: 'bi-analytics',
    strong: [/\bpower\s*bi\b|\bdax\b|\bsemantic\s+model\b/i],
    context: [/\bbusiness\s+intelligence\b|\breporting\b|\bdashboards?\b/i],
  },
  {
    url: '/services/ai-development-services',
    title: 'AI Development Services',
    subtitle: 'Production AI systems, intelligent automation & custom LLM apps',
    kind: 'pillar',
    domain: 'ai-agents',
    strong: [/\bartificial\s+intelligence\b|\benterprise\s+ai\b|\bai\s+automation\b/i],
    context: [/\bai\b|\bllm\b|\bmachine\s+learning\b/i],
  },
  {
    url: '/services/power-apps-developers',
    title: 'Power Apps Development Services',
    subtitle: 'Custom canvas & model-driven apps with offline mobile capabilities',
    kind: 'subservice',
    domain: 'power-platform',
    strong: [/\bpower\s*apps\b|\bcanvas\s+app\b|\bmodel[- ]driven\s+app\b/i],
    context: [/\bbarcode\b|\bfield\s+service\b|\bdataverse\b/i],
  },
  {
    url: '/services/offshore-power-platform-development',
    title: 'Power Platform Development Services',
    subtitle: 'Low-code automation, Dataverse governance, DLP & Dynamics 365',
    kind: 'pillar',
    domain: 'power-platform',
    strong: [/\bpower\s*platform\b|\bpower\s*automate\b|\bdataverse\b|\bdynamics\s*365\b/i],
    context: [/\bpower\s*pages\b|\bdlp\b|\blow[- ]code\b/i],
  },
  {
    url: '/services/offshore-spfx-development',
    title: 'SPFx Development Services',
    subtitle: 'Custom SharePoint Framework React web parts & M365 extensions',
    kind: 'subservice',
    domain: 'sharepoint-m365',
    strong: [/\bspfx\b|\bsharepoint\s+framework\b/i],
    context: [/\bsharepoint\b|\bweb\s+parts?\b/i],
  },
  {
    url: '/services/offshore-sharepoint-development',
    title: 'SharePoint Development Services',
    subtitle: 'Governed Microsoft 365 intranets, portals & document workflows',
    kind: 'pillar',
    domain: 'sharepoint-m365',
    strong: [/\bsharepoint\b|\bmicrosoft\s*365\b/i],
    context: [/\bintranet\b|\bm365\b|\bteams\b/i],
  },
  {
    url: '/services/offshore-mobile-app-development',
    title: 'Mobile App Development Services',
    subtitle: 'Cross-platform iOS & Android apps integrated with cloud backends',
    kind: 'subservice',
    domain: 'app-modernization',
    strong: [/\bmobile\s+app\b|\breact\s+native\b|\bios\s+and\s+android\b/i],
    context: [/\bmobile\b|\bflutter\b|\boffline\s+sync\b/i],
  },
  {
    url: '/services/offshore-web-app-development',
    title: 'Web App Development Services',
    subtitle: 'High-performance Next.js, React & Node.js enterprise web platforms',
    kind: 'subservice',
    domain: 'app-modernization',
    strong: [/\bweb\s+app(?:lication)?\b|\bnext\.?js\b|\bsaas\s+platform\b/i],
    context: [/\breact\b|\btypescript\b|\bportal\b/i],
  },
  {
    url: '/services/legacy-application-modernization',
    title: 'Application Modernization Services',
    subtitle: 'Modernize legacy .NET, web portals & cloud architecture cleanly',
    kind: 'pillar',
    domain: 'app-modernization',
    strong: [/\bapplication\s+modernization\b|\blegacy\s+(?:app|system)\s+modernization\b/i],
    context: [/\bmodernization\b|\bcloud\b|\bazure\b|\.net\b/i],
  },
]

/**
 * Preserves full URLs (including https://www.softreetechnology.com/...) for CMS storage,
 * adds https:// to bare softreetechnology.com hosts, restores missing `/` on relative paths
 * like `services/foo`, and rejects unsafe protocols like `javascript:` / `data:`.
 */
export function normalizeServiceUrl(raw?: string | null): string {
  const trimmed = (raw || '').trim().replace(/[),.;]+$/, '')
  if (!trimmed) return ''
  if (/^(?:javascript|data|vbscript):/i.test(trimmed)) return ''

  if (/^https?:\/\//i.test(trimmed)) return trimmed
  if (/^(?:www\.)?softreetechnology\.com(?:\/|$)/i.test(trimmed)) {
    return `https://${trimmed.replace(/^\/+/, '')}`
  }
  if (trimmed.startsWith('/')) return trimmed
  if (/^[a-z0-9][a-z0-9/_-]*$/i.test(trimmed)) {
    return `/${trimmed.replace(/^\/+/, '')}`
  }
  return ''
}

/**
 * Converts a stored full Softree URL into a fast internal Next.js path at render time.
 */
export function toRenderHref(raw?: string | null): string {
  const normalized = normalizeServiceUrl(raw)
  if (!normalized) return ''
  const stripped = normalized.replace(
    /^https?:\/\/(?:www\.)?softreetechnology\.com(?=\/|$)/i,
    '',
  )
  return stripped || '/'
}

function scoreText(entry: ServiceCatalogEntry, highSignal: string, bodySignal: string): number {
  let score = 0
  for (const re of entry.strong) {
    if (re.test(highSignal)) {
      score += 18
    } else if (re.test(bodySignal)) {
      score += 8
    }
  }
  for (const re of entry.context) {
    if (re.test(highSignal)) {
      score += 5
    } else if (re.test(bodySignal)) {
      score += 2
    }
  }
  return score
}

function toResult(entry: ServiceCatalogEntry | ResolvedServiceMatch): ResolvedServiceMatch {
  return {
    title: entry.title,
    subtitle: entry.subtitle,
    url: entry.url,
  }
}

export function resolveDynamicRelatedServices(
  input: DynamicRelatedServicesInput,
): DynamicRelatedServicesResult {
  const highSignal = [
    input.title,
    input.focusKeyword,
    input.category,
    ...(input.keywords || []),
    ...(input.technologies || []),
  ]
    .filter(Boolean)
    .join(' ')

  const bodySignal = [input.summary, input.bodyText].filter(Boolean).join(' ')

  const scored = SERVICE_CATALOG.map((entry) => ({
    entry,
    score: scoreText(entry, highSignal, bodySignal),
  })).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    // Break ties toward specific sub-services when score > 0, or pillars otherwise
    if (a.entry.kind !== b.entry.kind) {
      return a.entry.kind === 'subservice' ? -1 : 1
    }
    return 0
  })

  const top = scored[0]
  if (!top || top.score === 0) {
    const fallbackPillar = DOMAIN_PILLARS['app-modernization']
    const fallbackSub = DOMAIN_DEFAULT_SUBSERVICE['app-modernization']
    return {
      bestMatch: fallbackPillar,
      pillar: fallbackPillar,
      subpage: fallbackSub,
    }
  }

  const winningDomain = top.entry.domain

  // Pillar: highest-scoring pillar entry overall, or the winning domain's canonical pillar
  const topPillarCandidate = scored.find((s) => s.entry.kind === 'pillar' && s.score > 0)
  const pillar = toResult(
    topPillarCandidate && topPillarCandidate.entry.domain === winningDomain
      ? topPillarCandidate.entry
      : DOMAIN_PILLARS[winningDomain],
  )

  // Subpage: highest-scoring sub-service with a distinct URL from pillar
  const topSubCandidate = scored.find(
    (s) => s.entry.kind === 'subservice' && s.score > 0 && s.entry.url !== pillar.url,
  )
  let subpage = toResult(topSubCandidate ? topSubCandidate.entry : DOMAIN_DEFAULT_SUBSERVICE[winningDomain])
  if (subpage.url === pillar.url) {
    subpage = DOMAIN_DEFAULT_SUBSERVICE[winningDomain]
  }

  // Single best match (used on Case Studies): pick exact sub-service when strongly matched (>= 10),
  // otherwise use the top overall winner.
  const bestMatch = toResult(
    top.entry.kind === 'subservice' && top.score >= 10 ? top.entry : top.entry,
  )

  return {
    bestMatch,
    pillar,
    subpage,
  }
}
