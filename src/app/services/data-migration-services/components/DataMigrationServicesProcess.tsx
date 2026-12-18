"use client";

import {
  FaSearch,
  FaDraftingCompass,
  FaCogs,
  FaCheckDouble,
  FaRocket,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const migrationProcessSteps = [
  {
    step: "STAGE 01",
    title: "Discovery and Assessment",
    description:
      "Review existing data sources, platforms, dependencies, workloads, and business requirements.",
    details: [
      "Inventory legacy BI reports, databases, warehouses, and ETL pipelines.",
      "Map upstream data sources, downstream consumers, and workload dependencies.",
      "Identify redundant assets, technical debt, and modernization priorities.",
      "Assess target platform readiness across Azure, Microsoft Fabric, and Databricks.",
      "Align migration scope with operational goals and stakeholder timelines.",
    ],
    outcome:
      "A comprehensive inventory and readiness assessment of your current data landscape.",
    icon: FaSearch,
  },
  {
    step: "STAGE 02",
    title: "Migration Strategy and Planning",
    description:
      "Define the target architecture, migration approach, data mapping, priorities, and project roadmap.",
    details: [
      "Design the target cloud, lakehouse, warehouse, or BI architecture.",
      "Select the right migration pattern—phased, parallel-run, or workload-by-workload.",
      "Define schema mapping, business logic translation, and security models.",
      "Establish cutover sequences to protect business continuity.",
      "Create an actionable project roadmap with clear milestones and ownership.",
    ],
    outcome:
      "A structured enterprise data migration strategy with defined architecture and delivery milestones.",
    icon: FaDraftingCompass,
  },
  {
    step: "STAGE 03",
    title: "Data Preparation and Migration",
    description:
      "Prepare, transform, and migrate data using appropriate tools and validated workflows.",
    details: [
      "Cleanse, standardize, and structure datasets for the target environment.",
      "Migrate schemas, historical data, and incremental ingestion pipelines.",
      "Convert legacy ETL jobs, SQL scripts, and BI semantic models.",
      "Configure cloud storage, compute, and access governance controls.",
      "Execute repeatable migration workflows with clear auditability.",
    ],
    outcome:
      "Migrated datasets, pipelines, and analytics assets running in the target environment.",
    icon: FaCogs,
  },
  {
    step: "STAGE 04",
    title: "Validation and Testing",
    description:
      "Check data integrity, record consistency, transformations, performance, and migration outcomes.",
    details: [
      "Reconcile row counts, aggregates, and checksums between source and target.",
      "Verify transformation logic, calculated fields, and BI report parity.",
      "Validate query performance, pipeline throughput, and refresh schedules.",
      "Confirm role-based access controls and data security configurations.",
      "Conduct user acceptance testing with business and analytics stakeholders.",
    ],
    outcome:
      "Verified data integrity, consistent reporting outputs, and confidence before cutover.",
    icon: FaCheckDouble,
  },
  {
    step: "STAGE 05",
    title: "Optimization and Support",
    description:
      "Support the migrated environment through performance improvements, monitoring, and post-migration assistance.",
    details: [
      "Execute controlled production cutover and hypercare monitoring.",
      "Tune queries, storage partitioning, and compute resource utilization.",
      "Provide documentation, knowledge transfer, and team enablement.",
      "Establish ongoing pipeline monitoring and operational maintenance.",
      "Support continuous enhancements as analytics and AI workloads expand.",
    ],
    outcome:
      "A high-performing, governed modern data platform backed by ongoing migration support.",
    icon: FaRocket,
  },
];

export default function DataMigrationServicesProcess() {
  return (
    <section className="relative py-12 lg:py-16 bg-transparent overflow-visible">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative">
        {/* CONNECTED GLASS BACKGROUND (VISUAL ONLY) */}
        <div
          className="
            absolute inset-0
            rounded-[40px]
            bg-gradient-to-r from-black via-[#4c1c02] to-black
            backdrop-blur-xl
            border border-white/10
            -z-10
          "
        />

        {/* Soft inner glow */}
        <div
          className="
            absolute inset-0
            rounded-[40px]
            bg-gradient-to-br from-orange-500/10 via-transparent to-amber-500/10
            pointer-events-none
            -z-10
          "
        />

        <div
          className="
            relative
            grid grid-cols-1 lg:grid-cols-2
            gap-16 lg:gap-24
            px-8 py-14 lg:px-14 lg:py-20
            bg-gradient-to-r from-black via-[#4c1c02] to-black
            backdrop-blur-2xl
            border border-white/10
            rounded-[36px]
          "
        >
          {/* ================= LEFT – TRUE STICKY ================= */}
          <div className="lg:sticky lg:top-32 self-start">
            <div className="max-w-xl space-y-6">
              {/* Eyebrow */}
              <span
                className={`${typography.caption.default} inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-gray-300 uppercase`}
              >
                DATA MIGRATION METHODOLOGY
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                Our Enterprise{" "}
                <span className="text-orange-500">Data Migration Approach</span>
              </h2>

              {/* Divider (neutral) */}
              <div className="w-14 h-px bg-white/30" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-gray-400`}>
                We follow a structured migration approach to understand existing environments, plan the transition, validate migrated data, and support the modernized platform.
              </p>
            </div>
          </div>

          {/* ================= RIGHT – TIMELINE ================= */}
          <div className="relative">
            {/* Vertical dotted line */}
            <span
              className="
                absolute left-[28px] top-[28px] bottom-[28px]
                w-px border-l border-dashed border-white/25
              "
            />
            <ul className="relative space-y-14">
              {migrationProcessSteps.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={index} className="relative flex gap-6 items-start">
                    {/* Icon */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className="
                          w-14 h-14 rounded-full
                          bg-[#141414]
                          border border-white/20
                          flex items-center justify-center
                          text-gray-200
                          shadow-[0_0_22px_rgba(255,255,255,0.12)]
                        "
                      >
                        <Icon size={22} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="pt-1 max-w-md">
                      <span className={`${typography.caption.meta} font-semibold tracking-wider text-orange-400 uppercase block mb-1`}>
                        {item.step}
                      </span>
                      <h3 className={`${typography.heading.h3} font-semibold text-white mb-2`}>
                        {item.title}
                      </h3>
                      <p className={`${typography.body.default} text-gray-400 leading-relaxed mb-3`}>
                        {item.description}
                      </p>
                      <ul className={`space-y-1.5 ${typography.body.sm} text-gray-300/90 mb-3`}>
                        {item.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                      <p className={`${typography.body.sm} text-orange-300/90 font-medium leading-relaxed`}>
                        <span className="text-white/90 font-semibold">Outcome: </span>
                        {item.outcome}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
