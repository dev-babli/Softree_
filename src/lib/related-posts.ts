export type RelatedPostCandidate = {
  _id: string
  title?: string
  slug?: { current?: string }
  excerpt?: unknown
  publishedAt?: string
  readingTime?: number
  bodyCharCount?: number
  focusKeyword?: string
  categories?: Array<{ _id?: string; title?: string }>
  mainImage?: { asset?: { url?: string }; alt?: string }
}

const TOPIC_CLUSTERS: Array<{ id: string; patterns: RegExp[] }> = [
  {
    id: 'power-platform',
    patterns: [
      /\bpower\s*platform\b/i,
      /\bpower\s*apps?\b/i,
      /\bpower\s*automate\b/i,
      /\bpower\s*bi\b/i,
      /\bdataverse\b/i,
      /\bcopilot\s*studio\b/i,
      /\bdlp\b/i,
      /\bsprawl\b/i,
      /\blow[- ]code\b/i,
    ],
  },
  {
    id: 'ai',
    patterns: [
      /\bai\b/i,
      /\bagent(ic|s)?\b/i,
      /\bllm\b/i,
      /\bclaude\b/i,
      /\bopenai\b/i,
      /\bfoundry\b/i,
      /\brag\b/i,
      /\bcopilot\b/i,
      /\bmcp\b/i,
      /\bgenerative\b/i,
      /\blang(chain|graph)\b/i,
    ],
  },
  {
    id: 'data-fabric',
    patterns: [
      /\bmicrosoft\s*fabric\b/i,
      /\bfabric\b/i,
      /\bdata\s*(analytics|engineering|warehouse|platform|pipeline)\b/i,
      /\bsynapse\b/i,
      /\btableau\b/i,
      /\blakehouse\b/i,
      /\bbusiness\s*intelligence\b/i,
    ],
  },
  {
    id: 'sharepoint',
    patterns: [/\bsharepoint\b/i, /\bspfx\b/i, /\bintranet\b/i, /\bm365\b/i],
  },
  {
    id: 'qa-testing',
    patterns: [
      /\b(qa|quality\s*engineering|regression\s*testing|test\s*case|automation\s*testing)\b/i,
    ],
  },
  {
    id: 'cloud-web',
    patterns: [/\bazure\b/i, /\bcloud\b/i, /\bnext\.?js\b/i, /\bweb\b/i, /\bmobile\b/i],
  },
]

const STOPWORDS = new Set([
  'with',
  'from',
  'that',
  'this',
  'your',
  'their',
  'into',
  'about',
  'more',
  'when',
  'what',
  'where',
  'which',
  'does',
  'have',
  'will',
  'enterprise',
  'business',
  'softree',
  'technology',
  'guide',
  'blog',
  'insights',
  'platform',
  'systems',
  'solution',
  'solutions',
  'services',
  'using',
])

function extractPrimaryText(post: RelatedPostCandidate): string {
  const catNames = (post.categories || [])
    .map((c) => c?.title || '')
    .filter(Boolean)
    .join(' ')
  return `${post.title || ''} ${post.focusKeyword || ''} ${catNames}`
}

function extractSecondaryText(post: RelatedPostCandidate): string {
  const excerpt = typeof post.excerpt === 'string' ? post.excerpt : ''
  const slug = post.slug?.current?.replace(/-/g, ' ') || ''
  return `${slug} ${excerpt}`
}

function getClusterIds(text: string): Set<string> {
  const matched = new Set<string>()
  for (const cluster of TOPIC_CLUSTERS) {
    if (cluster.patterns.some((re) => re.test(text))) {
      matched.add(cluster.id)
    }
  }
  return matched
}

function getTokens(text: string): Set<string> {
  const words = text.toLowerCase().match(/[a-z0-9]{4,}/g) || []
  const set = new Set<string>()
  for (const w of words) {
    if (!STOPWORDS.has(w)) set.add(w)
  }
  return set
}

/** Picks up to `limit` related posts matching the current blog's category and topic keywords. */
export function pickRelatedPosts<T extends RelatedPostCandidate>(
  current: RelatedPostCandidate,
  candidates: T[],
  limit = 3,
): T[] {
  const currentPrimaryText = extractPrimaryText(current)
  const currentSecondaryText = extractSecondaryText(current)
  const currentPrimaryClusters = getClusterIds(currentPrimaryText)
  const currentAllClusters = getClusterIds(`${currentPrimaryText} ${currentSecondaryText}`)
  const currentTokens = getTokens(currentPrimaryText)
  const currentCategoryKeys = new Set(
    (current.categories || [])
      .flatMap((c) => [c?._id, c?.title?.toLowerCase().trim()])
      .filter((v): v is string => Boolean(v)),
  )

  const currentSlug = current.slug?.current
  const filtered = candidates.filter(
    (c) => c && c.slug?.current && c.slug.current !== currentSlug,
  )

  const scored = filtered.map((candidate) => {
    let score = 0

    for (const cat of candidate.categories || []) {
      const catId = cat?._id
      const catTitle = cat?.title?.toLowerCase().trim()
      if (
        (catId && currentCategoryKeys.has(catId)) ||
        (catTitle && currentCategoryKeys.has(catTitle))
      ) {
        score += 30
      }
    }

    const candPrimaryText = extractPrimaryText(candidate)
    const candPrimaryClusters = getClusterIds(candPrimaryText)
    const candAllClusters = getClusterIds(
      `${candPrimaryText} ${extractSecondaryText(candidate)}`,
    )

    for (const clusterId of candPrimaryClusters) {
      if (currentPrimaryClusters.has(clusterId)) {
        score += 22
      } else if (currentAllClusters.has(clusterId)) {
        score += 6
      }
    }
    for (const clusterId of candAllClusters) {
      if (!candPrimaryClusters.has(clusterId) && currentPrimaryClusters.has(clusterId)) {
        score += 8
      }
    }

    const candTokens = getTokens(candPrimaryText)
    for (const token of candTokens) {
      if (currentTokens.has(token)) {
        score += 3
      }
    }

    const time = candidate.publishedAt ? Date.parse(candidate.publishedAt) : 0
    return { candidate, score, time: Number.isNaN(time) ? 0 : time }
  })

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return b.time - a.time
  })

  return scored.slice(0, limit).map((item) => item.candidate)
}
