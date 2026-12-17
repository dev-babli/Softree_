import Link from "next/link"
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck, Sparkles } from "lucide-react"

export type BlogCtaCardData = {
  buttonText?: string | null
  url?: string | null
  subtitle?: string | null
}

const DEFAULT_SECTION_HEADLINE =
  "Transform Insights into Scalable Enterprise Solutions"

const DEFAULT_SECTION_DESCRIPTION =
  "Discover how Softree Technology helps businesses streamline operations, improve efficiency, and achieve their goals through expert technology services. Explore our capabilities and find the right solutions for your business needs."

function normalizeHref(raw?: string | null): string | null {
  const trimmed = raw?.trim()
  if (!trimmed) return null
  if (/^(https?:\/\/|mailto:|tel:|\/)/i.test(trimmed)) return trimmed
  return `/${trimmed}`
}

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

function CtaLink({
  href,
  className,
  children,
}: {
  href: string
  className: string
  children: React.ReactNode
}) {
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

/** Renders optional Sanity-configured service and full-practice CTA buttons in a dark-glass architectural card. */
export default function BlogPillarSubpageCtas({
  subpageCta,
  pillarCta,
  className = "",
}: {
  subpageCta?: BlogCtaCardData | null
  pillarCta?: BlogCtaCardData | null
  className?: string
}) {
  const subpageLabel = subpageCta?.buttonText?.trim()
  const subpageHref = normalizeHref(subpageCta?.url)
  const showSubpage = Boolean(subpageLabel && subpageHref)

  const pillarLabel = pillarCta?.buttonText?.trim()
  const pillarHref = normalizeHref(pillarCta?.url)
  const showPillar = Boolean(pillarLabel && pillarHref)

  if (!showSubpage && !showPillar) return null

  return (
    <aside
      aria-label="Related service and capability links"
      className={`w-fit max-w-full rounded-[28px] bg-gradient-to-br from-[#FF7336]/55 via-white/20 to-[#3B82F6]/40 p-[1.5px] shadow-[0_28px_72px_-20px_rgba(11,15,25,0.55),0_0_0_1px_rgba(255,255,255,0.06)] ${className}`.trim()}
    >
      <div className="relative overflow-hidden rounded-[26.5px] bg-gradient-to-b from-[#0E1424] via-[#0B0F1A] to-[#080B13] px-5 py-6 sm:px-8 sm:py-7">
        {/* Specular top rim light */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#FF8C5A]/65 to-transparent"
        />

        {/* Masked architectural grid texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 80% 75% at 80% 20%, black 25%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 75% at 80% 20%, black 25%, transparent 85%)",
          }}
        />

        {/* Layered ambient glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-14 -top-16 h-60 w-60 rounded-full bg-[#FF5812]/24 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#2563EB]/20 blur-3xl"
        />

        <div className="relative z-10">
          {/* Top metadata bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/40 bg-gradient-to-r from-[#FF5812]/18 to-[#FF5812]/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF9D73] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B2B] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5812]" />
              </span>
              Explore Technology Solutions
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] font-medium text-slate-300 backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FF7A45]" aria-hidden />
              Enterprise Services · Softree Technology
            </span>
          </div>

          {/* Headline & architectural description block */}
          <div className="mt-4">
            <p className="max-w-2xl bg-gradient-to-r from-white via-white to-[#FFD9C7] bg-clip-text text-xl font-extrabold leading-snug tracking-tight text-transparent sm:text-2xl">
              {DEFAULT_SECTION_HEADLINE}
            </p>
            <p className="mt-2.5 max-w-2xl border-l-2 border-[#FF5812]/50 pl-3.5 text-sm leading-relaxed text-slate-300/95">
              {DEFAULT_SECTION_DESCRIPTION}
            </p>
          </div>

          {/* Recessed glass button dock */}
          <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] backdrop-blur-md">
            <div className="flex flex-wrap items-stretch gap-3">
              {showSubpage && subpageHref && (
                <CtaLink
                  href={subpageHref}
                  className="group/sub relative inline-flex w-full items-center justify-between gap-4 overflow-hidden rounded-xl border border-white/14 bg-gradient-to-b from-white/[0.08] to-white/[0.03] px-4 py-3 text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF7A45]/60 hover:from-white/[0.12] hover:to-white/[0.05] hover:shadow-[0_14px_32px_-10px_rgba(255,88,18,0.4)] active:translate-y-0 sm:w-auto"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover/sub:translate-x-[320%]"
                  />
                  <span className="relative z-10 flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0F172A]/90 text-[#FF8450] shadow-inner transition-colors duration-300 group-hover/sub:border-[#FF5812]/50 group-hover/sub:bg-[#FF5812]/15"
                    >
                      <Layers className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF9466]">
                        Dedicated Solution
                      </span>
                      <span className="mt-0.5 block text-sm font-bold leading-snug tracking-tight text-white">
                        {subpageLabel}
                      </span>
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B2B] to-[#D93800] text-white shadow-[0_6px_18px_-4px_rgba(255,88,18,0.65)] transition-transform duration-300 group-hover/sub:scale-105"
                  >
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/sub:translate-x-0.5" />
                  </span>
                </CtaLink>
              )}

              {showPillar && pillarHref && (
                <CtaLink
                  href={pillarHref}
                  className="group/pillar relative inline-flex w-full items-center justify-between gap-4 overflow-hidden rounded-xl bg-gradient-to-r from-[#FF7A3D] via-[#FF5412] to-[#D92D07] px-4 py-3 text-white shadow-[0_14px_34px_-8px_rgba(255,84,18,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] ring-1 ring-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-8px_rgba(255,84,18,0.85)] active:translate-y-0 sm:w-auto"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/pillar:translate-x-[320%]"
                  />
                  <span className="relative z-10 flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/18 text-white backdrop-blur-xs"
                    >
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">
                        Complete Service Overview
                      </span>
                      <span className="mt-0.5 block text-sm font-extrabold leading-snug tracking-tight text-white">
                        {pillarLabel}
                      </span>
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#E03E00] shadow-md transition-transform duration-300 group-hover/pillar:scale-105"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/pillar:translate-x-0.5 group-hover/pillar:-translate-y-0.5" />
                  </span>
                </CtaLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
