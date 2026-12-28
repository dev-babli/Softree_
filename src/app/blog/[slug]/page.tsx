import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock,
  Clock3,
  FileText,
  Home,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import CopyLinkButton from '@/components/blog/CopyLinkButton'
import BlogTocCard, { type BlogTocItem } from '@/components/blog/BlogTocCard'
import BlogFaqAccordion from '@/components/blog/BlogFaqAccordion'
import BlogReadingProgress from '@/components/blog/BlogReadingProgress'
import BlogSectionHeading from '@/components/blog/BlogSectionHeading'
import ComposerBlogBody, {
  extractComposerExcerptFallback,
  extractComposerFaqs,
  extractComposerTocItems,
} from '@/components/blog/ComposerBlogBody'
import '@/components/blog/publishedBlog.css'
import NavigationServer from '@/components/sections/navigation-server'
import Footer from '@/components/sections/footer'
import type { CaseStudyComposerSection } from '@/components/case-studies/composer/types'
import { sharedPortableTextTypes } from '@/components/portable-text/contentBlockTypes'
import { cmsClient } from '@/cms/lib/client'
import { sanityFetch } from '@/cms/lib/fetch'
import {
  allPostSlugsQuery,
  latestBlogsQuery,
  postBySlugQuery,
  relatedPostsQuery,
} from '@/cms/lib/queries/queries'
import { buildArticleJsonLd } from '@/lib/structured-data'
import { ogImages, pageOgImage, SITE_URL, twitterImages } from '@/lib/site-metadata'
import { type BlogCtaCardData } from '@/components/blog/BlogPillarSubpageCtas'
import { pickRelatedPosts, type RelatedPostCandidate } from '@/lib/related-posts'
import { promotePlainTextListBlocks } from '@/lib/promote-portable-text-lists'
import {
  resolveDynamicRelatedServices,
  toRenderHref,
} from '@/lib/services/resolveDynamicRelatedServices'

function toPlainText(value: unknown): string {
  if (!value) return ''

  if (typeof value === 'string') {
    return value.trim()
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => toPlainText(item))
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
  }

  if (typeof value === 'object') {
    const entry = value as { text?: unknown; children?: unknown[] }

    if (typeof entry.text === 'string') {
      return entry.text.trim()
    }

    if (Array.isArray(entry.children)) {
      return entry.children
        .map((child) => toPlainText(child))
        .filter(Boolean)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
    }
  }

  return ''
}

function slugifyHeading(text: string): string {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
  return cleaned || 'section'
}

function allocateHeadingId(text: string, seen: Map<string, number>): string {
  const base = slugifyHeading(text)
  const count = seen.get(base) || 0
  seen.set(base, count + 1)
  return count === 0 ? base : `${base}-${count + 1}`
}

function detectPrimaryHeadingStyle(body: unknown[] | undefined): 'h2' | 'h3' | 'h1' {
  let hasH2 = false
  let hasH3 = false
  let hasH1 = false
  for (const block of body || []) {
    if (!block || typeof block !== 'object') continue
    const entry = block as { _type?: string; style?: string }
    if (entry._type !== 'block') continue
    if (entry.style === 'h2') hasH2 = true
    else if (entry.style === 'h3') hasH3 = true
    else if (entry.style === 'h1') hasH1 = true
  }
  if (hasH2) return 'h2'
  if (hasH3) return 'h3'
  if (hasH1) return 'h1'
  return 'h2'
}

function extractBodyTocItems(
  body: unknown[] | undefined,
  opts: {
    primaryStyle: 'h2' | 'h3' | 'h1'
    hasKeyTakeaway: boolean
    hasFaqs: boolean
  },
): BlogTocItem[] {
  const items: BlogTocItem[] = []
  const seen = new Map<string, number>()

  for (const block of body || []) {
    if (!block || typeof block !== 'object') continue
    const entry = block as { _type?: string; style?: string; children?: unknown[] }
    if (entry._type !== 'block' || entry.style !== opts.primaryStyle) continue
    const label = toPlainText(entry.children)
    if (!label) continue
    items.push({
      id: allocateHeadingId(label, seen),
      label,
    })
  }

  if (opts.hasKeyTakeaway) {
    items.push({ id: 'key-takeaway', label: 'Key Takeaway' })
  }
  if (opts.hasFaqs) {
    items.push({ id: 'faqs', label: 'FAQs' })
  }

  return items
}

interface CustomCtaPanelData {
  headline?: string | null
  description?: string | null
  buttonText?: string | null
  url?: string | null
}

