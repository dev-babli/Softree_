"use client";

import React from "react";
import { Building, Settings, Code, Blocks, Building2 } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import dynamic from "next/dynamic";

const NetworkGlobe = dynamic(
  () => import("@/app/services/ai-development-services/components/NetworkGlobe"),
  { ssr: true }
);

export const HealthcarePowerPlatformWhoWeHelp = ({
  simple = false,
}: {
  simple?: boolean;
}) => {
  const items = [
    {
      title: "Hospitals & Multi-Site Clinics",
      desc: "Automate clinical intake, bed management, rounding checklists, and care coordination with Power Apps and Power Automate.",
      subdesc:
        "Replace paper forms and spreadsheets with HIPAA-ready Dataverse apps connected to your clinical systems.",
      icon: Building,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Healthcare Operations & RCM Teams",
      desc: "Streamline prior authorizations, claims exception routing, and provider credentialing workflows.",
      subdesc:
        "Combine Power Automate cloud flows and AI Builder OCR to cut administrative turnaround times across billing teams.",
      icon: Settings,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Health Tech & SaaS Providers",
      desc: "Extend your Microsoft 365 and Azure ecosystem with custom Power Platform connectors, portals, and embedded Power BI.",
      subdesc:
        "Partner with Softree's engineering team to accelerate delivery without expanding internal headcount.",
      icon: Code,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Diagnostic & Laboratory Networks",
      desc: "Modernize sample tracking, lab equipment compliance logs, and turnaround-time reporting dashboards.",
      subdesc:
        "Unify lab operations across regional sites with Power BI analytics and automated exception alerts.",
      icon: Blocks,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Microsoft Partners & Consultancies",
      desc: "Scale your healthcare Power Platform practice with dedicated white-label engineering teams.",
      subdesc:
        "Access vetted Power Apps, Power Automate, Power BI, Copilot Studio, and FHIR integration specialists on demand.",
      icon: Building2,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
  ];

  return (
    <section className="bg-white pt-8 md:pt-12 pb-8 md:pb-12 text-slate-900 scroll-mt-24">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 lg:gap-x-16 gap-y-8 lg:gap-y-10 items-stretch">
          {!simple && (
            <div className="lg:col-span-12 flex flex-col">
              <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block self-start">
                <span className="typo-caption text-[#FF6B2C] uppercase">
                  WHO WE HELP &amp; WHERE WE OPERATE
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-4 items-start">
                <h2 className="typo-heading-2 text-slate-900 pr-4">
                  Healthcare Power Platform for <br className="hidden lg:block" />
                  <span className="text-[#FF6B2C]">
                    Care Providers &amp; Technology Partners
                  </span>
                </h2>

                <p className="typo-description text-slate-500 w-full pt-1.5">
                  Softree designs and delivers Microsoft Power Platform solutions for healthcare organizations and technology partners—connecting clinical apps, Dataverse, FHIR APIs, and operational workflows.
                </p>
              </div>
            </div>
          )}

          <div className="lg:col-span-6 flex flex-col justify-between h-full w-full min-w-0">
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

            <div className="pt-4 mt-auto border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="typo-body text-slate-700 text-center sm:text-left">
                Ready to build HIPAA-ready Power Platform solutions?
              </p>
              <FlowButton
                href="/contact"
                text="EXPLORE HEALTHCARE POWER PLATFORM"
                variant="orange-filled"
                className="shrink-0"
              />
            </div>
          </div>

          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end items-stretch min-w-0">
            <NetworkGlobe
              heading="Where Our Clients Are"
              tagline="GLOBAL REACH. LOCAL UNDERSTANDING."
              subheading="We work with healthcare organizations and Microsoft partners across 13+ countries, providing dedicated engineering support to build, integrate, and scale Power Platform solutions."
              storesLabel="13+ countries served"
              caption="We work with healthcare organizations and Microsoft partners across 13+ countries, providing dedicated engineering support to build, integrate, and scale Power Platform solutions."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthcarePowerPlatformWhoWeHelp;
