"use client";

import React from "react";
import { Database, Workflow, Network, Server, Blocks } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import dynamic from 'next/dynamic';

const NetworkGlobe = dynamic(() => import('@/app/services/ai-development-services/components/NetworkGlobe'), { ssr: true });

export const SynapseMigrationAssessment = ({ simple = false }: { simple?: boolean }) => {
  const items = [
    {
      title: "01 — Businesses & Data Leaders",
      desc: "Consolidate fragmented Synapse Dedicated SQL Pools, Serverless Pools, and pipelines into one Databricks Lakehouse. Audit workloads, refactor T-SQL and Spark jobs, and cutover with zero operational disruption.",
      icon: Database,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "02 — Azure Data Engineering Teams",
      desc: "Transition from provisioned DWUs to serverless Photon SQL and open Delta Lake on ADLS Gen2. Get offshore engineering support for stored procedure conversion, Auto Loader ingestion, and Unity Catalog setup.",
      icon: Workflow,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "03 — Consulting Firms",
      desc: "Expand your Azure modernization practice with specialized Synapse-to-Databricks migration capacity. Add offshore engineers for Lakebridge translation, ADF/Synapse pipeline conversion, and dual-run QA under your brand.",
      icon: Network,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "04 — System Integrators",
      desc: "Scale global cloud data programs with dedicated offshore Databricks squads. Support full lifecycle migration across PolyBase/CETAS, Synapse Spark notebooks, Delta Live Tables, and Power BI cutover.",
      icon: Server,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "05 — Databricks Partners",
      desc: "Accelerate Azure customer migrations onto the Databricks Data Intelligence Platform. Extend your delivery bench with certified offshore specialists supporting assessment, code conversion, and Photon tuning.",
      icon: Blocks,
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
                  Azure Synapse to Databricks Migration for <span className="text-[#FF6B2C]">Data Teams & Partners</span>
                </h2>

                <p className={`${typography.description.default} text-slate-500 w-full pt-1.5`}>
                  We help growing businesses, Azure data teams, consulting firms, system integrators, and Databricks partners modernize Synapse Analytics into Databricks Lakehouses with automated T-SQL conversion, dual-run validation, and dedicated offshore engineering squads.
                </p>
              </div>
            </div>
          )}

          {/* Bottom Row: Who We Help Items (Left) and Globe (Right) */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full w-full">
            <div className="flex flex-col divide-y divide-slate-100">
              {items.map((item, i) => (
                <div
                  key={i}
                  className="py-3 first:pt-1.5 last:pb-1 group transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className={`shrink-0 w-10 h-10 rounded-lg ${item.bg} border border-orange-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-[#FF6B2C] group-hover:text-white transition-all duration-300 mt-0.5`}>
                      <item.icon className={`w-5 h-5 ${item.color} group-hover:text-white transition-colors`} />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <h4 className={`${typography.heading.h4} text-slate-900 group-hover:text-[#FF6B2C] transition-colors mb-1 truncate`}>
                        {item.title}
                      </h4>
                      <p className={`${typography.body.sm} text-slate-500 leading-relaxed line-clamp-2 sm:line-clamp-none`}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 mt-2">
              <FlowButton
                href="/services/data-migration-services"
                text="Discover Our Data Migration Services"
                variant="orange-filled"
              />
            </div>
          </div>

          {/* Right Globe Column */}
          <div className="lg:col-span-6 flex flex-col justify-center items-center relative min-h-[460px] lg:min-h-[580px] w-full bg-slate-50/50 rounded-2xl border border-slate-100 p-4 overflow-hidden">
            <div className="w-full h-full flex items-center justify-center relative">
              <NetworkGlobe />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SynapseMigrationAssessment;
