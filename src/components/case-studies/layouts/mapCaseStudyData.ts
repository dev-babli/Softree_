import { CATEGORY_LABELS, type CaseStudyDetailLayout } from "@/lib/case-study-layouts"
import { DEFAULT_ACCENT } from "@/lib/brand-defaults"
import { stockPackForSlug } from "@/lib/case-study-stock-images"
import { generateCaseStudyFaqs } from "@/cms/lib/studio/generateCaseStudyFaqs"
import { resolveDynamicArchitecture } from "@/lib/case-studies/resolveDynamicArchitecture"
import { toRenderHref } from "@/lib/services/resolveDynamicRelatedServices"
import type {
  ApproachStep,
  BeforeAfterRow,
  CardItem,
  CaseStudyFAQ,
  CaseStudyLayoutData,
  GalleryItem,
  Highlight,
  Metric,
  OverviewBar,
  PTBlock,
  RelatedStudy,
  RoadmapPhaseItem,
} from "./types"

const ACCENT = DEFAULT_ACCENT

type PortableTextLike = {
  _type: string
  _key?: string
  style?: string
  children?: Array<{ text?: string }>
  listItem?: string
  level?: number
}

export type SanityCaseStudyDoc = {
  _id: string
  _updatedAt?: string
  title: string
  slug: { current: string }
  detailLayout?: CaseStudyDetailLayout | string
  headerTitle?: string
  heroTitleHighlight?: string
  excerpt?: string
  category?: string
  industry?: string
  engagementType?: string
  client?: string
  location?: string
  clientDetails?: string
  companySize?: string
  projectDuration?: string
  teamSize?: string
  projectType?: string
  region?: string
  endUsers?: string
  accentColor?: string
  videoUrl?: string
  mainImage?: { asset?: { url?: string } | null; alt?: string } | null
  mainImageUrl?: string
  technologies?: string[]
  highlights?: Highlight[]
  keyResults?: Array<{ value: string; label: string; description?: string }>
  metrics?: Metric[]
  rawResults?: string[] | Metric[]
  challengeCards?: CardItem[]
  solutionArchitecture?: CardItem[]
  architectureDiagram?: {
    diagramImage?: { asset?: { url?: string }; alt?: string } | null
    inputs?: Array<{ title?: string; subtitle?: string }>
    hubTitle?: string
    hubSteps?: string[]
    outputs?: Array<{ title?: string; subtitle?: string }>
  } | null
  deliverables?: CardItem[]
  workflowsHeading?: string
  workflowsSummary?: string
  workflows?: Array<{
    title?: string
    description?: string
    image?: { asset?: { url?: string }; alt?: string } | null
  }>
  techStackSummary?: string
  techStackItems?: Array<{ name?: string; role?: string }>
  businessImpactSummary?: string
  roadmapHeading?: string
  roadmapSummary?: string
  roadmapPhases?: Array<{ timeframe?: string; title?: string }>
  beforeAfter?: BeforeAfterRow[]
  challengeSummary?: string
  challengeContent?: PortableTextLike[]
  challenge?: PortableTextLike[]
  approachSummary?: string
  approachContent?: PortableTextLike[]
  approach?: PortableTextLike[]
  approachSteps?: Array<{ title?: string; description?: string }>
  solutionSummary?: string
  solution?: PortableTextLike[]
  solutionFeatures?: string[]
  myRole?: string
  useCase?: string
  scaleOfOperation?: string
  servicesProvided?: string
  liveUrl?: string
  pdfUrl?: string
  outcomeSummary?: string
  outcomeContent?: PortableTextLike[]
  outcome?: PortableTextLike[]
  result?: PortableTextLike[]
  body?: PortableTextLike[]
  testimonial?: {
    quote?: string
    name?: string
    role?: string
    company?: string
    location?: string
    avatar?: { asset?: { url?: string } } | null
    headshot?: { asset?: { url?: string } } | null
  } | null
  gallery?: Array<{ asset?: { url?: string }; alt?: string; caption?: string }>
  galleryUrls?: Array<{ url?: string; alt?: string; caption?: string }>
  relatedCaseStudies?: RelatedStudy[]
  ctaHeadline?: string
  ctaSubtext?: string
  ctaButtonText?: string
  relatedServicePrefix?: string
  relatedServiceTitle?: string
  relatedServiceUrl?: string
  faqs?: CaseStudyFAQ[]
  faqSchema?: CaseStudyFAQ[]
  publishedAt?: string
  heroEyebrow?: string
  heroHeadline?: string
  clientLogo?: { asset?: { url?: string } } | null
}

function categoryLabel(value?: string): string {
  if (!value) return ""
  return CATEGORY_LABELS[value] || value
}

function plainTextFromBlocks(blocks?: PortableTextLike[]): string {
  if (!blocks?.length) return ""
  return blocks
    .map((b) => (b.children || []).map((c) => c.text || "").join(" "))
    .join(" ")
    .trim()
}

function bulletsFromBlocks(blocks?: PortableTextLike[]): string[] {
  if (!blocks?.length) return []
  return blocks
    .filter((b) => b.listItem === "bullet" || b.listItem === "number" || b.style === "normal")
    .map((b) => (b.children || []).map((c) => c.text || "").join(" ").trim())
    .filter(Boolean)
}

function listItemsFromBlocks(blocks?: PortableTextLike[]): string[] {
  if (!blocks?.length) return []
  const items = blocks
    .filter((b) => b.listItem === "bullet" || b.listItem === "number")
    .map((b) => (b.children || []).map((c) => c.text || "").join(" ").trim())
    .filter(Boolean)
  if (items.length > 0) return items
  return blocks
    .filter((b) => b.style === "normal")
    .map((b) => (b.children || []).map((c) => c.text || "").join(" ").trim())
    .filter((txt) => txt.length > 0 && txt.length <= 140)
}

function cleanPhraseTitle(raw: string, maxWords = 5): string {
  const normalized = raw.replace(/\s+/g, " ").trim()
  const sepMatch = normalized.match(/^([^:—\-]{4,48}?)(?:\s*[:—]\s*|\s+-\s+)(.+)$/)
  if (sepMatch) {
    return sepMatch[1].trim()
  }
  const lead = normalized.replace(/^(enabled|delivered|integrated|automated|built|developed|provided|supported|synchronized|reduced)\s+/i, "")
  const words = (lead || normalized).split(" ").filter(Boolean)
  const slice = words.slice(0, maxWords)
  while (
    slice.length > 2 &&
    /^(and|or|to|for|with|in|of|the|a|an|that|which)$/i.test(slice[slice.length - 1])
  ) {
    slice.pop()
  }
  const result = slice.join(" ").replace(/[,.;:]+$/, "")
  return result.charAt(0).toUpperCase() + result.slice(1)
}

function defaultChallengeCards(summary?: string): CardItem[] {
  const base = summary || "Legacy systems and manual workflows slowed operations across plants and regions."
  return [
    {
      title: "Manual Processes",
      description: `${base.split(".")[0]}. Teams relied on spreadsheets and email for critical approvals.`,
    },
    {
      title: "Data Silos",
      description: "Operational data lived in disconnected ERP, MES, and plant-floor systems with no single source of truth.",
    },
    {
      title: "Compliance Risk",
      description: "Audit trails were incomplete, making regulatory reporting slow and error-prone.",
    },
  ]
}

