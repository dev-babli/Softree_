"use client";
/* eslint-disable react-hooks/set-state-in-effect, @typescript-eslint/no-unused-vars */

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  Building2,
  ChevronDown,
  Cpu,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import GeneralHeaderHero from "@/components/sections/GeneralHeaderHero";
import CaseStudiesCategoryRail from "@/components/case-studies/listing/CaseStudiesCategoryRail";
import CaseStudyListingCard from "@/components/case-studies/listing/CaseStudyListingCard";
import { CASE_STUDIES_HUB_ACCENT } from "./listingConfig";
import type { CaseStudyCategoryKey } from "./categoryConfig";
import type { CaseStudyHeroSlide, CaseStudyListingItem } from "./types";

type CategoryLink = {
  key: CaseStudyCategoryKey;
  label: string;
  href: string;
  count: number;
  accentColor: string;
};

type CaseStudiesListingClientProps = {
  caseStudies: CaseStudyListingItem[];
  heroSlides: CaseStudyHeroSlide[];
  categoryLinks: CategoryLink[];
};

export function getStandardizedIndustry(raw?: string | null): string {
  if (!raw) return "Other";
  const val = raw.toLowerCase().trim();

  if (val.includes("health")) return "Healthcare";
  if (val.includes("manufactur")) return "Manufacturing";
  if (val.includes("finance") || val.includes("banking") || val.includes("bfsi")) return "Finance & Banking";
  if (val.includes("retail") || val.includes("ecommerce") || val.includes("e-commerce")) return "Retail & E-commerce";
  if (val.includes("logistics") || val.includes("supply chain") || val.includes("shipping")) return "Logistics & Supply Chain";
  if (val.includes("education") || val.includes("edtech")) return "Education";
  if (val.includes("government") || val.includes("public") || val.includes("state")) return "Government & Public Sector";
  if (val.includes("technology") || val.includes("it") || val.includes("engineering")) return "Technology";
  if (val.includes("professional services")) return "Professional Services";

  return "Other";
}

export function getUseCaseGroups(raw?: string | null): string[] {
  if (!raw) return [];
  const val = raw.toLowerCase();
  const groups: string[] = [];

  if (val.includes("automation") || val.includes("workflow")) groups.push("Process Automation");
  if (val.includes("ai agent") || val.includes("copilot") || val.includes("llm") || val.includes("ai-powered")) groups.push("AI Agents & Copilots");
  if (val.includes("analytics") || val.includes("intelligence") || val.includes("bi") || val.includes("reporting")) groups.push("Analytics & BI");
  if (val.includes("customer") || val.includes("experience") || val.includes("ecommerce") || val.includes("marketplace")) groups.push("Customer Experience");
  if (val.includes("engineering") || val.includes("development") || val.includes("platform") || val.includes("product")) groups.push("Product Engineering");
  if (val.includes("qa") || val.includes("testing") || val.includes("quality")) groups.push("Quality Assurance & Testing");
  if (val.includes("sharepoint") || val.includes("intranet") || val.includes("document management") || val.includes("collaboration")) groups.push("Collaboration & Intranet");

  return groups;
}

