"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  BarChart3,
  Database,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import {
  EditorialColumnShowcase,
  type ShowcaseSection,
} from "@/components/ui/editorial-column";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";

interface FeatureItem {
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
  coreExpertise: string[];
  expandedCtaLabel: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: "experienced-power-bi-developers",
    indexLabel: "01",
    icon: Users,
    labelTop: "EXPERIENCED",
    labelBottom: "POWER BI DEVELOPERS",
    title: "Experienced Power BI Developers",
    description:
      "Work with developers experienced in Power BI Desktop, Power BI Service, DAX, Power Query, SQL, and data modeling.",
    expandedCategory: "DEVELOPER EXPERTISE",
    expandedTitle: "Experienced Power BI Developers",
    expandedParagraphs: [
      "Work with developers experienced in Power BI Desktop, Power BI Service, DAX, Power Query, SQL, and data modeling.",
      "Our developers build, customize, and maintain reliable business intelligence solutions aligned with your organizational reporting goals.",
    ],
    coreExpertise: [
      "Power BI Desktop & Power BI Service",
      "DAX, Power Query & Data Modeling",
      "SQL & Enterprise BI Architecture",
    ],
    expandedCtaLabel: "Hire Power BI Developers",
  },
  {
    id: "customized-dashboard-development",
    indexLabel: "02",
    icon: BarChart3,
    labelTop: "CUSTOMIZED",
    labelBottom: "DASHBOARD DEVELOPMENT",
    title: "Customized Dashboard Development",
    description:
      "Build interactive dashboards and reports tailored to your business KPIs, operational metrics, and reporting requirements.",
    expandedCategory: "DASHBOARD SOLUTIONS",
    expandedTitle: "Customized Dashboard Development",
    expandedParagraphs: [
      "Build interactive dashboards and reports tailored to your business KPIs, operational metrics, and reporting requirements.",
      "We transform complex operational and financial data into intuitive visualizations, executive scorecards, and drill-through reports.",
    ],
    coreExpertise: [
      "Interactive Executive Dashboards",
      "KPI Scorecards & Operational Metrics",
      "Custom Visualizations & Drill-Through",
    ],
    expandedCtaLabel: "Explore Dashboard Solutions",
  },
  {
    id: "seamless-data-integration",
    indexLabel: "03",
    icon: Database,
    labelTop: "SEAMLESS",
    labelBottom: "DATA INTEGRATION",
    title: "Seamless Data Integration",
    description:
      "Connect and consolidate information from SQL databases, Excel, SharePoint, APIs, and cloud-based data sources.",
    expandedCategory: "DATA CONNECTIVITY",
    expandedTitle: "Seamless Data Integration",
    expandedParagraphs: [
      "Connect and consolidate information from SQL databases, Excel, SharePoint, APIs, and cloud-based data sources.",
      "We build structured Power Query and Microsoft Fabric pipelines to unify fragmented data into governed, reporting-ready semantic models.",
    ],
    coreExpertise: [
      "SQL Databases, Excel & SharePoint",
      "REST APIs & Cloud Data Sources",
      "Microsoft Fabric & OneLake Integration",
    ],
    expandedCtaLabel: "Discuss Data Integration",
  },
  {
    id: "flexible-development-support",
    indexLabel: "04",
    icon: Layers,
    labelTop: "FLEXIBLE",
    labelBottom: "DEVELOPMENT SUPPORT",
    title: "Flexible Development Support",
    description:
      "Get dedicated developers for ongoing analytics initiatives or project-based resources for specific dashboard development and reporting requirements.",
    expandedCategory: "ENGAGEMENT FLEXIBILITY",
    expandedTitle: "Flexible Development Support",
    expandedParagraphs: [
      "Get dedicated developers for ongoing analytics initiatives or project-based resources for specific dashboard development and reporting requirements.",
      "Scale your Power BI engineering capacity smoothly with dedicated, part-time, project-based, or on-demand support models.",
    ],
    coreExpertise: [
      "Dedicated Power BI Developers",
      "Project-Based Dashboard Delivery",
      "Ongoing Optimization & Support",
    ],
    expandedCtaLabel: "Explore Support Options",
  },
];

export default function HirePowerBIDevelopersWhyChoose() {
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  const showcaseSections: ShowcaseSection[] = FEATURES.map((item) => {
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
      bulletTitle: "Core Expertise",
      bullets: item.coreExpertise,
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
                POWER BI DEVELOPER &amp; CONSULTING EXPERTISE
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              Accelerate BI Initiatives with <br />
              <span className="text-[#FF6B2C]">Experienced Power BI Developers</span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Our Power BI developers and consultants deliver Power BI development services across data visualization, DAX, data modeling, and Microsoft analytics to build and maintain BI solutions aligned with your business goals.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <FlowButton
              href="/services/power-bi-development-services"
              text="Explore Power BI Services"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive 4-Column Architectural Showcase with WavyBrandBackground Gradient */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree Power BI"
            sections={showcaseSections}
            stageBackground={
              <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={1} />
            }
            showTopChrome={false}
            showIdleDescriptions={false}
            showPreviewBubble={false}
            showCustomCursor={false}
            theme="dark"
            overviewLabel="All Capabilities"
            scrollHintLabel="Next capability"
            aspectClassName="h-[380px] lg:h-[420px]"
            className="rounded-[24px] border border-slate-200/80 shadow-xl"
          />
        </div>

        {/* Mobile Fallback Grid with Wavy Gradient Styling */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {FEATURES.map((item) => {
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
                        Core Expertise
                      </p>
                      <ul className="space-y-2">
                        {item.coreExpertise.map((bullet, idx) => (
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
