"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  Hospital,
  Code,
  Blocks,
  FileText,
  Workflow,
  BrainCircuit,
  Layers,
} from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";

const NetworkGlobe = dynamic(
  () => import("@/app/services/ai-development-services/components/NetworkGlobe"),
  { ssr: true }
);

interface WhoWeHelpItem {
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bg: string;
}

const ITEMS: WhoWeHelpItem[] = [
  {
    title: "Healthcare Providers & Hospital Groups",
    desc: "Implement AI agents to support administrative workflows, information access, and hospital operations.",
    icon: Hospital,
    color: "text-[#FF6B2C]",
    bg: "bg-orange-50",
  },
  {
    title: "Healthcare Technology Companies",
    desc: "Integrate agentic AI capabilities into healthcare products, platforms, and digital applications.",
    icon: Code,
    color: "text-[#FF6B2C]",
    bg: "bg-orange-50",
  },
  {
    title: "Healthcare IT & Software Providers",
    desc: "Extend existing healthcare applications with AI agents, intelligent automation, and system integrations.",
    icon: Blocks,
    color: "text-[#FF6B2C]",
    bg: "bg-orange-50",
  },
  {
    title: "Healthcare Administration Teams",
    desc: "Automate selected administrative tasks, document processing, and routine information workflows.",
    icon: FileText,
    color: "text-[#FF6B2C]",
    bg: "bg-orange-50",
  },
  {
    title: "Healthcare Operations Teams",
    desc: "Coordinate multi-step workflows and improve operational efficiency through intelligent AI agents.",
    icon: Workflow,
    color: "text-[#FF6B2C]",
    bg: "bg-orange-50",
  },
  {
    title: "Healthcare Data & AI Teams",
    desc: "Build RAG-based assistants, multi-agent systems, and AI solutions connected to approved data sources.",
    icon: BrainCircuit,
    color: "text-[#FF6B2C]",
    bg: "bg-orange-50",
  },
  {
    title: "Healthcare Digital Transformation Teams",
    desc: "Integrate agentic AI capabilities into existing technology environments and modernize operational workflows.",
    icon: Layers,
    color: "text-[#FF6B2C]",
    bg: "bg-orange-50",
  },
];

export function HealthcareAgenticAiWhoWeHelp() {
  return (
    <section id="partnership" className="bg-white pt-8 md:pt-12 pb-8 md:pb-12 text-slate-900 scroll-mt-24">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 lg:gap-x-16 gap-y-8 lg:gap-y-10 items-start">

          {/* Top Area: Eyebrow, then Heading & Intro side-by-side */}
          <div className="lg:col-span-12 flex flex-col">
            <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block self-start">
              <span className="typo-caption text-[#FF6B2C] uppercase">
                WHO WE HELP &amp; WHERE WE OPERATE
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-4 items-start">
              <h2 className="typo-heading-2 text-slate-900 pr-4">
                Healthcare Agentic AI Solutions for{" "}
                <span className="text-[#FF6B2C]">Modern Healthcare Organizations</span>
              </h2>

              <p className="typo-description text-slate-500 w-full pt-1.5">
                Softree helps healthcare organizations adopt agentic AI to automate workflows, connect applications, and improve access to information. Our AI engineering teams develop intelligent agents and automation solutions tailored to healthcare operational requirements.
              </p>
            </div>
          </div>

          {/* Bottom Row: Who We Help Items (Left) and Globe (Right) */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full w-full lg:max-w-[660px] mx-auto lg:mx-0 px-2 sm:px-4 lg:px-2 pt-0">
            {/* 7 Content List */}
            <div className="flex flex-col divide-y divide-slate-100">
              {ITEMS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="py-3 first:pt-1.5 last:pb-1 group transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`shrink-0 w-10 h-10 rounded-lg ${item.bg} border border-orange-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-[#FF6B2C] group-hover:text-white transition-all duration-300 mt-0.5`}
                      >
                        <Icon className={`w-5 h-5 ${item.color} group-hover:text-white transition-colors`} />
                      </div>
                      <div className="flex flex-col flex-1 min-w-0">
                        <h3 className="typo-heading-4 text-slate-900 group-hover:text-[#FF6B2C] transition-colors">
                          {item.title}
                        </h3>
                        <p className="typo-body-sm text-slate-500 mt-1">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Single Section-Level CTA Below */}
            <div className="pt-4 mt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="typo-body text-slate-700 text-center sm:text-left">
                Ready to bring agentic AI into your healthcare operations?
              </p>
              <FlowButton
                href="/industries/healthcare-data-ai-solutions"
                text="Discover Our Healthcare Data & AI Solutions"
                variant="orange-filled"
                className="shrink-0"
              />
            </div>
          </div>

          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end items-stretch h-full">
            <NetworkGlobe
              heading="Where our clients are"
              tagline="Global Reach. Local Understanding."
              storesLabel="13+ countries served"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default HealthcareAgenticAiWhoWeHelp;
