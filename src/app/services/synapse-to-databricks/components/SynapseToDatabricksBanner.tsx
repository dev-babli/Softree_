"use client";

import React from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, Database, Boxes, Rocket, LucideIcon } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";

interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: FeatureItem[] = [
  {
    icon: Database,
    title: "Dedicated SQL Pools to Databricks SQL",
    description:
      "Refactor Synapse T-SQL stored procedures, MPP hash distributions, and columnstore indexes into serverless Databricks SQL and Delta Liquid Clustering.",
  },
  {
    icon: Boxes,
    title: "PolyBase & Pipelines to Auto Loader",
    description:
      "Replace Synapse PolyBase, CETAS, and ADF-style JSON pipelines with Databricks Auto Loader (cloudFiles), Lakeflow Jobs, and Delta Live Tables.",
  },
  {
    icon: LayoutDashboard,
    title: "Unity Catalog & AI/ML Readiness",
    description:
      "Unify fragmented Synapse workspace permissions into centralized Unity Catalog governance with native support for MLflow, vector search, and LLMs.",
  },
  {
    icon: Rocket,
    title: "Eliminate DWU Overhead & Lower TCO",
    description:
      "Move from rigid provisioned DWU SQL pools to elastic Photon compute on open ADLS Gen2 Delta Lake storage.",
  },
];

export default function SynapseToDatabricksBanner() {
  return (
    <section className="relative w-full pt-4 lg:pt-6 pb-12 lg:pb-16 bg-transparent overflow-hidden font-sans">
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">

        {/* Main Banner Container */}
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
                Azure Synapse To Databricks Migration
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4 max-w-xl`}>
              Move from Siloed Synapse Pools to an <br />
              <span className="text-[#FF6B2C]">Unified Databricks Lakehouse</span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-xl mb-8`}>
              Databricks consolidates SQL warehousing, Spark engineering, streaming, and AI onto open Delta Lake storage governed by Unity Catalog. Softree provides dedicated offshore Azure and Databricks squads to automate T-SQL conversion, modernize Synapse pipelines, and optimize cloud spend.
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
                      <h4 className={`${typography.heading.h4} text-slate-900 mb-1`}>
                        {item.title}
                      </h4>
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
            <meta itemProp="name" content="Azure Synapse to Databricks Migration Overview" />
            <meta itemProp="description" content="Explore how Softree Technology executes seamless offshore Azure Synapse to Databricks migrations, modernizing Dedicated SQL Pools, Spark notebooks, and pipelines." />
            <meta itemProp="thumbnailUrl" content="https://www.softreetechnology.com/ai-development-service-video/sqlserver-fabric-migration-poster.webp" />
            <meta itemProp="uploadDate" content="2025-01-15T08:00:00+00:00" />
            <meta itemProp="contentUrl" content="https://www.softreetechnology.com/ai-development-service-video/sqlserver-video.mp4" />
            <meta itemProp="embedUrl" content="https://www.softreetechnology.com/services/synapse-to-databricks" />
            <meta itemProp="duration" content="PT1M5S" />

            {/* The background video */}
            <video
              itemProp="video"
              src="/ai-development-service-video/sqlserver-video.mp4"
              title="Azure Synapse to Databricks Migration Overview"
              aria-label="Azure Synapse to Databricks Migration Overview"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover absolute inset-0 select-none pointer-events-none"
            >
              <source src="/ai-development-service-video/sqlserver-video.mp4" type="video/mp4" />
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
