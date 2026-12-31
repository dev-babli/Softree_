import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NavigationServer from '@/components/sections/navigation-server'
import Footer from '@/components/sections/footer'
import { MarketingPageSections, type MarketingSection } from '@/components/marketing/MarketingPageSections'
import { sanityFetch } from '@/cms/lib/fetch'
import { cmsCdnClient } from '@/cms/lib/client'
import { marketingPageBySlugQuery, marketingPageSlugsQuery } from '@/cms/lib/queries/queries'
import { cmsPageMetadata } from '@/lib/seo/pageMetadata'

export const revalidate = 3600
export const dynamicParams = true

export async function generateStaticParams() {
  try {
    const slugs = await cmsCdnClient.fetch<string[]>(marketingPageSlugsQuery)
    return (slugs || []).slice(0, 5).map((slug) => ({ slug }))
  } catch {
    return []
  }
}

type MarketingPageDoc = {
  _id: string
  title: string
  slug: { current: string }
  sections?: MarketingSection[]
  metaTitle?: string
  metaDescription?: string
  ogImage?: { asset?: { url?: string }; alt?: string }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  let page: MarketingPageDoc | null = null
  try {
    page = await sanityFetch<MarketingPageDoc | null>(marketingPageBySlugQuery, { slug })
  } catch {
    return { title: 'Page not found' }
  }

  if (!page) return { title: 'Page not found' }

  return cmsPageMetadata({
    path: `/p/${slug}`,
    title: page.metaTitle || page.title,
    description: page.metaDescription,
    ogImage: page.ogImage,
    ogAlt: page.title,
  })
}

export default async function MarketingPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let page: MarketingPageDoc | null = null
  try {
    page = await sanityFetch<MarketingPageDoc | null>(marketingPageBySlugQuery, { slug })
  } catch {
    notFound()
  }

  if (!page?.sections?.length) notFound()

  return (
    <>
      <NavigationServer />
      <main>
        <MarketingPageSections sections={page.sections} />
      </main>
      <Footer />
    </>
  )
}
