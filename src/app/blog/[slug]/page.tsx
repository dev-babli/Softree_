import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  FileText,
  Home,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react'
import CopyLinkButton from '@/components/blog/CopyLinkButton'
import BlogTocCard, { type BlogTocItem } from '@/components/blog/BlogTocCard'
import BlogFaqAccordion from '@/components/blog/BlogFaqAccordion'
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
    return (
      <Tag
        id={id}
        className="mt-10 mb-3.5 flex scroll-mt-28 items-center gap-3 text-[1.6rem] font-bold tracking-[-0.02em] text-[#0f172a] sm:text-[1.8rem]"
      >
        <span className="h-7 w-1 shrink-0 rounded-full bg-[#ff461e]" aria-hidden />
        <span>{children}</span>
      </Tag>
    )
  }

  return {
    block: {
      h1: ({ value, children }) =>
        primaryStyle === 'h1' ? (
          renderPrimaryHeading('h1', value, children)
        ) : (
          <h1 className="mt-8 mb-4 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
            {children}
          </h1>
        ),
      h2: ({ value, children }) =>
        primaryStyle === 'h2' ? (
          renderPrimaryHeading('h2', value, children)
        ) : (
          <h2 className="mt-9 mb-3 text-[1.45rem] font-bold tracking-[-0.02em] text-[#0f172a] sm:text-[1.65rem]">
            {children}
          </h2>
        ),
      h3: ({ value, children }) =>
        primaryStyle === 'h3' ? (
          renderPrimaryHeading('h3', value, children)
        ) : (
          <h3 className="mt-8 mb-3 text-xl font-bold tracking-tight text-[#0f172a] sm:text-[1.35rem]">
            {children}
          </h3>
        ),
      h4: ({ children }) => (
        <h4 className="mt-6 mb-2 text-lg font-bold text-[#0f172a]">{children}</h4>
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
        <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-[#0f172a]">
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

function resolveDynamicBottomCta(post: BlogPostDocument, categoryName: string) {
  const topic =
    post.focusKeyword?.trim() ||
    (categoryName !== 'Technology Guide' ? categoryName : 'Enterprise Technology')

  const bottomHeadline =
    post.bottomCta?.headline?.trim() ||
    `Build Scalable ${topic} Solutions with Softree`
  const bottomDescription =
    post.bottomCta?.description?.trim() ||
    `From strategy and architecture to production delivery, Softree helps enterprises implement secure ${topic} solutions.`
  const bottomBtnText = post.bottomCta?.buttonText?.trim() || 'Get in Touch'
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

  const renderSeenIds = new Map<string, number>()
  const portableTextComponents = createBlogPortableTextComponents(
    renderSeenIds,
    primaryHeadingStyle,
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

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#0f172a]">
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

      <main className="mx-auto max-w-[1440px] px-4 pb-16 pt-28 sm:px-6 lg:px-10 xl:px-12">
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
          <article className="min-w-0">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#ffd8c7] bg-[#fff3ed] px-3.5 py-1 text-[12.5px] font-semibold tracking-wide text-[#e04f16]">
                {eyebrowLabel}
              </span>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-[-0.028em] text-[#0f172a] sm:text-[2.6rem] lg:text-[3.1rem]">
                {post.title}
              </h1>

              {excerpt && (
                <p className="mt-4 max-w-4xl text-[17.5px] leading-relaxed text-slate-600 sm:text-[19px]">
                  {excerpt}
                </p>
              )}

              {/* Author + Date + Read Time + Share Bar */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200/80 py-4 text-[14px] text-slate-600">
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
            </div>

            {/* Featured Hero Image (16:9) */}
            {post.mainImage?.asset?.url ? (
              <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm">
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
            ) : null}

            {/* Rich Body (Standard PortableText or Unified Composer Sections) */}
            <div className="softree-blog-body mt-7">
              {useComposerContent ? (
                <ComposerBlogBody
                  sections={post.composerSections}
                  portableTextComponents={portableTextComponents}
                  allocateId={allocateHeadingId}
                  seenHeadingIds={renderSeenIds}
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
                className="my-8 scroll-mt-28 rounded-xl border border-[#fed7aa] bg-[#fff5ed] px-5 py-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <div className="flex shrink-0 items-center gap-2.5 sm:border-r sm:border-[#fdba74]/70 sm:pr-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff461e]/10 text-[#ff461e]">
                      <Target className="h-4.5 w-4.5" aria-hidden />
                    </span>
                    <span className="text-[15.5px] font-bold whitespace-nowrap text-[#0f172a]">
                      Key Takeaway
                    </span>
                  </div>
                  <p className="text-[16px] font-medium leading-relaxed text-[#334155]">
                    {post.keyTakeaway!.trim().replace(/^\s*(?:[•●▪◦▸▹✓]|[-*](?=\s+\S))\s+/, '')}
                  </p>
                </div>
              </aside>
            ) : null}

            {/* Inline Frequently Asked Questions Accordion */}
            <BlogFaqAccordion items={validFaqs} />
          </article>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {/* 1. On this page (Interactive ScrollSpy TOC) */}
            <BlogTocCard items={tocItems} />

            {/* 2. Related Services (Main Pillar + Related Sub-service) */}
            {hasAnyServiceCta ? (
              <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                <div className="mb-3 flex items-center gap-2 border-b border-slate-100 pb-2.5">
                  <Layers className="h-4 w-4 text-[#ff461e]" aria-hidden />
                  <h2 className="text-[15px] font-bold tracking-tight text-[#0f172a]">
                    Related Services
                  </h2>
                </div>
                <div className="space-y-2.5">
                  {hasPillarBtn && resolvedPillarCta.url && resolvedPillarCta.buttonText ? (
                    <Link
                      href={resolvedPillarCta.url}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-[#fafbff] p-3 transition-all hover:border-[#ff461e]/40 hover:bg-[#fff7f3]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-white shadow-sm">
                          <Layers className="h-4 w-4" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <div className="line-clamp-2 text-[14.5px] font-bold leading-snug text-[#0f172a] group-hover:text-[#ff461e]">
                            {resolvedPillarCta.buttonText}
                          </div>
                          <div className="text-[12.5px] text-slate-500">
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
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-[#fafbff] p-3 transition-all hover:border-[#ff461e]/40 hover:bg-[#fff7f3]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] text-white shadow-sm">
                          <Sparkles className="h-4 w-4" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <div className="line-clamp-2 text-[14.5px] font-bold leading-snug text-[#0f172a] group-hover:text-[#ff461e]">
                            {resolvedSubpageCta.buttonText}
                          </div>
                          <div className="text-[12.5px] text-slate-500">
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
              <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                <div className="mb-3 flex items-center gap-2 border-b border-slate-100 pb-2.5">
                  <FileText className="h-4 w-4 text-[#ff461e]" aria-hidden />
                  <h2 className="text-[15px] font-bold tracking-tight text-[#0f172a]">
                    Related Articles
                  </h2>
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
        <section
          aria-label="Softree services"
          className="relative mt-14 overflow-hidden rounded-2xl bg-gradient-to-r from-[#06142e] via-[#0c275a] to-[#113d82] px-6 py-7 text-white shadow-[0_14px_34px_rgba(6,20,46,0.18)] sm:px-9 sm:py-8"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#38bdf8]/15 blur-2xl"
          />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]">
                {ctas.bottomHeadline}
              </h2>
              <p className="mt-2 text-[15.5px] leading-relaxed text-blue-100/85">
                {ctas.bottomDescription}
              </p>
            </div>
            <Link
              href={ctas.bottomBtnHref}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#ff5722] px-5.5 py-3 text-[14.5px] font-semibold text-white shadow-sm transition-all hover:bg-[#e64a19] hover:-translate-y-0.5"
            >
              <span>{ctas.bottomBtnText}</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
