"use client";

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import {
  ArrowRight,
  BarChart3,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';
// Import base ReverseStickyScroll stylesheet and enhance safely within FabricStickyScroll
import '@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FabricCapabilityCard {
  id: string;
  num: string;
  tag: string;
  title: string;
  titleSplit: string;
  desc: string;
  points: string[];
  bg: string;
  text: string;
}

const FABRIC_CAPABILITY_CARDS: FabricCapabilityCard[] = [
  {
    id: "data-integration-orchestration",
    num: "01",
    tag: "DATA INTEGRATION & ORCHESTRATION",
    title: "Enterprise Data Integration & Orchestration",
    titleSplit: "Enterprise Data Integration<br />&amp; Orchestration",
    desc: "Connect enterprise data sources and modernize data integration with Microsoft Fabric Data Factory. Build automated pipelines that bring data together from different business systems and prepare it for unified analytics through OneLake.",
    points: [
      "Fabric Data Factory Pipelines",
      "Dataflows Gen2",
      "Enterprise Data Source Integration",
      "Automated Data Orchestration",
    ],
    bg: "linear-gradient(135deg, #ff461e 0%, #d93510 52%, #8d1904 100%)",
    text: "#ffffff",
  },
  {
    id: "lakehouse-data-engineering",
    num: "02",
    tag: "LAKEHOUSE & DATA ENGINEERING",
    title: "Lakehouse & Data Engineering",
    titleSplit: "Lakehouse &amp;<br />Data Engineering",
    desc: "Build scalable lakehouse architectures with Microsoft Fabric and OneLake. Develop data engineering workflows to ingest, transform, organize, and prepare enterprise data for reliable analytics and downstream workloads.",
    points: [
      "Fabric Lakehouse Architecture",
      "OneLake Data Storage",
      "Apache Spark Notebooks",
      "Medallion Data Architecture",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    id: "enterprise-data-warehousing",
    num: "03",
    tag: "ENTERPRISE DATA WAREHOUSING",
    title: "Enterprise Data Warehousing",
    titleSplit: "Enterprise Data<br />Warehousing",
    desc: "Design modern analytical data warehouses using Microsoft Fabric Warehouse. Organize enterprise data into structured analytical models that support consistent reporting, business intelligence, and enterprise decision-making.",
    points: [
      "Microsoft Fabric Warehouse",
      "SQL-Based Data Analytics",
      "Dimensional Data Modeling",
      "Enterprise Reporting Architecture",
    ],
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    id: "power-bi-semantic-models",
    num: "04",
    tag: "POWER BI & SEMANTIC MODELS",
    title: "Power BI & Semantic Models",
    titleSplit: "Power BI &amp;<br />Semantic Models",
    desc: "Connect Microsoft Fabric data with Power BI to deliver consistent, trusted business intelligence. Develop reusable semantic models, business measures, and interactive dashboards that help teams understand enterprise performance.",
    points: [
      "Power BI Integration",
      "Semantic Model Development",
      "DAX Measures & Calculations",
      "Enterprise Dashboards & Reporting",
    ],
    bg: "linear-gradient(135deg, #ff461e 0%, #d93510 52%, #8d1904 100%)",
    text: "#ffffff",
  },
  {
    id: "real-time-intelligence",
    num: "05",
    tag: "REAL-TIME INTELLIGENCE",
    title: "Real-Time Data Intelligence",
    titleSplit: "Real-Time Data<br />Intelligence",
    desc: "Use Microsoft Fabric Real-Time Intelligence to process streaming data, monitor business events, and identify emerging patterns. Turn continuously generated data into timely operational insights.",
    points: [
      "Fabric Real-Time Intelligence",
      "Event Streams & Event Processing",
      "Real-Time Data Monitoring",
      "Operational Analytics",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    id: "data-science-ai",
    num: "06",
    tag: "DATA SCIENCE & AI",
    title: "Data Science & AI-Ready Data",
    titleSplit: "Data Science &amp;<br />AI-Ready Data",
    desc: "Prepare enterprise data for advanced analytics and AI initiatives using Microsoft Fabric data science capabilities. Develop data preparation workflows and analytical environments that support predictive modeling and machine learning.",
    points: [
      "Fabric Data Science",
      "Data Preparation & Exploration",
      "Machine Learning Workflows",
      "AI-Ready Data Foundations",
    ],
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    id: "data-governance-security",
    num: "07",
    tag: "DATA GOVERNANCE & SECURITY",
    title: "Enterprise Data Governance & Security",
    titleSplit: "Enterprise Data<br />Governance &amp; Security",
    desc: "Establish structured data governance across Microsoft Fabric environments. Manage data access, permissions, lineage, and organizational controls to support secure and well-managed enterprise analytics.",
    points: [
      "Data Access & Permissions",
      "Data Lineage & Visibility",
      "Governance & Security Controls",
      "Enterprise Data Management",
    ],
    bg: "linear-gradient(135deg, #ff461e 0%, #d93510 52%, #8d1904 100%)",
    text: "#ffffff",
  },
  {
    id: "migration-optimization",
    num: "08",
    tag: "MIGRATION & OPTIMIZATION",
    title: "Data Platform Migration & Optimization",
    titleSplit: "Data Platform Migration<br />&amp; Optimization",
    desc: "Modernize legacy data environments by transitioning suitable workloads to Microsoft Fabric. Assess existing platforms, plan migration strategies, validate migrated data, and optimize the resulting data architecture.",
    points: [
      "Azure Data Platform Migration",
      "Legacy Data Warehouse Modernization",
      "Data Pipeline Migration",
      "Fabric Architecture Optimization",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
];

const OUTCOME_STAGES = [
  {
    step: "01",
    label: "OneLake",
    eyebrow: "Foundation",
    summary: "Zero-copy Delta storage across cloud & legacy lakes.",
    detailLine: "Connect Azure, AWS, GCP & on-prem SQL without duplicating data.",
    metricValue: "Zero-Copy",
    workloads: ["OneLake Shortcuts", "Delta Parquet"],
    progress: "25%",
    icon: Database,
  },
  {
    step: "02",
    label: "Unified Data",
    eyebrow: "Pipelines",
    summary: "Automated Bronze, Silver & Gold ingestion with lineage.",
    detailLine: "Standardized Fabric Data Factory, Spark & Purview RBAC governance.",
    metricValue: "100% Lineage",
    workloads: ["Data Factory", "Purview RBAC"],
    progress: "50%",
    icon: Layers,
  },
  {
    step: "03",
    label: "Trusted Analytics",
    eyebrow: "DirectLake",
    summary: "Sub-second Power BI semantic models with row security.",
    detailLine: "Governed DAX business metrics querying OneLake without import lag.",
    metricValue: "Sub-Sec BI",
    workloads: ["Power BI DirectLake", "Row Security"],
    progress: "75%",
    icon: BarChart3,
  },
  {
    step: "04",
    label: "AI-Ready Enterprise",
    eyebrow: "AI Scale",
    summary: "Permission-aware data estate for Copilot & AI agents.",
    detailLine: "Curated feature stores ready for Synapse Data Science & AI workflows.",
    metricValue: "AI-Native",
    workloads: ["Copilot Studio", "Synapse ML"],
    progress: "100%",
    icon: Sparkles,
  },
];

export const FabricStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(3);
  const activeStage = OUTCOME_STAGES[activeStageIdx] || OUTCOME_STAGES[3];

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

      let lenis: Lenis | null = null;
      let onTick: ((time: number) => void) | null = null;

      // Sync Lenis cleanly with GSAP ticker for jitter-free frame pacing
      if (!prefersReducedMotion && !isMobile) {
        lenis = new Lenis({
          lerp: 0.085,
          smoothWheel: true,
          syncTouch: false,
          wheelMultiplier: 0.95,
        });

        lenis.on('scroll', ScrollTrigger.update);

        onTick = (time: number) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);
      }

      const sections = gsap.utils.toArray<HTMLElement>('.rss_section');
      const createdTriggers: ScrollTrigger[] = [];

      sections.forEach((section, i) => {
        const innerContainer = section.querySelector<HTMLElement>('.rss_container');
        if (!innerContainer) return;

        // 1. Smooth scrubbed entrance rotation (reduced tilt + inertia scrub)
        if (i > 0 && !prefersReducedMotion) {
          const startRotation = isMobile ? 6 : 12;
          gsap.set(innerContainer, {
            rotation: startRotation,
            transformOrigin: 'bottom left',
            force3D: true,
          });

          const enterTween = gsap.to(innerContainer, {
            rotation: 0,
            ease: 'power1.out',
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top 18%',
              scrub: 0.65,
            },
          });
          if (enterTween.scrollTrigger) createdTriggers.push(enterTween.scrollTrigger);

          // Gentle depth recession on the previous card as the incoming card overlaps
          const prevContainer = sections[i - 1]?.querySelector<HTMLElement>('.rss_container');
          if (prevContainer) {
            const recessTween = gsap.to(prevContainer, {
              scale: 0.955,
              opacity: 0.35,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: section,
                start: 'top 55%',
                end: 'top 8%',
                scrub: 0.65,
              },
            });
            if (recessTween.scrollTrigger) createdTriggers.push(recessTween.scrollTrigger);
          }
        }

        // 2. Sticky pin for stacked cards prior to the final card
        if (i < sections.length - 1) {
          const pinTrigger = ScrollTrigger.create({
            trigger: section,
            start: 'bottom bottom',
            end: 'bottom top',
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
            fastScrollEnd: true,
          });
          createdTriggers.push(pinTrigger);
        }
      });

      // Recalculate trigger geometry once layout & web fonts stabilize
      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 200);

      return () => {
        window.clearTimeout(refreshTimer);
        if (onTick) {
          gsap.ticker.remove(onTick);
        }
        lenis?.destroy();
        createdTriggers.forEach((trigger) => trigger.kill());
      };
    },
    { scope: containerRef },
  );

  return (
    <section className="w-full py-7 lg:py-9">
      <div className="w-full max-w-[1340px] mx-auto px-4 mb-6 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-3 inline-block">
          <span className="typo-caption text-[#FF6B2C] uppercase">
            MICROSOFT FABRIC CAPABILITIES
          </span>
        </div>

        <h2 className="typo-heading-2 text-slate-900 mb-3">
          What We Do with <span className="text-[#FF6B2C]">Microsoft Fabric</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Softree Technology uses Microsoft Fabric to unify enterprise data—from data integration and lakehouse engineering to Power BI, real-time intelligence, and AI-ready analytics.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap space-y-4">
        {FABRIC_CAPABILITY_CARDS.map((card, idx) => {
          const isLightCard = card.text === '#111111';
          return (
            <section
              key={card.id}
              className={`rss_section rss_s${idx + 1} rounded-[24px] sm:rounded-[32px]`}
              style={{ zIndex: idx + 1 }}
            >
              <div
                className="rss_container flex flex-col items-start text-left rounded-[24px] sm:rounded-[32px] border border-black/10 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.32)]"
                style={{
                  background: card.bg,
                  color: card.text,
                  paddingTop: 'clamp(5.75rem, 8.5vw, 6.75rem)',
                  paddingBottom: 'clamp(2.5rem, 4.5vw, 3.75rem)',
                }}
              >
                <div className="flex w-full items-center justify-between gap-4">
                  <p className="rss_tag">
                    {card.num} — {card.tag}
                  </p>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold tracking-widest ${
                      isLightCard
                        ? 'border-slate-900/15 bg-slate-900/[0.04] text-slate-700'
                        : 'border-white/25 bg-white/10 text-white/90'
                    }`}
                    aria-hidden="true"
                  >
                    {card.num} / 0{FABRIC_CAPABILITY_CARDS.length}
                  </span>
                </div>

                <hr className="rss_hr w-full" />

                <div className="w-full text-left">
                  <h3
                    className="rss_big text-left break-words"
                    dangerouslySetInnerHTML={{ __html: card.titleSplit }}
                  />
                </div>

                <hr className="rss_hr w-full" />

                <div className="grid w-full items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                  <p className="rss_sub text-left">{card.desc}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                    {card.points.map((point) => (
                      <div
                        key={point}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm md:text-[15px] font-medium ${
                          isLightCard
                            ? 'border-slate-900/10 bg-slate-900/[0.04]'
                            : 'border-white/15 bg-white/[0.08]'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: card.text }}
                        />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Compact Orange-Red Architectural Outcome Strip */}
      <div
        aria-label="Microsoft Fabric Delivery Outcome"
        className="w-full max-w-[1340px] mx-auto px-4 mt-6"
      >
        <div className="relative overflow-hidden rounded-2xl border border-[#ff7648]/50 bg-gradient-to-br from-[#ff461e] via-[#d93510] to-[#8d1904] px-5 py-5 sm:px-6 sm:py-6 text-white shadow-[0_22px_54px_-20px_rgba(217,53,16,0.55)]">
          {/* Subtle Top Rim Highlight */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-white/25 via-white/75 to-white/25" />

          {/* Compact Single-Row Header */}
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-3.5 mb-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                THE OUTCOME
              </span>
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-white">
                From Unified OneLake to an{' '}
                <span className="text-orange-100 underline decoration-white/40 underline-offset-4">
                  AI-Ready Enterprise
                </span>
              </h3>
            </div>

            {/* Live Stage Readout Pill */}
            <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
              <span className="font-bold text-white">
                Stage {activeStage.step}:
              </span>
              <span className="text-orange-50/90 hidden sm:inline">
                {activeStage.detailLine}
              </span>
              <div className="flex items-center gap-1.5">
                {activeStage.workloads.map((w) => (
                  <span
                    key={w}
                    className="rounded-md border border-white/25 bg-black/20 px-2 py-0.5 text-[11px] font-semibold text-white"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Compact 4-Stage Interactive Flow */}
          <div
            role="tablist"
            aria-label="Microsoft Fabric Outcome Stages"
            className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {OUTCOME_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isSelected = idx === activeStageIdx;
              const isReached = idx <= activeStageIdx;
              return (
                <div key={stage.label} className="relative flex flex-col">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStageIdx(idx)}
                    onMouseEnter={() => setActiveStageIdx(idx)}
                    className={`group relative flex h-full w-full cursor-pointer flex-col justify-between rounded-xl p-3.5 sm:p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border border-white bg-white text-[#0f172a] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.28)]'
                        : isReached
                          ? 'border border-white/30 bg-black/20 text-white hover:border-white/50 hover:bg-black/25'
                          : 'border border-white/20 bg-black/15 text-white hover:border-white/45 hover:bg-black/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                              isSelected
                                ? 'bg-[#fff0e9] text-[#ff461e]'
                                : 'bg-white/15 text-white'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span
                            className={`truncate text-[10.5px] font-bold uppercase tracking-[0.1em] ${
                              isSelected ? 'text-[#ff461e]' : 'text-orange-100'
                            }`}
                          >
                            {stage.step} · {stage.eyebrow}
                          </span>
                        </div>

                        <span
                          className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            isSelected
                              ? 'bg-[#fff0e9] text-[#d93510]'
                              : 'bg-white/15 text-white'
                          }`}
                        >
                          {stage.metricValue}
                        </span>
                      </div>

                      <h4
                        className={`text-[15px] font-bold tracking-tight ${
                          isSelected ? 'text-[#0f172a]' : 'text-white'
                        }`}
                      >
                        {stage.label}
                      </h4>

                      <p
                        className={`mt-1 text-[12px] leading-snug ${
                          isSelected ? 'text-slate-600' : 'text-orange-50/90'
                        }`}
                      >
                        {stage.summary}
                      </p>
                    </div>

                    {/* Sleek Micro Maturity Bar */}
                    <div
                      className={`mt-3 h-1 w-full overflow-hidden rounded-full ${
                        isSelected ? 'bg-slate-200/80' : 'bg-black/25'
                      }`}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#ff461e] to-[#ff7648]'
                            : 'bg-white/85'
                        }`}
                        style={{ width: stage.progress }}
                      />
                    </div>
                  </button>

                  {/* Compact Desktop Stage Connector */}
                  {idx < OUTCOME_STAGES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className={`hidden lg:flex absolute top-1/2 -right-2.5 z-20 -translate-y-1/2 h-5 w-5 items-center justify-center rounded-full border shadow-sm transition-colors duration-200 ${
                        idx < activeStageIdx
                          ? 'border-white bg-white text-[#d93510]'
                          : 'border-white/35 bg-[#a82306] text-white'
                      }`}
                    >
                      <ArrowRight className="h-2.5 w-2.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
