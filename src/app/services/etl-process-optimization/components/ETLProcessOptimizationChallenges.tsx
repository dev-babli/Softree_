"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Workflow,
  TrendingUp,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import {
  EditorialColumnShowcase,
  type ShowcaseSection,
} from "@/components/ui/editorial-column";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";

interface ChallengeItem {
  id: string;
  indexLabel: string;
  icon: LucideIcon;
  labelTop: string;
  labelBottom: string;
  title: string;
  description: string;
  expandedCategory: string;
  expandedTitle: string;
  expandedParagraphs: string[];
  howSoftreeHelps: string[];
}

const CHALLENGES: ChallengeItem[] = [
  {
    id: "slow-etl-pipeline-execution",
    indexLabel: "01",
    icon: Clock,
    labelTop: "SLOW ETL",
    labelBottom: "PIPELINE EXECUTION",
    title: "Slow ETL Pipeline Execution",
    description:
      "Long-running jobs and inefficient processing workflows delay data availability and affect downstream analytics.",
    expandedCategory: "PIPELINE LATENCY",
    expandedTitle: "Slow ETL Pipeline Execution",
    expandedParagraphs: [
      "Long-running jobs and inefficient processing workflows delay data availability and affect downstream analytics.",
      "Softree analyzes execution plans, removes sequential bottlenecks, and refactors batch jobs so enterprise data arrives on time.",
    ],
    howSoftreeHelps: [
      "Job Profiling & Bottleneck Removal",
      "Parallelized Pipeline Execution",
      "Query & Partitioning Optimization",
    ],
  },
  {
    id: "data-transformation-bottlenecks",
    indexLabel: "02",
    icon: Workflow,
    labelTop: "DATA TRANSFORMATION",
    labelBottom: "BOTTLENECKS",
    title: "Data Transformation Bottlenecks",
    description:
      "Complex transformations, inefficient queries, and unnecessary processing increase execution time and resource consumption.",
    expandedCategory: "TRANSFORMATION EFFICIENCY",
    expandedTitle: "Data Transformation Bottlenecks",
    expandedParagraphs: [
      "Complex transformations, inefficient queries, and unnecessary processing increase execution time and resource consumption.",
      "We streamline multi-step transformations, eliminate redundant staging logic, and align processing with modern cloud compute.",
    ],
    howSoftreeHelps: [
      "SQL & Spark Transformation Tuning",
      "Pushdown & ELT Optimization",
      "Elimination of Redundant Processing",
    ],
  },
  {
    id: "rising-data-processing-costs",
    indexLabel: "03",
    icon: TrendingUp,
    labelTop: "RISING DATA",
    labelBottom: "PROCESSING COSTS",
    title: "Rising Data Processing Costs",
    description:
      "Poor resource utilization, redundant workloads, and inefficient cloud processing can increase the operating cost of ETL environments.",
    expandedCategory: "COST & RESOURCE EFFICIENCY",
    expandedTitle: "Rising Data Processing Costs",
    expandedParagraphs: [
      "Poor resource utilization, redundant workloads, and inefficient cloud processing can increase the operating cost of ETL environments.",
      "Softree right-sizes compute resources, adopts incremental loading strategies, and reduces unnecessary data movement.",
    ],
    howSoftreeHelps: [
      "Compute Right-Sizing & Scheduling",
      "Incremental Load & CDC Adoption",
      "Workload Efficiency Monitoring",
    ],
  },
  {
    id: "pipeline-failures-unreliable-workflows",
    indexLabel: "04",
    icon: AlertTriangle,
    labelTop: "PIPELINE FAILURES",
    labelBottom: "& UNRELIABLE WORKFLOWS",
    title: "Pipeline Failures & Unreliable Workflows",
    description:
      "Unmanaged dependencies, inconsistent execution, and limited error handling can interrupt data integration and scheduled processing.",
    expandedCategory: "ORCHESTRATION & RELIABILITY",
    expandedTitle: "Pipeline Failures & Unreliable Workflows",
    expandedParagraphs: [
      "Unmanaged dependencies, inconsistent execution, and limited error handling can interrupt data integration and scheduled processing.",
      "We introduce structured orchestration, dependency management, retry policies, and alerting to keep pipelines dependable.",
    ],
    howSoftreeHelps: [
      "Dependency & Schedule Management",
      "Automated Retries & Error Handling",
      "Operational Alerting & Logging",
    ],
  },
];

