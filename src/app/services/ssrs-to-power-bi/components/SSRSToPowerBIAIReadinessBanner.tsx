"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, Layout, BarChart, Server, LucideIcon } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";

interface SSRSToPowerBIFeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: SSRSToPowerBIFeatureItem[] = [
  {
    icon: BarChart,
    title: "Interactive Data Exploration & AI-Ready Reporting",
    description:
      "Transform static SSRS reports into interactive Power BI dashboards with dynamic filtering, slicing, drill-through analysis, and natural-language exploration.",
  },
  {
    icon: Database,
    title: "Governed Power BI Semantic Models",
    description:
      "Consolidate fragmented shared datasets and embedded RDL queries into reusable, governed Power BI semantic models with standardized DAX measures.",
  },
  {
    icon: Layout,
    title: "Modern Paginated Reports & Enterprise Accessibility",
    description:
      "Preserve print-ready, multi-page operational layouts using Power BI Paginated Reports while delivering insights seamlessly across Teams, SharePoint, and web portals.",
  },
  {
    icon: Server,
    title: "Governed Foundation for Advanced Analytics",
    description:
      "Modernize legacy SSRS infrastructure to reduce Report Server maintenance overhead and prepare governed reporting environments for advanced analytics and AI initiatives.",
  },
];

export default function SSRSToPowerBIAIReadinessBanner() {
  return (
    <section className="relative w-full pt-4 lg:pt-6 pb-12 lg:pb-16 bg-transparent overflow-hidden font-sans">
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Banner Container (Light Theme Matching Page) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative w-full rounded-[32px] overflow-hidden bg-white border border-slate-200/80 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col lg:flex-row items-stretch"
        >
          {/* Subtle grid background overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />

          {/* Light peach background glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-[#FF6B2C]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Left Content Side */}
          <div className="relative z-10 flex-[1.25] p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-start">
            {/* Eyebrow Pill */}
            <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/70 px-4 py-1.5 rounded-full border border-white/60 mb-5 inline-block">
              <span className={`${typography.caption.default} text-[#FF6B2C]`}>
                SSRS TO POWER BI CAPABILITIES
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4 max-w-xl`}>
              <span className="block">Modernize Legacy SSRS</span>
              <span className="block">Into an AI-Ready</span>
              <span className="block text-[#FF6B2C]">Power BI Platform</span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-xl mb-8`}>
              Migrating from SQL Server Reporting Services (SSRS) to Microsoft Power BI modernizes legacy reporting infrastructure, establishes governed semantic models, and improves enterprise accessibility—preparing your analytics environment for advanced analytics and AI initiatives.
            </p>

            {/* 4 Feature Items List */}
            <div className="flex flex-col gap-5 w-full max-w-xl">
              {FEATURES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full border border-orange-200/80 bg-orange-50/80 flex items-center justify-center shrink-0 mt-0.5 shadow-sm group-hover:border-[#FF6B2C]/40 group-hover:bg-orange-100/60 transition-colors duration-200">
                      <Icon className="w-5 h-5 text-[#FF6B2C]" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`${typography.heading.h4} text-slate-900 mb-1`}>
                        {item.title}
                      </h3>
                      <p className={`${typography.body.sm} text-slate-500`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="inline-block mt-9">
              <FlowButton
                href="/contact"
                text="START YOUR MIGRATION"
                variant="orange-filled"
              />
            </div>
          </div>

          {/* Right Video Side */}
          <div
            itemScope
            itemType="https://schema.org/VideoObject"
            className="relative flex-1 min-h-[360px] sm:min-h-[440px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-100 flex items-center justify-center bg-slate-900"
          >
            <meta itemProp="name" content="SSRS to Power BI Migration Services Overview" />
            <meta itemProp="description" content="Learn how Softree Technology executes SQL Server Reporting Services (SSRS) to Microsoft Power BI migration, converting RDL reports, shared datasets, and expressions into interactive dashboards and Power BI Paginated Reports." />
            <meta itemProp="thumbnailUrl" content="https://www.softreetechnology.com/ai-development-service-video/ai-agent-video-poster.webp" />
            <meta itemProp="uploadDate" content="2025-01-15T08:00:00+00:00" />
            <meta itemProp="contentUrl" content="https://www.softreetechnology.com/ai-development-service-video/RAG-video.mp4" />
            <meta itemProp="embedUrl" content="https://www.softreetechnology.com/services/ssrs-to-power-bi" />
            <meta itemProp="duration" content="PT18S" />

            {/* The background video */}
            <video
              itemProp="video"
              src="/ai-development-service-video/RAG-video.mp4"
              title="SSRS to Power BI Migration Services Overview"
              aria-label="SSRS to Power BI Migration Services Overview"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover absolute inset-0 select-none pointer-events-none"
            >
              <source src="/ai-development-service-video/RAG-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {/* Subtle shade vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
