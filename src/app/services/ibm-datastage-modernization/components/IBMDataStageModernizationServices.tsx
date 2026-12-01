"use client";

import React from "react";
import {
  Search,
  Workflow,
  Database,
  Code,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import dynamic from "next/dynamic";

const NetworkGlobe = dynamic(
  () => import("@/app/services/ai-development-services/components/NetworkGlobe"),
  { ssr: true }
);

export const IBMDataStageModernizationServices = ({ simple = false }: { simple?: boolean }) => {
  const items = [
    {
      title: "DataStage Environment Assessment",
      desc: "Inventory existing IBM DataStage jobs, job sequences, stages, and dependencies.",
      subdesc:
        "Assess your legacy ETL architecture, parameter sets, and transformation logic to build a clear modernization roadmap.",
      icon: Search,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "ETL Job Modernization",
      desc: "Review existing DataStage job logic and modernize transformation processes.",
      subdesc:
        "Identify opportunities to refactor legacy ETL pipelines and plan suitable cloud-native target implementations.",
      icon: Workflow,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "DataStage to Microsoft Fabric Migration",
      desc: "Assess DataStage workloads and map ETL processes to Fabric pipelines and notebooks.",
      subdesc:
        "Organize target data within OneLake and prepare curated lakehouse tables for Power BI and downstream analytics.",
      icon: Database,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Business Logic Preservation",
      desc: "Identify existing transformation rules and preserve business requirements during modernization.",
      subdesc:
        "Document stage-level joins, lookups, and aggregations, then compare target outputs against original DataStage results.",
      icon: Code,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Data Validation and Testing",
      desc: "Perform source-to-target comparisons and validate transformation results.",
      subdesc:
        "Verify row counts, schema alignment, and data parity to catch inconsistencies before production cutover.",
      icon: ShieldCheck,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Phased Modernization",
      desc: "Divide modernization into manageable stages aligned with business priorities.",
      subdesc:
        "Plan controlled migration waves—including optional intermediate open integration layers like Talend—for low-risk deployment.",
      icon: Layers,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
  ];

  return (
    <section className="bg-white pt-8 md:pt-12 pb-8 md:pb-12 text-slate-900 scroll-mt-24">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 lg:gap-x-16 gap-y-8 lg:gap-y-10 items-stretch">
          {/* Top Area: Eyebrow, then Heading & Intro side-by-side */}
          {!simple && (
            <div className="lg:col-span-12 flex flex-col">
              <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block self-start">
                <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
                  WHO WE HELP &amp; WHERE WE OPERATE
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-4 items-start">
                <h2 className={`${typography.heading.h2} text-slate-900 pr-4`}>
                  End-to-End IBM DataStage{" "}
                  <br className="hidden lg:block" />
                  <span className="text-[#FF6B2C]">Modernization Services</span>
                </h2>

                <p className={`${typography.description.default} text-slate-500 w-full pt-1.5`}>
                  We help enterprises and data engineering teams execute DataStage to Microsoft Fabric and cloud ETL modernization—covering environment assessment, job conversion, business logic preservation, data parity validation, and phased cutover.
                </p>
              </div>
            </div>
          )}

          {/* Bottom Row: Capabilities List (Left) and Globe (Right) */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full w-full">
            <div className="flex flex-col divide-y divide-slate-100">
              {items.map((item, i) => (
                <div
                  key={i}
                  className="py-3 first:pt-1.5 last:pb-1 group transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`shrink-0 w-10 h-10 rounded-lg ${item.bg} border border-orange-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-[#FF6B2C] group-hover:text-white transition-all duration-300 mt-0.5`}
                    >
                      <item.icon
                        className={`w-5 h-5 ${item.color} group-hover:text-white transition-colors`}
                      />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <h3 className={`${typography.heading.h4} text-slate-900 group-hover:text-[#FF6B2C] transition-colors`}>
                        {item.title}
                      </h3>
                      <p className={`${typography.body.lg} font-semibold text-slate-700 mt-1`}>
                        {item.desc}
                      </p>
                      <p className={`${typography.body.sm} text-slate-500 mt-1`}>
                        {item.subdesc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Single Section-Level CTA Below */}
            <div className="pt-4 mt-auto border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className={`${typography.body.default} text-slate-700 text-center sm:text-left`}>
                Ready to modernize your legacy IBM DataStage environment?
              </p>
              <FlowButton
                href="/services/microsoft-fabric-development-services"
                text="Explore Fabric Services"
                variant="orange-filled"
                className="shrink-0"
              />
            </div>
          </div>

          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end items-stretch">
            <NetworkGlobe
              heading="Where our clients are"
              tagline="Global Reach. Local Understanding."
              subheading="Trusted by businesses across 13+ countries, we deliver Microsoft Fabric, cloud data engineering, and ETL modernization solutions that help organizations scale with confidence."
              storesLabel="13+ countries served"
              caption="Trusted by businesses across 13+ countries, we deliver Microsoft Fabric, cloud data engineering, and ETL modernization solutions that help organizations scale with confidence."
            />
          </div>
        </div>
      </div>
    </section>
  );
};