export default function ETLProcessOptimizationChallenges() {
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  const showcaseSections: ShowcaseSection[] = CHALLENGES.map((item) => {
    const Icon = item.icon;
    return {
      id: item.id,
      indexLabel: item.indexLabel,
      labelTop: item.labelTop,
      labelBottom: item.labelBottom,
      description: item.description,
      expandedCategory: item.expandedCategory,
      expandedTitle: item.expandedTitle,
      expandedParagraphs: item.expandedParagraphs,
      bulletTitle: "How Softree Helps",
      bullets: item.howSoftreeHelps,
      icon: <Icon className="w-5 h-5" />,
    };
  });

  return (
    <section className="relative w-full py-12 lg:py-16 bg-transparent overflow-hidden font-sans">
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-8 sm:mb-10 md:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-4xl">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm mb-4">
              <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
              <span
                className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
              >
                ETL PERFORMANCE CHALLENGES
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              ETL Performance Challenges{" "}
              <span className="text-[#FF6B2C]">We Help Solve</span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Inefficient ETL processes can slow enterprise reporting, increase infrastructure costs, and affect data reliability. Softree helps organizations identify pipeline bottlenecks and improve their data integration workflows.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <FlowButton
              href="/contact"
              text="Discuss Your Pipeline Challenges"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive Architectural Showcase */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree Data Engineering"
            sections={showcaseSections}
            stageBackground={
              <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={1} />
            }
            showTopChrome={false}
            showIdleDescriptions={false}
            showPreviewBubble={false}
            showCustomCursor={false}
            theme="dark"
            overviewLabel="All Challenges"
            scrollHintLabel="Next challenge"
            aspectClassName="h-[380px] lg:h-[420px]"
            className="rounded-[24px] border border-slate-200/80 shadow-xl"
          />
        </div>

        {/* Mobile Fallback Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {CHALLENGES.map((item) => {
            const Icon = item.icon;
            const isMobileOpen = expandedMobileId === item.id;
            return (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#140804] via-[#4c1c02] to-black p-6 text-white shadow-md transition-all"
              >
                <button
                  type="button"
                  onClick={() => setExpandedMobileId(isMobileOpen ? null : item.id)}
                  aria-expanded={isMobileOpen}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-black/40 px-2.5 py-0.5 text-xs font-bold text-white/90">
                      {item.indexLabel}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-[#FF6B2C]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className={`${typography.heading.h4} text-white mb-2`}>
                    {isMobileOpen ? item.expandedTitle : item.title}
                  </h3>
                  {!isMobileOpen && (
                    <span className="inline-block text-xs font-medium text-white/80 mt-1">
                      Tap to expand ↘
                    </span>
                  )}
                </button>

                {isMobileOpen && (
                  <div className="mt-3 space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-bold tracking-wider text-[#FF6B2C] uppercase">
                      {item.expandedCategory}
                    </div>
                    <div className={`space-y-2.5 ${typography.body.sm} text-white/85 leading-relaxed`}>
                      {item.expandedParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                    <div className="rounded-xl border border-white/15 bg-black/40 p-4">
                      <p className={`${typography.caption.meta} font-bold uppercase tracking-wider text-[#FF6B2C] mb-2`}>
                        How Softree Helps
                      </p>
                      <ul className="space-y-2">
                        {item.howSoftreeHelps.map((bullet, idx) => (
                          <li key={idx} className={`flex items-center gap-2 ${typography.body.sm} text-white/90`}>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
