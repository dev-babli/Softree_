"use client";

import {
  FaSearch,
  FaDraftingCompass,
  FaCogs,
  FaCheckDouble,
  FaRocket,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const fabricProcessSteps = [
  {
    step: "STAGE 01",
    title: "Discovery & Data Architecture Assessment",
    description:
      "Evaluate existing data sources, legacy ETL pipelines, BI workloads, and Microsoft Fabric readiness.",
    details: [
      "Audit on-premises SQL Server, Azure Synapse, Azure Data Factory, and Power BI assets.",
      "Map upstream data sources, streaming events, and downstream analytics dependencies.",
      "Identify capacity sizing, licensing requirements, and Fabric Lakehouse vs. Warehouse fit.",
      "Define data governance, Microsoft Purview lineage, and security compliance priorities.",
      "Align Microsoft Fabric development scope with business KPIs and delivery milestones.",
    ],
    outcome:
      "A clear Microsoft Fabric readiness assessment and target data architecture blueprint.",
    icon: FaSearch,
  },
  {
    step: "STAGE 02",
    title: "OneLake & Lakehouse Architecture Design",
    description:
      "Design the unified OneLake storage foundation, Medallion layers, and semantic data models.",
    details: [
      "Architect OneLake workspace topology with Bronze, Silver, and Gold Medallion layers.",
      "Design Fabric Data Factory orchestration, Dataflows Gen2, and Apache Spark pipelines.",
      "Plan Power BI Direct Lake semantic models and reusable DAX business metrics.",
      "Define role-based access control (RBAC), row-level security (RLS), and workspace governance.",
      "Establish CI/CD deployment pipelines and Git integration for Fabric artifacts.",
    ],
    outcome:
      "A governed, scalable Microsoft Fabric architecture ready for enterprise engineering.",
    icon: FaDraftingCompass,
  },
  {
    step: "STAGE 03",
    title: "Fabric Pipeline, Lakehouse & BI Engineering",
    description:
      "Build and integrate data pipelines, Lakehouse tables, Warehouses, and Power BI analytics in Microsoft Fabric.",
    details: [
      "Develop batch and incremental ingestion pipelines using Fabric Data Factory and Shortcuts.",
      "Build PySpark notebooks and Delta Parquet transformations across Medallion layers.",
      "Implement Real-Time Intelligence with Eventstreams and KQL databases for streaming data.",
      "Create Fabric Data Warehouse schemas and high-performance Direct Lake Power BI reports.",
      "Prepare governed, AI-ready datasets for Azure OpenAI, Copilot, and RAG workflows.",
    ],
    outcome:
      "Production-grade Microsoft Fabric data pipelines, Lakehouse storage, and Power BI dashboards.",
    icon: FaCogs,
  },
  {
    step: "STAGE 04",
    title: "Data Validation, Security & Performance Testing",
    description:
      "Verify data accuracy, query performance, Direct Lake refresh behavior, and enterprise security controls.",
    details: [
      "Reconcile row counts, schema parity, and KPI calculations against legacy systems.",
      "Benchmark Spark job throughput, SQL Warehouse queries, and Power BI report latency.",
      "Validate Microsoft Purview sensitivity labels, RLS/CLS policies, and workspace permissions.",
      "Test automated pipeline failure recovery, alerting, and SLA compliance.",
      "Conduct user acceptance testing (UAT) with analytics and business stakeholders.",
    ],
    outcome:
      "Verified data integrity, predictable query performance, and enterprise-grade governance.",
    icon: FaCheckDouble,
  },
  {
    step: "STAGE 05",
    title: "Production Cutover, Optimization & Managed Support",
    description:
      "Launch into production with capacity optimization, team enablement, and ongoing Microsoft Fabric support.",
    details: [
      "Execute controlled production cutover with minimal disruption to active reporting.",
      "Optimize Fabric capacity (CU) consumption, storage partitioning, and compute costs.",
      "Deliver architecture documentation, runbooks, and hands-on team knowledge transfer.",
      "Provide ongoing pipeline monitoring, troubleshooting, and proactive maintenance.",
      "Scale new data sources, AI workloads, and Power BI analytics as your business grows.",
    ],
    outcome:
      "A cost-optimized, reliable Microsoft Fabric platform backed by dedicated offshore engineering.",
    icon: FaRocket,
  },
];

export default function FabricDevelopmentProcess() {
  return (
    <section className="relative py-7 lg:py-9 bg-transparent overflow-visible">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative">
        {/* CONNECTED ORANGE-RED GLASS BACKGROUND (VISUAL ONLY) */}
        <div
          className="
            absolute inset-0
            rounded-[40px]
            bg-gradient-to-br from-[#ff461e] via-[#d93510] to-[#8d1904]
            border border-[#ff7648]/45
            -z-10
          "
        />

        {/* Soft inner sheen */}
        <div
          className="
            absolute inset-0
            rounded-[40px]
            bg-gradient-to-br from-white/15 via-transparent to-black/20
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
            bg-gradient-to-br from-[#ff461e] via-[#d93510] to-[#8d1904]
            border border-[#ff7648]/45
            rounded-[36px]
            shadow-[0_24px_60px_-22px_rgba(217,53,16,0.5)]
          "
        >
          {/* ================= LEFT – TRUE STICKY ================= */}
          <div className="lg:sticky lg:top-32 self-start">
            <div className="max-w-xl space-y-3">
              {/* Eyebrow */}
              <span
                className={`${typography.caption.default} inline-flex items-center px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-white uppercase`}
              >
                MICROSOFT FABRIC DELIVERY METHODOLOGY
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                Our Enterprise Microsoft Fabric{" "}
                <span className="text-orange-100 underline decoration-white/40 underline-offset-4">
                  Development Approach
                </span>
              </h2>

              {/* Divider */}
              <div className="w-14 h-px bg-white/40" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-orange-50/90`}>
                We follow a structured Microsoft Fabric engineering methodology to assess existing data ecosystems, design OneLake and Lakehouse architectures, build automated pipelines, validate analytics, and support production workloads.
              </p>
            </div>
          </div>

          {/* ================= RIGHT – TIMELINE ================= */}
          <div className="relative">
            {/* Vertical dotted line */}
            <span
              className="
                absolute left-[28px] top-[28px] bottom-[28px]
                w-px border-l border-dashed border-white/35
              "
            />
            <ul className="relative space-y-14">
              {fabricProcessSteps.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={index} className="relative flex gap-6 items-start">
                    {/* Icon */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className="
                          w-14 h-14 rounded-full
                          bg-white
                          border border-white/40
                          flex items-center justify-center
                          text-[#d93510]
                          shadow-[0_8px_22px_rgba(0,0,0,0.22)]
                        "
                      >
                        <Icon size={22} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="pt-1 max-w-md">
                      <span className={`${typography.caption.meta} font-semibold tracking-wider text-orange-100 uppercase block mb-1`}>
                        {item.step}
                      </span>
                      <h3 className={`${typography.heading.h3} font-semibold text-white mb-2`}>
                        {item.title}
                      </h3>
                      <p className={`${typography.body.default} text-orange-50/90 leading-relaxed mb-3`}>
                        {item.description}
                      </p>
                      <ul className={`space-y-1.5 ${typography.body.sm} text-white/95 mb-3`}>
                        {item.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                      <p className={`${typography.body.sm} rounded-xl border border-white/20 bg-black/20 px-3.5 py-2 text-orange-50 font-medium leading-relaxed`}>
                        <span className="text-white font-semibold">Outcome: </span>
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