interface BlogPostDocument {
  _id: string
  _updatedAt?: string
  title: string
  slug: { current: string }
  excerpt?: string
  displayMode?: string
  layoutRecipe?: string
  heroEyebrow?: string
  heroHighlights?: { value: string; label: string }[]
  publishedAt?: string
  readingTime?: number
  showShareLinks?: boolean
  keyTakeaway?: string
  status?: string
  author?: {
    name?: string
    bio?: unknown
    image?: { asset?: { url: string }; alt?: string }
  }
  categories?: { _id?: string; title: string; slug: { current: string } }[]
  mainImage?: { asset?: { url: string }; alt?: string }
  body?: unknown[]
  metaTitle?: string
  metaDescription?: string
  focusKeyword?: string
  secondaryKeywords?: string[]
  faqSchema?: { _key?: string; question: string; answer: string }[]
  ogImage?: { asset?: { url: string } }
  subpageCta?: BlogCtaCardData | null
  pillarCta?: BlogCtaCardData | null
  sidebarCta?: CustomCtaPanelData | null
  bottomCta?: CustomCtaPanelData | null
  composerSections?: CaseStudyComposerSection[]
}

function createBlogPortableTextComponents(
  seenHeadingIds: Map<string, number>,
  primaryStyle: 'h2' | 'h3' | 'h1' = 'h2',
  headingNumberById?: Map<string, number>,
): PortableTextComponents {
  const renderPrimaryHeading = (
    Tag: 'h1' | 'h2' | 'h3',
    value: unknown,
    children: React.ReactNode,
  ) => {
    const text = toPlainText(
      (value as { children?: unknown[] } | undefined)?.children ?? children,
    )
    const id = allocateHeadingId(text || 'section', seenHeadingIds)
    const stepNumber = headingNumberById?.get(id)
    return (
      <BlogSectionHeading id={id} as={Tag} stepNumber={stepNumber}>
        {children}
      </BlogSectionHeading>
    )
  }

  return {
    block: {
      h1: ({ value, children }) =>
        primaryStyle === 'h1' ? (
          renderPrimaryHeading('h1', value, children)
        ) : (
          <h1 className="mt-8 mb-4 text-3xl font-extrabold tracking-tight text-[#b82c0a] sm:text-4xl">
            {children}
          </h1>
        ),
      h2: ({ value, children }) =>
        primaryStyle === 'h2' ? (
          renderPrimaryHeading('h2', value, children)
        ) : (
          <h2 className="mt-9 mb-3.5 flex items-center gap-2.5 text-[1.4rem] font-extrabold tracking-[-0.02em] text-[#b82c0a] sm:text-[1.6rem]">
            <span className="h-5 w-1 shrink-0 rounded-full bg-[#ff461e]" aria-hidden />
            <span>{children}</span>
          </h2>
        ),
      h3: ({ value, children }) =>
        primaryStyle === 'h3' ? (
          renderPrimaryHeading('h3', value, children)
        ) : (
          <h3 className="mt-8 mb-3 flex items-center gap-2.5 text-[1.22rem] font-bold tracking-[-0.015em] text-[#c82d09] sm:text-[1.34rem]">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#ff461e] ring-4 ring-[#fff2ec]"
              aria-hidden
            />
            <span>{children}</span>
          </h3>
        ),
      h4: ({ children }) => (
        <h4 className="mt-6 mb-2 border-l-2 border-[#ff461e]/60 pl-3 text-[1.06rem] font-bold text-[#b82c0a]">
          {children}
        </h4>
      ),
      normal: ({ children }) => (
        <p className="mb-5 text-[17px] leading-[1.8] text-[#334155] sm:text-[18px]">
          {children}
        </p>
      ),
      blockquote: ({ children }) => (
        <blockquote className="my-7 rounded-r-xl border-l-4 border-[#ff461e] bg-[#fff6f2] px-5 py-4 text-[17px] leading-relaxed text-slate-800 italic">
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => <ul>{children}</ul>,
      number: ({ children }) => <ol>{children}</ol>,
    },
    listItem: {
      bullet: ({ children }) => <li>{children}</li>,
      number: ({ children }) => <li>{children}</li>,
    },
    marks: {
      strong: ({ children }) => <strong className="font-semibold text-[#0f172a]">{children}</strong>,
      em: ({ children }) => <em className="italic text-[#334155]">{children}</em>,
      underline: ({ children }) => <span className="underline underline-offset-2">{children}</span>,
      code: ({ children }) => (
        <code className="rounded-md border border-[#ffd8c7]/80 bg-[#fff5f0] px-1.5 py-0.5 font-mono text-[0.88em] font-medium text-[#b93815]">
          {children}
        </code>
      ),
      'strike-through': ({ children }) => <s className="text-slate-400">{children}</s>,
      link: ({ value, children }) => (
        <a
          href={value?.href}
          target={value?.blank ? '_blank' : undefined}
          rel={value?.blank ? 'noopener noreferrer' : undefined}
          className="font-medium text-[#0f5cc0] underline decoration-1 underline-offset-4 transition-colors hover:text-[#ff461e]"
        >
          {children}
        </a>
      ),
    },
    types: {
      ...sharedPortableTextTypes,
      image: ({ value }) => {
        if (!value?.asset?.url) return null
        return (
          <figure className="my-7 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
              <Image
                src={value.asset.url}
                alt={value.alt || 'Article illustration'}
                fill
                unoptimized
                className="object-contain p-2 sm:p-3"
                sizes="(max-width: 1024px) 100vw, 820px"
              />
            </div>
            {value.caption ? (
              <figcaption className="border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-center text-xs font-medium text-slate-500">
                {value.caption}
              </figcaption>
            ) : null}
          </figure>
        )
      },
    },
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  if (!slug || slug === 'null' || slug === 'undefined' || slug.trim() === '') {
    return { title: 'Blog Post Not Found' }
  }

  const post = await sanityFetch<BlogPostDocument | null>(
    postBySlugQuery,
    { slug },
    { tags: ['post', `post:${slug}`], revalidate: 0 },
  )

  if (!post || !post.title) return { title: 'Blog Post Not Found' }

  const title = toPlainText(post.metaTitle) || toPlainText(post.title)
  const description =
    toPlainText(post.metaDescription) ||
    toPlainText(post.excerpt) ||
    toPlainText(post.body?.[0])?.substring(0, 160) ||
    ''
  const keywords = [post.focusKeyword, ...(post.secondaryKeywords || [])]
    .filter(Boolean)
    .join(', ')
  const ogImage = pageOgImage(`/blog/${slug}`, title)

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `${SITE_URL}/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${SITE_URL}/blog/${slug}`,
      publishedTime: post.publishedAt,
      authors: post.author?.name ? [post.author.name] : ['Softree Technology'],
      images: ogImages(ogImage),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: twitterImages(ogImage),
    },
  }
}

