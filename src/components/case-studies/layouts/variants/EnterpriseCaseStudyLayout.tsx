"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { PortableText, type PortableTextComponents } from "@portabletext/react"
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BarChart3,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Download,
  FileCode2,
  GitBranch,
  Globe,
  HelpCircle,
  Layers,
  MapPin,
  Maximize2,
  Minus,
  Network,
  Plus,
  Rocket,
  Search,
  Server,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react"
import { sharedPortableTextTypes } from "@/components/portable-text/contentBlockTypes"
import type { CaseStudyLayoutData, PTBlock } from "../types"
import {
  resolveDynamicRelatedServices,
  toRenderHref,
} from "@/lib/services/resolveDynamicRelatedServices"
import { resolveDynamicArchitecture } from "@/lib/case-studies/resolveDynamicArchitecture"

type Props = {
  data: CaseStudyLayoutData
}

const ptComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-3.5 text-[14.5px] leading-[1.7] text-[#475569]">{children}</p>
    ),
    h3: ({ children }) => (
      <h4 className="mt-4 mb-1.5 text-[15px] font-bold text-[#0f172a]">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-4 rounded-r-xl border-l-4 border-[#ff461e] bg-[#fff5f0] px-4 py-3 text-[14px] italic text-slate-700">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ol className="mb-4 list-decimal space-y-2.5 pl-5 text-[14.5px] leading-[1.7] text-[#475569] marker:font-bold marker:text-[#ff461e]">
        {children}
      </ol>
    ),
    number: ({ children }) => (
      <ol className="mb-4 list-decimal space-y-2.5 pl-5 text-[14.5px] leading-[1.7] text-[#475569] marker:font-bold marker:text-[#ff461e]">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-[#0f172a]">{children}</strong>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noopener noreferrer" : undefined}
        className="font-medium text-[#0f5cc0] underline underline-offset-4 hover:text-[#ff461e]"
      >
        {children}
      </a>
    ),
  },
  types: {
    ...sharedPortableTextTypes,
  },
}

function renderHighlightedTitle(title: string, highlightPhrase?: string) {
  if (!highlightPhrase || !highlightPhrase.trim()) {
    return title
  }
  const needle = highlightPhrase.trim()
  const idx = title.toLowerCase().indexOf(needle.toLowerCase())
  if (idx === -1) return title
  const before = title.slice(0, idx)
  const matched = title.slice(idx, idx + needle.length)
  const after = title.slice(idx + needle.length)
  return (
    <>
      {before}
      <span className="font-serif italic font-semibold text-[#e65117]">{matched}</span>
      {after}
    </>
  )
}

function getHighlightIcon(icon?: string, idx = 0) {
  switch (icon) {
    case "code":
      return <Code2 className="h-4.5 w-4.5" aria-hidden />
    case "layers":
      return <Layers className="h-4.5 w-4.5" aria-hidden />
    case "settings":
      return <Settings className="h-4.5 w-4.5" aria-hidden />
    case "trending-down":
      return <TrendingUp className="h-4.5 w-4.5" aria-hidden />
    case "clock":
      return <Clock className="h-4.5 w-4.5" aria-hidden />
    case "users":
      return <Users className="h-4.5 w-4.5" aria-hidden />
    case "shield":
      return <ShieldCheck className="h-4.5 w-4.5" aria-hidden />
    case "zap":
      return <Zap className="h-4.5 w-4.5" aria-hidden />
    default:
      if (idx === 0) return <Code2 className="h-4.5 w-4.5" aria-hidden />
      if (idx === 1) return <Layers className="h-4.5 w-4.5" aria-hidden />
      return <Settings className="h-4.5 w-4.5" aria-hidden />
  }
}

const CATEGORY_DISPLAY_LABELS: Record<string, string> = {
  "power-platform": "Power Platform",
  "ai-automation": "AI & Automation",
  "sharepoint-microsoft-365": "SharePoint & M365",
  "web-app-modernization": "Web & App Modernization",
  "data-analytics": "Data & Analytics",
  "qa-automation": "QA Automation",
  "cloud-infrastructure": "Cloud Infrastructure",
  "enterprise-analytics": "Enterprise Analytics",
}

function hasPortableListItems(blocks?: PTBlock[]): boolean {
  return Boolean(blocks?.some((b) => b._type === "block" && Boolean(b.listItem)))
}

function portableTextToPlain(blocks?: PTBlock[]): string {
  if (!blocks?.length) return ""
  return blocks
    .filter((b) => b._type === "block")
    .map((b) => (b.children || []).map((c) => c.text || "").join(""))
    .filter(Boolean)
    .join("\n")
}

function splitContentToPoints(rawText?: string): string[] {
  const clean = (rawText || "").replace(/\r/g, "").trim()
  if (!clean) return []
  const lines = clean
    .split("\n")
    .map((l) => l.replace(/^[-•*]|\b\d+[.)]\s*/g, "").trim())
    .filter(Boolean)

  const points: string[] = []
  for (const line of lines) {
    const sentences = line
      .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
      .map((s) => s.replace(/^[-•*]\s*|^\d+[.)]\s*/, "").trim())
      .filter((s) => s.length >= 8)
    if (sentences.length > 0) {
      points.push(...sentences)
    } else if (line.length >= 8) {
      points.push(line)
    }
  }
  return points
}

type SeoSectionHeadingProps = {
  eyebrow: string
  icon?: React.ReactNode
  prefix?: string
  accent: string
  suffix?: string
  subtitle?: string
  rightSlot?: React.ReactNode
  className?: string
}

function SeoSectionHeading({
  eyebrow,
  icon,
  prefix,
  accent,
  suffix,
  subtitle,
  rightSlot,
  className = "mb-4",
}: SeoSectionHeadingProps) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd8c7] bg-[#fff4ee] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#ff461e]">
          {icon || <span className="h-1.5 w-1.5 rounded-full bg-[#ff461e]" />}
          <span>{eyebrow}</span>
        </span>
        {rightSlot ? <div className="flex flex-wrap items-center gap-1.5">{rightSlot}</div> : null}
      </div>

      <h2 className="mt-2.5 border-b border-slate-200/75 pb-2.5 text-[1.25rem] font-extrabold leading-[1.22] tracking-tight text-[#0f172a] sm:text-[1.4rem]">
        {prefix ? <span>{prefix} </span> : null}
        <span className="text-[#e03e16]">
          {accent}
        </span>
        {suffix ? <span> {suffix}</span> : null}
      </h2>

      {subtitle ? (
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#526071]">{subtitle}</p>
      ) : null}
    </div>
  )
}

function getChallengeIcon(idx: number) {
  if (idx === 0) return <Layers className="h-4 w-4 text-[#ff5c1c]" aria-hidden />
  if (idx === 1) return <Network className="h-4 w-4 text-[#ff5c1c]" aria-hidden />
  if (idx === 2) return <Clock className="h-4 w-4 text-[#ff5c1c]" aria-hidden />
  return <ShieldCheck className="h-4 w-4 text-[#ff5c1c]" aria-hidden />
}

function getApproachPhaseIcon(idx: number) {
  if (idx === 0) return <Search className="h-3.5 w-3.5" aria-hidden />
  if (idx === 1) return <Compass className="h-3.5 w-3.5" aria-hidden />
  if (idx === 2) return <Code2 className="h-3.5 w-3.5" aria-hidden />
  if (idx === 3) return <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
  return <Rocket className="h-3.5 w-3.5" aria-hidden />
}

