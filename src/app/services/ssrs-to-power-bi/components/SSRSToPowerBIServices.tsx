"use client";

import React from "react";
import {
  FileSpreadsheet,
  Database,
  Layers,
  Code,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import dynamic from "next/dynamic";

const NetworkGlobe = dynamic(
  () => import("@/app/services/ai-development-services/components/NetworkGlobe"),
  { ssr: true }
);

export const SSRSToPowerBIServices = ({ simple = false }: { simple?: boolean }) => {
  const items = [
    {
      title: "SSRS Report Assessment",
      desc: "Inventory existing RDL reports and identify report complexity, dependencies, and active usage.",
      subdesc:
        "Review embedded and shared datasets, report parameters, subreports, and shared data sources to establish a prioritized migration roadmap.",
      icon: FileSpreadsheet,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "SSRS Report Migration",
      desc: "Assess each report for conversion to interactive Power BI dashboards or Power BI Paginated Reports.",
      subdesc:
        "Route analytical and exploratory reports to interactive Power BI visuals while directing structured, print-ready outputs to Power BI Paginated Reports.",
      icon: Layers,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "RDL Report Modernization",
      desc: "Review existing RDL structures and modernize suitable paginated reporting requirements.",
      subdesc:
        "Preserve essential page layouts, headers, footers, and operational reporting logic in Power BI Report Builder while resolving compatibility adjustments.",
      icon: FileText,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Expression and Calculation Conversion",
      desc: "Review SSRS expressions and VB.NET-based logic to determine suitable DAX or Power Query M implementations.",
      subdesc:
        "Recreate business calculations, conditional formatting, and parameter-driven logic accurately based on whether each rule belongs in the data prep or semantic layer.",
      icon: Code,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Data Model and Dataset Modernization",
      desc: "Review shared datasets and data sources to develop governed Power BI semantic models.",
      subdesc:
        "Consolidate SQL Server queries into star-schema semantic models and configure scheduled refresh, DirectQuery, or On-Premises Data Gateway connectivity.",
      icon: Database,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Security and Report Validation",
      desc: "Review existing SSRS permissions and roles, configure Power BI access controls, and validate outputs.",
      subdesc:
        "Map SSRS folder and role permissions to Microsoft Entra ID, workspace roles, and Row-Level Security (RLS), then reconcile report data accuracy side-by-side.",
      icon: ShieldCheck,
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
                  <span className="block">End-to-End SSRS to</span>
                  <span className="block">Power BI Migration</span>
                  <span className="block text-[#FF6B2C]">Services &amp; Capabilities</span>
                </h2>

                <p className={`${typography.description.default} text-slate-500 w-full pt-1.5`}>
                  We help enterprises, analytics teams, and Microsoft partners modernize SQL Server Reporting Services (SSRS) to Microsoft Power BI—covering RDL assessment, semantic modeling, DAX and Power Query M conversion, interactive and paginated reporting, Row-Level Security, and validation.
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
                Ready to modernize your SSRS reporting environment?
              </p>
              <FlowButton
                href="/services/data-migration-services"
                text="Discover Our Data Migration Services"
                variant="orange-filled"
                className="shrink-0"
              />
            </div>
          </div>

          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end items-stretch">
            <NetworkGlobe
              heading="Where our clients are"
              tagline="Global Reach. Local Understanding."
              subheading="Trusted by businesses across 13+ countries, we deliver Microsoft BI and data analytics solutions that help organizations modernize with confidence."
              storesLabel="13+ countries served"
              caption="Trusted by businesses across 13+ countries, we deliver Microsoft BI and data analytics solutions that help organizations modernize with confidence."
            />
          </div>
        </div>
      </div>
    </section>
  );
};
