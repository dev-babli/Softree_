"use client";

import React from "react";
import { Building2, Briefcase, Workflow, Monitor, Blocks } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";

import dynamic from "next/dynamic";

const NetworkGlobe = dynamic(
  () => import("@/app/services/ai-development-services/components/NetworkGlobe"),
  { ssr: true }
);

export const SsisToDatabricksServices = ({
  simple = false,
}: {
  simple?: boolean;
}) => {
  const items = [
    {
      title: "Enterprises",
      desc: "Modernize complex SSIS environments and move enterprise ETL workloads to Databricks.",
      subdesc:
        "Assess legacy packages, streamline data integration, and build scalable data pipelines using PySpark, Apache Spark, and Delta Lake.",
      icon: Building2,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Data & Analytics Teams",
      desc: "Accelerate data engineering with modern Databricks capabilities.",
      subdesc:
        "Replace legacy SSIS workflows with optimized ETL pipelines, reliable data transformations, and analytics-ready datasets.",
      icon: Briefcase,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "System Integrators",
      desc: "Extend your data engineering delivery capabilities with experienced Databricks specialists.",
      subdesc:
        "Get support for SSIS package migration, PySpark development, pipeline modernization, data validation, and deployment.",
      icon: Workflow,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Technology & Product Companies",
      desc: "Build scalable data platforms that support growing product and analytics requirements.",
      subdesc:
        "Modernize existing ETL workflows, integrate multiple data sources, and develop reliable data pipelines on Databricks.",
      icon: Monitor,
      color: "text-[#FF6B2C]",
      bg: "bg-orange-50",
    },
    {
      title: "Microsoft & Cloud Partners",
      desc: "Help clients transition from traditional Microsoft SSIS environments to modern cloud-based data engineering.",
      subdesc:
        "Extend your delivery capabilities with SSIS migration, Databricks integration, PySpark conversion, and ongoing engineering support.",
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
                  WHO WE HELP &amp; WHERE WE OPERATE
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-4 items-start">
                <h2 className={`${typography.heading.h2} text-slate-900 pr-4`}>
                  SSIS Migration Services for Teams{" "}
                  <span className="text-[#FF6B2C]">
                    Ready to Modernize Data Engineering
                  </span>
                </h2>

                <p className={`${typography.description.default} text-slate-500 w-full pt-1.5`}>
                  We help organizations modernize legacy SQL Server Integration Services (SSIS) environments by migrating ETL packages, data workflows, and transformation logic to Databricks. From SSIS package assessment and PySpark conversion to scalable data pipelines, Softree supports businesses building modern data engineering platforms.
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
                Ready to modernize your SSIS data workflows?
              </p>
              <FlowButton
                href="/services/power-bi-development-services"
                text="Explore Databricks Migration Services"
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

export default SsisToDatabricksServices;
export { SsisToDatabricksServices as Services };
