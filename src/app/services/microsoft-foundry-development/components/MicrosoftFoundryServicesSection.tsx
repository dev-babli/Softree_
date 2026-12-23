"use client";

import React from "react";
import { Building, Settings, Code, Blocks, Building2 } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import dynamic from "next/dynamic";

const NetworkGlobe = dynamic(
  () => import("@/app/services/ai-development-services/components/NetworkGlobe"),
  { ssr: true }
);

export const MicrosoftFoundryServicesSection = ({ simple = false }: { simple?: boolean }) => {
  const items = [
    {
      title: "Businesses & Organisations",
      desc: "Build and operate AI agents with Microsoft Foundry inside your Azure environment.",
      subdesc: "Implement Foundry Agent Service, connect business data and APIs, configure identity and access controls, and deploy evaluated agents for core workflows.",
      icon: Building,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "AI & Engineering Teams",
      desc: "Scale Microsoft Foundry agent engineering with dedicated offshore developers.",
      subdesc: "Get hands-on support for Foundry platform setup, prompt and hosted agents, multi-agent orchestration, MCP server integrations, evaluation, and tracing.",
      icon: Settings,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Consulting Firms",
      desc: "Extend your AI advisory engagements with specialized Microsoft Foundry engineering.",
      subdesc: "Add capacity for Foundry architecture, agent workflows, tool and API connectivity, governance setup, and production deployment while keeping client ownership.",
      icon: Code,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "System Integrators",
      desc: "Integrate Microsoft Foundry AI agents into client modernization programs.",
      subdesc: "Connect Foundry agents with ERP, CRM, SharePoint, Microsoft Fabric, REST APIs, and custom functions with structured evaluation and monitoring.",
      icon: Blocks,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Microsoft & Technology Partners",
      desc: "Accelerate Microsoft Foundry delivery with experienced offshore AI engineering teams.",
      subdesc: "Support solution design, multi-agent workflow orchestration, MCP tool integration, Entra ID permissions, and ongoing agent optimization.",
      icon: Building2,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
  ];

  return (
    <section className="bg-white py-12 md:py-16 text-slate-900 scroll-mt-24">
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
                  Microsoft Foundry Development <br className="hidden lg:block" />for <span className="text-[#FF6B2C]">Businesses &amp;</span> <br className="hidden lg:block" /><span className="text-[#FF6B2C]">Technology Partners</span>
                </h2>

                <p className={`${typography.description.default} text-slate-500 w-full pt-1.5`}>
                  We help businesses, engineering teams, consulting firms, system integrators, and Microsoft partners design, build, and deploy Microsoft Foundry solutions — from Foundry Agent Service and multi-agent orchestration to MCP integrations, evaluation, and governance.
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
                Ready to build your Microsoft Foundry solution?
              </p>
              <FlowButton
                href="/services/ai-development-services"
                text="Discover Our AI Engineering Capabilities"
                variant="orange-filled"
                className="shrink-0"
              />
            </div>
          </div>

          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end items-stretch">
            <NetworkGlobe
              heading="Where our clients are"
              tagline="Global Reach. Local Understanding."
              subheading="Trusted by businesses across 13+ countries, we deliver Microsoft Foundry solutions that help organisations build, connect, and operate AI agents on Azure."
              storesLabel="13+ countries served"
              caption="Trusted by businesses across 13+ countries, we deliver Microsoft Foundry solutions that help organisations build, connect, and operate AI agents on Azure."
            />
          </div>

        </div>
      </div>
    </section>
  );
};
