"use client";

import {
  FaSearch,
  FaDraftingCompass,
  FaCogs,
  FaCheckDouble,
  FaChartLine,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const etlProcessSteps = [
  {
    step: "STAGE 01",
    title: "ETL Assessment & Discovery",
    description:
      "Evaluate existing ETL pipelines, data sources, transformations, dependencies, and execution patterns to identify performance bottlenecks and optimization opportunities.",
    details: [
      "Audit legacy ETL workflows, batch jobs, and data integration dependencies.",
      "Map upstream data sources, schemas, and downstream analytics requirements.",
      "Identify long-running transformations, redundant steps, and scheduling conflicts.",
      "Assess data quality controls, error-handling gaps, and operational SLAs.",
    ],
    outcome:
      "A clear ETL pipeline assessment and prioritized optimization roadmap.",
    icon: FaSearch,
  },
  {
    step: "STAGE 02",
    title: "Pipeline Analysis & Strategy",
    description:
      "Analyze data volumes, processing workloads, query patterns, and infrastructure requirements. Define an optimization strategy aligned with business objectives and data architecture.",
    details: [
      "Profile data volumes, growth trends, and peak processing windows.",
      "Analyze query execution plans, indexing, partitioning, and compute utilization.",
      "Compare ETL versus ELT design patterns for target cloud platforms.",
      "Define incremental loading, change data capture, and orchestration strategies.",
    ],
    outcome:
      "A scalable optimization strategy tailored to your data architecture.",
    icon: FaDraftingCompass,
  },
  {
    step: "STAGE 03",
    title: "ETL Pipeline Optimization",
    description:
      "Improve pipeline execution through efficient transformations, incremental loading, query optimization, orchestration improvements, and suitable ETL/ELT design patterns.",
    details: [
      "Refactor complex transformations and pushdown workloads for faster processing.",
      "Implement incremental data loading and change data capture where appropriate.",
      "Optimize SQL, Spark, and cloud pipeline configurations for better throughput.",
      "Modernize legacy integration steps onto Microsoft Fabric, Azure, or AWS.",
    ],
    outcome:
      "Optimized ETL and ELT pipelines designed for reliable, efficient execution.",
    icon: FaCogs,
  },
  {
    step: "STAGE 04",
    title: "Testing & Performance Validation",
    description:
      "Validate data accuracy, transformation logic, pipeline reliability, and execution performance to ensure optimized workflows meet business and technical requirements.",
    details: [
      "Reconcile row counts, schema parity, and transformation outputs against baselines.",
      "Benchmark pipeline execution times, query latency, and resource consumption.",
      "Test failure recovery, retry policies, and automated alerting workflows.",
      "Validate data quality rules, consistency checks, and downstream report accuracy.",
    ],
    outcome:
      "Validated data accuracy, dependable orchestration, and predictable performance.",
    icon: FaCheckDouble,
  },
  {
    step: "STAGE 05",
    title: "Monitoring & Continuous Improvement",
    description:
      "Monitor pipeline execution, identify recurring bottlenecks, optimize resource utilization, and continuously improve data integration workflows.",
    details: [
      "Track execution duration, failure rates, and resource utilization trends.",
      "Configure proactive alerts and operational logging for faster troubleshooting.",
      "Right-size compute resources and refine scheduling as workloads evolve.",
      "Support ongoing data source onboarding and scalability enhancements.",
    ],
    outcome:
      "A maintainable, continuously improving enterprise data integration environment.",
    icon: FaChartLine,
  },
];

export default function ETLProcessOptimizationProcess() {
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
                ETL OPTIMIZATION METHODOLOGY
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                Our ETL Process{" "}
                <span className="text-orange-100 underline decoration-white/40 underline-offset-4">
                  Optimization Approach
                </span>
              </h2>

              {/* Divider */}
              <div className="w-14 h-px bg-white/40" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-orange-50/90`}>
                We follow a structured approach to assess, optimize, and modernize enterprise ETL workflows. From identifying pipeline bottlenecks to validating optimized data processes, Softree helps businesses build reliable and scalable data integration environments.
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
              {etlProcessSteps.map((item, index) => {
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
