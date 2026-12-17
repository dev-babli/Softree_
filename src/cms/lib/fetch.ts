import 'server-only'

import { cache } from 'react'
import { draftMode } from 'next/headers'
import type { QueryParams } from 'next-sanity'

import { cmsLiveFetch } from './live'
import { cmsClient } from './client'

type CmsFetchOptions = {
  preview?: boolean
  tags?: string[]
  revalidate?: number | false
}

const isDev = process.env.NODE_ENV === 'development'

const fetchPublishedCached = cache(
  async (
    query: string,
    serializedParams: string,
    serializedTags: string,
    revalidate: number | false,
  ) => {
    const params = JSON.parse(serializedParams) as QueryParams
    const tags = JSON.parse(serializedTags) as string[]
    // Always query Sanity Content Lake directly (useCdn: false) so ISR/tag revalidations
    // and revalidate: 0 fetches never bake stale Sanity APICDN responses into Next.js cache.
    return cmsClient.fetch(
      query,
      { ...params, preview: false },
      {
        next: {
          revalidate: isDev ? 0 : revalidate,
          tags,
        },
        perspective: 'published',
      },
    )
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
