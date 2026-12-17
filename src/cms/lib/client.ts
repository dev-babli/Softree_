import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, studioUrl } from '@/cms/api'

/** Public read client — fresh uncached reads for Studio/preview */
export const cmsClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: 'published',
  stega: { studioUrl },
})

/** Edge-cached public read client for fast SSR/ISR page rendering */
export const cmsCdnClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
})

/** @deprecated Use cmsClient */
export const client = cmsClient
