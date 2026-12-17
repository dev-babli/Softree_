import { revalidatePath, revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

import { isStudioApiRequest, studioApiUnauthorized } from '@/lib/studio-api-auth'
import {
  commitWebsiteLivePublish,
  draftDocumentId,
  publishedDocumentId,
  type WebsitePublishDoc,
} from '@/cms/lib/studio/publishWebsiteStatus'
import { cmsClient } from '@/cms/lib/client'
import { getSanityWriteClient } from '@/cms/lib/writeClient'

const bodySchema = z.object({
  documentId: z.string().min(1),
  documentType: z.string().optional(),
  slug: z.string().optional(),
  revalidateOnly: z.boolean().optional(),
})

function revalidatePublishedPaths(doc: WebsitePublishDoc, documentId: string): void {
  const slug = doc?.slug?.current

  // Immediately expire tag-based caches for defineLive/sanityFetch
  revalidateTag("sanity", { expire: 0 })
  revalidateTag("sanity:fetch-sync-tags", { expire: 0 })
  revalidateTag("post", { expire: 0 })
  revalidateTag("caseStudy", { expire: 0 })
  if (doc?._type) {
    revalidateTag(doc._type, { expire: 0 })
    revalidateTag(`sanity:${doc._type}`, { expire: 0 })
  }
  if (slug) {
    revalidateTag(`post:${slug}`, { expire: 0 })
    revalidateTag(`caseStudy:${slug}`, { expire: 0 })
    revalidateTag(`sanity:${slug}`, { expire: 0 })
  }

  const cleanId = documentId.replace(/^drafts\./, "")
  revalidateTag(cleanId, { expire: 0 })
  revalidateTag(`sanity:${cleanId}`, { expire: 0 })
  revalidateTag(`sanity:drafts.${cleanId}`, { expire: 0 })

  if (doc?._type === 'caseStudy') {
    revalidatePath('/')
    revalidatePath('/case-studies')
    if (slug) revalidatePath(`/case-studies/${slug}`)
    revalidatePath('/sitemap.xml')
    return
  }

  if (doc?._type === 'post') {
    revalidatePath('/')
    revalidatePath('/blog')
    if (slug) revalidatePath(`/blog/${slug}`)
    revalidatePath('/sitemap.xml')
    return
  }

  if (doc?._type === 'marketingPage' && slug) {
    revalidatePath(`/p/${slug}`)
    revalidatePath('/sitemap.xml')
  }
}

export async function POST(request: NextRequest) {
  if (!isStudioApiRequest(request)) return studioApiUnauthorized()

  try {
    const { documentId, documentType, slug, revalidateOnly } = bodySchema.parse(
      await request.json(),
    )
    const publishedId = publishedDocumentId(documentId)

    if (revalidateOnly) {
      let liveDoc: WebsitePublishDoc = null
      try {
        liveDoc = (await cmsClient.getDocument(publishedId)) as WebsitePublishDoc
      } catch {
        // Ignore read error and fall back to metadata passed by Studio
      }
      const fallbackDoc: WebsitePublishDoc = liveDoc ?? {
        _type: documentType,
        slug: slug ? { current: slug } : undefined,
      }
      revalidatePublishedPaths(fallbackDoc, publishedId)
      return NextResponse.json({ ok: true, documentId: publishedId, revalidated: true })
    }

    if (!process.env.SANITY_API_WRITE_TOKEN) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Server publish is not configured. Set SANITY_API_WRITE_TOKEN in .env.local.',
        },
        { status: 503 },
      )
    }

    const draftId = draftDocumentId(documentId)
    const client = getSanityWriteClient()

    const [published, draft] = await Promise.all([
      client.getDocument(publishedId) as Promise<WebsitePublishDoc>,
      client.getDocument(draftId) as Promise<WebsitePublishDoc>,
    ])

    if (!published && !draft) {
      return NextResponse.json(
        { ok: false, error: 'Document not found. Save it in Studio first (Ctrl+S).' },
        { status: 404 },
      )
    }

    const docForPatch = (draft ?? published) as WebsitePublishDoc
    await commitWebsiteLivePublish(client, publishedId, docForPatch)

    const live = (await client.getDocument(publishedId)) as WebsitePublishDoc
    revalidatePublishedPaths(live, publishedId)

    return NextResponse.json({ ok: true, documentId: publishedId })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Publish failed'
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}
