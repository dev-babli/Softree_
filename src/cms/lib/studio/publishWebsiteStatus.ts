import type { SanityClient } from '@sanity/client'

import { STUDIO_UI_ONLY_FIELDS } from './studioUiFields'

export type WebsitePublishDoc = {
  status?: string
  visibility?: string
  publishedAt?: string
  slug?: { current?: string }
  _type?: string
} | null | undefined

export function publishedDocumentId(documentId: string): string {
  return documentId.replace(/^drafts\./, '')
}

export function draftDocumentId(documentId: string): string {
  const id = publishedDocumentId(documentId)
  return `drafts.${id}`
}

export function isWebsiteDraft(doc: WebsitePublishDoc): boolean {
  const visibility = doc?.visibility ?? doc?.status ?? 'published'
  return visibility === 'draft'
}

export function buildWebsiteLivePatch(doc: WebsitePublishDoc): {
  set: Record<string, string>
  unset: string[]
} {
  const set: Record<string, string> = { status: 'published', visibility: 'published' }

  if (!doc?.publishedAt) {
    set.publishedAt = new Date().toISOString()
  }

  return {
    set,
    unset: [...STUDIO_UI_ONLY_FIELDS],
  }
}

function stripDraftForPublish(draft: Record<string, unknown>): Record<string, unknown> {
  const next = { ...draft }
  delete next._id
  delete next._updatedAt
  for (const field of STUDIO_UI_ONLY_FIELDS) {
    delete next[field]
  }
  return next
}

/**
 * Promote draft → published with website status fields.
 * Works for first-time publish (draft-only) and subsequent updates.
 * Must run with a write-capable client (Studio session or server token).
 */
export async function commitWebsiteLivePublish(
  client: SanityClient,
  documentId: string,
  doc: WebsitePublishDoc,
): Promise<void> {
  const publishedId = publishedDocumentId(documentId)
  const draftId = draftDocumentId(documentId)
  const { set, unset } = buildWebsiteLivePatch(doc)

  const [draft, published] = await Promise.all([
    client.getDocument(draftId),
    client.getDocument(publishedId),
  ])

  if (!draft && !published) {
    throw new Error('Could not find document. Save in Studio (Ctrl+S) and try again.')
  }

  // Patch live status on existing published doc only — skip when first publish (no published id yet).
  if (published) {
    let patch = client.patch(publishedId).set(set)
    if (unset.length > 0) {
      patch = patch.unset(unset)
    }
    await patch.commit({ autoGenerateArrayKeys: true })
  }

  const draftDoc = draft ?? (await client.getDocument(draftId))
  if (!draftDoc) {
    if (published) {
      return
    }
    throw new Error('Could not create a draft to publish. Save the document (Ctrl+S) and try again.')
  }

  const draftValue = {
    ...stripDraftForPublish(draftDoc as Record<string, unknown>),
    ...set,
  } as Record<string, unknown>
  for (const field of unset) {
    delete draftValue[field]
  }

  let transaction = client.transaction()

  if (published) {
    const latestPublished = await client.getDocument(publishedId)
    if (!latestPublished) {
      throw new Error('Published document disappeared during publish. Refresh and try again.')
    }
    transaction = transaction.patch(publishedId, {
      ifRevisionID: latestPublished._rev,
    })
    transaction = transaction.createOrReplace({
      ...draftValue,
      _id: publishedId,
    })
  } else {
    transaction = transaction.create({
      ...draftValue,
      _id: publishedId,
    })
  }

  if (draftDoc) {
    transaction = transaction.delete(draftId)
  }

  await transaction.commit({ tag: 'document.publish' })
}

export type PublishWebsiteApiOptions = {
  documentType?: string
  slug?: string
  revalidateOnly?: boolean
}

export async function publishWebsiteLiveViaApi(
  documentId: string,
  options?: PublishWebsiteApiOptions,
): Promise<void> {
  const response = await fetch('/api/studio/publish-website', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-softree-studio': '1',
    },
    body: JSON.stringify({
      documentId: publishedDocumentId(documentId),
      documentType: options?.documentType,
      slug: options?.slug,
      revalidateOnly: options?.revalidateOnly,
    }),
  })

  let payload: { ok?: boolean; error?: string } = {}
  try {
    payload = (await response.json()) as { ok?: boolean; error?: string }
  } catch {
    // response body may be empty on hard network failures
  }

  if (!response.ok || !payload.ok) {
    throw new Error(
      payload.error ||
        (response.status === 503
          ? 'Server publish is not configured (missing SANITY_API_WRITE_TOKEN).'
          : 'Publish failed — check your connection and try again.'),
    )
  }
}
