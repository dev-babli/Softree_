import { sanityFetch } from "@/cms/lib/fetch"
import { groq } from "next-sanity"
import { Suspense } from "react"
import NavigationClient from "@/components/sections/navigation-client"
import Footer from "@/components/sections/footer"
import BlogListingClient from "./BlogListingClient"

const postsQuery = groq`
  *[_type == "post" && coalesce(visibility, status, "published") == "published"] | order(coalesce(publishedAt, _createdAt) desc) {
    _id,
    title,
    slug,
    publishedAt,
    focusKeyword,
    secondaryKeywords,
    categories[]->{ title },
    mainImage { asset->{ url }, alt },
    excerpt,
    body[0]{ children[0]{ text } }
  }
`

type RawBlogListPost = {
  _id: string
  title: string
  slug: { current: string }
  publishedAt?: string
  focusKeyword?: string
  secondaryKeywords?: string[]
  categories?: { title: string }[]
  mainImage?: { asset?: { url?: string }; alt?: string } | null
  excerpt?: string
  body?: { children?: Array<{ text?: string }> } | null
}

// Force dynamic rendering and fresh reads so Sanity blog edits reflect immediately on live
export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function BlogPage() {
  let posts: RawBlogListPost[] = []
  try {
    posts = await sanityFetch<RawBlogListPost[]>(postsQuery, {}, { tags: ['post'], revalidate: 0 })
  } catch {
    posts = []
  }
  const normalizedPosts = (posts || []).map((post) => {
    const firstBlockText =
      (post.body &&
        typeof post.body === "object" &&
        "children" in post.body &&
        Array.isArray((post.body as { children?: unknown[] }).children) &&
        (post.body as { children?: Array<{ text?: string }> }).children?.[0]?.text) ||
      ""
    const excerpt =
      (typeof post.excerpt === "string" && post.excerpt.trim()) ||
      (typeof firstBlockText === "string" && firstBlockText.trim()) ||
      "Insights on enterprise engineering and delivery."

    return {
      ...post,
      excerpt,
    }
  })

  return (
    <div className="min-h-screen">
      <NavigationClient />
      <Suspense fallback={
        <div className="min-h-[400px] flex items-center justify-center bg-[#f6f7fb]">
          <div className="text-[#50576b] font-medium text-[15px]">Loading blog insights...</div>
        </div>
      }>
        <BlogListingClient posts={normalizedPosts} />
      </Suspense>
      <Footer />
    </div>
  )
}
