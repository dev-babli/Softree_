"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import {
  Compass,
  Cpu,
  Database,
  Layers,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Cloud,
  X,
} from "lucide-react"
import GeneralHeaderHero from "@/components/sections/GeneralHeaderHero"
import { FlowButton } from "@/components/ui/flow-button"
import LightContactSection from "@/components/homepage-light/LightContactSection"


type BlogPost = {
  _id: string
  title: string
  slug: { current: string }
  publishedAt?: string
  focusKeyword?: string
  secondaryKeywords?: string[]
  categories?: { title: string }[]
  mainImage?: { asset?: { url?: string }; alt?: string } | null
  excerpt?: string
}

type DomainConfig = {
  slug: string
  label: string
  subtitle: string
  corePatterns: RegExp[]
  supportingPatterns: RegExp[]
}

const ALL_TAB_LABEL = "All Insights"
const ALL_TAB_SUBTITLE =
  "Practical engineering guides across Enterprise AI, Microsoft Power Platform, Data & Microsoft Fabric, Cloud App Modernization, and QA."

const SEO_DOMAIN_DEFINITIONS: DomainConfig[] = [
  {
    slug: "enterprise-ai-agents",
    label: "Enterprise AI & Agents",
    subtitle:
      "Architecture playbooks for agentic AI, multi-agent orchestration, MCP protocols, RAG systems, and enterprise AI governance.",
    corePatterns: [
      /\bai\s+agents?\b/i,
      /\bagentic\s+ai\b/i,
      /\bmulti[- ]agent\b/i,
      /\bmicrosoft\s+foundry\b/i,
      /\bclaude\b/i,
      /\bopenai\b/i,
      /\bbedrock\b/i,
      /\benterprise\s+ai\b/i,
      /\bai\s+governance\b/i,
      /\bai\s+workflow\b/i,
      /\bai\s+functions?\b/i,
      /\brag\b/i,
      /\bgenerative\s+ai\b/i,
      /\blang(chain|graph)\b/i,
    ],
    supportingPatterns: [
      /\bai\b/i,
      /\bagent(s)?\b/i,
      /\bmcp\b/i,
      /\bllm\b/i,
      /\bcopilot\b/i,
      /\bchatbot\b/i,
      /\borchestration\b/i,
    ],
  },
  {
    slug: "power-platform-automation",
    label: "Power Platform & Automation",
    subtitle:
      "Best practices for Power Apps, Power Automate, Dataverse security, Copilot Studio, and enterprise low-code governance.",
    corePatterns: [
      /\bpower\s*platform\b/i,
      /\bpower\s*apps?\b/i,
      /\bpower\s*automate\b/i,
      /\bdataverse\b/i,
      /\bcopilot\s*studio\b/i,
      /\buipath\s+to\s+power\s+automate\b/i,
      /\bpower\s*platform\s+sprawl\b/i,
    ],
    supportingPatterns: [
      /\buipath\b/i,
      /\bdlp\b/i,
      /\bsprawl\b/i,
      /\blow[- ]code\b/i,
      /\bbusiness\s+apps?\b/i,
    ],
  },
  {
    slug: "data-bi-microsoft-fabric",
    label: "Data, BI & Microsoft Fabric",
    subtitle:
      "Technical deep dives on Microsoft Fabric, Power BI semantic models, Tableau migrations, DAX/LOD translation, and data quality.",
    corePatterns: [
      /\bmicrosoft\s*fabric\b/i,
      /\bpower\s*bi\b/i,
      /\btableau\b/i,
      /\btableau\s+cloud\b/i,
      /\btableau\s+server\b/i,
      /\blod\s+expressions?\b/i,
      /\bcalculated\s+fields?\b/i,
      /\bcognos\b/i,
      /\balteryx\b/i,
      /\bdatabricks\b/i,
      /\bsynapse\b/i,
      /\binformatica\b/i,
      /\bssrs\b/i,
      /\bsap\s*bobj\b/i,
      /\bdata\s+quality\b/i,
    ],
    supportingPatterns: [
      /\blod\b/i,
      /\bdax\b/i,
      /\bqlik\b/i,
      /\bdata\s*(analytics|engineering|warehouse|migration|governance|pipeline|lakehouse)\b/i,
      /\bbusiness\s*intelligence\b/i,
      /\bsemantic\s+model\b/i,
    ],
  },
  {
    slug: "cloud-app-modernization",
    label: "Cloud & App Modernization",
    subtitle:
      "Engineering guides for website and legacy application modernization, SharePoint/SPFx, Azure cloud architecture, and modern web platforms.",
    corePatterns: [
      /\bwebsite\s+modernization\b/i,
      /\bapp(?:lication)?\s+modernization\b/i,
      /\blegacy\s+(?:app|application|system|software)s?\b/i,
      /\bsharepoint\b/i,
      /\bspfx\b/i,
      /\bcloud\s+(?:architecture|migration|infrastructure|native|modernization)\b/i,
      /\bweb\s+app(?:lication)?\s+development\b/i,
      /\bmobile\s+app(?:lication)?\s+development\b/i,
    ],
    supportingPatterns: [
      /\bazure\b/i,
      /(?<!tableau\s)\bcloud\b/i,
      /\bmodernization\b/i,
      /\bnext\.?js\b/i,
      /\bintranet\b/i,
      /\bm365\b/i,
    ],
  },
  {
    slug: "quality-engineering-qa",
    label: "Quality Engineering & QA",
    subtitle:
      "Strategies for automated regression testing, AI-assisted test validation, and continuous enterprise software quality.",
    corePatterns: [
      /\bregression\s+testing\b/i,
      /\bquality\s+(?:assurance|engineering)\b/i,
      /\bautomated?\s+testing\b/i,
      /\bcliniregress\b/i,
    ],
    supportingPatterns: [/\bqa\b/i, /\btest\s+cases?\b/i, /\btesting\b/i],
  },
]

