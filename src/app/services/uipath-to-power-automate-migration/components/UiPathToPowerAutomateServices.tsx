"use client";

import React from "react";
import { Briefcase, Workflow, Monitor, Blocks, Building2 } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";

import dynamic from "next/dynamic";

const NetworkGlobe = dynamic(
  () => import("@/app/services/ai-development-services/components/NetworkGlobe"),
  { ssr: true }
);

export const UiPathToPowerAutomateServices = ({
  simple = false,
}: {
  simple?: boolean;
}) => {
  const items = [
    {
      title: "Consulting Firms",
      desc: "Expand your automation delivery capabilities with UiPath to Power Automate migration expertise.",
      subdesc:
        "Help clients modernize existing RPA workflows, convert automation logic, and implement Power Automate solutions for evolving business requirements.",
      icon: Briefcase,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "System Integrators",
      desc: "Extend your automation services with specialized Power Automate migration support.",
      subdesc:
        "Migrate UiPath processes, rebuild workflows using cloud and desktop flows, and integrate automation with Microsoft 365 and other business applications.",
      icon: Workflow,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Technology & Product Companies",
      desc: "Modernize application workflows and repetitive business processes with Microsoft Power Automate.",
      subdesc:
        "Replace existing UiPath automations with flexible workflows that support application integration, operational efficiency, and growing automation needs.",
      icon: Monitor,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Microsoft & Power Platform Partners",
      desc: "Strengthen your Microsoft automation offerings with UiPath migration capabilities.",
      subdesc:
        "Support clients in transitioning RPA workflows to Power Automate while connecting business processes across Microsoft 365, SharePoint, Teams, and other supported applications.",
      icon: Blocks,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Enterprises",
      desc: "Modernize enterprise automation by transitioning existing UiPath workflows to Microsoft Power Automate.",
      subdesc:
        "From workflow assessment and conversion to testing, integration, and deployment, build a more manageable automation environment aligned with your business processes.",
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
                <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
                  WHO WE HELP &amp; WHERE WE OPERATE
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-4 items-start">
                <h2 className={`${typography.heading.h2} text-slate-900 pr-4`}>
                  UiPath to Power Automate Migration for Teams{" "}
                  <span className="text-[#FF6B2C]">Ready to Modernize</span>
                </h2>

                <p className={`${typography.description.default} text-slate-500 w-full pt-1.5`}>
                  We help enterprises, consulting firms, system integrators, technology companies, and IT teams transition from UiPath to Microsoft Power Automate. Our migration approach helps modernize robotic process automation (RPA), streamline business workflows, and build scalable automation solutions across the Microsoft ecosystem.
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
                    <div
                      className={`shrink-0 w-10 h-10 rounded-lg ${item.bg} border border-orange-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-[#FF6B2C] group-hover:text-white transition-all duration-300 mt-0.5`}
                    >
                      <item.icon
                        className={`w-5 h-5 ${item.color} group-hover:text-white transition-colors`}
                      />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <h4
                        className={`${typography.heading.h4} text-slate-900 group-hover:text-[#FF6B2C] transition-colors`}
                      >
                        {item.title}
                      </h4>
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
                Ready to Modernize Your RPA Workflows?
              </p>
              <FlowButton
                href="/services/offshore-power-platform-development"
                text="Discover Our Power Platform Engineering Capabilities"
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

export default UiPathToPowerAutomateServices;
export { UiPathToPowerAutomateServices as Services };
