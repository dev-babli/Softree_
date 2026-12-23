"use client";

import React from "react";
import {
  FileSpreadsheet,
  Database,
  Layers,
  Code,
  LayoutDashboard,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import dynamic from "next/dynamic";

const NetworkGlobe = dynamic(
  () => import("@/app/services/ai-development-services/components/NetworkGlobe"),
  { ssr: true }
);

export const CognosToPowerBIServices = ({ simple = false }: { simple?: boolean }) => {
  const items = [
    {
      title: "Cognos Report Migration & Rationalization",
      desc: "Audit your IBM Cognos Content Store to retire unused assets and migrate active reports to Power BI.",
      subdesc:
        "Transition interactive dashboards and pixel-perfect Report Studio outputs into modern Power BI reports and Paginated Reports (.rdl).",
      icon: FileSpreadsheet,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Framework Manager & Data Model Assessment",
      desc: "Analyze existing Framework Manager packages, Transformer cubes, and SQL dependencies before conversion.",
      subdesc:
        "Map joins, hierarchies, and business rules into a clear migration blueprint tailored to Power BI and Microsoft Fabric.",
      icon: Database,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Power BI Semantic Model Development",
      desc: "Redesign legacy metadata layers into governed, star-schema Power BI semantic models.",
      subdesc:
        "Optimize relationships, cardinality, and VertiPaq compression to deliver fast, single-source-of-truth analytics across teams.",
      icon: Layers,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "DAX & Power Query Transformation",
      desc: "Convert Cognos expressions, summary filters, and prompts into modular DAX measures and Power Query (M).",
      subdesc:
        "Ensure time-intelligence, KPIs, and complex business calculations behave accurately within Power BI's evaluation context.",
      icon: Code,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Dashboard Modernization, Security & Validation",
      desc: "Rebuild executive visuals, enforce Row-Level Security (RLS), and validate report parity side-by-side.",
      subdesc:
        "Map Cognos user groups to Microsoft Entra ID and verify row counts, totals, and performance prior to production cutover.",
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
                  WHO WE HELP & WHERE WE OPERATE
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-4 items-start">
                <h2 className={`${typography.heading.h2} text-slate-900 pr-4`}>
                  End-to-End Cognos to Power BI Migration{" "}
                  <br className="hidden lg:block" />
                  <span className="text-[#FF6B2C]">Services & Capabilities</span>
                </h2>

                <p className={`${typography.description.default} text-slate-500 w-full pt-1.5`}>
                  We help enterprises, analytics teams, and Microsoft partners transition from IBM Cognos to Microsoft Power BI—covering Framework Manager assessment, semantic modeling, DAX conversion, dashboard modernization, Row-Level Security, and report validation.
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
                Ready to modernize your IBM Cognos environment?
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