function slugifyTab(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
}

function resolvePostDomain(post: BlogPost): { slug: string; label: string } {
  const rawCats = (post.categories || [])
    .map((c) => c?.title?.trim() || "")
    .filter((c) => Boolean(c) && !["blog", "insights", "all", "all insights"].includes(c.toLowerCase()))

  const primaryText = [
    ...rawCats,
    post.focusKeyword || "",
    post.title,
    post.slug?.current?.replace(/-/g, " ") || "",
  ]
    .join(" ")
    .toLowerCase()

  const secondaryText = [
    ...(post.secondaryKeywords || []),
    post.excerpt || "",
  ]
    .join(" ")
    .toLowerCase()

  let bestDomain: DomainConfig | null = null
  let bestScore = 0
  for (const domain of SEO_DOMAIN_DEFINITIONS) {
    let score = 0
    for (const pattern of domain.corePatterns) {
      if (pattern.test(primaryText)) score += 4
      else if (pattern.test(secondaryText)) score += 2
    }
    for (const pattern of domain.supportingPatterns) {
      if (pattern.test(primaryText)) score += 1.5
      else if (pattern.test(secondaryText)) score += 0.5
    }
    if (score > bestScore) {
      bestScore = score
      bestDomain = domain
    }
  }

  if (bestDomain && bestScore >= 1.5) {
    return { slug: bestDomain.slug, label: bestDomain.label }
  }
  if (rawCats[0]) {
    return { slug: slugifyTab(rawCats[0]), label: rawCats[0] }
  }
  return { slug: "engineering-strategy", label: "Engineering & Strategy" }
}

const VISIBLE_STEP = 8

function resolveQueryDomain(cat: string | null): string {
  if (cat && !["all", "all-insights"].includes(slugifyTab(cat))) {
    return slugifyTab(cat)
  }
  return "all"
}