export const dynamic = 'force-dynamic'
export const revalidate = 0
export const dynamicParams = true

export async function generateStaticParams() {
  try {
    const slugs = await cmsClient.fetch<string[]>(allPostSlugsQuery)
    // Prerender top 5 most recent posts at build time; remaining posts serve via ISR (revalidate = 300)
    // to keep the Amplify SSR build artifact well under the 220 MB cap.
    return (slugs || [])
      .filter((slug) =>
        Boolean(slug && slug !== 'null' && slug !== 'undefined' && slug.trim() !== ''),
      )
      .slice(0, 5)
      .map((slug) => ({ slug }))
  } catch (error) {
    console.error('Failed to generate static params for blog posts:', error)
    return []
  }
}

function estimateReadTime(post: { body?: unknown; composerSections?: unknown[] }): string {
  const plainBody = toPlainText(post.body)
  const plainComposer = toPlainText(post.composerSections)
  const combined = `${plainBody} ${plainComposer}`.trim()
  const words = combined ? combined.split(/\s+/).filter(Boolean).length : 0
  return `${Math.max(1, Math.ceil(words / 220))} min read`
}

function formatCandidateReadTime(rel: RelatedPostCandidate): string {
  if (typeof rel.readingTime === 'number' && rel.readingTime > 0) {
    return `${rel.readingTime} min read`
  }
  if (typeof rel.bodyCharCount === 'number' && rel.bodyCharCount > 0) {
    return `${Math.max(2, Math.ceil(rel.bodyCharCount / 1100))} min read`
  }
  return '4 min read'
}

function deriveServiceSubtitle(
  cta: BlogCtaCardData | null | undefined,
  categoryName: string,
): string {
  if (cta?.subtitle?.trim()) return cta.subtitle.trim()
  const rawUrl = cta?.url?.trim() || ''
  const slug = rawUrl.split('?')[0].split('/').filter(Boolean).pop() || ''
  if (slug) {
    const formatted = slug
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase())
      .replace(/\bAi\b/g, 'AI')
      .replace(/\bBi\b/g, 'BI')
      .replace(/\bLlm\b/g, 'LLM')
      .replace(/\bRag\b/g, 'RAG')
    if (formatted.toLowerCase() !== (cta?.buttonText?.trim() || '').toLowerCase()) {
      return formatted
    }
  }
  return `${categoryName} solutions`
}

function cleanBottomCtaDescription(raw: string): string {
  return raw
    .replace(
      /\s*(?:Related\s+Services(?:\s+Pillar)?(?:\s+page)?\s+Button\s*[-–—:]\s*.*)$/i,
      '',
    )
    .trim()
}

