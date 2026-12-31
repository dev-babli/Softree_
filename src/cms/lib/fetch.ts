import 'server-only'

import { cache } from 'react'
import { draftMode } from 'next/headers'
import type { QueryParams } from 'next-sanity'

import { cmsLiveFetch } from './live'
import { cmsCdnClient, cmsClient } from './client'

type CmsFetchOptions = {
  preview?: boolean
  tags?: string[]
  revalidate?: number | false
}

const isDev = process.env.NODE_ENV === 'development'
const QUOTA_COOLDOWN_MS = 5 * 60 * 1000
let quotaBlockedUntil = 0

function isSanityQuotaError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error)
  const statusCode =
    typeof error === 'object' && error !== null && 'statusCode' in error
      ? (error as { statusCode?: unknown }).statusCode
      : undefined
  return (
    statusCode === 402 ||
    message.includes('plan_limit_reached') ||
    message.includes('quota limit reached')
  )
}

const fetchPublishedCached = cache(
  async (
    query: string,
    serializedParams: string,
    serializedTags: string,
    revalidate: number | false,
  ) => {
    const params = JSON.parse(serializedParams) as QueryParams
    const tags = JSON.parse(serializedTags) as string[]
    // Cache in dev for 5 minutes so HMR/reloads don't exhaust Sanity API quota.
    const effectiveRevalidate: number | false =
      revalidate === false ? false : isDev ? Math.max(revalidate, 300) : revalidate

    const fetchOptions = {
      next: {
        revalidate: effectiveRevalidate,
        tags,
      },
      perspective: 'published' as const,
    }

    // Prefer CDN reads while origin API quota is paused; otherwise try origin then fall back to CDN on 402.
    if (Date.now() < quotaBlockedUntil) {
      return cmsCdnClient.fetch(query, { ...params, preview: false }, fetchOptions)
    }

    try {
      return await cmsClient.fetch(query, { ...params, preview: false }, fetchOptions)
    } catch (error) {
      if (isSanityQuotaError(error)) {
        if (Date.now() >= quotaBlockedUntil) {
          console.warn(
            'Sanity origin API quota reached (`plan_limit_reached`); serving published reads via Sanity CDN.',
          )
        }
        quotaBlockedUntil = Date.now() + QUOTA_COOLDOWN_MS
        return cmsCdnClient.fetch(query, { ...params, preview: false }, fetchOptions)
      }
      throw error
    }
  },
)

/** Server fetch with draft-mode support — CMS v2 data layer */
export async function cmsFetch<T>(
  query: string,
  params: QueryParams = {},
  options: CmsFetchOptions = {},
): Promise<T> {
  const { isEnabled: isDraftMode } = await draftMode()
  const preview = options.preview ?? isDraftMode

  if (preview) {
    const { data } = await cmsLiveFetch({
      query,
      params: { ...params, preview: true },
      tags: options.tags || [],
      perspective: 'previewDrafts',
      stega: true,
    })
    return data as T
  }

  return (await fetchPublishedCached(
    query,
    JSON.stringify(params || {}),
    JSON.stringify(options.tags || []),
    options.revalidate ?? 300,
  )) as T
}

export async function isCmsPreviewMode(): Promise<boolean> {
  const { isEnabled } = await draftMode()
  return isEnabled
}

/** @deprecated Use cmsFetch — legacy alias during cutover */
export const sanityFetch = cmsFetch

/** @deprecated Use isCmsPreviewMode */
export const isPreviewMode = isCmsPreviewMode

/** Three-layer fetch: dynamic segments opt out of static cache */
export function getDynamicFetchOptions(isDynamic = false) {
  if (isDynamic || process.env.NODE_ENV === 'development') {
    return { next: { revalidate: 0 } } as const
  }
  return {} as const
}
