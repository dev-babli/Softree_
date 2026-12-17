"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Server, Network, Workflow, ShieldCheck, type LucideIcon } from "lucide-react";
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
    id: "legacy-infrastructure",
    indexLabel: "01",
    icon: Server,
    labelTop: "LEGACY",
    labelBottom: "INFRASTRUCTURE",
    title: "Legacy Infrastructure",
    description:
      "Modernize outdated systems and establish scalable technology environments that support evolving business requirements.",
    expandedCategory: "INFRASTRUCTURE MODERNIZATION",
    expandedTitle: "Legacy Infrastructure",
    expandedParagraphs: [
      "Outdated healthcare software, on-premise databases, and monolithic systems slow down operational agility and make it harder to adopt modern digital experiences.",
      "Softree Technology helps healthcare organizations modernize legacy infrastructure into scalable cloud-ready applications and Microsoft Azure environments without disrupting ongoing operations.",
    ],
    howSoftreeHelps: [
      "Healthcare Application Modernization (React, Next.js, .NET Core)",
      "Legacy Database & Azure Cloud Migration",
      "Scalable Architecture & API Enablement",
    ],
  },
  {
    id: "disconnected-data-systems",
    indexLabel: "02",
    icon: Network,
    labelTop: "DISCONNECTED",
    labelBottom: "DATA SYSTEMS",
    title: "Disconnected Data Systems",
    description:
      "Connect data across multiple platforms to improve accessibility, integration and reporting.",
    expandedCategory: "HEALTHCARE DATA INTEGRATION",
    expandedTitle: "Disconnected Data Systems",
    expandedParagraphs: [
      "Siloed operational, scheduling, inventory, and administrative data prevents healthcare teams from getting a unified view of performance and resource utilization.",
      "We build healthcare data engineering pipelines using Microsoft Fabric, OneLake, Azure Data Factory, and Power BI to unify cross-platform data for reliable reporting and analytics.",
    ],
    howSoftreeHelps: [
      "Microsoft Fabric & OneLake Data Unification",
      "Azure Data Factory & Automated ETL Pipelines",
      "Power BI & DAX Operational Analytics",
    ],
  },
  {
    id: "manual-operational-processes",
    indexLabel: "03",
    icon: Workflow,
    labelTop: "MANUAL",
    labelBottom: "OPERATIONAL PROCESSES",
    title: "Manual Operational Processes",
    description:
      "Reduce repetitive administrative work through workflow automation and custom application development.",
    expandedCategory: "INTELLIGENT AUTOMATION",
    expandedTitle: "Manual Operational Processes",
    expandedParagraphs: [
      "Paper-heavy coordination, manual data entry, and repetitive administrative tasks consume staff time and introduce bottlenecks across healthcare operations.",
      "Softree delivers healthcare automation solutions and custom applications with Power Apps, Power Automate, Azure OpenAI, and RAG workflows to streamline approvals, scheduling, and document handling.",
    ],
    howSoftreeHelps: [
      "Power Apps & Power Automate Workflow Automation",
      "Custom Patient & Administrative Web Portals",
      "AI-Assisted Document Processing & Routing",
    ],
  },
  {
    id: "data-management-and-governance",
    indexLabel: "04",
    icon: ShieldCheck,
    labelTop: "DATA MANAGEMENT",
    labelBottom: "& GOVERNANCE",
    title: "Data Management and Governance",
    description:
      "Establish reliable data platforms with appropriate security, governance and data management practices.",
    expandedCategory: "GOVERNANCE & RELIABILITY",
    expandedTitle: "Data Management and Governance",
    expandedParagraphs: [
      "Growing volumes of operational and analytical healthcare data require consistent access controls, structured data modeling, and dependable platform governance.",
      "We implement governed data architectures with Microsoft Entra ID authentication, role-based access control, and structured Microsoft Fabric data management practices.",
    ],
    howSoftreeHelps: [
      "Microsoft Entra ID & Role-Based Access Control",
      "Governed Lakehouse & Warehouse Architectures",
      "Data Quality, Lineage & Pipeline Monitoring",
    ],
  },
];

export default function HealthcareTechnologyPartnerChallenges() {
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
                HEALTHCARE INDUSTRY CHALLENGES
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              Addressing the Evolving <br />
              <span className="text-[#FF6B2C]">Challenges of Healthcare</span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Healthcare organizations face technology and operational challenges that can affect efficiency, data accessibility and digital transformation initiatives.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <FlowButton
              href="/contact"
              text="Discuss Your Healthcare Project"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive 4-Column Architectural Showcase */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree Healthcare"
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
