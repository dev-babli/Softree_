'use client'

import { NextStudio } from 'next-sanity/studio'

import config from '../../../../cms.config'

/**
 * Fix Sanity structure URLs containing single-equals `_key="..."` path segments
 * (e.g. `%5B_key%3D%22abc%22%5D` -> `%5B_key%3D%3D%22abc%22%5D`) before Sanity router mounts,
 * preventing `getExpandOperations` from throwing `Expected path segment to be an object with a _key property`.
 */
function normalizeSanityKeyPathInLocation(): void {
  if (typeof window === 'undefined') return
  const { pathname, search, hash } = window.location
  if (!pathname.includes('path')) return

  const fixed = pathname
    .replace(/(%5B_key)%3D(?!%3D)(%22|%27)/gi, '$1%3D%3D$2')
    .replace(/(%255B_key)%253D(?!%253D)(%2522|%2527)/gi, '$1%253D%253D$2')
    .replace(/(\[_key)=(?!=)(["'])/g, '$1==$2')

  if (fixed !== pathname) {
    window.history.replaceState(window.history.state, '', `${fixed}${search}${hash}`)
  }
}

/** Softree CMS v2 — canonical config at cms.config.ts */
export default function Studio() {
  normalizeSanityKeyPathInLocation()
  return <NextStudio config={config} />
}
