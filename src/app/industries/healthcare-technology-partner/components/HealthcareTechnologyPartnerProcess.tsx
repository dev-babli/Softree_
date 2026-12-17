"use client";

import {
  FaSearch,
  FaDraftingCompass,
  FaCogs,
  FaShieldAlt,
  FaRocket,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const healthcareProcessSteps = [
  {
    step: "STEP 01",
    title: "Discovery & Healthcare Requirements Analysis",
    description:
      "Understand your existing healthcare systems, business processes, operational challenges and project requirements to identify the right technology opportunities.",
    details: [
      "Assess current healthcare applications, data sources, and manual bottlenecks.",
      "Review operational workflows across scheduling, inventory, and administration.",
      "Identify opportunities for healthcare software development and automation.",
      "Evaluate Microsoft Azure, Fabric, and Power Platform readiness.",
      "Align technical scope with organizational priorities and timelines.",
    ],
    outcome:
      "A clear assessment of your healthcare technology landscape and prioritized transformation opportunities.",
    icon: FaSearch,
  },
  {
    step: "STEP 02",
    title: "Solution Architecture & Technology Roadmap",
    description:
      "Define the technology roadmap, solution architecture, integration requirements and implementation strategy based on your organization's needs.",
    details: [
      "Architect scalable healthcare web and mobile application foundations.",
      "Design modern healthcare data engineering and Microsoft Fabric pipelines.",
      "Plan REST API, database, and third-party healthcare system integrations.",
      "Define AI and workflow automation boundaries with human oversight.",
      "Establish milestone deliverables, governance, and delivery cadence.",
    ],
    outcome:
      "An actionable healthcare digital transformation roadmap with defined architecture and integration blueprints.",
    icon: FaDraftingCompass,
  },
  {
    step: "STEP 03",
    title: "Application, Data & AI Engineering",
    description:
      "Build custom applications, integrate data platforms, implement AI capabilities and automate workflows using appropriate technologies.",
    details: [
      "Develop custom healthcare apps with React, Next.js, and .NET Core.",
      "Modernize data warehouses into Microsoft Fabric, OneLake, and Power BI.",
      "Implement healthcare AI solutions with Azure OpenAI, Python, and RAG.",
      "Automate repetitive operational workflows using Power Apps and Power Automate.",
      "Connect enterprise data sources for unified operational visibility.",
    ],
    outcome:
      "Integrated healthcare applications, data pipelines, and intelligent automation built for your workflows.",
    icon: FaCogs,
  },
  {
    step: "STEP 04",
    title: "Quality Validation & Security Verification",
    description:
      "Validate application functionality, system integrations, performance and security requirements to ensure reliable implementation.",
    details: [
      "Execute functional, regression, and cross-device responsiveness testing.",
      "Verify data accuracy across ETL pipelines, dashboards, and APIs.",
      "Validate role-based access controls and Microsoft Entra ID authentication.",
      "Evaluate AI agent outputs, retrieval grounding, and escalation paths.",
      "Confirm system performance under realistic operational workloads.",
    ],
    outcome:
      "Verified, reliable healthcare technology solutions ready for controlled production deployment.",
    icon: FaShieldAlt,
  },
  {
    step: "STEP 05",
    title: "Deployment & Continuous Optimization",
    description:
      "Deploy the developed solutions, monitor performance and provide ongoing enhancements to support changing healthcare technology requirements.",
    details: [
      "Roll out applications, data platforms, and workflows into production.",
      "Monitor system health, pipeline reliability, and Power BI analytics.",
      "Enable internal teams with documentation and operational handoff.",
      "Iterate on features, AI capabilities, and automation as needs evolve.",
      "Provide ongoing offshore engineering and technical support.",
    ],
    outcome:
      "Scalable healthcare technology platforms continuously supported for long-term operational value.",
    icon: FaRocket,
  },
];

export default function HealthcareTechnologyPartnerProcess() {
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
                OUR APPROACH TO HEALTHCARE DIGITAL TRANSFORMATION
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                Our Approach to{" "}
                <span className="text-orange-500">Healthcare Digital Transformation</span>
              </h2>

              {/* Divider (neutral) */}
              <div className="w-14 h-px bg-white/30" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-gray-400`}>
                We follow a structured approach to understanding healthcare requirements, designing technology architectures and delivering scalable digital solutions. From application development and data modernization to AI integration and workflow automation, we focus on building technology that aligns with business objectives.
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
              {healthcareProcessSteps.map((item, index) => {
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
