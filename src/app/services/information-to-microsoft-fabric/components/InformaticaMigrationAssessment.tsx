"use client";

import React from "react";
import { Database, Workflow, Network, Server, Blocks } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import dynamic from 'next/dynamic';

const NetworkGlobe = dynamic(() => import('@/app/services/ai-development-services/components/NetworkGlobe'), { ssr: true });

export const InformaticaMigrationAssessment = ({ simple = false }: { simple?: boolean }) => {
  const items = [
    {
      title: "01 — Enterprises",
      desc: "Modernize legacy Informatica PowerCenter repositories with a structured Microsoft Fabric migration approach. Assess workflows, mappings, parameter files, and licensing overhead, define the roadmap, convert workloads to Fabric Data Factory, and validate data parity.",
      icon: Database,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "02 — Data & ETL Engineering Teams",
      desc: "Transition aging ETL infrastructure toward an open, cloud-native Fabric SaaS platform. Get offshore engineering support for mapping refactoring, session modernization, PySpark conversion, and post-migration optimization.",
      icon: Workflow,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "03 — Consulting Firms",
      desc: "Extend your data modernization engagements with specialized Informatica-to-Fabric migration expertise. Add offshore engineering capacity for repository assessment, XML extraction, code translation, and Fabric implementation under your brand.",
      icon: Network,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "04 — System Integrators",
      desc: "Add certified Microsoft Fabric migration engineering squads to your existing enterprise digital transformation projects. Support end-to-end migration across pipelines, OneLake Lakehouses, Purview governance, and Direct Lake models.",
      icon: Server,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "05 — Microsoft Partners",
      desc: "Accelerate customer Fabric adoption and cloud Co-sell initiatives with dedicated offshore engineering squads. Extend your team with certified engineers supporting migration assessment, code conversion, data validation, and Fabric F-SKU optimization.",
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
                  Informatica to Microsoft Fabric Migration for <span className="text-[#FF6B2C]">Data Teams & Technology Partners</span>
                </h2>

                <p className={`${typography.description.default} text-slate-500 w-full pt-1.5`}>
                  We help organizations, enterprise data teams, consulting firms, system integrators, and Microsoft partners modernize Informatica PowerCenter and IDMC environments and transition toward Microsoft Fabric with structured migration planning, mapping conversion, data validation, and dedicated offshore delivery squads.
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

export default InformaticaMigrationAssessment;