function resolveRelatedServicesForCaseStudy(data: CaseStudyLayoutData) {
  const challengeText = (data.challengeBody || [])
    .flatMap((b) => b.children?.map((c) => c.text || "") || [])
    .join(" ")
  const approachText = (data.approachBody || [])
    .flatMap((b) => b.children?.map((c) => c.text || "") || [])
    .join(" ")

  const resolved = resolveDynamicRelatedServices({
    title: data.title,
    category: data.category,
    technologies: data.technologies,
    summary: [data.excerpt, data.clientDetails, data.solutionSummary, data.industry].filter(Boolean).join(" "),
    bodyText: `${challengeText} ${approachText}`.trim(),
  })

  return {
    title: resolved.bestMatch.title,
    subtitle: resolved.bestMatch.subtitle,
    href: resolved.bestMatch.url,
    pillar: resolved.pillar,
    subpage: resolved.subpage,
  }
}

function getTechBadge(name: string) {
  const n = name.toLowerCase()
  if (n.includes("power apps") || n.includes("canvas")) {
    return { icon: <Layers className="h-4 w-4 text-[#7c3aed]" aria-hidden /> }
  }
  if (n.includes("power automate") || n.includes("automate")) {
    return { icon: <Workflow className="h-4 w-4 text-[#0284c7]" aria-hidden /> }
  }
  if (n.includes("dynamics") || n.includes("d365") || n.includes("erp")) {
    return { icon: <Server className="h-4 w-4 text-[#059669]" aria-hidden /> }
  }
  if (n.includes("http") || n.includes("rest") || n.includes("api") || n.includes("connector")) {
    return { icon: <Globe className="h-4 w-4 text-[#2563eb]" aria-hidden /> }
  }
  if (n.includes("barcode") || n.includes("scanner") || n.includes("device")) {
    return { icon: <Sparkles className="h-4 w-4 text-[#ea580c]" aria-hidden /> }
  }
  if (n.includes("azure devops") || n.includes("devops")) {
    return { icon: <Rocket className="h-4 w-4 text-[#0078d4]" aria-hidden /> }
  }
  if (n.includes("azure") || n.includes("openai") || n.includes("ai") || n.includes("claude")) {
    return { icon: <Cloud className="h-4 w-4 text-[#0284c7]" aria-hidden /> }
  }
  if (n.includes("playwright") || n.includes("test")) {
    return { icon: <Zap className="h-4 w-4 text-[#16a34a]" aria-hidden /> }
  }
  if (n.includes("python")) {
    return { icon: <FileCode2 className="h-4 w-4 text-[#ca8a04]" aria-hidden /> }
  }
  if (n.includes("sql") || n.includes("dataverse") || n.includes("data")) {
    return { icon: <Database className="h-4 w-4 text-[#0284c7]" aria-hidden /> }
  }
  if (n.includes("power bi") || n.includes("fabric") || n.includes("analytics")) {
    return { icon: <BarChart3 className="h-4 w-4 text-[#d97706]" aria-hidden /> }
  }
  return { icon: <Cpu className="h-4 w-4 text-[#e03812]" aria-hidden /> }
}

