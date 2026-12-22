import type { CaseStudyDetailLayout } from "@/lib/case-study-layouts"

/** Portable Text block as fetched from Sanity (storyBlockContent / blockContent) */
export type PTBlock = {
  _type: string
  _key?: string
  style?: string
  listItem?: string
  level?: number
  children?: Array<{ text?: string; marks?: string[] }>
  [key: string]: unknown
}

export type CardItem = {
  title: string
  description: string
  imageUrl?: string
  imageAlt?: string
}

export type GalleryItem = {
  url: string
  alt?: string
  caption?: string
}

export type Highlight = {
  value: string
  label: string
  /** Lucide icon key for manufacturing reference hero/impact rows */
  icon?: "trending-down" | "clock" | "users" | "shield" | "zap"
}

export type Metric = { label?: string; value?: string; description?: string }

export type RelatedStudy = {
  _id: string
  title: string
  slug: { current: string }
  category?: string
  industry?: string
  useCase?: string
  technologies?: string[]
  excerpt?: string
  client?: string
  mainImage?: { asset?: { url?: string } | null; alt?: string } | null
  mainImageUrl?: string
}

export type Testimonial = {
  quote?: string
  name?: string
  role?: string
  company?: string
  location?: string
  avatarUrl?: string
}

export type BeforeAfterRow = {
  metric: string
  before: string
  after: string
}

export type CaseStudyFAQ = {
  question: string
  answer: string
}

export type ApproachStep = {
  title: string
  description: string
}

export type OverviewBar = {
  client: string
  industry: string
  team: string
  duration: string
  myRole: string
  deliverables: string
}

export type ArchitectureNode = {
  title: string
  subtitle?: string
}

export type ArchitectureDiagramData = {
  diagramImageUrl?: string
  diagramImageAlt?: string
  inputs: ArchitectureNode[]
  hubTitle: string
  hubSteps: string[]
  outputs: ArchitectureNode[]
}

export type WorkflowCardItem = {
  title: string
  description?: string
  imageUrl?: string
  imageAlt?: string
}

export type TechStackCardItem = {
  name: string
  role?: string
}

export type RoadmapPhaseItem = {
  timeframe: string
  title: string
}

export type CaseStudyLayoutData = {
  slug: string
  layout: CaseStudyDetailLayout
  title: string
  heroTitleHighlight?: string
  pdfUrl?: string
  headerTitle: string
  heroEyebrow?: string
  clientLogoUrl?: string
  excerpt: string
  client: string
  clientDetails?: string
  companySize?: string
  category?: string
  industry?: string
  engagementType?: string
  accentColor: string
  heroImageUrl?: string
  heroImageAlt?: string
  videoUrl?: string
  highlights: Highlight[]
  snapshot: {
    projectType: string
    industry: string
    region: string
    duration: string
    teamSize: string
    users: string
  }
  challengeHeading: string
  challengeTitle?: string
  challengeSubheading: string
  challengeCards: CardItem[]
  /** Rich narrative bodies authored in the studio (storyBlockContent) */
  challengeBody?: PTBlock[]
  approachBody?: PTBlock[]
  outcomeBody?: PTBlock[]
  /** Optional extra sections appended after the three narratives */
  extraBody?: PTBlock[]
  approachHeading?: string
  approachSummary?: string
  approachSteps?: ApproachStep[]
  solutionHeading: string
  solutionTitle?: string
  solutionSummary?: string
  solutionFeatures?: string[]
  resultsHeading?: string
  overviewBar?: OverviewBar
  servicesProvided?: string
  useCase?: string
  scaleOfOperation?: string
  liveUrl?: string
  outcomeHeading?: string
  outcomeTitle?: string
  techStackHeading?: string
  techStackTitle?: string
  solutionNodes: CardItem[]
  deliverablesHeading: string
  deliverables: CardItem[]
  gallery: GalleryItem[]
  galleryHeading?: string
  gallerySubheading?: string
  impactHeading: string
  businessImpactSummary?: string
  impactMetrics: Highlight[]
  technologies: string[]
  techStackSummary?: string
  techStackItems?: TechStackCardItem[]
  architectureDiagram?: ArchitectureDiagramData
  workflowsHeading?: string
  workflowsSummary?: string
  workflows?: WorkflowCardItem[]
  roadmapHeading?: string
  roadmapSummary?: string
  roadmapPhases?: RoadmapPhaseItem[]
  testimonial?: Testimonial
  beforeAfter: BeforeAfterRow[]
  cta: {
    headline: string
    subtext: string
    buttonText: string
    buttonHref: string
  }
  relatedService?: {
    prefix?: string
    title?: string
    url?: string
  }
  related: RelatedStudy[]
  faqs: CaseStudyFAQ[]
  /** Curated imagery for V2 editorial sections */
  sectionImages?: {
    hero?: string
    heroAlt?: string
    challenge?: string
    solutionDashboard?: string
    impactBackground?: string
    testimonial?: string
  }
  publishedAt?: string
  updatedAt?: string
}