function defaultSolutionNodes(technologies: string[]): CardItem[] {
  const stack =
    technologies.length > 0
      ? technologies
      : ["Power Apps", "Dataverse", "Power Automate", "Power BI", "SharePoint"]
  return stack.slice(0, 5).map((title) => ({
    title,
    description: `Integrated ${title} layer in the enterprise architecture.`,
  }))
}

function defaultDeliverables(bullets: string[]): CardItem[] {
  const items =
    bullets.length >= 6
      ? bullets.slice(0, 6)
      : [
          "Unified plant operations dashboard",
          "Automated approval workflows",
          "Real-time KPI reporting",
          "Mobile inspection apps",
          "Compliance audit portal",
          "Executive analytics suite",
        ]
  return items.map((text) => {
    const colonIdx = text.indexOf(":")
    if (colonIdx > 0 && colonIdx < 54) {
      return {
        title: text.slice(0, colonIdx).trim(),
        description: text.slice(colonIdx + 1).trim(),
      }
    }
    return {
      title: cleanPhraseTitle(text, 5),
      description: text,
    }
  })
}

const MANUFACTURING_HERO_HIGHLIGHTS: Highlight[] = [
  { value: "75%", label: "Reduction in manual effort", icon: "trending-down" },
  { value: "12 Weeks", label: "Project Duration", icon: "clock" },
  { value: "500+", label: "Employees Empowered", icon: "users" },
]

const MANUFACTURING_IMPACT_METRICS: Highlight[] = [
  { value: "75%", label: "Reduction in manual work", icon: "trending-down" },
  { value: "60%", label: "Faster approvals", icon: "clock" },
  { value: "500+", label: "Users adopted", icon: "users" },
  { value: "99.9%", label: "System availability", icon: "shield" },
]

const SOFTREE_DEFAULT_FAQS: CaseStudyFAQ[] = [
  {
    question: "What specific services does Softree offer?",
    answer:
      "Softree delivers custom solutions across AI and automation, Power Platform, SharePoint customization, full-stack web and SaaS engineering, and data analytics.",
  },
  {
    question: "How does Softree produce its custom solutions?",
    answer:
      "We combine modern software engineering standards, secure cloud configurations, pre-built accelerators, and agile delivery methodologies to produce governed, scalable applications.",
  },
  {
    question: "What is the typical timeline for a Softree project?",
    answer:
      "Our agile delivery model typically produces scoped initial MVPs in 4 to 8 weeks, with comprehensive enterprise deployments completed in 10 to 12 weeks.",
  },
  {
    question: "Can Softree integrate new applications with legacy systems?",
    answer:
      "Yes. We design and build secure custom API gateways, REST connectors, and database bridges to ensure our custom solutions integrate seamlessly with your existing legacy infrastructure.",
  },
];

function validFaqItems(items?: Array<{ question?: string; answer?: string }>): CaseStudyFAQ[] {
  return (items || [])
    .filter((f) => Boolean(f?.question?.trim() && f?.answer?.trim()))
    .map((f) => ({ question: f.question!.trim(), answer: f.answer!.trim() }))
}

function buildFaqs(study: SanityCaseStudyDoc, layout: CaseStudyDetailLayout): CaseStudyFAQ[] {
  const studioFaqSchema = validFaqItems(study.faqSchema)
  if (studioFaqSchema.length > 0) return studioFaqSchema.slice(0, 12)

  const legacyFaqs = validFaqItems(study.faqs)
  if (legacyFaqs.length > 0) return legacyFaqs.slice(0, 12)

  const generated = generateCaseStudyFaqs(study)
  if (generated.length > 0) {
    return generated.map(({ question, answer }) => ({ question, answer }))
  }
  if (layout === "manufacturing-power-platform") {
    return []
  }
  return SOFTREE_DEFAULT_FAQS
}

function buildHighlights(study: SanityCaseStudyDoc, layout: CaseStudyDetailLayout): Highlight[] {
  const hasRealHighlights = study.highlights?.length && study.highlights.some(h => h.value && h.value !== "—" && h.value !== "-");
  if (hasRealHighlights) {
    return study.highlights!.slice(0, 3).map((h, i) => ({
      ...h,
      icon: h.icon || MANUFACTURING_HERO_HIGHLIGHTS[i]?.icon,
    }))
  }
  if (study.keyResults?.length) {
    return study.keyResults.slice(0, 3).map((r, i) => ({
      value: r.value || "",
      label: r.label || r.description || "",
      icon: MANUFACTURING_HERO_HIGHLIGHTS[i]?.icon,
    }))
  }
  if (layout === "manufacturing-power-platform") {
    // Real stats only: fall back to Key Metrics, otherwise hide the stat row
    return (study.metrics || []).slice(0, 3).map((m, i) => ({
      value: m.value || "",
      label: m.label || m.description || "",
      icon: MANUFACTURING_HERO_HIGHLIGHTS[i]?.icon,
    }))
  }
  if (study.metrics?.length) {
    return study.metrics.slice(0, 3).map((m, i) => ({
      value: m.value || "",
      label: m.label || m.description || "",
      icon: MANUFACTURING_HERO_HIGHLIGHTS[i]?.icon,
    }))
  }
  return [
    { value: "75%", label: "Reduction in manual processing" },
    { value: "99.9%", label: "Platform uptime" },
    { value: "3x", label: "Faster reporting cycles" },
  ]
}

const GENERIC_CASE_STUDY_CTA_HEADLINES = new Set([
  "ready to modernize your business applications?",
]);

const GENERIC_CASE_STUDY_CTA_SUBTEXTS = new Set([
  "partner with softree to design, build, and scale enterprise-grade power platform solutions.",
]);

const CTA_COUNTABLE_HEAD_RE =
  /\b(app|application|platform|system|portal|migration|solution|dashboard|assistant|agent|engine|tool|pipeline|framework|report|website|warehouse|scanner|workflow)\b/i;

const CTA_VOWEL_SOUND_RE =
  /^(ai\b|api\b|erp\b|hr\b|it\b|llm\b|ml\b|nlp\b|ocr\b|rpa\b|u(?!(?:ni|se|sa|ti|nited|k\b))|e(?!u)|[aio])/i;

const CTA_DOMAIN_PROFILES = [
  {
    match: /\b(migrat\w*|legacy|upgrade|convert\w*|synapse|sql server|tableau)\b/i,
    opening:
      "Modernize legacy workloads without disrupting daily operations or data integrity.",
    delivery:
      "assess existing systems, migrate workloads, validate data accuracy, and deploy modern architectures",
  },
  {
    match: /\b(ai|agent\w*|llm|gpt|copilot|rag|langgraph|intelligen\w*)\b/i,
    opening:
      "Turn complex workflows and operational signals into reliable, production-ready intelligence.",
    delivery: "architect, evaluate, and deploy governed AI workflows",
  },
  {
    match: /\b(fabric|power bi|warehouse|lakehouse|analytics|reporting|dashboard)\b/i,
    opening:
      "Unify fragmented operational data into governed reporting and faster decision workflows.",
    delivery: "model data pipelines, build governed analytics, and scale enterprise reporting",
  },
  {
    match: /\b(power apps|barcode|scanner|mobile|sharepoint|portal|app|workflow\w*|automation)\b/i,
    opening:
      "Replace manual tracking and disconnected processes with intuitive, production-ready workflows.",
    delivery: "design, integrate, and scale custom applications and process automation",
  },
];