export function getStandardizedCompanySize(raw?: string | null): string {
  if (!raw) return "Enterprise";
  const val = raw.toLowerCase().trim();
  if (val === "enterprise") return "Enterprise";
  if (val === "mid-market") return "Mid-market";
  if (val === "startup" || val === "small") return "Startup";
  return "Enterprise";
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SEO_TECH_FILTERS: Array<{ label: string; aliases: string[] }> = [
  { label: "Microsoft Fabric", aliases: ["microsoft fabric", "fabric", "onelake"] },
  { label: "Power BI", aliases: ["power bi"] },
  { label: "Power Apps", aliases: ["power apps", "canvas apps"] },
  { label: "Power Automate", aliases: ["power automate"] },
  { label: "Dataverse", aliases: ["dataverse", "microsoft dataverse"] },
  { label: "SharePoint", aliases: ["sharepoint", "spfx", "sharepoint online"] },
  { label: "Azure OpenAI", aliases: ["azure openai", "openai", "copilot", "ai agents"] },
  { label: "Dynamics 365", aliases: ["dynamics 365", "d365"] },
  { label: "Azure Data Factory", aliases: ["azure data factory", "adf", "azure synapse", "synapse"] },
  { label: "React & Next.js", aliases: ["react", "next.js", "nextjs"] },
];

const SEO_DOMAIN_COPY: Record<string, { heading: string; description: string }> = {
  All: {
    heading: "Enterprise Software, Data, Cloud & AI Case Studies",
    description:
      "Verified system architectures, implementation workflows, and measurable outcomes across Enterprise AI, Microsoft Fabric, Power BI, Power Platform, SharePoint, Cloud Web Platforms, and Mobile Apps.",
  },
  ai: {
    heading: "Enterprise AI & Intelligent Automation Case Studies",
    description:
      "Production AI agents, Azure OpenAI copilots, and intelligent document automation engineered with enterprise guardrails.",
  },
  "power-platform": {
    heading: "Microsoft Power Platform & Power Apps Case Studies",
    description:
      "Custom Power Apps, Power Automate workflows, and Dataverse solutions streamlining operations and replacing legacy manual processes.",
  },
  "data-analytics": {
    heading: "Microsoft Fabric, Power BI & Data Modernization Case Studies",
    description:
      "End-to-end cloud lakehouse migrations, Tableau-to-Power BI transformations, and executive analytics governance.",
  },
  sharepoint: {
    heading: "SharePoint Online, SPFx & Microsoft 365 Case Studies",
    description:
      "Modern enterprise intranets, custom SPFx web parts, and automated Microsoft 365 collaboration platforms.",
  },
  web: {
    heading: "Cloud & Web Application Modernization Case Studies",
    description:
      "High-performance React, Next.js, TypeScript, and Azure cloud platforms engineered for scale and reliability.",
  },
  mobile: {
    heading: "Enterprise Mobile App Case Studies",
    description:
      "Cross-platform iOS and Android applications integrated seamlessly with enterprise ERP and cloud backends.",
  },
};

function matchesTechFilter(studyTechnologies: string[] | undefined, selectedTech: string): boolean {
  if (selectedTech === "All") return true;
  const list = (studyTechnologies || []).map((t) => t.trim().replace(/\.$/, "").toLowerCase());
  const preset = SEO_TECH_FILTERS.find((item) => item.label.toLowerCase() === selectedTech.toLowerCase());
  if (preset) {
    return list.some((t) => preset.aliases.some((alias) => t === alias || t.includes(alias)));
  }
  const target = selectedTech.toLowerCase();
  return list.some((t) => t === target || t.includes(target));
}

export default function CaseStudiesListingClient({
  caseStudies,
  heroSlides,
  categoryLinks,
}: CaseStudiesListingClientProps) {
  const [search, setSearch] = useState("");
  const [techCategory, setTechCategory] = useState<CaseStudyCategoryKey | "All">("All");
  const [selectedTech, setSelectedTech] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [useCase, setUseCase] = useState("All");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const searchParams = useSearchParams();
  const techQuery = searchParams.get("tech");
  const techStackQuery = searchParams.get("techStack") || searchParams.get("technology");
  const industryQuery = searchParams.get("industry");

  useEffect(() => {
    let tech: string | null = null;
    let ind: string | null = null;

    if (techQuery) {
      tech = techQuery;
    } else if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      tech = params.get("tech");
    }

    if (industryQuery) {
      ind = industryQuery;
    } else if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      ind = params.get("industry");
    }

    if (tech) {
      const validCategoryKeys = ["ai", "power-platform", "sharepoint", "web", "mobile", "data-analytics"];
      if (validCategoryKeys.includes(tech)) {
        setTechCategory(tech as CaseStudyCategoryKey);
      } else {
        setSelectedTech(tech);
      }
    } else {
      setTechCategory("All");
    }

    if (techStackQuery) {
      setSelectedTech(techStackQuery);
    }

    if (ind) {
      const lower = ind.toLowerCase().trim();
      if (lower.includes("health")) {
        setIndustry("Healthcare");
      } else if (lower.includes("logistic") || lower.includes("supply") || lower.includes("freight")) {
        setIndustry("Logistics & Supply Chain");
      } else {
        setIndustry(ind);
      }
    } else {
      setIndustry("All");
    }
  }, [techQuery, techStackQuery, industryQuery]);

  const industryOptions = useMemo(() => {
    if (!mounted) return ["All"];
    const set = new Set<string>();
    caseStudies.forEach((study) => {
      const std = getStandardizedIndustry(study.industry);
      if (std && std !== "Other") set.add(std);
    });
    return ["All", ...Array.from(set).sort(), "Other"];
  }, [caseStudies, mounted]);

  const useCaseOptions = useMemo(() => {
    if (!mounted) return ["All"];
    const set = new Set<string>();
    caseStudies.forEach((study) => {
      getUseCaseGroups(study.useCase).forEach((g) => set.add(g));
    });
    return ["All", ...Array.from(set).sort()];
  }, [caseStudies, mounted]);

  const techStackOptions = useMemo(() => {
    if (!mounted) return ["All"];
    const set = new Set<string>();
    caseStudies.forEach((study) => {
      (study.technologies || []).forEach((t) => {
        const cleaned = t.trim().replace(/\.$/, "");
        if (cleaned && cleaned.length > 1) {
          set.add(cleaned);
        }
      });
    });
    return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [caseStudies, mounted]);

  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-80px" });
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const nextVisible = rect.top < -120 && rect.bottom > 200;
      setStickyVisible(nextVisible);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filtered = useMemo(() => {
    return caseStudies.filter((study) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        study.title.toLowerCase().includes(q) ||
        study.description.toLowerCase().includes(q) ||
        study.category.toLowerCase().includes(q) ||
        (study.industry || "").toLowerCase().includes(q) ||
        (study.useCase || "").toLowerCase().includes(q) ||
        (study.technologies || []).some((tech) => tech.toLowerCase().includes(q));

      const matchesTech = techCategory === "All" || study.categoryKey === techCategory;

      const matchesTechStack = matchesTechFilter(study.technologies, selectedTech);

      const matchesIndustry =
        industry === "All" || getStandardizedIndustry(study.industry) === industry;

      const matchesUseCase =
        useCase === "All" || getUseCaseGroups(study.useCase).includes(useCase);

      return (
        matchesSearch &&
        matchesTech &&
        matchesTechStack &&
        matchesIndustry &&
        matchesUseCase
      );
    });
  }, [caseStudies, search, techCategory, selectedTech, industry, useCase]);

  const featuredStories = useMemo(() => {
    const sorted = [...caseStudies].sort((a, b) => {
      const aTime = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const bTime = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return bTime - aTime;
    });
    return sorted.slice(0, 2);
  }, [caseStudies]);

  const aggregateStats = useMemo(() => {
    const industries = new Set(filtered.map((s) => s.industry).filter(Boolean)).size;
    const withMetrics = filtered.filter((s) => (s.keyResults?.length ?? 0) > 0).length;
    return {
      total: filtered.length,
      industries,
      withMetrics,
      categories: categoryLinks.length,
    };
  }, [filtered, categoryLinks.length]);

  const activeFilterCount = [
    techCategory !== "All" ? techCategory : null,
    selectedTech !== "All" ? selectedTech : null,
    industry,
    useCase,
  ].filter((f) => f && f !== "All").length;

  const clearFilters = () => {
    setTechCategory("All");
    setSelectedTech("All");
    setIndustry("All");
    setUseCase("All");
    setSearch("");
  };

  return (
    <div>
      <GeneralHeaderHero
        eyebrow="Client Impact & Production Outcomes"
        title="Enterprise Software, Data, Cloud & AI Case Studies"
        description="Explore verified client outcomes across Enterprise AI, Microsoft Fabric, Power BI, Power Platform, SharePoint SPFx, Cloud Web Modernization, and Mobile Applications."
        slides={heroSlides}
      />

      <CaseStudiesCategoryRail
        categoryLinks={categoryLinks}
        activeKey={techCategory}
        onSelect={setTechCategory}
        accentColor={CASE_STUDIES_HUB_ACCENT}
      />

      <section className="bg-[#f8f4ea] pt-7 pb-2">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="rounded-2xl border border-[#e8dfd4] bg-white p-3 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.12)] sm:p-3.5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Integrated Search Input */}
              <div className="group relative flex min-h-[48px] flex-1 items-center rounded-xl border border-[#ebe3d8] bg-[#faf8f5] px-2.5 transition-all focus-within:border-[#ff5812] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#ff5812]/10">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff2eb] text-[#ff5812] transition-colors group-focus-within:bg-[#ff5812] group-focus-within:text-white">
                  <Search className="h-4 w-4" aria-hidden />
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search case studies by client, title, industry, or tech stack..."
                  aria-label="Search case studies"
                  className="w-full bg-transparent px-3 py-2 text-[13.5px] font-medium text-[#0f172a] placeholder:font-normal placeholder:text-[#7a8499] focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-200/70 text-[#475569] transition-colors hover:bg-slate-300/80 hover:text-[#0f172a]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                ) : (
                  <span className="hidden shrink-0 items-center rounded-lg border border-[#ebe3d8] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#64748b] sm:inline-flex">
                    {filtered.length} {filtered.length === 1 ? "story" : "stories"}
                  </span>
                )}
              </div>

              {/* Filter Controls */}
              <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                <div className="hidden h-7 w-px bg-[#ebe3d8] lg:block" aria-hidden />
                <FilterSelect
                  label="Industry"
                  value={industry}
                  options={industryOptions}
                  onChange={setIndustry}
                  icon={<Building2 className="h-3.5 w-3.5" aria-hidden />}
                />
                <FilterSelect
                  label="Technology"
                  value={selectedTech}
                  options={techStackOptions}
                  onChange={setSelectedTech}
                  icon={<Cpu className="h-3.5 w-3.5" aria-hidden />}
                />
                {activeFilterCount > 0 || search ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl border border-[#ffd2bd] bg-[#fff4ee] px-3.5 text-[12.5px] font-bold text-[#c82d09] transition-all hover:bg-[#ffe8dc]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                    <span>Reset</span>
                  </button>
                ) : null}
              </div>
            </div>

            {/* Active Filter Pills (shown only when user applies filters/search) */}
            {(activeFilterCount > 0 || search.trim()) && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1ebe3] pt-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748b]">
                    Active:
                  </span>
                  {techCategory !== "All" && (
                    <button
                      type="button"
                      onClick={() => setTechCategory("All")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd2bd] bg-[#fff5f0] px-2.5 py-1 text-[11.5px] font-semibold text-[#c82d09] hover:bg-[#ffe8dc]"
                    >
                      <span>{categoryLinks.find((c) => c.key === techCategory)?.label ?? techCategory}</span>
                      <X className="h-3 w-3" aria-hidden />
                    </button>
                  )}
                  {industry !== "All" && (
                    <button
                      type="button"
                      onClick={() => setIndustry("All")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd2bd] bg-[#fff5f0] px-2.5 py-1 text-[11.5px] font-semibold text-[#c82d09] hover:bg-[#ffe8dc]"
                    >
                      <span>Industry: {industry}</span>
                      <X className="h-3 w-3" aria-hidden />
                    </button>
                  )}
                  {selectedTech !== "All" && (
                    <button
                      type="button"
                      onClick={() => setSelectedTech("All")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd2bd] bg-[#fff5f0] px-2.5 py-1 text-[11.5px] font-semibold text-[#c82d09] hover:bg-[#ffe8dc]"
                    >
                      <span>Tech: {selectedTech}</span>
                      <X className="h-3 w-3" aria-hidden />
                    </button>
                  )}
                  {search.trim() && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd2bd] bg-[#fff5f0] px-2.5 py-1 text-[11.5px] font-semibold text-[#c82d09] hover:bg-[#ffe8dc]"
                    >
                      <span>&ldquo;{search.trim()}&rdquo;</span>
                      <X className="h-3 w-3" aria-hidden />
                    </button>
                  )}
                </div>
                <span className="text-[12px] font-semibold text-[#475569]">
                  {filtered.length} matching {filtered.length === 1 ? "result" : "results"}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section ref={sectionRef} className="bg-[#f8f4ea] pt-8 pb-16 md:pt-10 md:pb-20">
        <AnimatePresence>
          {stickyVisible ? (
            <motion.div
              initial={{ opacity: 0, y: -48 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -48 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between gap-4 border-b border-[#0a0a1a]/8 bg-white/90 px-5 py-3 shadow-sm backdrop-blur-xl md:px-8"
            >
              <div className="flex flex-wrap items-center gap-4 text-[11px]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5" style={{ color: CASE_STUDIES_HUB_ACCENT }} aria-hidden />
                  <span className="font-bold text-[#0a0a1a]">{aggregateStats.total}</span>
                  <span className="text-[#0a0a1a]/50">stories shown</span>
                </div>
                <div className="hidden h-3 w-px bg-[#0a0a1a]/10 sm:block" />
                <div className="hidden items-center gap-2 sm:flex">
                  <span className="font-bold text-[#0a0a1a]">{aggregateStats.industries}</span>
                  <span className="text-[#0a0a1a]/50">industries</span>
                </div>
                <div className="hidden h-3 w-px bg-[#0a0a1a]/10 md:block" />
                <div className="hidden items-center gap-2 md:flex">
                  <span className="font-bold text-[#0a0a1a]">{aggregateStats.withMetrics}</span>
                  <span className="text-[#0a0a1a]/50">with measured outcomes</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {techCategory !== "All" ? (
                  <span
                    className="rounded-full px-2.5 py-1 text-[10px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: CASE_STUDIES_HUB_ACCENT }}
                  >
                    {categoryLinks.find((c) => c.key === techCategory)?.label ?? techCategory}
                  </span>
                ) : null}
                {selectedTech !== "All" ? (
                  <span
                    className="rounded-full bg-[#FF5812] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm"
                  >
                    Tech: {selectedTech}
                  </span>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[1.45rem] font-extrabold tracking-tight text-[#171717] sm:text-[1.75rem]">
                {selectedTech !== "All"
                  ? `${selectedTech} Case Studies`
                  : (SEO_DOMAIN_COPY[techCategory]?.heading ?? SEO_DOMAIN_COPY.All.heading)}
              </h2>
              <p className="mt-1.5 max-w-3xl text-[14.5px] leading-relaxed text-[#4c5366]">
                {selectedTech !== "All"
                  ? `Explore real-world enterprise deployments engineered with ${selectedTech}, featuring verified architecture and measurable outcomes.`
                  : (SEO_DOMAIN_COPY[techCategory]?.description ?? SEO_DOMAIN_COPY.All.description)}
              </p>
            </div>
            <p className="shrink-0 text-[13px] font-semibold text-[#6b7694]">
              {filtered.length} {filtered.length === 1 ? "case study" : "case studies"}
              {industry !== "All" ? ` · ${industry}` : ""}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[18px] border border-[#e6e1f2] bg-white px-8 py-16 text-center">
              <h3 className="text-[1.5rem] font-bold text-[#171717]">No matching case studies</h3>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-[1.6] text-[#4c5366]">
                Try clearing active filters or selecting another technology stack above.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white"
                style={{ backgroundColor: CASE_STUDIES_HUB_ACCENT }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div ref={gridRef} className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((study, index) => (
                <motion.div
                  key={study.href}
                  initial={{ opacity: 0, y: 28 }}
                  animate={gridInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.4), ease: EASE }}
                >
                  <CaseStudyListingCard
                    study={study}
                    accentColor={CASE_STUDIES_HUB_ACCENT}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function FeaturedStoryCard({ study, index }: { study: CaseStudyListingItem; index: number }) {
  const metric = study.keyResults?.[0];
  const isPlaceholder = !study.image || study.image.endsWith("_chat.svg");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
    >
      <Link
        href={study.href}
        className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#e6e1f2] bg-white transition-transform hover:-translate-y-1 hover:shadow-lg lg:flex-row"
      >
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#fcfbf9] lg:aspect-auto lg:min-h-[240px] lg:w-[44%]">
          {study.image && !isPlaceholder ? (
            <Image
              src={study.image}
              alt={study.imageAlt}
              fill
              unoptimized
              className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                study.imageFit === "contain" ? "object-contain" : "object-cover"
              }`}
              sizes="(max-width: 1024px) 100vw, 440px"
            />
          ) : (
            <div className="flex h-full min-h-[180px] items-center justify-center bg-[#efeae0] px-6 text-center text-sm text-[#6b7694]">
              {study.title}
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
          <span
            className="inline-flex w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
            style={{ backgroundColor: CASE_STUDIES_HUB_ACCENT }}
          >
            {study.category}
          </span>
          <h3 className="break-words text-[clamp(1.25rem,2.5vw,1.5rem)] font-bold leading-[1.15] text-[#171717]">
            {study.title}
          </h3>
          <p className="line-clamp-3 break-words text-[14px] leading-[1.55] text-[#4c5366]">{study.description}</p>
          {metric ? (
            <p className="text-[13px] font-semibold" style={{ color: CASE_STUDIES_HUB_ACCENT }}>
              {metric.value === metric.label ? metric.value : `${metric.value} ${metric.label}`}
            </p>
          ) : null}
          <div className="mt-auto pt-2">
            <span className="inline-flex min-h-[44px] items-center rounded-full border border-[#191919] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#191919] transition-colors duration-200 group-hover:bg-[#191919] group-hover:text-white">
              Read case study
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  optionLabels,
  icon,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  optionLabels?: Record<string, string>;
  icon?: React.ReactNode;
  onChange: (v: string) => void;
}) {
  const isActive = value !== "All";
  const displayLabel = isActive ? optionLabels?.[value] || value : label;
  return (
    <div
      className={`relative flex min-h-[48px] items-center rounded-xl border transition-all focus-within:border-[#ff5812] focus-within:ring-4 focus-within:ring-[#ff5812]/10 ${
        isActive
          ? "border-[#ffb99c] bg-[#fff5f0] text-[#b93815]"
          : "border-[#ebe3d8] bg-[#faf8f5] text-[#0f172a] hover:border-[#dfd3c3] hover:bg-white"
      }`}
    >
      {icon ? (
        <span
          className={`pointer-events-none pl-3 ${
            isActive ? "text-[#ff5812]" : "text-[#64748b]"
          }`}
        >
          {icon}
        </span>
      ) : null}
      <select
        id={`filter-${label.toLowerCase().replace(/\s+/g, "-")}`}
        name={label.toLowerCase().replace(/\s+/g, "-")}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        title={displayLabel}
        className={`h-full min-h-[46px] max-w-[175px] cursor-pointer truncate appearance-none bg-transparent py-2 pr-9 text-[13px] font-semibold focus:outline-none sm:max-w-[195px] ${
          icon ? "pl-2" : "pl-3.5"
        }`}
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-white text-[#0f172a]">
            {opt === "All" ? `All ${label === "Industry" ? "Industries" : "Technologies"}` : optionLabels?.[opt] || opt}
          </option>
        ))}
      </select>
      <ChevronDown
        className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
          isActive ? "text-[#ff5812]" : "text-[#64748b]"
        }`}
        aria-hidden
      />
    </div>
  );
}
