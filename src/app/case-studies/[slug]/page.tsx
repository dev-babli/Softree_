import { sanityFetch } from "@/cms/lib/fetch"
import { readClient } from "@/cms/lib/readClient"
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
import type { SanityCaseStudyDoc } from "@/components/case-studies/layouts/mapCaseStudyData"
import type { RelatedStudy } from "@/components/case-studies/layouts/types"
import type { CaseStudyComposerSection } from "@/components/case-studies/composer/types"
import { isPremiumLayout } from "@/lib/case-study-layouts"
import { ogImages, pageOgImage, SITE_URL, twitterImages } from "@/lib/site-metadata"

export const dynamic = "force-dynamic"

type CaseStudyDoc = SanityCaseStudyDoc & {
  storyType?: "standard" | "transformation" | "product-showcase"
  metaTitle?: string
  metaDescription?: string
  ogImage?: { asset?: { url?: string } } | null
  composerSections?: CaseStudyComposerSection[]
}

export async function generateStaticParams() {
  const slugs = await readClient.fetch<string[]>(allCaseStudySlugsQuery)
  return (slugs || [])
    .filter((slug) => slug && slug !== 'null' && slug !== 'undefined' && slug.trim() !== '')
    .map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  if (!slug || slug === 'null' || slug === 'undefined' || slug.trim() === '') {
    return { title: "Case Study Not Found" }
  }

  const study = await sanityFetch<CaseStudyDoc | null>(caseStudyBySlugQuery, { slug }, { tags: ['caseStudy', `caseStudy:${slug}`] })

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

export default async function CaseStudyDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ layout?: string }>
}) {
  const { slug } = await params
  if (!slug || slug === 'null' || slug === 'undefined' || slug.trim() === '') {
    notFound()
  }

  const { layout: layoutOverride } = await searchParams
  const study = await sanityFetch<CaseStudyDoc | null>(caseStudyBySlugQuery, { slug }, { tags: ['caseStudy', `caseStudy:${slug}`] })
  if (!study || !study.title) notFound()

  let related: RelatedStudy[] = (study.relatedCaseStudies || []).filter(
    (r) => r && r.slug && ((r.slug.current && r.slug.current !== 'null' && r.slug.current !== 'undefined') || (typeof r.slug === 'string' && r.slug !== 'null' && r.slug !== 'undefined'))
  )
  if (!related || related.length === 0) {
    const fetchedRelated = await sanityFetch<RelatedStudy[]>(relatedCaseStudiesFallbackQuery, { slug }, { tags: ['caseStudy'] })
    related = (fetchedRelated || []).filter(
      (r) => r && r.slug && ((r.slug.current && r.slug.current !== 'null' && r.slug.current !== 'undefined') || (typeof r.slug === 'string' && r.slug !== 'null' && r.slug !== 'undefined'))
    )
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
  const faqs = collectFaqItems({
    metaTitle: study.metaTitle,
    metaDescription: study.metaDescription,
    faqSchema: (study as { faqSchema?: { question: string; answer: string }[] }).faqSchema,
    composerSections: study.composerSections,
  })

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
        study={
          layoutOverride && isPremiumLayout(layoutOverride)
            ? { ...study, detailLayout: layoutOverride }
            : { ...study, detailLayout: "education-edtech-story" }
        }
        related={related}
        slug={slug}
        initialBlogCategories={blogCategories}
        initialCaseStudyCategories={caseStudyCategories}
        designTokens={designTokens}
        forceLayout={
          layoutOverride && isPremiumLayout(layoutOverride)
            ? layoutOverride
            : "education-edtech-story"
        }
      />
    </>
  )
}
