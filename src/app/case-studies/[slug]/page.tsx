import { sanityFetch } from "@/cms/lib/fetch"
import { cmsCdnClient } from "@/cms/lib/client"
import {
  allCaseStudySlugsQuery,
  caseStudyBySlugQuery,
  relatedCaseStudiesFallbackQuery,
} from "@/cms/lib/queries/queries"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudyPageRenderer } from "@/components/case-studies/CaseStudyPageRenderer"
import { getNavigationData } from "@/components/sections/navigation-server"
import { fetchDesignTokens } from "@/lib/fetch-design-tokens"
import { buildBlogJsonLdGraph } from "@/lib/structured-data"
import { collectFaqItems } from "@/cms/lib/studio/aeoCompleteness"
import { generateCaseStudyFaqs } from "@/cms/lib/studio/generateCaseStudyFaqs"
import type { SanityCaseStudyDoc } from "@/components/case-studies/layouts/mapCaseStudyData"
import type { RelatedStudy } from "@/components/case-studies/layouts/types"
import type { CaseStudyComposerSection } from "@/components/case-studies/composer/types"
import { ogImages, pageOgImage, SITE_URL, twitterImages } from "@/lib/site-metadata"

export const dynamic = "force-dynamic"
export const revalidate = 0
export const dynamicParams = true

type CaseStudyDoc = SanityCaseStudyDoc & {
  storyType?: "standard" | "transformation" | "product-showcase"
  metaTitle?: string
  metaDescription?: string
  ogImage?: { asset?: { url?: string } } | null
  composerSections?: CaseStudyComposerSection[]
}