function resolveDynamicBottomCta(post: BlogPostDocument, categoryName: string) {
  const topic =
    post.focusKeyword?.trim() ||
    (categoryName !== 'Technology Guide' ? categoryName : 'Enterprise Technology')

  const bottomHeadline =
    post.bottomCta?.headline?.trim() ||
    `Build Scalable ${topic} Solutions with Softree`
  const rawBottomDescription =
    post.bottomCta?.description?.trim() ||
    `From strategy and architecture to production delivery, Softree helps enterprises implement secure ${topic} solutions.`
  const bottomDescription =
    cleanBottomCtaDescription(rawBottomDescription) || rawBottomDescription
  const bottomBtnText = post.bottomCta?.buttonText?.trim() || 'Contact Us'
  const bottomBtnHref = toRenderHref(post.bottomCta?.url) || '/contact'

  return {
    bottomHeadline,
    bottomDescription,
    bottomBtnText,
    bottomBtnHref,
  }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!slug || slug === 'null' || slug === 'undefined' || slug.trim() === '') {
    notFound()
  }

  const [post, rawRelatedPosts] = await Promise.all([
    sanityFetch<BlogPostDocument | null>(
      postBySlugQuery,
      { slug },
      { tags: ['post', `post:${slug}`], revalidate: 0 },
    ),
    sanityFetch<RelatedPostCandidate[]>(
      relatedPostsQuery,
      { slug },
      { tags: ['post'], revalidate: 0 },
    ),
  ])

  if (!post || !post.title) notFound()

  const authorName = toPlainText(post.author?.name) || 'Softree Team'
  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recent'
  const readTime =
    typeof post.readingTime === 'number' && post.readingTime > 0
      ? `${post.readingTime} min read`
      : estimateReadTime(post)
  const showShareLinks = post.showShareLinks !== false

  let recentPosts = pickRelatedPosts(
    post as RelatedPostCandidate,
    rawRelatedPosts || [],
    3,
  )
  if (!recentPosts.length) {
    const latest = await sanityFetch<RelatedPostCandidate[]>(
      latestBlogsQuery,
      {},
      { tags: ['post'], revalidate: 0 },
    )
    recentPosts = pickRelatedPosts(post as RelatedPostCandidate, latest || [], 3)
  }

  const useComposerContent =
    Boolean(post.composerSections?.length) &&
    (post.displayMode === 'composer' || !post.body?.length)

  const excerpt =
    toPlainText(post.excerpt) ||
    (useComposerContent
      ? extractComposerExcerptFallback(post.composerSections)
      : toPlainText(post.body?.[0])?.substring(0, 180)) ||
    ''
  const pageUrl = `${SITE_URL}/blog/${slug}`
  const encodedUrl = encodeURIComponent(pageUrl)
  const encodedTitle = encodeURIComponent(post.title || 'Softree Technology Blog')
  const rawCategories = (post.categories || [])
    .map((c) => toPlainText(c?.title))
    .filter((c) => Boolean(c) && !['blog', 'insights'].includes(c.toLowerCase()))

  const categoryName = (() => {
    if (rawCategories[0]) return rawCategories[0]
    const haystack = `${post.focusKeyword || ''} ${post.title}`.toLowerCase()
    const hasAi = /\b(ai|agent|agents|foundry|claude|openai|copilot|llm|rag)\b/.test(haystack)
    const hasPp = /\b(power platform|power apps|power automate|dataverse|power bi|dlp)\b/.test(haystack)
    if (hasAi && hasPp) return 'AI & Power Platform'
    if (hasPp) return 'Power Platform'
    if (hasAi) return 'Enterprise AI'
    if (/\b(fabric|data|analytics|cognos|bi|warehouse)\b/.test(haystack)) return 'Data & Analytics'
    if (/\b(azure|cloud|integration|governance|security)\b/.test(haystack)) return 'Cloud & Governance'
    return 'Technology Guide'
  })()

  // Merge top-level FAQ Schema and any legacy composer FAQ sections without duplicates
  const seenQuestions = new Set<string>()
  const validFaqs = [
    ...(post.faqSchema || []),
    ...(useComposerContent ? extractComposerFaqs(post.composerSections) : []),
  ].filter((faq) => {
    const q = faq?.question?.trim()
    const a = faq?.answer?.trim()
    if (!q || !a) return false
    const key = q.toLowerCase()
    if (seenQuestions.has(key)) return false
    seenQuestions.add(key)
    return true
  })

  const faqSchema =
    validFaqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: validFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : null

  const normalizedBody = Array.isArray(post.body)
    ? promotePlainTextListBlocks(post.body as Array<Record<string, unknown>>)
    : undefined

  const hasKeyTakeaway = Boolean(post.keyTakeaway?.trim())
  const primaryHeadingStyle = detectPrimaryHeadingStyle(normalizedBody)
  const tocSeenIds = new Map<string, number>()
  const tocItems: BlogTocItem[] = useComposerContent
    ? [
        ...extractComposerTocItems(post.composerSections, tocSeenIds, allocateHeadingId),
        ...(hasKeyTakeaway ? [{ id: 'key-takeaway', label: 'Key Takeaway' }] : []),
        ...(validFaqs.length > 0 ? [{ id: 'faqs', label: 'FAQs' }] : []),
      ]
    : extractBodyTocItems(normalizedBody, {
        primaryStyle: primaryHeadingStyle,
        hasKeyTakeaway,
        hasFaqs: validFaqs.length > 0,
      })

  const headingNumberById = new Map(tocItems.map((item, idx) => [item.id, idx + 1]))
  const renderSeenIds = new Map<string, number>()
  const portableTextComponents = createBlogPortableTextComponents(
    renderSeenIds,
    primaryHeadingStyle,
    headingNumberById,
  )

  const bodyPlainText = useComposerContent
    ? toPlainText(post.composerSections)
    : toPlainText(normalizedBody)

  const dynamicServices = resolveDynamicRelatedServices({
    title: post.title,
    category: categoryName,
    focusKeyword: post.focusKeyword,
    keywords: post.secondaryKeywords,
    summary: excerpt,
    bodyText: bodyPlainText,
  })

  const explicitPillarUrl = toRenderHref(post.pillarCta?.url)
  const resolvedPillarCta: BlogCtaCardData = {
    buttonText: post.pillarCta?.buttonText?.trim() || dynamicServices.pillar.title,
    url: explicitPillarUrl || dynamicServices.pillar.url,
    subtitle: post.pillarCta?.subtitle?.trim() || dynamicServices.pillar.subtitle,
  }

  const explicitSubpageUrl = toRenderHref(post.subpageCta?.url)
  const fallbackSubpage =
    dynamicServices.subpage.url !== resolvedPillarCta.url
      ? dynamicServices.subpage
      : dynamicServices.bestMatch.url !== resolvedPillarCta.url
        ? dynamicServices.bestMatch
        : dynamicServices.subpage
  const resolvedSubpageCta: BlogCtaCardData | null =
    explicitSubpageUrl || fallbackSubpage.url !== resolvedPillarCta.url
      ? {
          buttonText: post.subpageCta?.buttonText?.trim() || fallbackSubpage.title,
          url: explicitSubpageUrl || fallbackSubpage.url,
          subtitle: post.subpageCta?.subtitle?.trim() || fallbackSubpage.subtitle,
        }
      : null

  const hasPillarBtn = Boolean(resolvedPillarCta.buttonText?.trim() && resolvedPillarCta.url?.trim())
  const hasSubpageBtn = Boolean(resolvedSubpageCta?.buttonText?.trim() && resolvedSubpageCta?.url?.trim())
  const hasAnyServiceCta = hasPillarBtn || hasSubpageBtn

  const ctas = resolveDynamicBottomCta(post, categoryName)

  const customEyebrow = post.heroEyebrow?.trim() || ''
  const secondaryCategory = rawCategories.find(
    (c) => c.toLowerCase() !== categoryName.toLowerCase(),
  )
  const eyebrowLabel =
    customEyebrow && customEyebrow.toLowerCase() !== categoryName.toLowerCase()
      ? customEyebrow
      : secondaryCategory || categoryName
  const showCategoryInBreadcrumb =
    eyebrowLabel.toLowerCase() !== categoryName.toLowerCase()
  const authorBioText = toPlainText(post.author?.bio)
  const heroHighlights = (post.heroHighlights || [])
    .filter((h) => h?.value?.trim() && h?.label?.trim())
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-[#fafbfd] text-[#0f172a]">
      <BlogReadingProgress />
      <NavigationServer />

      {/* Article JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildArticleJsonLd({
              headline: post.title,
              description: excerpt,
              url: pageUrl,
              datePublished: post.publishedAt,
              dateModified: post._updatedAt,
              image: post.mainImage?.asset?.url,
              authorName: post.author?.name,
            }),
          ),
        }}
      />
      {/* FAQ JSON-LD for AEO */}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <main className="mx-auto max-w-[1440px] px-4 pb-12 pt-28 sm:px-6 lg:px-10 lg:pb-14 xl:px-12">
        {/* Top Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-[13.5px] font-medium text-slate-500"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-[#ff461e]"
            aria-label="Home"
          >
            <Home className="h-3.5 w-3.5" />
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden />
          <Link href="/blog" className="transition-colors hover:text-[#0f172a]">
            Blog
          </Link>
          {showCategoryInBreadcrumb ? (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden />
              <span className="truncate font-semibold text-slate-700">{categoryName}</span>
            </>
          ) : null}
        </nav>

        {/* Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_430px] xl:gap-12">
          {/* LEFT COLUMN: Header, Hero Image, Body, Key Takeaway, FAQs */}
          <article id="blog-article-content" className="min-w-0">
            <header className="rounded-2xl border border-[#f0dfd6] bg-gradient-to-br from-[#fff8f3] via-white to-[#f5f8fc] p-6 shadow-[0_14px_38px_-22px_rgba(15,23,42,0.16)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd8c7] bg-[#fff2ec] px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#e04f16]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff461e]" aria-hidden />
                  <span>{eyebrowLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1 text-[12px] font-semibold text-slate-600 shadow-2xs">
                  <Clock3 className="h-3.5 w-3.5 text-[#ff461e]" aria-hidden />
                  <span>{readTime}</span>
                </span>
              </div>

              <h1 className="mt-4 text-[1.9rem] font-extrabold leading-[1.13] tracking-[-0.028em] text-[#b82c0a] sm:text-[2.45rem] lg:text-[2.85rem]">
                {post.title}
              </h1>

              {excerpt && (
                <p className="mt-4 max-w-4xl text-[16.5px] leading-[1.68] text-slate-600 sm:text-[18px]">
                  {excerpt}
                </p>
              )}

              {heroHighlights.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {heroHighlights.map((item, idx) => (
                    <div
                      key={`${item.label}-${idx}`}
                      className="rounded-xl border border-[#f2dfd4] bg-white/90 px-3.5 py-2.5 shadow-2xs"
                    >
                      <div className="text-[15px] font-extrabold tracking-tight text-[#ff461e]">
                        {item.value}
                      </div>
                      <div className="mt-0.5 text-[12px] font-medium text-slate-600">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* Author + Date + Read Time + Share Bar */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/75 pt-4 text-[13.5px] text-slate-600">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#0f172a]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-white">
                      <Image
                        src={post.author?.image?.asset?.url || '/logo/softree-logo-symbol.png'}
                        alt={authorName}
                        width={20}
                        height={20}
                        unoptimized
                        className="h-4 w-4 object-contain"
                      />
                    </span>
                    <span>{authorName}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <CalendarDays className="h-3.5 w-3.5 text-slate-400" aria-hidden />
                    <span>{publishedDate}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <Clock3 className="h-3.5 w-3.5 text-slate-400" aria-hidden />
                    <span>{readTime}</span>
                  </span>
                </div>

                {showShareLinks ? (
                  <div className="flex items-center gap-1.5">
                    <span className="mr-1 text-[12px] font-medium text-slate-500">
                      Share:
                    </span>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on LinkedIn"
                      className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0a66c2] text-white transition-opacity hover:opacity-90"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Share on X"
                      className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0f172a] text-white transition-opacity hover:opacity-90"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3 w-3"
                        aria-hidden="true"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                    <CopyLinkButton url={pageUrl} />
                  </div>
                ) : null}
              </div>
            </header>

            {/* Featured Hero Image (16:9) */}
            {post.mainImage?.asset?.url ? (
              <figure className="mt-6 overflow-hidden rounded-2xl border border-slate-200/85 bg-white p-1.5 shadow-[0_18px_46px_-22px_rgba(15,23,42,0.18)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={post.mainImage.asset.url}
                    alt={post.mainImage.alt || post.title}
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 820px"
                  />
                </div>
              </figure>
            ) : null}

            {/* Rich Body (Standard PortableText or Unified Composer Sections) */}
            <div className="softree-blog-body mt-7 rounded-2xl border border-slate-200/75 bg-white px-5 py-6 shadow-[0_8px_28px_-18px_rgba(15,23,42,0.08)] sm:px-8 sm:py-8">
              {useComposerContent ? (
                <ComposerBlogBody
                  sections={post.composerSections}
                  portableTextComponents={portableTextComponents}
                  allocateId={allocateHeadingId}
                  seenHeadingIds={renderSeenIds}
                  headingNumberById={headingNumberById}
                  postTitle={post.title}
                />
              ) : normalizedBody ? (
                <PortableText value={normalizedBody} components={portableTextComponents} />
              ) : null}
            </div>

            {/* Key Takeaway Banner */}
            {hasKeyTakeaway ? (
              <aside
                id="key-takeaway"
                aria-label="Key takeaway"
                className="my-8 scroll-mt-28 rounded-2xl border border-[#ffc9b3] bg-gradient-to-br from-[#fff5ef] via-[#fffaf7] to-white p-5 shadow-[0_12px_30px_-16px_rgba(255,70,30,0.24)] sm:p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-5">
                  <div className="flex shrink-0 items-center gap-2.5 sm:flex-col sm:items-start sm:gap-1.5 sm:border-r sm:border-[#ffd2bd] sm:pr-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd8c7] bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#ff461e]">
                      <Target className="h-3 w-3" aria-hidden />
                      <span>Executive Summary</span>
                    </span>
                    <span className="text-[16px] font-extrabold tracking-tight whitespace-nowrap text-[#0f172a]">
                      Key Takeaway
                    </span>
                  </div>
                  <p className="text-[15.5px] font-medium leading-[1.72] text-[#334155]">
                    {post.keyTakeaway!.trim().replace(/^\s*(?:[•●▪◦▸▹✓]|[-*](?=\s+\S))\s+/, '')}
                  </p>
                </div>
              </aside>
            ) : null}

            {/* Inline Frequently Asked Questions Accordion */}
            <BlogFaqAccordion items={validFaqs} />

            {/* Editorial Author Card */}
            {authorBioText ? (
              <aside
                aria-label="About the author"
                className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.08)] sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#ffd8c7] bg-[#fff5f0]">
                  <Image
                    src={post.author?.image?.asset?.url || '/logo/softree-logo-symbol.png'}
                    alt={authorName}
                    width={40}
                    height={40}
                    unoptimized
                    className="h-9 w-9 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#ff461e]">
                      Written By
                    </span>
                    <span className="text-[15px] font-bold text-[#0f172a]">{authorName}</span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">
                    {authorBioText}
                  </p>
                </div>
              </aside>
            ) : null}
          </article>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {/* 1. On this page (Interactive ScrollSpy TOC) */}
            <BlogTocCard items={tocItems} />

            {/* 2. Related Services (Main Pillar + Related Sub-service) */}
            {hasAnyServiceCta ? (
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.1)]">
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#fff2ec] text-[#ff461e]">
                      <Layers className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <h2 className="text-[15px] font-bold tracking-tight text-[#0f172a]">
                      Explore Service Solutions
                    </h2>
                  </div>
                  <span className="inline-flex shrink-0 items-center rounded-full border border-[#ffd8c7] bg-[#fff4ee] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#ff461e]">
                    Services
                  </span>
                </div>
                <div className="space-y-2.5">
                  {hasPillarBtn && resolvedPillarCta.url && resolvedPillarCta.buttonText ? (
                    <Link
                      href={resolvedPillarCta.url}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[#f2dfd4] bg-gradient-to-br from-[#fffaf7] to-white p-3 transition-all hover:-translate-y-0.5 hover:border-[#ff461e]/45 hover:shadow-sm"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#ff461e_0%,#d93510_100%)] text-white shadow-xs">
                          <Layers className="h-4 w-4" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <div className="line-clamp-2 text-[14px] font-bold leading-snug text-[#0f172a] group-hover:text-[#ff461e]">
                            {resolvedPillarCta.buttonText}
                          </div>
                          <div className="mt-0.5 text-[12px] text-slate-500">
                            {deriveServiceSubtitle(resolvedPillarCta, categoryName)}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#ff461e] transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  ) : null}

                  {hasSubpageBtn && resolvedSubpageCta?.url && resolvedSubpageCta?.buttonText ? (
                    <Link
                      href={resolvedSubpageCta.url}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/85 bg-[#f8fafc] p-3 transition-all hover:-translate-y-0.5 hover:border-[#ff461e]/45 hover:bg-[#fffaf7] hover:shadow-sm"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-[#ffb499] shadow-xs">
                          <Sparkles className="h-4 w-4" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <div className="line-clamp-2 text-[14px] font-bold leading-snug text-[#0f172a] group-hover:text-[#ff461e]">
                            {resolvedSubpageCta.buttonText}
                          </div>
                          <div className="mt-0.5 text-[12px] text-slate-500">
                            {deriveServiceSubtitle(resolvedSubpageCta, categoryName)}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#ff461e] transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}

            {/* 3. Related Articles (Topic & Category Auto-Matched) */}
            {recentPosts.length > 0 ? (
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.1)]">
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#fff2ec] text-[#ff461e]">
                      <FileText className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <h2 className="text-[15px] font-bold tracking-tight text-[#0f172a]">
                      Related Articles
                    </h2>
                  </div>
                  <Link
                    href="/blog"
                    className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#ffd2bd] bg-gradient-to-r from-[#fff5f0] to-[#fff9f6] py-1 pr-1.5 pl-3 text-[11.5px] font-bold text-[#c82d09] shadow-[0_4px_12px_-6px_rgba(255,70,30,0.3)] transition-all hover:-translate-y-0.5 hover:border-[#ff461e] hover:from-[#ff461e] hover:to-[#d93510] hover:text-white hover:shadow-[0_10px_20px_-8px_rgba(255,70,30,0.45)]"
                  >
                    <span>All Posts</span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ff461e] text-white transition-colors group-hover:bg-white group-hover:text-[#ff461e]">
                      <ArrowRight
                        className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </Link>
                </div>
                <div className="space-y-3">
                  {recentPosts.map((rel) => {
                    const relSlug = rel.slug?.current
                    if (!relSlug) return null
                    const relReadTime = formatCandidateReadTime(rel)
                    return (
                      <Link
                        key={rel._id || relSlug}
                        href={`/blog/${relSlug}`}
                        className="group flex items-center gap-3.5 rounded-xl p-1.5 transition-colors hover:bg-slate-50"
                      >
                        <div className="relative aspect-[16/9] w-28 shrink-0 overflow-hidden rounded-lg border border-slate-200/80 bg-white sm:w-32 xl:w-36">
                          <Image
                            src={rel.mainImage?.asset?.url || '/og-image.png'}
                            alt={rel.mainImage?.alt || rel.title || 'Related article'}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 112px, (max-width: 1280px) 128px, 144px"
                            className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="line-clamp-2 text-[14px] font-semibold leading-snug text-[#0f172a] transition-colors group-hover:text-[#ff461e]">
                            {rel.title}
                          </h3>
                          <p className="mt-1 text-[12.5px] font-medium text-slate-500">
                            {relReadTime}
                          </p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </aside>
        </div>

        {/* BOTTOM FULL-WIDTH NAVY CTA BANNER */}
        {(() => {
          const cardServiceButtons = [
            hasPillarBtn &&
            resolvedPillarCta.url &&
            resolvedPillarCta.buttonText &&
            resolvedPillarCta.url !== ctas.bottomBtnHref
              ? {
                  key: 'pillar',
                  label: resolvedPillarCta.buttonText,
                  href: resolvedPillarCta.url,
                  icon: 'pillar' as const,
                }
              : null,
            hasSubpageBtn &&
            resolvedSubpageCta?.url &&
            resolvedSubpageCta?.buttonText &&
            resolvedSubpageCta.url !== ctas.bottomBtnHref &&
            resolvedSubpageCta.url !== resolvedPillarCta.url
              ? {
                  key: 'subpage',
                  label: resolvedSubpageCta.buttonText,
                  href: resolvedSubpageCta.url,
                  icon: 'subpage' as const,
                }
              : null,
          ].filter(
            (
              btn,
            ): btn is {
              key: string
              label: string
              href: string
              icon: 'pillar' | 'subpage'
            } => Boolean(btn),
          )

          return (
            <section
              aria-label="Softree services"
              className="relative mt-10 overflow-hidden rounded-2xl border border-[#b82c0a] bg-[linear-gradient(135deg,#ff461e_0%,#d4300c_48%,#851a04_100%)] p-6 text-white shadow-[0_20px_48px_-14px_rgba(255,70,30,0.45)] ring-1 ring-inset ring-white/20 sm:p-8 lg:mt-12 lg:p-9"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(255,210,175,0.28),transparent_52%)]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:18px_18px] opacity-30"
              />

              <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    <span>Next Step · Services &amp; Consultation</span>
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-[1.78rem]">
                    {ctas.bottomHeadline}
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-orange-50/90 sm:text-[15.5px]">
                    {ctas.bottomDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/18 pt-4 text-[12px] font-medium text-orange-100">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-white" aria-hidden />
                      <span>Enterprise Governance</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-white" aria-hidden />
                      <span>Structured Discovery</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Rocket className="h-3.5 w-3.5 text-white" aria-hidden />
                      <span>Dedicated Specialists</span>
                    </span>
                  </div>
                </div>

                <div className="w-full shrink-0 rounded-2xl border border-white/20 bg-black/22 p-3.5 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.38)] backdrop-blur-md sm:p-4 lg:w-[410px]">
                  {cardServiceButtons.length > 0 ? (
                    <div className="space-y-2.5 border-b border-white/15 pb-3.5">
                      <div className="flex items-center justify-between gap-2 px-0.5">
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#ffd5c2]" aria-hidden />
                          <span>Explore Service Solutions</span>
                        </span>
                        <span className="rounded-full border border-white/25 bg-white/12 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-orange-50">
                          {cardServiceButtons.length}{' '}
                          {cardServiceButtons.length === 1 ? 'Service' : 'Services'}
                        </span>
                      </div>
                      {cardServiceButtons.map((btn) => (
                        <Link
                          key={btn.key}
                          href={btn.href}
                          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-left text-white transition-all hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/18"
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                              {btn.icon === 'pillar' ? (
                                <Layers className="h-3.5 w-3.5" aria-hidden />
                              ) : (
                                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                              )}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#ffd5c2]">
                                {btn.icon === 'pillar'
                                  ? 'Core Practice Area'
                                  : 'Specialized Service'}
                              </span>
                              <span className="block text-[13.5px] font-semibold leading-snug text-white">
                                {btn.label}
                              </span>
                            </span>
                          </span>
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 text-white transition-transform group-hover:translate-x-0.5"
                            aria-hidden
                          />
                        </Link>
                      ))}
                    </div>
                  ) : null}

                  <div className={cardServiceButtons.length > 0 ? 'mt-3.5 space-y-2.5' : 'space-y-2.5'}>
                    <div className="flex items-center justify-between gap-2 px-0.5">
                      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ffd5c2]" aria-hidden />
                        <span>Get in Touch</span>
                      </span>
                      <span className="rounded-full border border-white/25 bg-white/12 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-orange-50">
                        Direct Options
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <Link
                        href={ctas.bottomBtnHref}
                        className="group flex w-full items-center justify-between gap-2 rounded-xl border border-white/28 bg-white/12 px-3.5 py-2.5 text-[13.5px] font-bold text-white transition-all hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/20"
                      >
                        <span className="truncate">Contact Us</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-white transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>

                      <Link
                        href="/contact#meeting-schedule"
                        style={{ color: '#c82d09' }}
                        className="group flex w-full items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2.5 text-[13.5px] font-bold !text-[#c82d09] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#fff4ef]"
                      >
                        <span className="flex min-w-0 items-center gap-1.5 !text-[#c82d09]" style={{ color: '#c82d09' }}>
                          <CalendarDays className="h-3.5 w-3.5 shrink-0 !text-[#c82d09]" style={{ color: '#c82d09' }} aria-hidden />
                          <span className="truncate">Book a Call</span>
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 !text-[#c82d09] transition-transform group-hover:translate-x-0.5"
                          style={{ color: '#c82d09' }}
                          aria-hidden
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )
        })()}
      </main>

      <Footer />
    </div>
  )
}