function getDomainIcon(slug: string) {
  switch (slug) {
    case "all":
      return <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden />
    case "enterprise-ai-agents":
      return <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden />
    case "power-platform-automation":
      return <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden />
    case "data-bi-microsoft-fabric":
      return <Database className="h-3.5 w-3.5 shrink-0" aria-hidden />
    case "cloud-app-modernization":
      return <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden />
    case "quality-engineering-qa":
      return <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
    default:
      return <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden />
  }
}

export default function BlogListingClient({ posts }: { posts: BlogPost[] }) {
  const [search, setSearch] = useState("")
  const [visibleCount, setVisibleCount] = useState(VISIBLE_STEP)

  const searchParams = useSearchParams()
  const catQuery = searchParams.get("domain") || searchParams.get("category")

  const [categoryState, setCategoryState] = useState<{
    sourceQuery: string | null
    value: string
  }>(() => ({
    sourceQuery: catQuery,
    value: resolveQueryDomain(catQuery),
  }))

  const selectedCategory =
    categoryState.sourceQuery === catQuery
      ? categoryState.value
      : resolveQueryDomain(catQuery)

  const normalized = useMemo(
    () =>
      posts.map((post) => {
        const domain = resolvePostDomain(post);
        return {
          ...post,
          domainSlug: domain.slug,
          category: domain.label,
          excerpt:
            post.excerpt ||
            "Insights on architecture, implementation decisions, and practical enterprise delivery lessons.",
        };
      }),
    [posts]
  )

  const domainTabs = useMemo(() => {
    const presentSlugs = new Set(normalized.map((p) => p.domainSlug));
    const ordered: Array<{ slug: string; label: string; count: number }> = [
      { slug: "all", label: ALL_TAB_LABEL, count: normalized.length },
    ];
    for (const def of SEO_DOMAIN_DEFINITIONS) {
      if (presentSlugs.has(def.slug)) {
        ordered.push({
          slug: def.slug,
          label: def.label,
          count: normalized.filter((p) => p.domainSlug === def.slug).length,
        });
      }
    }
    // Include any custom Sanity category not covered above
    for (const post of normalized) {
      if (!ordered.some((t) => t.slug === post.domainSlug)) {
        ordered.push({
          slug: post.domainSlug,
          label: post.category,
          count: normalized.filter((p) => p.domainSlug === post.domainSlug).length,
        });
      }
    }
    return ordered;
  }, [normalized]);

  const activeTabLabel = useMemo(
    () => domainTabs.find((t) => t.slug === selectedCategory)?.label || ALL_TAB_LABEL,
    [domainTabs, selectedCategory],
  );

  const activeTabSubtitle = useMemo(() => {
    if (!selectedCategory || selectedCategory === "all") return ALL_TAB_SUBTITLE;
    const def = SEO_DOMAIN_DEFINITIONS.find((d) => d.slug === selectedCategory);
    return (
      def?.subtitle ||
      `Focused engineering guides, architectural insights, and implementation lessons in ${activeTabLabel}.`
    );
  }, [activeTabLabel, selectedCategory]);

  const featured = normalized[0] || null

  const rest = useMemo(() => {
    if (!selectedCategory || selectedCategory === "all") {
      return normalized.slice(1)
    }
    return normalized.filter((post) => post.domainSlug === selectedCategory)
  }, [normalized, selectedCategory])

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return rest
    return rest.filter((post) => {
      const haystack = `${post.title} ${post.category} ${post.excerpt}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [rest, search])

  const visiblePosts = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  return (
    <div className="bg-[#f6f7fb] text-[#181818]">
      <GeneralHeaderHero
        eyebrow="AI, Microsoft & Engineering Insights"
        title="Blog"
        description="We help teams build practical AI and modern digital products. Explore implementation insights, engineering playbooks, and enterprise delivery stories from real projects."
      />

      {featured ? (
        <section className="border-b border-[#d8dce8] bg-white">
          <div className="mx-auto max-w-[1440px] px-4 py-10 md:px-8 md:py-14">
            <Link
              href={`/blog/${featured.slug.current}`}
              className="group grid gap-6 rounded-3xl border border-[#d7dce9] bg-white p-5 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:border-[#0f5cc0]/35 hover:shadow-[0_24px_60px_rgba(15,92,192,0.12)] md:grid-cols-[1fr_1.1fr] md:p-8 lg:gap-10"
            >
              <div className="flex flex-col justify-between gap-6 py-1">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex rounded-full border border-[#0f5cc0]/30 bg-[#edf3ff] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0f5cc0]">
                      Featured Post
                    </span>
                    <span className="inline-flex items-center rounded-full border border-slate-200/60 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-600">
                      {featured.category}
                    </span>
                    {featured.publishedAt && (
                      <span className="text-[12px] text-[#717a8e]">
                        {new Date(featured.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-black leading-tight tracking-[-0.03em] text-[#181818] transition-colors duration-300 group-hover:text-[#0f5cc0] md:text-3xl lg:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#50576b]">{featured.excerpt}</p>
                </div>
                <div className="pt-2">
                  <FlowButton
                    as="div"
                    text="Read Featured Article"
                    variant="orange-filled"
                    className="w-fit px-7 py-2.5 text-xs font-semibold shadow-sm"
                  />
                </div>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#edf0f7] bg-[#f8f9fc] shadow-inner">
                <Image
                  src={featured.mainImage?.asset?.url || "/og-image.png"}
                  alt={featured.mainImage?.alt || featured.title}
                  fill
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 600px"
                  className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-[1440px] px-4 py-12 md:px-8 md:py-16">
        <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#ff461e]">
              Browse Insights by Domain
            </p>
            <h2 className="text-[clamp(1.5rem,3vw,2.1rem)] font-black tracking-[-0.02em] text-[#0f172a]">
              Explore Our Technology &amp; Engineering Insights
            </h2>
            <p className="mt-1.5 max-w-3xl text-[14.5px] leading-relaxed text-[#50576b]">
              In-depth implementation playbooks across Enterprise AI &amp; Agents, Power Platform &amp; Automation, Data, BI &amp; Microsoft Fabric, Cloud &amp; App Modernization, and Quality Engineering.
            </p>
          </div>
          <label className="relative flex h-11 w-full shrink-0 items-center gap-2 rounded-xl border border-[#d7dce9] bg-white px-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-colors focus-within:border-[#ff461e] focus-within:ring-2 focus-within:ring-[#ff461e]/10 md:w-[320px]">
            <Search className="h-4 w-4 shrink-0 text-[#65708a]" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setVisibleCount(VISIBLE_STEP)
              }}
              placeholder="Search insights & topics..."
              className="w-full bg-transparent pr-5 text-[14px] text-[#181818] outline-none placeholder:text-[#8a92a7]"
            />
            {search ? (
              <button
                type="button"
                onClick={() => {
                  setSearch("")
                  setVisibleCount(VISIBLE_STEP)
                }}
                aria-label="Clear search"
                className="rounded-full p-0.5 text-[#65708a] transition-colors hover:bg-slate-100 hover:text-[#0f172a]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </label>
        </div>

        {/* Single-Row Segmented Domain Filter Track below Featured Post */}
        <div className="mb-8">
          <div
            className="flex w-full items-center gap-1 overflow-x-auto rounded-2xl border border-[#dfe5f0] bg-[#f4f6fa] p-1.5 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:justify-between"
            role="tablist"
            aria-label="Filter blogs by technology domain"
          >
            {domainTabs.map((item) => {
              const isSelected = selectedCategory === item.slug
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setCategoryState({ sourceQuery: catQuery, value: item.slug })
                    setSearch("")
                    setVisibleCount(VISIBLE_STEP)
                    if (typeof window !== "undefined") {
                      const url = new URL(window.location.href)
                      if (item.slug === "all") {
                        url.searchParams.delete("category")
                        url.searchParams.delete("domain")
                      } else {
                        url.searchParams.set("category", item.slug)
                        url.searchParams.delete("domain")
                      }
                      window.history.pushState({}, "", url.toString())
                    }
                  }}
                  className={`group inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-[13px] leading-none transition-all duration-200 xl:flex-1 ${
                    isSelected
                      ? "bg-gradient-to-r from-[#ff461e] to-[#ff6b3d] font-semibold text-white shadow-[0_4px_12px_rgba(255,70,30,0.28)]"
                      : "font-medium text-[#475569] hover:bg-white hover:text-[#ff461e] hover:shadow-sm"
                  }`}
                >
                  <span
                    className={
                      isSelected
                        ? "text-white"
                        : "text-[#64748b] transition-colors group-hover:text-[#ff461e]"
                    }
                  >
                    {getDomainIcon(item.slug)}
                  </span>
                  <span>{item.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums transition-colors ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[#e7ecf4] text-[#475569] group-hover:bg-[#fff0ea] group-hover:text-[#ff461e]"
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              )
            })}
          </div>

          {selectedCategory !== "all" ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#ffd7ca] bg-[#fff8f5] px-4 py-2.5 text-[13.5px] text-[#334155]">
              <div className="flex items-center gap-2">
                <span className="text-[#ff461e]">{getDomainIcon(selectedCategory)}</span>
                <span>
                  <strong className="font-semibold text-[#0f172a]">{activeTabLabel}:</strong>{" "}
                  {activeTabSubtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCategoryState({ sourceQuery: catQuery, value: "all" })
                  setSearch("")
                  setVisibleCount(VISIBLE_STEP)
                  if (typeof window !== "undefined") {
                    const url = new URL(window.location.href)
                    url.searchParams.delete("category")
                    url.searchParams.delete("domain")
                    window.history.pushState({}, "", url.toString())
                  }
                }}
                className="shrink-0 text-[12.5px] font-semibold text-[#ff461e] transition-colors hover:text-[#d93814]"
              >
                Show All Insights
              </button>
            </div>
          ) : null}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => {
            return (
              <Link
                key={post._id}
                href={`/blog/${post.slug.current}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#d7dce9] bg-white transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:border-[#0f5cc0]/35 hover:shadow-[0_20px_50px_rgba(15,92,192,0.1)]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#edf0f7] bg-white">
                  <Image
                    src={post.mainImage?.asset?.url || "/og-image.png"}
                    alt={post.mainImage?.alt || post.title}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 50vw, 400px"
                    className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Subtle hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20" />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full bg-[#edf3ff] border border-[#0f5cc0]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0f5cc0]">
                      {post.category}
                    </span>
                    {post.publishedAt && (
                      <span className="text-[12px] text-[#717a8e]">
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold leading-snug tracking-tight text-[#181818] transition-colors duration-300 group-hover:text-[#0f5cc0]">
                    {post.title}
                  </h3>
                  <p className="line-clamp-3 text-sm leading-relaxed text-[#50576b]">{post.excerpt}</p>
                  <div className="mt-auto pt-3">
                    <FlowButton
                      as="div"
                      text="Read Article"
                      variant="orange-filled"
                      className="w-fit px-7 py-2.5 text-xs font-semibold shadow-sm"
                    />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {hasMore ? (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + VISIBLE_STEP)}
              className="inline-flex items-center gap-2 rounded-md border border-[#181818] px-4 py-2 text-sm font-semibold transition-[background-color,color,transform] duration-200 ease-out active:scale-[0.98] hover:bg-[#181818] hover:text-white"
            >
              Show more
              <Plus className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-[#c5ccdc] bg-white p-8 text-center text-sm text-[#65708a]">
            No articles match your search.
          </div>
        ) : null}
      </section>

      <LightContactSection />
    </div>
  )
}


