"use client";

import React from "react";
import { Building, Settings, Code, Blocks, Building2 } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";

import dynamic from 'next/dynamic';

const NetworkGlobe = dynamic(() => import('@/app/services/ai-development-services/components/NetworkGlobe'), { ssr: true });

export const CrystalToDevExpressServices = ({ simple = false }: { simple?: boolean }) => {
  const items = [
    {
      title: "ISVs & Software Product Companies",
      desc: "Modernize desktop & web software by replacing obsolete Crystal Reports runtimes.",
      subdesc: "Eliminate runtime deployment errors, 32-bit/64-bit DLL conflicts, and licensing fees by embedding high-speed DevExpress report viewers directly into your software applications.",
      icon: Building,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: ".NET Engineering & Application Teams",
      desc: "Upgrade reporting architecture to native .NET 8 / 9 with C# and Entity Framework Core.",
      subdesc: "Transition legacy COM-based Crystal components to modern C# report models, strongly-typed datasets, dependency injection, and clean architectural separation.",
      icon: Settings,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Enterprises Retiring SAP Crystal Server",
      desc: "Decommission costly, unmaintained SAP Crystal Server and BusinessObjects infrastructure.",
      subdesc: "Consolidate thousands of legacy .rpt templates into secure web-based DevExpress report viewers with role-based access, automated scheduled jobs, and document archiving.",
      icon: Code,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "ERP & Financial Systems Teams",
      desc: "Re-author mission-critical operational invoices, checks, purchase orders, and tax forms.",
      subdesc: "Preserve pixel-perfect print dimensions, barcodes, dynamic headers, and subreport calculations while accelerating batch PDF and Excel exports by up to 4x.",
      icon: Blocks,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "System Integrators & Technology Partners",
      desc: "Accelerate large-scale application modernization projects with specialized offshore engineering.",
      subdesc: "Scale delivery capacity with dedicated offshore engineers specializing in .rpt decomposition, formula-to-expression translation, visual regression testing, and production cutover.",
      icon: Building2,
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
                <span className="typo-caption text-[#FF6B2C] uppercase">
                  WHO WE HELP & WHERE WE OPERATE
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-4 items-start">
                <h2 className="typo-heading-2 text-slate-900 pr-4">
                  Crystal Reports to DevExpress Migration for <br className="hidden lg:block" /><span className="text-[#FF6B2C]">ISVs & Enterprise Software Teams</span>
                </h2>

                <p className="typo-description text-slate-500 w-full pt-1.5">
                  We help software companies, financial institutions, healthcare providers, and technology teams modernize their legacy reporting by migrating from SAP Crystal Reports to DevExpress. Our structured process guarantees formula fidelity, visual precision, and native .NET performance.
                </p>
              </div>
            </div>
          )}

          {/* Bottom Row: Who We Help Items (Left) and Globe (Right) */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full w-full">
            {/* 5 Content List */}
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
                      <h4 className="typo-heading-4 text-slate-900 group-hover:text-[#FF6B2C] transition-colors">
                        {item.title}
                      </h4>
                      <p className="typo-body-lg font-semibold text-slate-700 mt-1">
                        {item.desc}
                      </p>
                      <p className="typo-body-sm text-slate-500 mt-1">
                        {item.subdesc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Single Section-Level CTA Below */}
            <div className="pt-4 mt-auto border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="typo-body text-slate-700 text-center sm:text-left">
                Ready to modernize your Crystal Reports to DevExpress?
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
              subheading="Trusted by businesses across 13+ countries, we deliver technology solutions that help organizations build, scale, and transform digitally."
              storesLabel="13+ countries served"
              caption="Trusted by businesses across 13+ countries, we deliver technology solutions that help organizations build, scale, and transform digitally."
            />
          </div>

        </div>
      </div>
    </section>
  );
};