export function EnterpriseCaseStudyLayout({ data }: Props) {
  const [activeNav, setActiveNav] = useState("overview")
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)
  const [lightboxState, setLightboxState] = useState<{
    slides: Array<{ src: string; alt: string; label: string }>
    index: number
  } | null>(null)
  const clickLockRef = useRef(false)
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const navItems = useMemo(() => {
    const items = [
      { id: "overview", label: "Overview", icon: <Briefcase className="h-3.5 w-3.5" aria-hidden /> },
      { id: "challenge", label: "The Challenge", icon: <ShieldAlert className="h-3.5 w-3.5" aria-hidden /> },
      { id: "solution", label: "The Solution", icon: <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> },
      { id: "architecture", label: "Architecture", icon: <Network className="h-3.5 w-3.5" aria-hidden /> },
      { id: "implementation", label: "Implementation", icon: <Workflow className="h-3.5 w-3.5" aria-hidden /> },
      { id: "workflows", label: "Visuals", icon: <Layers className="h-3.5 w-3.5" aria-hidden /> },
      { id: "tech-stack", label: "Technology Stack", icon: <Code2 className="h-3.5 w-3.5" aria-hidden /> },
    ]
    if (data.faqs?.length > 0) {
      items.push({ id: "faqs", label: "FAQs", icon: <HelpCircle className="h-3.5 w-3.5" aria-hidden /> })
    }
    return items
  }, [data.faqs])

  useEffect(() => {
    return () => {
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current)
    }
  }, [])

  useEffect(() => {
    let rafId: number | null = null
    const updateActive = () => {
      rafId = null
      if (clickLockRef.current) return
      const elements = navItems
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => Boolean(el))
      if (elements.length === 0) return

      let current = elements[0].id
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= 170) {
          current = el.id
        } else {
          break
        }
      }
      setActiveNav((prev) => (prev === current ? prev : current))
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
    }
  }, [navItems])

  const jumpTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    clickLockRef.current = true
    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current)
    unlockTimerRef.current = setTimeout(() => {
      clickLockRef.current = false
    }, 700)
    setActiveNav(id)
    el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const activeNavIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeNav),
  )

  const heroImageSrc = data.heroImageUrl || data.sectionImages?.hero || "/og-image.png"
  const highlights = (data.highlights || []).slice(0, 3)
  const challengeCards = (data.challengeCards || []).slice(0, 4)

  // Only show solutionFeatures separately if authored explicitly OR if no approachBody is already rendering the bullets
  const hasApproachNarrative = Boolean(data.approachBody?.length) && !data.solutionSummary
  const solutionFeatureList = useMemo(() => {
    if (data.solutionFeatures && data.solutionFeatures.length > 0 && !hasApproachNarrative) {
      return data.solutionFeatures
    }
    return []
  }, [data.solutionFeatures, hasApproachNarrative])

  const architecture = useMemo(
    () =>
      resolveDynamicArchitecture({
        title: data.title,
        category: data.category,
        industry: data.industry,
        projectType: data.snapshot?.projectType,
        client: data.client,
        technologies: data.technologies,
        servicesProvided: data.servicesProvided,
        challengeCards: data.challengeCards,
        solutionFeatures: data.solutionFeatures,
        approachSteps: (data.approachSteps || []).map((s) => s.title),
        highlights: data.highlights,
        challengeText: portableTextToPlain(data.challengeBody) || data.challengeSubheading,
        solutionText: data.solutionSummary || portableTextToPlain(data.approachBody),
        outcomeText: portableTextToPlain(data.outcomeBody),
        existingDiagram: data.architectureDiagram,
      }),
    [data],
  )

  const challengeHasList = hasPortableListItems(data.challengeBody)
  const challengePoints = useMemo(() => {
    if (challengeHasList) return []
    const text = portableTextToPlain(data.challengeBody) || data.challengeSubheading
    return splitContentToPoints(text)
  }, [challengeHasList, data.challengeBody, data.challengeSubheading])

  const approachHasList = hasPortableListItems(data.approachBody)
  const solutionPoints = useMemo(() => {
    if (solutionFeatureList.length > 0) return solutionFeatureList
    if (approachHasList) return []
    const text = data.solutionSummary || portableTextToPlain(data.approachBody)
    return splitContentToPoints(text)
  }, [solutionFeatureList, approachHasList, data.solutionSummary, data.approachBody])

  const approachSteps = (data.approachSteps || []).slice(0, 5)
  const visualSlides = useMemo(() => {
    const rawImages =
      data.gallery && data.gallery.length > 0
        ? data.gallery.map((g, i) => ({
            src: g.url,
            alt: g.alt || `Visual ${i + 1}`,
            label: `Visual ${i + 1}`,
          }))
        : (data.workflows || []).map((wf, i) => ({
            src: wf.imageUrl || heroImageSrc,
            alt: wf.imageAlt || `Visual ${i + 1}`,
            label: `Visual ${i + 1}`,
          }))
    return rawImages.filter((item) => Boolean(item.src)).slice(0, 6)
  }, [data.gallery, data.workflows, heroImageSrc])

  useEffect(() => {
    if (!lightboxState) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxState(null)
      } else if (e.key === "ArrowLeft") {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.slides.length) % prev.slides.length,
              }
            : null,
        )
      } else if (e.key === "ArrowRight") {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.slides.length,
              }
            : null,
        )
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [lightboxState])

  const techCards = (data.techStackItems || []).slice(0, 12)
  const roadmapPhases = (data.roadmapPhases || []).slice(0, 5)
  const relatedCaseItems = useMemo(
    () =>
      (data.related || [])
        .slice(0, 3)
        .map((rel, idx) => {
          const slug = typeof rel.slug === "string" ? rel.slug : rel.slug?.current
          if (!slug) return null
          return {
            key: rel._id || slug,
            href: `/case-studies/${slug}`,
            img: rel.mainImage?.asset?.url || rel.mainImageUrl,
            badgeLabel:
              (rel.category && CATEGORY_DISPLAY_LABELS[rel.category]) ||
              rel.industry ||
              "Case Study",
            title: rel.title,
            idx,
          }
        })
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [data.related],
  )
  const relatedService = useMemo(() => resolveRelatedServicesForCaseStudy(data), [data])

  const clientDetailsText =
    data.clientDetails?.trim() ||
    `${data.client} operates in the ${data.industry || "enterprise"} sector across ${data.snapshot.region || "global markets"}, partnering with Softree Technology to improve operational efficiency, streamline workflows, and ensure reliable production delivery.`

  const rawServices = (data.servicesProvided || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
  const legacyEngagementServices =
    !data.servicesProvided && (data.engagementType || "").includes(",")
      ? (data.engagementType || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : []
  const displayServices = rawServices.length > 0 ? rawServices : legacyEngagementServices

  return (
    <div className="bg-[#f8f9fb] text-[#0f172a]">
      <div className="mx-auto max-w-[1440px] px-4 pt-24 pb-10 sm:px-6 sm:pt-28 lg:px-8 lg:pt-28">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
          {/* LEFT STICKY SIDEBAR */}
          <aside className="w-full shrink-0 space-y-4 lg:sticky lg:top-24 lg:w-[340px] xl:w-[370px]">
            {/* Section Navigation Card */}
            <div className="overflow-hidden rounded-2xl border border-[#eadfd7] bg-white shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)]">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-gradient-to-b from-[#fff7f3]/90 to-white px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5a2c] to-[#e63b14] text-white shadow-[0_4px_12px_rgba(255,70,30,0.28)]">
                    <Compass className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <div className="text-[14.5px] font-bold tracking-tight text-[#0f172a]">
                    Case Study
                  </div>
                </div>
                <span className="rounded-full border border-[#ffd8c7] bg-[#fff4ee] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#c82d09]">
                  {activeNavIndex + 1}/{navItems.length}
                </span>
              </div>

              <nav aria-label="Case study sections" className="p-2.5">
                <ul className="grid grid-cols-2 gap-1.5">
                  {navItems.map((item) => {
                    const isActive = activeNav === item.id
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => jumpTo(item.id)}
                          className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[12px] leading-tight transition-all ${
                            isActive
                              ? "bg-gradient-to-r from-[#fff3ed] to-[#fff9f6] font-semibold text-[#c82d09] shadow-2xs ring-1 ring-inset ring-[#ff461e]/30"
                              : "font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0f172a]"
                          }`}
                        >
                          <span className={isActive ? "shrink-0 text-[#ff461e]" : "shrink-0 text-slate-400"}>
                            {item.icon}
                          </span>
                          <span>{item.label}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="flex items-center justify-between gap-1.5 border-t border-slate-100 bg-slate-50/75 px-3 py-2">
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-semibold text-slate-600 transition-colors hover:bg-white hover:text-[#ff461e] hover:shadow-2xs"
                >
                  <ArrowUp className="h-3 w-3" aria-hidden />
                  <span>Top</span>
                </button>
                {data.faqs?.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => jumpTo("faqs")}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#fff0ea] px-2 py-1 text-[11.5px] font-semibold text-[#ff461e] transition-colors hover:bg-[#ffe3d6]"
                  >
                    <HelpCircle className="h-3 w-3" aria-hidden />
                    <span>FAQs</span>
                  </button>
                ) : null}
              </div>
            </div>

            {/* Download Case Study (PDF) Card — only visible when a PDF is attached */}
            {data.pdfUrl ? (
              <div className="rounded-2xl border border-[#ffd8c8] bg-gradient-to-br from-white via-[#fffaf7] to-[#fff3eb] p-4 shadow-[0_12px_30px_-18px_rgba(255,70,30,0.22)]">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5a2c] to-[#e63b14] text-[10px] font-extrabold tracking-tight text-white shadow-[0_4px_12px_rgba(255,70,30,0.25)]">
                      PDF
                    </span>
                    <div className="text-[13.5px] font-bold leading-snug text-[#0f172a]">
                      Download Case Study
                    </div>
                  </div>
                  <span className="rounded-full border border-[#ffd8c7] bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#e04819]">
                    Brief
                  </span>
                </div>
                <p className="mb-3.5 text-[12px] leading-relaxed text-slate-600">
                  Get the complete overview, approach, architecture and key results.
                </p>
                <a
                  href={
                    data.pdfUrl.includes("cdn.sanity.io")
                      ? `${data.pdfUrl}${data.pdfUrl.includes("?") ? "&" : "?"}dl=${encodeURIComponent(`${data.slug || "case-study"}.pdf`)}`
                      : data.pdfUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  download={`${data.slug || "case-study"}.pdf`}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[linear-gradient(135deg,#ff461e_0%,#d93510_100%)] px-3 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(255,70,30,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-8px_rgba(255,70,30,0.55)]"
                >
                  <span>Download PDF</span>
                  <Download className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            ) : null}

            {/* Related Case Studies Sidebar Card (Desktop) */}
            {relatedCaseItems.length > 0 ? (
              <div className="hidden overflow-hidden rounded-2xl border border-[#eadfd7] bg-white shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)] lg:block">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-gradient-to-b from-[#fff7f3]/80 to-white px-3.5 py-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5a2c] to-[#e63b14] text-white shadow-[0_4px_12px_rgba(255,70,30,0.28)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <h2 className="whitespace-nowrap text-[13.5px] font-bold tracking-tight text-[#0f172a] xl:text-[14px]">
                      Related Case Studies
                    </h2>
                  </div>
                  <Link
                    href="/case-studies"
                    title="Browse all Softree Technology case studies"
                    className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#ffd2bd] bg-gradient-to-r from-[#fff5f0] to-[#fff9f6] py-1 pr-1.5 pl-2.5 text-[11px] font-bold text-[#c82d09] shadow-[0_4px_12px_-6px_rgba(255,70,30,0.3)] transition-all hover:-translate-y-0.5 hover:border-[#ff461e] hover:from-[#ff461e] hover:to-[#d93510] hover:text-white hover:shadow-[0_10px_20px_-8px_rgba(255,70,30,0.45)]"
                  >
                    <span>All Case Studies</span>
                    <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#ff461e] text-white transition-colors group-hover:bg-white group-hover:text-[#ff461e]">
                      <ArrowRight
                        className="h-2.5 w-2.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </Link>
                </div>

                <div className="space-y-2.5 p-3">
                  {relatedCaseItems.map((rel) => (
                    <Link
                      key={rel.key}
                      href={rel.href}
                      className="group flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#fcfcfd] p-2 transition-all hover:-translate-y-0.5 hover:border-[#ffbca5] hover:bg-[#fffaf7] hover:shadow-[0_8px_20px_-12px_rgba(255,70,30,0.28)]"
                    >
                      <div className="relative aspect-[16/9] w-28 shrink-0 overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-2xs">
                        {rel.img ? (
                          <Image
                            src={rel.img}
                            alt={rel.title}
                            fill
                            unoptimized
                            sizes="112px"
                            className="object-contain p-0.5 transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center bg-[#f6f8fc] text-[#0f5cc0]">
                            {rel.idx % 2 === 0 ? (
                              <Sparkles className="h-5 w-5" aria-hidden />
                            ) : (
                              <GitBranch className="h-5 w-5" aria-hidden />
                            )}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex rounded bg-[#fff2eb] px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.05em] text-[#e04819]">
                          {rel.badgeLabel}
                        </span>
                        <h3 className="mt-1 text-[13px] font-semibold leading-[1.35] text-[#0f172a] transition-colors group-hover:text-[#ff461e]">
                          {rel.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

          </aside>

          {/* MAIN CONTENT FLOW */}
          <main className="min-w-0 flex-1 space-y-6">
            {/* HERO BANNER + DARK KEY HIGHLIGHTS BAR */}
            <section id="overview" className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#efe2da] bg-gradient-to-br from-[#fff7f2] via-[#fffcfa] to-[#eef4fb] shadow-[0_12px_36px_-18px_rgba(15,23,42,0.14)]">
              <div className="grid items-center gap-6 px-5 pt-6 pb-7 sm:px-8 sm:pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
                <div>
                  <span className="mb-3.5 inline-flex items-center rounded-md bg-gradient-to-r from-[#ff461e] to-[#ff6b3d] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-xs">
                    {data.heroEyebrow || data.industry || "Enterprise Case Study"}
                  </span>

                  <h1 className="text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-[#0f172a] sm:text-[2.2rem] xl:text-[2.5rem]">
                    {renderHighlightedTitle(data.title, data.heroTitleHighlight)}
                  </h1>

                  <p className="mt-3.5 max-w-xl text-[14.5px] leading-relaxed text-[#475569] sm:text-[15.5px]">
                    {data.excerpt}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={data.cta.buttonHref || "/contact"}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff461e] to-[#ff6b3d] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(255,70,30,0.3)] transition-transform hover:-translate-y-0.5"
                    >
                      <span>Schedule a Consultation</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      slides: [{ src: heroImageSrc, alt: data.heroImageAlt || data.title, label: "Overview Visual" }],
                      index: 0,
                    })
                  }
                  aria-label="Open hero visual in full screen"
                  className="group relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#efe2da] bg-white p-1.5 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.2)] transition-all hover:border-[#ffbca5]"
                >
                  <Image
                    src={heroImageSrc}
                    alt={data.heroImageAlt || data.title}
                    fill
                    priority
                    unoptimized
                    className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 540px"
                  />
                  <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden />
                    <span>Expand</span>
                  </span>
                </button>
              </div>

              {/* ORANGE-RED KEY HIGHLIGHTS STRIP */}
              {highlights.length > 0 ? (
                <div className="bg-gradient-to-r from-[#7c1d09] via-[#4a1105] to-[#1e0803] px-5 py-4 text-white sm:px-7">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
                    <div className="shrink-0 text-[15px] font-bold tracking-tight text-white lg:w-[110px]">
                      Key<br className="hidden lg:block" /> Highlights
                    </div>
                    <div className="grid flex-1 gap-4 sm:grid-cols-3 lg:divide-x lg:divide-white/15">
                      {highlights.map((item, idx) => (
                        <div
                          key={`${item.value}-${idx}`}
                          className="flex items-center gap-3 lg:pl-5 lg:first:pl-0"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ff6b3d]/45 bg-[#ff461e]/20 text-[#ff8b5e]">
                            {getHighlightIcon(item.icon, idx)}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-bold leading-snug text-white">
                              {item.value}
                            </div>
                            <div className="mt-0.5 text-[12px] leading-snug text-slate-300/85">
                              {item.label}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </section>

            {/* CLIENT OVERVIEW CARD (EDITORIAL SURFACE + ORANGE-RED RIGHT STAT TILES) */}
            <section className="rounded-2xl border border-[#eeded4] bg-gradient-to-br from-white via-[#fffdfb] to-[#fff7f3] p-5 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.1)] sm:p-6 lg:p-7">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div className="rounded-xl border border-[#f2e4dc] bg-white/90 p-4 shadow-2xs sm:p-5">
                  <SeoSectionHeading
                    eyebrow="Client Profile"
                    icon={<Users className="h-3 w-3" aria-hidden />}
                    prefix="Client Overview &"
                    accent="Engagement Scope"
                    className="mb-3"
                  />
                  <p className="text-[14px] leading-[1.72] text-[#475569]">
                    {clientDetailsText}
                  </p>
                  {displayServices.length > 0 ? (
                    <div className="mt-4">
                      <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#ff5c1c]">
                        Services Provided
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {displayServices.slice(0, 8).map((srv) => (
                          <span
                            key={srv}
                            className="inline-flex items-center rounded-full border border-[#ffd8c7] bg-[#fff7f3] px-2.5 py-1 text-[11px] font-medium text-[#b93815]"
                          >
                            {srv}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      label: "Industry",
                      value: data.industry || "Enterprise",
                      icon: <Briefcase className="h-4 w-4 text-white" aria-hidden />,
                      spanTwo: false,
                    },
                    {
                      label: "Region",
                      value: data.snapshot.region || "Global",
                      icon: <MapPin className="h-4 w-4 text-white" aria-hidden />,
                      spanTwo: false,
                    },
                    {
                      label: "Project Type",
                      value: data.snapshot.projectType || data.useCase || "Digital Solutions",
                      icon: <Layers className="h-4 w-4 text-white" aria-hidden />,
                      spanTwo: true,
                    },
                  ].map((meta) => (
                    <div
                      key={meta.label}
                      className={`flex items-start gap-3 rounded-xl border border-[#b82c0a]/80 bg-[linear-gradient(135deg,#ff461e_0%,#d93510_58%,#941f06_100%)] p-3.5 text-white shadow-[0_8px_20px_-10px_rgba(255,70,30,0.45)] transition-transform hover:-translate-y-0.5 ${
                        meta.spanTwo ? "sm:col-span-2" : ""
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/15">
                        {meta.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-orange-100">
                          {meta.label}
                        </div>
                        <div className="mt-0.5 text-[13px] font-semibold leading-snug text-white">
                          {meta.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* THE CHALLENGE */}
            <section
              id="challenge"
              className="scroll-mt-24 rounded-2xl border border-[#eeded4] bg-gradient-to-br from-white via-[#fffdfb] to-[#fff6f0] p-5 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.1)] sm:p-6 lg:p-7"
            >
              <div
                className={
                  challengeCards.length > 0
                    ? "grid gap-6 lg:grid-cols-[0.95fr_1.35fr] lg:items-start"
                    : "w-full"
                }
              >
                <div>
                  <SeoSectionHeading
                    eyebrow="Problem Statement"
                    icon={<ShieldAlert className="h-3 w-3" aria-hidden />}
                    prefix="Business & Technical"
                    accent="Challenges"
                    className="mb-4"
                    rightSlot={
                      challengePoints.length > 0 ? (
                        <span className="rounded-full border border-[#ffd8c7] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#c82d09]">
                          {challengePoints.length} Key Bottlenecks
                        </span>
                      ) : null
                    }
                  />
                  <div className="mt-2.5">
                    {data.challengeBody?.length && challengeHasList ? (
                      <div className="rounded-xl border border-[#f2e4dc] bg-white/95 p-4 shadow-2xs sm:p-5">
                        <PortableText value={data.challengeBody} components={ptComponents} />
                      </div>
                    ) : challengePoints.length > 0 ? (
                      <ol
                        className={`grid gap-3 ${
                          challengeCards.length === 0 && challengePoints.length >= 2
                            ? "sm:grid-cols-2"
                            : "grid-cols-1"
                        }`}
                      >
                        {challengePoints.map((pt, idx) => (
                          <li
                            key={`${idx}-${pt.slice(0, 20)}`}
                            className="flex items-start gap-3 rounded-xl border border-[#f2dfd5] bg-white p-4 shadow-2xs transition-all hover:border-[#ffbca5] hover:shadow-sm"
                          >
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#ff461e,#d93510)] text-[11.5px] font-extrabold text-white shadow-xs">
                              0{idx + 1}
                            </span>
                            <p className="text-[14px] leading-[1.68] text-[#475569]">{pt}</p>
                          </li>
                        ))}
                      </ol>
                    ) : data.challengeBody?.length ? (
                      <div className="rounded-xl border border-[#f2e4dc] bg-white/95 p-4 shadow-2xs sm:p-5">
                        <PortableText value={data.challengeBody} components={ptComponents} />
                      </div>
                    ) : (
                      <p className="rounded-xl border border-[#f2e4dc] bg-white/95 p-4 text-[14.5px] leading-[1.7] text-[#475569] shadow-2xs">
                        {data.challengeSubheading}
                      </p>
                    )}
                  </div>
                </div>

                {challengeCards.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {challengeCards.map((card, idx) => (
                      <div
                        key={`${card.title}-${idx}`}
                        className="flex items-start gap-3 rounded-xl border border-[#ffd2bd] bg-gradient-to-br from-[#fff4ee] to-[#ffe8dc] p-3.5 transition-shadow hover:shadow-sm"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#ffd8c7] bg-white">
                          {getChallengeIcon(idx)}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[13.5px] font-bold leading-snug text-[#0f172a]">
                            {card.title}
                          </h3>
                          <p className="mt-0.5 text-[12px] leading-relaxed text-[#526071]">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </section>

            {/* THE SOLUTION (FULL-WIDTH ARCHITECTURAL CARD) */}
            <section
              id="solution"
              className="scroll-mt-24 rounded-2xl border border-[#eadfd7] bg-gradient-to-br from-white via-[#fffdfb] to-[#f4f8fc] p-5 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.1)] sm:p-6 lg:p-7"
            >
              <SeoSectionHeading
                eyebrow="Delivery Strategy"
                icon={<CheckCircle2 className="h-3 w-3" aria-hidden />}
                prefix="Engineered"
                accent="Solution Overview"
                className="mb-5"
                rightSlot={
                  <span className="rounded-full border border-[#ffd8c7] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#c82d09]">
                    Production Architecture
                  </span>
                }
              />

              <div className="rounded-xl border border-[#f2e4dc] bg-white/95 p-4 shadow-2xs sm:p-5">
                {data.approachBody?.length && approachHasList ? (
                  <>
                    {data.solutionSummary ? (
                      <p className="mb-3.5 text-[14.5px] leading-[1.7] text-[#475569]">
                        {data.solutionSummary}
                      </p>
                    ) : null}
                    <PortableText value={data.approachBody} components={ptComponents} />
                  </>
                ) : (
                  <>
                    {data.solutionSummary && solutionFeatureList.length > 0 ? (
                      <p className="mb-3.5 text-[14.5px] leading-[1.7] text-[#475569]">
                        {data.solutionSummary}
                      </p>
                    ) : null}
                    {solutionPoints.length > 0 ? (
                      <ol className="space-y-2.5">
                        {solutionPoints.map((pt, idx) => (
                          <li
                            key={`${idx}-${pt.slice(0, 20)}`}
                            className="flex items-start gap-3 rounded-xl border border-slate-200/75 bg-[#fafbfd] p-3 transition-colors hover:border-[#ffd0bd] hover:bg-[#fffaf7]"
                          >
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#fff2eb] text-[11px] font-extrabold text-[#ff461e]">
                              0{idx + 1}
                            </span>
                            <span className="text-[14px] leading-[1.68] text-[#475569]">
                              {pt}
                            </span>
                          </li>
                        ))}
                      </ol>
                    ) : data.approachBody?.length ? (
                      <PortableText value={data.approachBody} components={ptComponents} />
                    ) : null}
                  </>
                )}
              </div>
            </section>

            {/* SOLUTION ARCHITECTURE (DYNAMIC SYSTEM BLUEPRINT) */}
            <section
              id="architecture"
              className="scroll-mt-24 rounded-2xl border border-[#f2dfd3] bg-[#fdf8f4] bg-[radial-gradient(#ebd4c5_1px,transparent_1px)] [background-size:18px_18px] p-5 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] sm:p-6 lg:p-7"
            >
              <SeoSectionHeading
                eyebrow="System Blueprint"
                icon={<Cpu className="h-3 w-3" aria-hidden />}
                prefix="End-to-End"
                accent="Solution Architecture"
                className="mb-5"
                rightSlot={
                  (data.technologies || []).length > 0
                    ? (data.technologies || []).slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-full border border-[#ffd2bd] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#b93815] shadow-2xs"
                        >
                          {tech}
                        </span>
                      ))
                    : null
                }
              />

              {architecture.diagramImageUrl ? (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      slides: [
                        {
                          src: architecture.diagramImageUrl!,
                          alt: architecture.diagramImageAlt || "Solution architecture diagram",
                          label: "Solution Architecture",
                        },
                      ],
                      index: 0,
                    })
                  }
                  aria-label="Open solution architecture diagram in full screen"
                  className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#edd9cd] bg-white p-2 shadow-xs transition-all hover:border-[#ffbca5]"
                >
                  <Image
                    src={architecture.diagramImageUrl}
                    alt={architecture.diagramImageAlt || "Solution architecture diagram"}
                    fill
                    unoptimized
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.01]"
                    sizes="(max-width: 1024px) 100vw, 1100px"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-3 py-1 text-[11px] font-medium text-white opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                    <span>Expand</span>
                  </span>
                </button>
              ) : (
                <div className="grid items-center gap-3.5 md:grid-cols-[0.95fr_34px_1.4fr_34px_0.95fr] lg:gap-4">
                  {/* Stage 01 · Inputs */}
                  <div className="space-y-2.5">
                    <div className="text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#c82d09] md:text-left">
                      01 · Data &amp; Inputs
                    </div>
                    {architecture.inputs.slice(0, 3).map((node, idx) => (
                      <div
                        key={`${node.title}-${idx}`}
                        className="flex items-start gap-2.5 rounded-xl border border-[#f1dcd0] bg-white/95 p-3 shadow-xs transition-all hover:border-[#ffbca5] hover:shadow-sm"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff2eb] text-[#ff5c1c]">
                          {idx === 0 ? (
                            <Database className="h-4 w-4" aria-hidden />
                          ) : idx === 1 ? (
                            <Globe className="h-4 w-4" aria-hidden />
                          ) : (
                            <ShieldCheck className="h-4 w-4" aria-hidden />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-bold leading-snug text-[#0f172a]">
                            {node.title}
                          </div>
                          {node.subtitle ? (
                            <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                              {node.subtitle}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Connector Inputs -> Hub */}
                  <div className="flex items-center justify-center">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#ffd0bd] bg-white text-[#ff461e] shadow-xs">
                      <ArrowRight className="hidden h-3.5 w-3.5 md:block" aria-hidden />
                      <ArrowDown className="h-3.5 w-3.5 md:hidden" aria-hidden />
                    </span>
                  </div>

                  {/* Stage 02 · Central Engine Card */}
                  <div className="overflow-hidden rounded-2xl border-2 border-[#ffb99c] bg-white shadow-[0_14px_32px_-16px_rgba(255,70,30,0.32)]">
                    <div className="flex items-center justify-between bg-[linear-gradient(135deg,#ff461e_0%,#d93510_62%,#941f06_100%)] px-4 py-2 text-white">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-orange-100">
                        02 · Core Architecture
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/15">
                        <Cpu className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <div className="mb-3.5 text-center text-[14.5px] font-extrabold leading-tight text-[#0f172a]">
                        {architecture.hubTitle}
                      </div>
                      <div className="space-y-2">
                        {architecture.hubSteps.slice(0, 4).map((step, sIdx) => (
                          <div
                            key={`${step}-${sIdx}`}
                            className="flex items-center gap-2.5 rounded-lg border border-[#f5dfd3] bg-[#fff9f6] px-3 py-2 text-left text-[12px] font-semibold leading-snug text-[#1e293b]"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff461e]/12 text-[10.5px] font-extrabold text-[#ff461e]">
                              {sIdx + 1}
                            </span>
                            <span className="min-w-0 break-normal">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Connector Hub -> Outputs */}
                  <div className="flex items-center justify-center">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#ffd0bd] bg-white text-[#ff461e] shadow-xs">
                      <ArrowRight className="hidden h-3.5 w-3.5 md:block" aria-hidden />
                      <ArrowDown className="h-3.5 w-3.5 md:hidden" aria-hidden />
                    </span>
                  </div>

                  {/* Stage 03 · Outputs Column */}
                  <div className="space-y-2.5">
                    <div className="text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#c82d09] md:text-left">
                      03 · Outcomes &amp; Delivery
                    </div>
                    {architecture.outputs.slice(0, 3).map((node, idx) => (
                      <div
                        key={`${node.title}-${idx}`}
                        className="flex items-start gap-2.5 rounded-xl border border-[#f1dcd0] bg-white/95 p-3 shadow-xs transition-all hover:border-[#ffbca5] hover:shadow-sm"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff2eb] text-[#ff5c1c]">
                          {idx === 0 ? (
                            <BarChart3 className="h-4 w-4" aria-hidden />
                          ) : idx === 1 ? (
                            <Server className="h-4 w-4" aria-hidden />
                          ) : (
                            <CheckCircle2 className="h-4 w-4" aria-hidden />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-bold leading-snug text-[#0f172a]">
                            {node.title}
                          </div>
                          {node.subtitle ? (
                            <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                              {node.subtitle}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* IMPLEMENTATION APPROACH & IMPLEMENTATION ROADMAP (CONSTANT ACROSS CASE STUDIES) */}
            <section className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Left 6 cols: Sleek Vertical Stepped Delivery Pipeline */}
              <div
                id="implementation"
                className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-slate-200/85 bg-gradient-to-b from-white to-[#fffaf7] p-5 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] sm:p-6 lg:col-span-6"
              >
                <div>
                  <SeoSectionHeading
                    eyebrow="Delivery Methodology"
                    icon={<Compass className="h-3 w-3" aria-hidden />}
                    prefix="Phased"
                    accent="Implementation Approach"
                    subtitle={
                      data.approachSummary ||
                      "A phased approach to design, implement, and operationalise the solution."
                    }
                    className="mb-0"
                    rightSlot={
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#f2dfd4] bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                        <Layers className="h-3 w-3 text-[#ff461e]" aria-hidden />
                        <span>5-Stage Lifecycle</span>
                      </span>
                    }
                  />
                </div>

                {approachSteps.length > 0 ? (
                  <div className="relative mt-5">
                    {/* Vertical Step Connector Spine */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute top-5 bottom-5 left-4 w-[2px] bg-gradient-to-b from-[#ff461e] via-[#ff8455] to-[#ffd8c7]"
                    />

                    <ol className="space-y-2.5">
                      {approachSteps.map((step, idx) => (
                        <li
                          key={`${step.title}-${idx}`}
                          className="group relative flex items-center gap-3.5"
                        >
                          {/* Circular Orange Node */}
                          <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#ff461e] to-[#ff7242] text-white shadow-[0_4px_12px_rgba(255,70,30,0.28)] transition-transform group-hover:scale-105">
                            {getApproachPhaseIcon(idx)}
                          </span>

                          {/* Wide Step Row Card */}
                          <div className="flex flex-1 flex-col gap-0.5 rounded-xl border border-[#f2dfd4] bg-white px-3.5 py-2.5 shadow-2xs transition-all group-hover:border-[#ffbca5] group-hover:bg-[#fffcfa] group-hover:shadow-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="inline-flex h-5 min-w-[24px] items-center justify-center rounded-md bg-[#fff2eb] px-1.5 text-[10.5px] font-extrabold text-[#ff461e]">
                                0{idx + 1}
                              </span>
                              <span className="text-[13px] font-bold text-[#0f172a]">
                                {step.title}
                              </span>
                            </div>
                            {step.description ? (
                              <p className="text-[12px] leading-snug text-[#526071] sm:text-right">
                                {step.description}
                              </p>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </div>

              {/* Right 6 cols: Advanced 5-phase Rollout Roadmap (Orange-Red Showcase Card) */}
              <div
                id="roadmap"
                className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-[#b82c0a] bg-gradient-to-br from-[#d93914] via-[#a32408] to-[#5e1303] p-5 text-white shadow-[0_14px_34px_-12px_rgba(217,57,20,0.45)] sm:p-6 lg:col-span-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-orange-50 backdrop-blur-xs">
                      Execution Timeline
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-white backdrop-blur-xs">
                      <Clock className="h-3 w-3 text-[#ffb58f]" aria-hidden />
                      <span>8-Week Rollout</span>
                    </span>
                  </div>
                  <h2 className="mt-2.5 border-b border-white/20 pb-2.5 text-[1.25rem] font-extrabold leading-[1.22] tracking-tight text-white sm:text-[1.4rem]">
                    <span>Implementation </span>
                    <span className="text-[#ffd5c2]">Roadmap</span>
                  </h2>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-orange-100/90">
                    {data.roadmapSummary}
                  </p>
                </div>

                {roadmapPhases.length > 0 ? (
                  <div className="relative mt-5">
                    {/* Vertical Milestone Spine */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute top-5 bottom-5 left-4 w-[2px] bg-gradient-to-b from-white via-white/75 to-white/30"
                    />

                    <ol className="space-y-2.5">
                      {roadmapPhases.map((phase, idx) => {
                        const progressPct = Math.round(((idx + 1) / roadmapPhases.length) * 100)
                        return (
                          <li
                            key={`${phase.timeframe}-${idx}`}
                            className="group relative flex items-center gap-3.5"
                          >
                            {/* Phase Node Marker */}
                            <span
                              style={{ color: "#c93412" }}
                              className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white/80 bg-white text-[10.5px] font-extrabold !text-[#c93412] shadow-xs transition-transform group-hover:scale-105"
                            >
                              P{idx + 1}
                            </span>

                            {/* Wide Milestone Row Card */}
                            <div className="flex flex-1 flex-col gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-xs transition-all group-hover:border-white/40 group-hover:bg-white/15 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span
                                  style={{ color: "#c93412" }}
                                  className="shrink-0 rounded-md bg-white px-2 py-0.5 text-[10.5px] font-extrabold !text-[#c93412] shadow-2xs"
                                >
                                  {phase.timeframe}
                                </span>
                                <span className="text-[13px] font-bold leading-snug text-white">
                                  {phase.title}
                                </span>
                              </div>

                              {/* Momentum Progress Meter */}
                              <div className="flex shrink-0 items-center gap-2">
                                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-black/25">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#ffd2bf] to-white"
                                    style={{ width: `${progressPct}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </li>
                        )
                      })}
                    </ol>
                  </div>
                ) : null}
              </div>
            </section>

            {/* SOLUTION VISUALS (FULL WIDTH, UNCUT 16:9 + LIGHTBOX) */}
            {visualSlides.length > 0 ? (
              <section
                id="workflows"
                className="scroll-mt-24 rounded-2xl border border-[#eeded4] bg-gradient-to-br from-white via-[#fffdfb] to-[#fff7f3] p-5 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.1)] sm:p-6 lg:p-7"
              >
                <SeoSectionHeading
                  eyebrow="Workflow Showcase"
                  icon={<Layers className="h-3 w-3" aria-hidden />}
                  prefix="Product &"
                  accent="Workflow Visuals"
                  className="mb-4"
                  rightSlot={
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                      <Maximize2 className="h-3 w-3 text-[#ff461e]" aria-hidden />
                      <span>Click any visual to view full screen</span>
                    </span>
                  }
                />

                <div className="grid gap-4 md:grid-cols-3">
                  {visualSlides.map((vis, idx) => (
                    <button
                      key={`${vis.label}-${idx}`}
                      type="button"
                      onClick={() => setLightboxState({ slides: visualSlides, index: idx })}
                      className="group flex cursor-zoom-in flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-[#fcfcfd] text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#ffbca5] hover:shadow-md"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200/80 bg-white">
                        <Image
                          src={vis.src}
                          alt={vis.alt}
                          fill
                          unoptimized
                          className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 360px"
                        />
                        <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/75 text-white opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-2.5">
                        <span className="text-[13px] font-bold text-[#0f172a] group-hover:text-[#ff461e]">
                          {vis.label}
                        </span>
                        <span className="text-[11.5px] font-semibold text-slate-500 group-hover:text-[#ff461e]">
                          View Full Screen
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ) : null}

            {/* TECHNOLOGY STACK (FULL WIDTH) */}
            <section
              id="tech-stack"
              className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-[#b82c0a] bg-[linear-gradient(135deg,#ff461e_0%,#d93510_52%,#8f1d05_100%)] p-5 text-white shadow-[0_14px_36px_-12px_rgba(255,70,30,0.45)] sm:p-6"
            >
              {/* Subtle architectural dot backdrop */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:16px_16px] opacity-35" />

              <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Platform &amp; Integrations
                  </span>
                  <h2 className="mt-2.5 border-b border-white/20 pb-2.5 text-[1.25rem] font-extrabold leading-[1.22] tracking-tight text-white sm:text-[1.4rem]">
                    <span>Technology </span>
                    <span className="text-[#ffd5c2]">Stack</span>
                  </h2>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-orange-50/90">
                    {data.techStackSummary}
                  </p>
                </div>

                {techCards.length > 0 ? (
                  <span className="shrink-0 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    {techCards.length} {techCards.length === 1 ? "Technology" : "Technologies"}
                  </span>
                ) : null}
              </div>

              {techCards.length > 0 ? (
                <div className="relative z-10 mt-5 flex flex-wrap gap-2.5">
                  {techCards.map((tech, idx) => {
                    const badge = getTechBadge(tech.name)
                    return (
                      <div
                        key={`${tech.name}-${idx}`}
                        className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 py-1.5 pr-4 pl-2 text-[12.5px] font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/25 hover:shadow-md"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white shadow-xs">
                          {badge.icon}
                        </span>
                        <span>{tech.name}</span>
                      </div>
                    )
                  })}
                </div>
              ) : null}
            </section>

            {/* FREQUENTLY ASKED QUESTIONS (FULL WIDTH SPLIT) */}
            {data.faqs.length > 0 ? (
              <section
                id="faqs"
                className="scroll-mt-24 rounded-2xl border border-[#eeded4] bg-gradient-to-br from-white via-[#fffdfb] to-[#fff7f3] p-5 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.1)] sm:p-6 lg:p-7"
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4 lg:sticky lg:top-24">
                    <SeoSectionHeading
                      eyebrow="Q & A"
                      icon={<HelpCircle className="h-3 w-3" aria-hidden />}
                      prefix="Frequently Asked"
                      accent="Questions"
                      subtitle="Key answers covering the business challenge, solution architecture, technology stack, and outcomes delivered in this engagement."
                      className="mb-0"
                      rightSlot={
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {data.faqs.length} {data.faqs.length === 1 ? "Question" : "Questions"}
                        </span>
                      }
                    />
                  </div>

                  <div className="space-y-2.5 lg:col-span-8">
                    {data.faqs.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx
                      return (
                        <div
                          key={`${faq.question}-${idx}`}
                          className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                            isOpen
                              ? "border-[#ff9b75] bg-gradient-to-br from-[#fff8f4] to-[#ffefe6] shadow-[0_8px_20px_-12px_rgba(255,70,30,0.28)]"
                              : "border-slate-200/85 bg-[#fafbfc] hover:border-[#ffd0bd] hover:bg-[#fffaf7]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold transition-colors ${
                                  isOpen
                                    ? "bg-[linear-gradient(135deg,#ff461e,#d93510)] text-white shadow-xs"
                                    : "border border-[#ffd8c7] bg-[#fff2eb] text-[#ff461e]"
                                }`}
                              >
                                Q{idx + 1}
                              </span>
                              <span
                                className={`text-[13.5px] font-bold leading-snug transition-colors ${
                                  isOpen ? "text-[#0f172a]" : "text-[#1e293b]"
                                }`}
                              >
                                {faq.question}
                              </span>
                            </div>

                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                                isOpen
                                  ? "border-[#ff461e] bg-[#ff461e] text-white"
                                  : "border-slate-200 bg-white text-slate-600"
                              }`}
                            >
                              {isOpen ? (
                                <Minus className="h-3.5 w-3.5" aria-hidden />
                              ) : (
                                <Plus className="h-3.5 w-3.5" aria-hidden />
                              )}
                            </span>
                          </button>

                          {isOpen ? (
                            <div className="px-4 pb-4 pl-14">
                              <p className="border-l-2 border-[#ff5c1c]/45 pl-3.5 text-[13px] leading-[1.68] text-[#475569]">
                                {faq.answer}
                              </p>
                            </div>
                          ) : null}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </section>
            ) : null}

            {/* RELATED CASE STUDIES (Mobile fallback; desktop renders in left sidebar) */}
            {relatedCaseItems.length > 0 ? (
              <section className="pt-2 lg:hidden">
                <SeoSectionHeading
                  eyebrow="More Client Outcomes"
                  icon={<Sparkles className="h-3 w-3" aria-hidden />}
                  prefix="Related"
                  accent="Case Studies"
                  className="mb-5"
                  rightSlot={
                    <Link
                      href="/case-studies"
                      className="group inline-flex items-center gap-2.5 rounded-full border border-[#ffd2bd] bg-gradient-to-r from-[#fff5f0] to-[#fff9f6] py-1.5 pr-2 pl-4 text-[12.5px] font-bold text-[#c82d09] shadow-[0_6px_16px_-8px_rgba(255,70,30,0.3)] transition-all hover:-translate-y-0.5 hover:border-[#ff461e] hover:from-[#ff461e] hover:to-[#d93510] hover:text-white hover:shadow-[0_12px_24px_-10px_rgba(255,70,30,0.48)]"
                    >
                      <span>View All Case Studies</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff461e] text-white transition-colors group-hover:bg-white group-hover:text-[#ff461e]">
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </span>
                    </Link>
                  }
                />

                <div className="grid gap-5 md:grid-cols-3">
                  {relatedCaseItems.map((rel) => (
                    <Link
                      key={rel.key}
                      href={rel.href}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-[0_6px_24px_-14px_rgba(15,23,42,0.1)] transition-all hover:-translate-y-0.5 hover:border-[#ffbca5] hover:shadow-md"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-white">
                        {rel.img ? (
                          <Image
                            src={rel.img}
                            alt={rel.title}
                            fill
                            unoptimized
                            className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                            sizes="(max-width: 768px) 100vw, 340px"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center bg-[#f6f8fc] text-[#0f5cc0]">
                            {rel.idx % 2 === 0 ? (
                              <Sparkles className="h-7 w-7" aria-hidden />
                            ) : (
                              <GitBranch className="h-7 w-7" aria-hidden />
                            )}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <span className="inline-flex rounded bg-[#fff2eb] px-2.5 py-0.5 text-[10.5px] font-bold text-[#ff461e]">
                            {rel.badgeLabel}
                          </span>
                          <h3 className="mt-2 line-clamp-2 text-[14px] font-bold leading-snug text-[#0f172a] group-hover:text-[#ff461e]">
                            {rel.title}
                          </h3>
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#ff461e]">
                          <span>Read Case Study</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {/* ADVANCED RED-ORANGE CTA BANNER */}
            {(() => {
              const explicitHref = toRenderHref(data.relatedService?.url)
              const explicitPrefix = data.relatedService?.prefix?.trim() || "Explore"
              const explicitTitle = data.relatedService?.title?.trim()
              const explicitLabel = explicitTitle
                ? /^(explore|discover)\b/i.test(explicitTitle)
                  ? explicitTitle
                  : `${explicitPrefix} ${explicitTitle}`
                : ""

              const pillarHref = toRenderHref(relatedService.pillar.url) || relatedService.pillar.url
              const pillarLabel = /^(explore|discover)\b/i.test(relatedService.pillar.title)
                ? relatedService.pillar.title
                : `Explore ${relatedService.pillar.title}`

              const fallbackSubCandidate =
                relatedService.subpage.url !== pillarHref
                  ? relatedService.subpage
                  : { title: relatedService.title, url: relatedService.href }
              const subHref = explicitHref || toRenderHref(fallbackSubCandidate.url) || fallbackSubCandidate.url
              const subRawLabel = explicitLabel || fallbackSubCandidate.title
              const subLabel = /^(explore|discover)\b/i.test(subRawLabel)
                ? subRawLabel
                : `Discover ${subRawLabel}`

              const contactHref = toRenderHref(data.cta.buttonHref) || "/contact"
              const ctaServiceButtons = [
                pillarHref && pillarLabel
                  ? {
                      key: "pillar",
                      label: pillarLabel,
                      href: pillarHref,
                      icon: "pillar" as const,
                    }
                  : null,
                subHref && subLabel && subHref !== pillarHref
                  ? {
                      key: "subpage",
                      label: subLabel,
                      href: subHref,
                      icon: "subpage" as const,
                    }
                  : null,
              ].filter(
                (
                  btn,
                ): btn is {
                  key: string
                  label: string
                  href: string
                  icon: "pillar" | "subpage"
                } => Boolean(btn),
              )

              return (
                <section
                  aria-label="Softree services"
                  className="relative overflow-hidden rounded-2xl border border-[#b82c0a] bg-[linear-gradient(135deg,#ff461e_0%,#d4300c_48%,#851a04_100%)] p-6 text-white shadow-[0_20px_48px_-14px_rgba(255,70,30,0.48)] ring-1 ring-inset ring-white/20 sm:p-8 lg:p-9"
                >
                  {/* Atmospheric Glow & Subtle Architectural Dot Pattern */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(255,210,175,0.28),transparent_52%)]" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:18px_18px] opacity-30" />

                  <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-xs">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                        <span>Next Step · Services &amp; Consultation</span>
                      </span>

                      <h2 className="mt-3 text-[1.5rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[1.82rem]">
                        {data.cta.headline}
                      </h2>

                      <p className="mt-2.5 max-w-2xl text-[14.5px] leading-relaxed text-orange-50/90 sm:text-[15.5px]">
                        {data.cta.subtext}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/18 pt-4 text-[12px] font-medium text-orange-100">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-white" aria-hidden />
                          <span>Enterprise Governance</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-white" aria-hidden />
                          <span>2-Week Discovery Sprint</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Rocket className="h-3.5 w-3.5 text-white" aria-hidden />
                          <span>Dedicated Specialists</span>
                        </span>
                      </div>
                    </div>

                    <div className="w-full shrink-0 rounded-2xl border border-white/20 bg-black/22 p-3.5 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.38)] backdrop-blur-md sm:p-4 lg:w-[410px]">
                      {ctaServiceButtons.length > 0 ? (
                        <div className="space-y-2.5 border-b border-white/15 pb-3.5">
                          <div className="flex items-center justify-between gap-2 px-0.5">
                            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#ffd5c2]" aria-hidden />
                              <span>Explore Service Solutions</span>
                            </span>
                            <span className="rounded-full border border-white/25 bg-white/12 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-orange-50">
                              {ctaServiceButtons.length}{" "}
                              {ctaServiceButtons.length === 1 ? "Service" : "Services"}
                            </span>
                          </div>

                          {ctaServiceButtons.map((btn) => (
                            <Link
                              key={btn.key}
                              href={btn.href}
                              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-left text-white transition-all hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/18"
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                                  {btn.icon === "pillar" ? (
                                    <Layers className="h-3.5 w-3.5" aria-hidden />
                                  ) : (
                                    <Sparkles className="h-3.5 w-3.5" aria-hidden />
                                  )}
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#ffd5c2]">
                                    {btn.icon === "pillar"
                                      ? "Core Practice Area"
                                      : "Specialized Service"}
                                  </span>
                                  <span className="block text-[13.5px] font-semibold leading-snug text-white">
                                    {btn.label}
                                  </span>
                                </span>
                              </span>
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-white transition-transform group-hover:translate-x-0.5"
                                aria-hidden
                              />
                            </Link>
                          ))}
                        </div>
                      ) : null}

                      <div className={ctaServiceButtons.length > 0 ? "mt-3.5 space-y-2.5" : "space-y-2.5"}>
                        <div className="flex items-center justify-between gap-2 px-0.5">
                          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ffd5c2]" aria-hidden />
                            <span>Get in Touch</span>
                          </span>
                          <span className="rounded-full border border-white/25 bg-white/12 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-orange-50">
                            Direct Options
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <Link
                            href={contactHref}
                            className="group flex w-full items-center justify-between gap-2 rounded-xl border border-white/28 bg-white/12 px-3.5 py-2.5 text-[13.5px] font-bold text-white transition-all hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/20"
                          >
                            <span className="truncate">Contact Us</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 text-white transition-transform group-hover:translate-x-0.5"
                              aria-hidden
                            />
                          </Link>

                          <Link
                            href="/contact#meeting-schedule"
                            style={{ color: "#c82d09" }}
                            className="group flex w-full items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2.5 text-[13.5px] font-bold !text-[#c82d09] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#fff4ef]"
                          >
                            <span
                              className="flex min-w-0 items-center gap-1.5 !text-[#c82d09]"
                              style={{ color: "#c82d09" }}
                            >
                              <CalendarDays
                                className="h-3.5 w-3.5 shrink-0 !text-[#c82d09]"
                                style={{ color: "#c82d09" }}
                                aria-hidden
                              />
                              <span className="truncate">Book a Call</span>
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 !text-[#c82d09] transition-transform group-hover:translate-x-0.5"
                              style={{ color: "#c82d09" }}
                              aria-hidden
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )
            })()}
          </main>
        </div>
      </div>

      {/* FULLSCREEN IMAGE LIGHTBOX MODAL */}
      {lightboxState ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxState.slides[lightboxState.index]?.label || "Full screen visual"}
          onClick={() => setLightboxState(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#fff2eb] px-2.5 py-0.5 text-[11px] font-bold text-[#ff461e]">
                  {lightboxState.slides[lightboxState.index]?.label}
                </span>
                {lightboxState.slides.length > 1 ? (
                  <span className="text-[12px] font-medium text-slate-500">
                    {lightboxState.index + 1} / {lightboxState.slides.length}
                  </span>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label="Close full screen visual"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#ff461e] hover:text-[#ff461e]"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="relative flex h-[76vh] w-full items-center justify-center bg-[#f8fafc] p-3 sm:p-6">
              <Image
                src={lightboxState.slides[lightboxState.index]?.src}
                alt={lightboxState.slides[lightboxState.index]?.alt || "Visual preview"}
                fill
                unoptimized
                className="object-contain p-3 sm:p-6"
                sizes="95vw"
              />

              {lightboxState.slides.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.slides.length) % prev.slides.length,
                            }
                          : null,
                      )
                    }
                    aria-label="Previous visual"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md transition-colors hover:border-[#ff461e] hover:text-[#ff461e] sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.slides.length,
                            }
                          : null,
                      )
                    }
                    aria-label="Next visual"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md transition-colors hover:border-[#ff461e] hover:text-[#ff461e] sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden />
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