const DEFAULT_CTA_PROFILE = {
  opening:
    "Deliver reliable digital systems built around your operational workflows and security standards.",
  delivery: "architect, build, and scale enterprise-grade solutions",
};

function cleanCtaText(raw?: string | null): string {
  if (!raw) return "";
  return raw
    .replace(/Related Services Pillar page Button\s*[–-].*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanCaseStudyCtaTopic(raw?: string | null): string {
  const cleaned = cleanCtaText(raw)
    .replace(/\s*[-–:|]\s*(case study|customer story|success story)\.?$/i, "")
    .replace(/\s+(case study|customer story|success story)\.?$/i, "")
    .replace(/[\s\-–:|.?!]+$/, "")
    .trim();
  if (!cleaned) return "";

  const words = cleaned.split(/\s+/);
  if (words.length <= 9) return cleaned;

  const trimmed = words.slice(0, 8);
  while (
    trimmed.length > 4 &&
    /^(for|to|with|in|on|of|and|&)$/i.test(trimmed[trimmed.length - 1])
  ) {
    trimmed.pop();
  }
  return trimmed.join(" ");
}

function formatCtaTechList(technologies: string[]): string {
  const unique = Array.from(
    new Set(technologies.map((item) => item.trim()).filter(Boolean))
  ).slice(0, 3);

  if (unique.length === 0) return "";
  if (unique.length === 1) return unique[0];
  if (unique.length === 2) return `${unique[0]} and ${unique[1]}`;
  return `${unique[0]}, ${unique[1]}, and ${unique[2]}`;
}

function formatCtaAudience(industry?: string | null): string {
  const cleaned = cleanCtaText(industry);
  if (
    !cleaned ||
    cleaned.length > 32 ||
    cleaned.includes(",") ||
    /^(enterprise|global|general|cross-industry)$/i.test(cleaned)
  ) {
    return "organizations";
  }
  return `${cleaned} organizations`;
}

function formatDynamicCtaHeadline(topic: string): string {
  if (!topic) return "Planning Your Next Technology Initiative?";
  if (/^(a|an|the)\s+/i.test(topic)) return `Planning ${topic}?`;
  if (/^(migrating|modernizing|building|automating|implementing|optimizing)\b/i.test(topic)) {
    return `Planning ${topic}?`;
  }
  if (CTA_COUNTABLE_HEAD_RE.test(topic)) {
    const article = CTA_VOWEL_SOUND_RE.test(topic) ? "an" : "a";
    return `Planning ${article} ${topic}?`;
  }
  return `Planning ${topic}?`;
}

function selectCtaDomainProfile(
  study: SanityCaseStudyDoc,
  technologies: string[]
) {
  const titleText = study.title || "";
  const techText = technologies.join(" ");
  const metaText = [study.useCase, study.projectType].filter(Boolean).join(" ");

  let bestProfile = DEFAULT_CTA_PROFILE;
  let bestScore = 0;

  for (const item of CTA_DOMAIN_PROFILES) {
    const pattern = new RegExp(item.match.source, "gi");
    const countMatches = (text: string) => (text.match(pattern) || []).length;
    const score =
      countMatches(titleText) * 3 +
      countMatches(techText) * 2 +
      countMatches(metaText);
    if (score > bestScore) {
      bestScore = score;
      bestProfile = item;
    }
  }

  return bestProfile;
}

/**
 * Generates project-specific CTA copy anchored to the case study's domain,
 * industry, and technology stack while respecting explicit non-boilerplate
 * editorial overrides from Sanity.
 */
function buildDynamicCaseStudyCta(
  study: SanityCaseStudyDoc,
  technologies: string[]
) {
  const customHeadline = cleanCtaText(study.ctaHeadline);
  const customSubtext = cleanCtaText(study.ctaSubtext);

  const hasCustomHeadline =
    Boolean(customHeadline) &&
    !GENERIC_CASE_STUDY_CTA_HEADLINES.has(customHeadline.toLowerCase());
  const hasCustomSubtext =
    Boolean(customSubtext) &&
    !GENERIC_CASE_STUDY_CTA_SUBTEXTS.has(customSubtext.toLowerCase());

  const topic = cleanCaseStudyCtaTopic(
    study.title || study.useCase || study.projectType
  );
  const profile = selectCtaDomainProfile(study, technologies);
  const audience = formatCtaAudience(study.industry);
  const techPhrase = formatCtaTechList(technologies);
  const techSuffix = techPhrase ? ` powered by ${techPhrase}` : "";

  return {
    headline: hasCustomHeadline ? customHeadline : formatDynamicCtaHeadline(topic),
    subtext: hasCustomSubtext
      ? customSubtext
      : `${profile.opening} Softree Technology helps ${audience} ${profile.delivery}${techSuffix}.`,
    buttonText: cleanCtaText(study.ctaButtonText) || "Schedule a Consultation",
    buttonHref: "/contact",
  };
}

function buildImpactMetrics(study: SanityCaseStudyDoc, layout: CaseStudyDetailLayout): Highlight[] {
  if (study.metrics?.length) {
    return study.metrics.slice(0, 5).map((m, i) => ({
      value: m.value || "",
      label: m.label || m.description || "",
      icon:
        MANUFACTURING_IMPACT_METRICS[i]?.icon ||
        PAYFLOW_IMPACT_METRICS[i]?.icon ||
        AI_HORIZONTAL_IMPACT_METRICS[i]?.icon,
    }))
  }
  if (layout === "manufacturing-power-platform") return []
  if (layout === "nexora-product-story") {
    if (study.metrics?.length) {
      return study.metrics.slice(0, 5).map((m, i) => ({
        value: m.value || "",
        label: m.label || m.description || "",
        icon: MANUFACTURING_IMPACT_METRICS[i]?.icon,
      }))
    }
    return [
      { value: "+65%", label: "Faster reporting cycles", icon: "trending-down" },
      { value: "-40%", label: "Reduction in manual data entry", icon: "trending-down" },
      { value: "+28%", label: "Increase in operational visibility", icon: "zap" },
      { value: "99.9%", label: "Platform uptime achieved", icon: "shield" },
      { value: "+50%", label: "User adoption across plants", icon: "users" },
    ]
  }
  if (layout === "synqlab-product-story") {
    if (study.metrics?.length) {
      return study.metrics.slice(0, 5).map((m, i) => ({
        value: m.value || "",
        label: m.label || m.description || "",
        icon: MANUFACTURING_IMPACT_METRICS[i]?.icon,
      }))
    }
    return [
      { value: "+65%", label: "Increase in reporting efficiency", icon: "trending-down" },
      { value: "-40%", label: "Reduction in manual data entry", icon: "trending-down" },
      { value: "+28%", label: "Increase in operational visibility", icon: "zap" },
      { value: "99.9%", label: "Platform uptime achieved", icon: "shield" },
      { value: "+50%", label: "User adoption across teams", icon: "users" },
    ]
  }
  if (layout === "payflow-fintech-story") {
    if (study.metrics?.length) {
      return study.metrics.slice(0, 5).map((m, i) => ({
        value: m.value || "",
        label: m.label || m.description || "",
        icon: PAYFLOW_IMPACT_METRICS[i]?.icon,
      }))
    }
    return PAYFLOW_IMPACT_METRICS
  }
  if (layout === "ai-horizontal-story" || layout === "neutrino-dashboard-story") {
    if (study.metrics?.length) {
      return study.metrics.slice(0, 4).map((m, i) => ({
        value: m.value || "",
        label: m.label || m.description || "",
        icon: AI_HORIZONTAL_IMPACT_METRICS[i]?.icon,
      }))
    }
    return AI_HORIZONTAL_IMPACT_METRICS
  }
  if (study.metrics?.length) {
    return study.metrics.slice(0, 4).map((m, i) => ({
      value: m.value || "",
      label: m.label || m.description || "",
      icon: MANUFACTURING_IMPACT_METRICS[i]?.icon,
    }))
  }
  return [
    { value: "75%", label: "Manual work reduced" },
    { value: "99.9%", label: "Uptime achieved" },
    { value: "3x", label: "Reporting speed" },
    { value: "50+", label: "Apps deployed" },
  ]
}

const MANUFACTURING_GALLERY_CAPTIONS = [
  "Executive Dashboard",
  "Workflow Automation",
  "Analytical Dashboard",
  "Mobile Experience",
]

function buildGallery(study: SanityCaseStudyDoc, layout?: CaseStudyDetailLayout): GalleryItem[] {
  const fromAssets = (study.gallery || [])
    .filter((g) => g?.asset?.url)
    .map((g) => ({ url: g.asset!.url!, alt: g.alt, caption: g.caption }))
  const fromUrls = (study.galleryUrls || [])
    .filter((g) => g?.url)
    .map((g) => ({ url: g.url!, alt: g.alt, caption: g.caption }))
  const items = [...fromAssets, ...fromUrls]
  if (layout === "manufacturing-power-platform" && items.length > 0) {
    return items.slice(0, 5).map((item, i) => ({
      ...item,
      caption: item.caption || MANUFACTURING_GALLERY_CAPTIONS[i] || item.alt,
    }))
  }
  if (items.length > 0) return items
  if (
    layout === "manufacturing-power-platform" ||
    layout === "nexora-product-story" ||
    layout === "synqlab-product-story"
  ) {
    const pack = stockPackForSlug(study.slug.current)
    return pack.gallery.map((url, i) => ({
      url,
      alt: MANUFACTURING_GALLERY_CAPTIONS[i] || "Project visual",
      caption: MANUFACTURING_GALLERY_CAPTIONS[i],
    }))
  }
  const hero = study.mainImage?.asset?.url || study.mainImageUrl
  if (!hero) return []
  return [
    { url: hero, alt: "Application dashboard", caption: "Operations command center" },
    { url: hero, alt: "Workflow designer", caption: "Automated approval flows" },
    { url: hero, alt: "Analytics view", caption: "Executive KPI dashboard" },
    { url: hero, alt: "Mobile app", caption: "Field inspection experience" },
  ]
}

function defaultBeforeAfter(): BeforeAfterRow[] {
  return [
    { metric: "Report generation", before: "3–5 days manual", after: "Same-day automated" },
    { metric: "Approval cycle", before: "48+ hours email", after: "Under 4 hours" },
    { metric: "Data accuracy", before: "~82% spreadsheet", after: "99%+ governed" },
    { metric: "App deployment", before: "6–9 months custom", after: "8–12 weeks low-code" },
  ]
}

const NEXORA_CHALLENGE_CARDS: CardItem[] = [
  {
    title: "Scattered Data",
    description:
      "Operational metrics lived across ERP, MES, and plant-floor spreadsheets — making consolidated reporting slow and unreliable.",
  },
  {
    title: "Time-Consuming",
    description:
      "Analysts spent days each month manually compiling KPI packs for leadership instead of driving actionable insights.",
  },
  {
    title: "Limited Visibility",
    description:
      "Plant managers lacked real-time visibility into production, quality, and compliance metrics across facilities.",
  },
]

const SYNQLAB_CHALLENGE_CARDS: CardItem[] = [
  ...NEXORA_CHALLENGE_CARDS,
  {
    title: "High Complexity",
    description:
      "Legacy integrations and custom scripts made every change risky — scaling to new plants required months of rework.",
  },
]

const NEXORA_APPROACH_STEPS: ApproachStep[] = [
  {
    title: "Discovery",
    description: "Stakeholder workshops, data audit, and KPI mapping across plants.",
  },
  {
    title: "Strategy",
    description: "Platform roadmap, integration architecture, and phased rollout plan.",
  },
  {
    title: "Design",
    description: "Dashboard wireframes, UX flows, and design system for analytics UI.",
  },
  {
    title: "Development",
    description: "Power Platform build, Dataverse models, and ERP/MES integrations.",
  },
  {
    title: "Testing & Launch",
    description: "UAT with plant teams, training, and phased go-live across regions.",
  },
]

const NEXORA_SOLUTION_FEATURES = [
  "Unified real-time analytics dashboard for plant and executive teams",
  "Automated data pipelines from ERP, MES, and quality systems",
  "Role-based KPI views with drill-down across 40+ facilities",
  "Scheduled reporting with export to Power BI and SharePoint",
  "Mobile-friendly inspection and approval workflows",
]

const SYNQLAB_SOLUTION_FEATURES = [
  "Real-time data synchronization across all connected sources",
  "Role-based access control with granular permissions",
  "Customizable dashboards and KPI widgets",
  "Automated alerts and anomaly detection",
  "Export and API integrations for downstream tools",
]

const PAYFLOW_CHALLENGE_CARDS: CardItem[] = [
  {
    title: "Scalability Issues",
    description:
      "Legacy monolithic architecture couldn't handle peak transaction volumes — causing throttling and failed payments during high-traffic events.",
  },
  {
    title: "Security Risks",
    description:
      "Outdated security protocols and fragmented auth systems exposed the platform to compliance gaps and potential fraud vectors.",
  },
  {
    title: "High Downtime",
    description:
      "Frequent maintenance windows and single points of failure resulted in unacceptable service interruptions for global merchants.",
  },
  {
    title: "Poor Visibility",
    description:
      "Operations teams lacked real-time dashboards to monitor transaction health, chargebacks, and regional performance metrics.",
  },
]

const PAYFLOW_SOLUTION_FEATURES = [
  "Microservices architecture with independent scaling per service",
  "Real-time fraud detection and ML-powered risk scoring",
  "Multi-region deployment with 99.99% uptime SLA",
  "Command Center dashboard with live transaction monitoring",
  "PCI-DSS compliant payment processing pipeline",
]

const AI_HORIZONTAL_CHALLENGE_CARDS: CardItem[] = [
  {
    title: "Manual Repetitive Tasks",
    description:
      "Finance and operations teams spent thousands of hours on invoice matching, approvals, and status updates that never should have been manual.",
  },
  {
    title: "Siloed Data",
    description:
      "Critical context lived across ERP, CRM, and plant systems — agents could not reason across sources without brittle one-off integrations.",
  },
  {
    title: "Slow Operations",
    description:
      "Cycle times stretched to days while leadership waited for consolidated KPIs that were already stale when they arrived.",
  },
]

const AI_HORIZONTAL_IMPACT_METRICS: Highlight[] = [
  { value: "65%", label: "Faster decision cycles", icon: "zap" },
  { value: "3.8x", label: "Workflow throughput", icon: "trending-down" },
  { value: "$6.2M+", label: "Annualized efficiency gains", icon: "shield" },
  { value: "99.9%", label: "Platform availability", icon: "shield" },
]

const PAYFLOW_IMPACT_METRICS: Highlight[] = [
  { value: "3.6X", label: "Transaction capacity", icon: "zap" },
  { value: "99.99%", label: "Uptime", icon: "shield" },
  { value: "45%", label: "Cost reduction", icon: "trending-down" },
  { value: "60%", label: "Faster deployment", icon: "clock" },
  { value: "190+", label: "Countries supported", icon: "users" },
]

const ENTERPRISE_APPROACH_STEPS: ApproachStep[] = [
  { title: "Analyse", description: "Understand workflows and business needs." },
  { title: "Design", description: "Architect target design and delivery plan." },
  { title: "Build", description: "Develop, integrate, and configure solution." },
  { title: "Test", description: "Execute validation and refine quality." },
  { title: "Deploy", description: "Operationalise with CI/CD & governance." },
]

const ENTERPRISE_ROADMAP_PHASES: RoadmapPhaseItem[] = [
  { timeframe: "Week 1–2", title: "Discovery & Planning" },
  { timeframe: "Week 3–4", title: "Architecture & Setup" },
  { timeframe: "Week 5–6", title: "Core Build & Automation" },
  { timeframe: "Week 7", title: "Integration & Testing" },
  { timeframe: "Week 8", title: "Stabilisation & Go-Live" },
]

function inferTechRole(name: string): string {
  const n = name.toLowerCase()
  if (n.includes("power apps")) return "Mobile & Canvas Apps"
  if (n.includes("power automate")) return "Workflow Automation"
  if (n.includes("dataverse")) return "Structured Cloud Data"
  if (n.includes("power bi") || n.includes("fabric")) return "Analytics & Reporting"
  if (n.includes("dynamics") || n.includes("d365") || n.includes("erp")) return "ERP Integration"
  if (n.includes("sharepoint") || n.includes("spfx")) return "Portal & Collaboration"
  if (n.includes("azure") || n.includes("devops")) return "Cloud & CI/CD Pipelines"
  if (n.includes("openai") || n.includes("copilot") || n.includes("ai")) return "AI & Orchestration"
  if (n.includes("http") || n.includes("rest") || n.includes("api")) return "API Connectivity"
  if (n.includes("barcode") || n.includes("scanner")) return "Device & Scan Capture"
  if (n.includes("sql") || n.includes("database")) return "Relational Data Store"
  return "Enterprise Integration"
}

function buildApproachSteps(study: SanityCaseStudyDoc, layout: CaseStudyDetailLayout): ApproachStep[] {
  if (layout === "enterprise-case-study") return ENTERPRISE_APPROACH_STEPS
  if (study.approachSteps?.length) {
    return study.approachSteps
      .filter((s) => s.title)
      .slice(0, 5)
      .map((s) => ({
        title: s.title!,
        description: s.description || "",
      }))
  }
  if (layout === "nexora-product-story") return NEXORA_APPROACH_STEPS
  if (layout === "synqlab-product-story") return NEXORA_APPROACH_STEPS
  return []
}

function buildSolutionFeatures(study: SanityCaseStudyDoc, layout: CaseStudyDetailLayout, bullets: string[]): string[] {
  if (study.solutionFeatures?.length) return study.solutionFeatures.slice(0, 8)
  if (bullets.length >= 5) return bullets.slice(0, 5)
  if (layout === "nexora-product-story") return NEXORA_SOLUTION_FEATURES
  if (layout === "synqlab-product-story") return SYNQLAB_SOLUTION_FEATURES
  if (layout === "payflow-fintech-story") return PAYFLOW_SOLUTION_FEATURES
  return bullets.slice(0, 5)
}

function buildOverviewBar(study: SanityCaseStudyDoc, layout: CaseStudyDetailLayout): OverviewBar | undefined {
  if (layout !== "nexora-product-story") return undefined
  const deliverableTitles =
    study.deliverables?.map((d) => d.title).filter(Boolean).join(", ") ||
    "Dashboard, Workflows, Mobile Apps, Reports"
  return {
    client: study.client || study.title,
    industry: study.industry || categoryLabel(study.category) || "Manufacturing",
    team: study.teamSize || "4 Designers, 3 Developers",
    duration: study.projectDuration || "12 Weeks",
    myRole: study.myRole || "Lead Product Designer & Developer",
    deliverables: deliverableTitles,
  }
}

export function mapCaseStudyToLayoutData(
  study: SanityCaseStudyDoc,
  related: RelatedStudy[],
  layout: CaseStudyDetailLayout,
): CaseStudyLayoutData {
  const safeRelated = (related || []).filter((r) => {
    if (!r) return false
    const s = typeof r.slug === 'string' ? r.slug : r.slug?.current
    return Boolean(s && s !== 'null' && s !== 'undefined' && s.trim() !== '')
  })

  const approachBullets =
    layout === "enterprise-case-study"
      ? listItemsFromBlocks(study.approachContent)
      : bulletsFromBlocks(study.approachContent)

  const isManufacturingLike =
    layout === "manufacturing-power-platform" || layout === "page-composer"

  const challengeCards =
    isManufacturingLike
      ? // Real CMS cards only — no fabricated fallbacks on production stories
        (study.challengeCards || []).slice(0, 3)
      : layout === "nexora-product-story"
        ? study.challengeCards && study.challengeCards.length >= 3
          ? study.challengeCards.slice(0, 3)
          : NEXORA_CHALLENGE_CARDS
        : layout === "synqlab-product-story"
          ? study.challengeCards && study.challengeCards.length >= 4
            ? study.challengeCards.slice(0, 4)
            : SYNQLAB_CHALLENGE_CARDS
          : layout === "payflow-fintech-story"
            ? study.challengeCards && study.challengeCards.length >= 4
              ? study.challengeCards.slice(0, 4)
              : PAYFLOW_CHALLENGE_CARDS
            : layout === "ai-horizontal-story" || layout === "neutrino-dashboard-story"
              ? study.challengeCards && study.challengeCards.length >= 3
                ? study.challengeCards.slice(0, 3)
                : AI_HORIZONTAL_CHALLENGE_CARDS
              : layout === "enterprise-case-study"
                ? (study.challengeCards || []).slice(0, 4)
                : study.challengeCards && study.challengeCards.length >= 3
                  ? study.challengeCards.slice(0, 4)
                  : defaultChallengeCards(
                      study.challengeSummary || plainTextFromBlocks(study.challengeContent),
                    )

  const solutionNodes =
    study.solutionArchitecture && study.solutionArchitecture.length >= 3
      ? study.solutionArchitecture.slice(0, 6)
      : isManufacturingLike
        ? study.technologies?.length
          ? defaultSolutionNodes(study.technologies)
          : []
        : defaultSolutionNodes(study.technologies || [])

  const deliverables =
    isManufacturingLike
      ? // Show exactly what editors entered; section hides itself when empty
        (study.deliverables || []).slice(0, 6)
      : study.deliverables && study.deliverables.length >= 4
        ? study.deliverables.slice(0, 6)
        : defaultDeliverables(approachBullets)

  const technologies =
    isManufacturingLike
      ? study.technologies || []
      : study.technologies?.length && study.technologies.length >= 4
      ? study.technologies
      : layout === "nexora-product-story"
        ? ["Power Apps", "Power Automate", "Dataverse", "Power BI", "SharePoint", "Azure", "React", "TypeScript"]
        : layout === "synqlab-product-story"
          ? ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS", "Docker", "Kubernetes", "Tailwind CSS"]
          : layout === "payflow-fintech-story"
            ? ["React", "TypeScript", "Node.js", "Go", "PostgreSQL", "Redis", "AWS", "Docker", "Kubernetes", "Terraform"]
            : ["Power Apps", "Power Automate", "Dataverse", "Power BI", "SharePoint", "Azure"]

  const nexoraChallengeTitle =
    layout === "nexora-product-story"
      ? "Manual Reporting Was Slow and Error-Prone"
      : undefined

  const synqlabChallengeTitle =
    layout === "synqlab-product-story" ? "Outdated, Slow & Hard to Scale" : undefined

  const payflowChallengeTitle =
    layout === "payflow-fintech-story" ? "Legacy Systems Were Holding Them Back" : undefined

  const nexoraSolutionTitle =
    layout === "nexora-product-story"
      ? "An Intelligent Dashboard That Drives Decisions"
      : undefined

  const synqlabSolutionTitle =
    layout === "synqlab-product-story" ? "A Unified Platform That Drives Decisions" : undefined

  const payflowSolutionTitle =
    layout === "payflow-fintech-story" ? "A Modern, Secure & Scalable Infrastructure" : undefined

  const slug = study.slug.current
  const isContactsApp = slug === "contacts-management-system-application"

  const challengeTitle =
    isContactsApp
      ? "Business Process Challenges"
      : nexoraChallengeTitle ||
        synqlabChallengeTitle ||
        payflowChallengeTitle ||
        (layout === "manufacturing-power-platform"
          ? "Business Process Challenges"
          : undefined)

  const approachSummaryValue =
    study.approachSummary ||
    (isContactsApp
      ? "Our Strategic Approach"
      : layout === "ai-horizontal-story" || layout === "neutrino-dashboard-story"
        ? "We architected a four-layer AI engine — agents, intelligence, automation, and governed data — so Neutrino could scale autonomous workflows without losing auditability."
        : layout === "nexora-product-story" || layout === "synqlab-product-story"
          ? "We partnered closely with stakeholders through iterative sprints — aligning discovery, design, and delivery with measurable milestones at every phase."
          : layout === "manufacturing-power-platform"
            ? "Our Strategic Approach"
            : undefined)

  const solutionTitleValue =
    isContactsApp
      ? "A unified mobile contact manager built in weeks."
      : nexoraSolutionTitle ||
        synqlabSolutionTitle ||
        payflowSolutionTitle ||
        (layout === "manufacturing-power-platform"
          ? "How we built the solution."
          : undefined)

  const outcomeTitle =
    isContactsApp
      ? "Delivering Measurable Business Outcomes"
      : layout === "manufacturing-power-platform"
        ? "Delivering Measurable Business Outcomes"
        : "What changed for the client."

  const techStackTitle =
    isContactsApp
      ? "The Power Platform and SharePoint integration layer."
      : "The full integration layer."

  const gallerySubheadingValue =
    layout === "manufacturing-power-platform"
      ? (isContactsApp
          ? "Explore the Solution Through visuals"
          : study.outcomeSummary || "Explore the Solution Through visuals")
      : undefined

  const stock = stockPackForSlug(slug)
  const gallery = buildGallery(study, layout)
  const heroUrl =
    study.mainImage?.asset?.url || study.mainImageUrl || stock.hero

  const mappedWorkflows = (study.workflows || [])
    .filter((w) => w?.title)
    .slice(0, 4)
    .map((w, idx) => ({
      title: w.title!,
      description: w.description,
      imageUrl: w.image?.asset?.url || gallery[idx]?.url || stock.gallery[idx % stock.gallery.length] || heroUrl,
      imageAlt: w.image?.alt || w.title!,
    }))

  const mappedTechItems =
    study.techStackItems && study.techStackItems.length > 0
      ? study.techStackItems
          .filter((t) => t?.name)
          .map((t) => ({ name: t.name!, role: t.role }))
      : technologies.slice(0, 8).map((tech) => ({
          name: tech,
          role: inferTechRole(tech),
        }))

  const mappedRoadmap =
    layout === "enterprise-case-study"
      ? ENTERPRISE_ROADMAP_PHASES
      : study.roadmapPhases && study.roadmapPhases.length > 0
        ? study.roadmapPhases
            .filter((p) => p?.timeframe || p?.title)
            .slice(0, 6)
            .map((p) => ({
              timeframe: p.timeframe || "",
              title: p.title || "",
            }))
        : ENTERPRISE_ROADMAP_PHASES

  const archInputs = (study.architectureDiagram?.inputs || [])
    .filter((n) => n?.title)
    .map((n) => ({ title: n.title!, subtitle: n.subtitle }))
  const archOutputs = (study.architectureDiagram?.outputs || [])
    .filter((n) => n?.title)
    .map((n) => ({ title: n.title!, subtitle: n.subtitle }))
  const archHubSteps = (study.architectureDiagram?.hubSteps || []).filter(Boolean)

  return {
    slug: study.slug.current,
    layout,
    title: study.heroHeadline || study.title,
    heroTitleHighlight: study.heroTitleHighlight,
    heroEyebrow: study.heroEyebrow,
    clientLogoUrl: study.clientLogo?.asset?.url,
    headerTitle:
      study.headerTitle ||
      (layout === "nexora-product-story"
        ? "Building a Scalable Analytics Platform for Real-time Plant Insights"
        : layout === "synqlab-product-story"
          ? "Building a Scalable Analytics Platform for Real-time Insights"
          : layout === "payflow-fintech-story"
            ? "Building a Scalable Payment Infrastructure for Global Businesses"
            : layout === "neutrino-dashboard-story"
              ? "Building the AI Operating System for Enterprise Automation"
              : layout === "ai-horizontal-story"
                ? "Building the Future of AI Automation"
                : study.title) ||
      "Power Platform Modernization for a Global Manufacturing Company",
    excerpt:
      study.excerpt ||
      (layout === "synqlab-product-story"
        ? "We partnered with the client to design and build a modern analytics platform that transforms scattered operational data into real-time, actionable insights for teams and leadership."
        : layout === "payflow-fintech-story"
          ? "We partnered with PayFlow to rebuild their payment infrastructure from the ground up — delivering a cloud-native platform capable of processing millions of transactions daily across 190+ countries."
          : layout === "ai-horizontal-story" || layout === "neutrino-dashboard-story"
            ? "Softree partnered with Neutrino AI to design a governed intelligence engine — autonomous agents, real-time operations, and enterprise-grade automation on one platform."
            : "Softree delivered a unified low-code platform that connected plant operations, automated compliance workflows, and gave leadership real-time visibility across 40+ facilities worldwide."),
    client: study.client || study.title,
    clientDetails: study.clientDetails,
    companySize: study.companySize,
    category: study.category,
    industry: study.industry || categoryLabel(study.category),
    engagementType: study.engagementType || study.servicesProvided || "Solution Design & Implementation",
    accentColor: study.accentColor || ACCENT,
    heroImageUrl: heroUrl,
    heroImageAlt: study.mainImage?.alt || study.client || study.title,
    videoUrl: study.videoUrl,
    highlights: buildHighlights(study, layout),
    useCase: study.useCase,
    scaleOfOperation: study.scaleOfOperation,
    snapshot:
      layout === "manufacturing-power-platform"
        ? {
            // Real values only — OverviewSection skips empty entries
            projectType: study.projectType || "",
            industry: study.industry || "",
            region: study.region || study.location || "",
            duration: study.projectDuration || "",
            teamSize: study.teamSize || "",
            users: study.endUsers || "",
          }
        : layout === "synqlab-product-story"
          ? {
              projectType: study.projectType || categoryLabel(study.category) || "SaaS / Analytics",
              industry: study.industry || "SaaS / Analytics",
              region: study.region || study.location || "Global",
              duration: study.projectDuration || "6 Months",
              teamSize: study.teamSize || "4 Designers, 3 Developers",
              users: study.endUsers || "2,400+ platform users",
            }
          : layout === "payflow-fintech-story"
            ? {
                projectType: study.projectType || "Payment Infrastructure",
                industry: study.industry || "Fintech",
                region: study.region || study.location || "Global — 190+ countries",
                duration: study.projectDuration || "8 Months",
                teamSize: study.teamSize || "5 Engineers",
                users: study.endUsers || "10M+ daily transactions",
              }
            : layout === "ai-horizontal-story" || layout === "neutrino-dashboard-story"
              ? {
                  projectType: study.projectType || "AI Automation Platform",
                  industry: study.industry || "Enterprise AI",
                  region: study.region || study.location || "North America & EMEA",
                  duration: study.projectDuration || "12 Months",
                  teamSize: study.teamSize || "18 Engineers",
                  users: study.endUsers || "2,400+ operators",
                }
              : {
              projectType: study.projectType || categoryLabel(study.category) || "Power Platform",
              industry: study.industry || "Manufacturing",
              region: study.region || study.location || "Global — 12 countries",
              duration: study.projectDuration || "14 months",
              teamSize: study.teamSize || "8 specialists",
              users: study.endUsers || "2,400+ plant users",
            },
    challengeHeading: "The Client Challenge",
    challengeTitle,
    challengeSubheading:
      study.challengeSummary ||
      (layout === "payflow-fintech-story"
        ? "The client's legacy payment stack couldn't scale with global growth — fragmented systems, security vulnerabilities, and frequent downtime threatened merchant trust and revenue."
        : layout === "synqlab-product-story"
        ? "The client's legacy analytics stack couldn't keep pace with growth — fragmented data, slow reporting, and limited visibility made scaling to new markets nearly impossible."
        : layout === "nexora-product-story"
          ? "A global manufacturer relied on fragmented spreadsheets and delayed reports — leadership needed a single source of truth for real-time plant performance."
          : layout === "manufacturing-power-platform"
            ? study.challengeSummary || ""
            : "A global manufacturer needed to replace fragmented tools with a governed, scalable platform."),
    challengeCards,
    challengeBody: (study.challengeContent || study.challenge) as PTBlock[] | undefined,
    approachBody: (study.approachContent || study.approach || study.solution) as PTBlock[] | undefined,
    outcomeBody: (study.outcomeContent || study.outcome || study.result) as PTBlock[] | undefined,
    extraBody: study.body as PTBlock[] | undefined,
    approachHeading:
      layout === "nexora-product-story" || layout === "synqlab-product-story"
        ? "A Collaborative & Agile Approach"
        : undefined,
    approachSummary: approachSummaryValue,
    approachSteps: buildApproachSteps(study, layout),
    solutionHeading:
      layout === "manufacturing-power-platform"
        ? "How we delivered"
        : "Our Solution Architecture",
    solutionTitle: solutionTitleValue,
    solutionSummary:
      study.solutionSummary ||
      (layout === "payflow-fintech-story"
        ? "We designed and built a cloud-native payment platform with microservices architecture, real-time fraud detection, and global scalability — enabling the client to process millions of transactions daily."
        : layout === "ai-horizontal-story" || layout === "neutrino-dashboard-story"
          ? "A unified operations command center where autonomous agents, live KPIs, and audit-ready workflows run on a single governed platform."
          : layout === "synqlab-product-story"
            ? "We delivered a unified analytics platform that consolidates operational data, automates reporting, and surfaces real-time KPIs for teams and leadership."
            : layout === "nexora-product-story"
              ? "We delivered a unified Power Platform analytics suite that consolidates operational data, automates reporting, and surfaces real-time KPIs for plant and executive teams."
              : layout === "manufacturing-power-platform"
                ? study.approachSummary || study.outcomeSummary
                : undefined),
    solutionFeatures: buildSolutionFeatures(study, layout, approachBullets),
    resultsHeading:
      layout === "nexora-product-story" || layout === "synqlab-product-story"
        ? "Delivering Impact That Matters"
        : layout === "payflow-fintech-story"
          ? "Delivering Results That Matter"
          : undefined,
    overviewBar: buildOverviewBar(study, layout),
    servicesProvided:
      study.servicesProvided ||
      (layout === "nexora-product-story"
        ? "Product Design, Power Platform Development"
        : layout === "payflow-fintech-story"
          ? "Architecture, Backend Dev, DevOps"
          : undefined),
    liveUrl: study.liveUrl,
    solutionNodes,
    deliverablesHeading: "What We Delivered",
    deliverables,
    gallery,
    galleryHeading:
      layout === "manufacturing-power-platform" ? "What we shipped" : undefined,
    gallerySubheading: gallerySubheadingValue,
    outcomeHeading: "The Outcome",
    outcomeTitle,
    techStackHeading: "Technology Stack",
    techStackTitle,
    techStackSummary:
      study.techStackSummary ||
      "A modern, integrated toolset to deliver reliable and scalable enterprise delivery.",
    techStackItems: mappedTechItems,
    architectureDiagram: resolveDynamicArchitecture({
      title: study.title,
      category: study.category,
      industry: study.industry || categoryLabel(study.category),
      projectType: study.projectType,
      client: study.client,
      technologies,
      servicesProvided: study.servicesProvided,
      challengeCards,
      solutionFeatures: study.solutionFeatures?.length ? study.solutionFeatures : approachBullets,
      approachSteps: buildApproachSteps(study, layout).map((s) => s.title),
      highlights: buildHighlights(study, layout),
      challengeText: study.challengeSummary || plainTextFromBlocks(study.challengeContent),
      solutionText: study.solutionSummary || plainTextFromBlocks(study.approachContent),
      outcomeText: study.outcomeSummary || plainTextFromBlocks(study.outcomeContent),
      existingDiagram:
        study.architectureDiagram?.diagramImage?.asset?.url ||
        archInputs.length > 0 ||
        archOutputs.length > 0 ||
        archHubSteps.length > 0 ||
        Boolean(study.architectureDiagram?.hubTitle)
          ? {
              diagramImageUrl: study.architectureDiagram?.diagramImage?.asset?.url,
              diagramImageAlt: study.architectureDiagram?.diagramImage?.alt || `${study.title} solution architecture`,
              inputs: archInputs,
              hubTitle: study.architectureDiagram?.hubTitle,
              hubSteps: archHubSteps,
              outputs: archOutputs,
            }
          : undefined,
    }),
    workflowsHeading: study.workflowsHeading || "Key Workflows",
    workflowsSummary:
      study.workflowsSummary ||
      "Core operational workflows streamlined and automated across the platform.",
    workflows:
      mappedWorkflows.length > 0
        ? mappedWorkflows
        : deliverables.slice(0, 3).map((d, idx) => ({
            title: cleanPhraseTitle(d.title, 5),
            description: d.description,
            imageUrl: gallery[idx]?.url || stock.gallery[idx % stock.gallery.length] || heroUrl,
            imageAlt: d.title,
          })),
    roadmapHeading: study.roadmapHeading || "Implementation Roadmap",
    roadmapSummary:
      study.roadmapSummary ||
      "A high-level phased timeline for end-to-end implementation and rollout.",
    roadmapPhases: mappedRoadmap,
    impactHeading: "Business Impact",
    businessImpactSummary:
      study.businessImpactSummary ||
      "Measurable improvements in operational efficiency, visibility, and delivery confidence.",
    impactMetrics: buildImpactMetrics(study, layout),
    technologies,
    testimonial:
      layout === "manufacturing-power-platform" && study.testimonial?.quote
        ? {
            quote: study.testimonial.quote,
            name: study.testimonial.name,
            role: study.testimonial.role,
            company: study.testimonial.company || study.client,
            location: study.testimonial.location,
            avatarUrl: study.testimonial.avatar?.asset?.url,
          }
        : layout === "nexora-product-story"
          ? {
              quote:
                study.testimonial?.quote ||
                "Softree transformed how we see our operations. We went from delayed spreadsheet reports to real-time dashboards in weeks — and our plant teams actually use it every day.",
              name: study.testimonial?.name || "James Carter",
              role: study.testimonial?.role || "Director of Operations",
              company: study.testimonial?.company || study.client || "Global Manufacturing Company",
              avatarUrl: study.testimonial?.avatar?.asset?.url,
            }
          : layout === "synqlab-product-story"
            ? {
                quote:
                  study.testimonial?.quote ||
                  "Softree transformed our data chaos into clarity. We went from scattered spreadsheets to a unified platform in weeks — and our teams adopted it because it was built for how they actually work.",
                name: study.testimonial?.name || "Michael Anderson",
                role: study.testimonial?.role || "CTO",
                company: study.testimonial?.company || study.client || "DataCore",
                avatarUrl: study.testimonial?.avatar?.asset?.url,
              }
            : layout === "payflow-fintech-story"
              ? {
                  quote:
                    study.testimonial?.quote ||
                    "Softree rebuilt our entire payment infrastructure in months, not years. We went from struggling with 800K daily transactions to handling 2.8M+ with zero downtime — and our fraud detection is now best-in-class.",
                  name: study.testimonial?.name || "Daniel Morris",
                  role: study.testimonial?.role || "CTO",
                  company: study.testimonial?.company || study.client || "PayFlow",
                  avatarUrl: study.testimonial?.avatar?.asset?.url,
                }
              : layout === "ai-horizontal-story" || layout === "neutrino-dashboard-story"
                ? {
                    quote:
                      study.testimonial?.quote ||
                      "Softree gave us an automation stack we actually trust. Agents handle the busywork, leadership sees live KPIs, and every decision stays auditable — that is the future we were aiming for.",
                    name: study.testimonial?.name || "David Chen",
                    role: study.testimonial?.role || "CTO",
                    company: study.testimonial?.company || study.client || "Neutrino AI",
                    avatarUrl:
                      study.testimonial?.avatar?.asset?.url,
                  }
                : study.testimonial?.quote
          ? {
              quote: study.testimonial.quote,
              name: study.testimonial.name,
              role: study.testimonial.role,
              company: study.testimonial.company,
              location: study.testimonial.location,
              avatarUrl: study.testimonial.avatar?.asset?.url,
            }
          : undefined,
    beforeAfter: study.beforeAfter?.length
      ? study.beforeAfter
      : (layout === "manufacturing-power-platform" ||
         (study.highlights?.length && study.highlights.some(h => h.value && h.value !== "—" && h.value !== "-")) ||
         study.metrics?.length ||
         study.keyResults?.length)
        ? []
        : defaultBeforeAfter(),
    cta: buildDynamicCaseStudyCta(study, technologies),
    relatedService:
      study.relatedServiceTitle || study.relatedServiceUrl || study.relatedServicePrefix
        ? {
            prefix: study.relatedServicePrefix,
            title: study.relatedServiceTitle,
            url: study.relatedServiceUrl ? toRenderHref(study.relatedServiceUrl) || study.relatedServiceUrl : undefined,
          }
        : undefined,
    related: safeRelated,
    faqs: buildFaqs(study, layout),
    sectionImages:
      isManufacturingLike
        ? {
            hero: heroUrl,
            heroAlt: study.mainImage?.alt || study.client || study.title,
            challenge: gallery[1]?.url || stock.challenge,
            solutionDashboard: gallery[2]?.url || gallery[0]?.url || stock.solution,
            testimonial: study.testimonial?.avatar?.asset?.url,
          }
        : layout === "nexora-product-story" || layout === "synqlab-product-story"
          ? {
              hero: heroUrl,
              heroAlt: study.mainImage?.alt || study.client || study.title,
              solutionDashboard: gallery[0]?.url || stock.solution,
              challenge: gallery[1]?.url || stock.challenge,
            }
          : undefined,
    publishedAt: study.publishedAt,
    updatedAt: study._updatedAt,
    pdfUrl: study.pdfUrl,
  }
}