export async function generateStaticParams() {
  try {
    const slugs = await cmsCdnClient.fetch<string[]>(allCaseStudySlugsQuery)
    // Prerender top 5 case studies at build time; remaining pages serve via on-demand ISR
    return (slugs || [])
      .filter((slug) => slug && slug !== 'null' && slug !== 'undefined' && slug.trim() !== '')
      .slice(0, 5)
      .map((slug) => ({ slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  if (!slug || slug === 'null' || slug === 'undefined' || slug.trim() === '') {
    return { title: "Case Study Not Found" }
  }

  let study: CaseStudyDoc | null = null
  try {
    study = await sanityFetch<CaseStudyDoc | null>(
      caseStudyBySlugQuery,
      { slug },
      { tags: ['caseStudy', `caseStudy:${slug}`], revalidate: 0 },
    )
  } catch {
    return { title: "Case Study Not Found" }
  }

  if (!study || !study.title) return { title: "Case Study Not Found" }

  const title = study.metaTitle || `${study.title} | Customer Story`
  const description =
    study.metaDescription ||
    study.excerpt ||
    `Read how ${study.client || study.title} partnered with Softree Technology.`

  const ogImage = pageOgImage(`/case-studies/${slug}`, title)

  return {
    title: /\bsoftree\s+technology\b/i.test(title) ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `${SITE_URL}/case-studies/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE_URL}/case-studies/${slug}`,
      images: ogImages(ogImage),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: twitterImages(ogImage),
    },
  }
}

function normToken(v?: string): string {
  return (v || "").toLowerCase().trim()
}

function domainSignalSet(item: {
  category?: string
  industry?: string
  useCase?: string
  technologies?: string[]
  title?: string
}): Set<string> {
  const combined = [
    item.category,
    item.industry,
    item.useCase,
    ...(item.technologies || []),
    item.title,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()

  const signals = new Set<string>()
  const buckets: Array<[string, RegExp]> = [
    ["power-platform", /power\s*platform|power\s*apps|power\s*automate|dataverse|power\s*pages|dynamics/],
    ["ai-automation", /\bai\b|openai|copilot|agent|llm|automation|nlp|ml/],
    ["data-analytics", /power\s*bi|fabric|synapse|databricks|tableau|ssrs|analytics|warehouse|etl/],
    ["sharepoint-m365", /sharepoint|spfx|microsoft\s*365|m365|teams/],
    ["web-app-modernization", /next\.?js|react|typescript|web|portal|modernization|migration/],
    ["qa-testing", /\bqa\b|playwright|selenium|testing|regression/],
  ]
  for (const [label, pattern] of buckets) {
    if (pattern.test(combined)) signals.add(label)
  }
  return signals
}

function pickRelatedCaseStudies(
  study: CaseStudyDoc,
  candidates: RelatedStudy[],
  limit = 3,
): RelatedStudy[] {
  const valid = (candidates || []).filter(
    (r) =>
      r &&
      r.slug &&
      ((r.slug.current && r.slug.current !== "null" && r.slug.current !== "undefined") ||
        (typeof r.slug === "string" && r.slug !== "null" && r.slug !== "undefined")),
  )
  if (valid.length <= limit) return valid

  const targetCat = normToken(study.category)
  const targetInd = normToken(study.industry)
  const targetUseCase = normToken(study.useCase)
  const targetTechs = new Set((study.technologies || []).map(normToken).filter(Boolean))
  const targetSignals = domainSignalSet(study)

  const scored = valid.map((candidate, index) => {
    let score = 0
    const candCat = normToken(candidate.category)
    const candInd = normToken(candidate.industry)
    const candUseCase = normToken(candidate.useCase)

    if (targetCat && candCat && targetCat === candCat) score += 120
    if (targetInd && candInd && targetInd === candInd) score += 45
    if (targetUseCase && candUseCase && targetUseCase === candUseCase) score += 35

    for (const tech of candidate.technologies || []) {
      const t = normToken(tech)
      if (t && targetTechs.has(t)) score += 18
    }

    const candSignals = domainSignalSet(candidate)
    for (const sig of candSignals) {
      if (targetSignals.has(sig)) score += 28
    }

    return { candidate, score, index }
  })

  scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
  return scored.slice(0, limit).map((s) => s.candidate)
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!slug || slug === 'null' || slug === 'undefined' || slug.trim() === '') {
    notFound()
  }

  let study: CaseStudyDoc | null = null
  try {
    study = await sanityFetch<CaseStudyDoc | null>(
      caseStudyBySlugQuery,
      { slug },
      { tags: ['caseStudy', `caseStudy:${slug}`], revalidate: 0 },
    )
  } catch {
    notFound()
  }
  if (!study || !study.title) notFound()

  let related: RelatedStudy[] = (study.relatedCaseStudies || []).filter(
    (r) => r && r.slug && ((r.slug.current && r.slug.current !== 'null' && r.slug.current !== 'undefined') || (typeof r.slug === 'string' && r.slug !== 'null' && r.slug !== 'undefined'))
  )
  if (!related || related.length === 0) {
    try {
      const fetchedRelated = await sanityFetch<RelatedStudy[]>(
        relatedCaseStudiesFallbackQuery,
        { slug },
        { tags: ['caseStudy'], revalidate: 0 },
      )
      related = pickRelatedCaseStudies(study, fetchedRelated || [], 3)
    } catch {
      related = []
    }
  }

  const [{ blogCategories, caseStudyCategories }, designTokens] = await Promise.all([
    getNavigationData(),
    fetchDesignTokens(),
  ])

  const canonicalUrl = `${SITE_URL}/case-studies/${slug}`
  const ogImage = pageOgImage(`/case-studies/${slug}`, study.metaTitle || study.title).url
  const description =
    study.metaDescription ||
    study.excerpt ||
    `Read how ${study.client || study.title} partnered with Softree Technology.`
  const collectedFaqs = collectFaqItems({
    metaTitle: study.metaTitle,
    metaDescription: study.metaDescription,
    faqSchema: (study as { faqSchema?: { question: string; answer: string }[] }).faqSchema,
    composerSections: study.composerSections,
  })
  const legacyValidFaqs = (study.faqs || [])
    .filter((f) => Boolean(f?.question?.trim() && f?.answer?.trim()))
    .map((f) => ({ question: f.question!.trim(), answer: f.answer!.trim() }))
  const faqs =
    collectedFaqs.length > 0
      ? collectedFaqs
      : legacyValidFaqs.length > 0
        ? legacyValidFaqs
        : generateCaseStudyFaqs(study).map(({ question, answer }) => ({ question, answer }))

  const jsonLdGraph = buildBlogJsonLdGraph({
    headline: study.metaTitle || study.title,
    description,
    url: canonicalUrl,
    datePublished: study.publishedAt,
    dateModified: study._updatedAt,
    image: ogImage,
    faqs,
    breadcrumb: {
      rootName: "Case Studies",
      rootUrl: `${SITE_URL}/case-studies`,
    },
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      <CaseStudyPageRenderer
        study={{ ...study, detailLayout: "enterprise-case-study" }}
        related={related}
        slug={slug}
        initialBlogCategories={blogCategories}
        initialCaseStudyCategories={caseStudyCategories}
        designTokens={designTokens}
        forceLayout="enterprise-case-study"
      />
    </>
  )
}
