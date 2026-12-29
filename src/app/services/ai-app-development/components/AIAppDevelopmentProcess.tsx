"use client";

import {
  FaSearch,
  FaDraftingCompass,
  FaPalette,
  FaCogs,
  FaCheckDouble,
  FaRocket,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const aiProcessSteps = [
  {
    step: "STAGE 01",
    title: "Discovery & Requirement Analysis",
    description:
      "Understand business objectives, application requirements, user workflows, available data sources, and the AI capabilities needed to solve the identified business problems.",
    details: [
      "Align business goals, target users, and functional scope for the AI application.",
      "Review existing workflows, enterprise systems, and available data sources.",
      "Identify high-value use cases for generative AI, LLMs, RAG, or AI agents.",
    ],
    outcome:
      "A clear product scope and prioritized AI application roadmap.",
    icon: FaSearch,
  },
  {
    step: "STAGE 02",
    title: "AI Feasibility & Architecture",
    description:
      "Evaluate suitable AI models, frameworks, integrations, data architecture, security requirements, infrastructure, and application scalability.",
    details: [
      "Assess suitable foundation models, orchestration frameworks, and hosting options.",
      "Define data pipelines, vector retrieval architecture, and API integration patterns.",
      "Plan security controls, access boundaries, and application scalability.",
    ],
    outcome:
      "A practical, scalable technical architecture tailored to your environment.",
    icon: FaDraftingCompass,
  },
  {
    step: "STAGE 03",
    title: "UX/UI & Application Design",
    description:
      "Design intuitive application interfaces and user experiences that integrate AI capabilities into practical business workflows.",
    details: [
      "Map user journeys across conversational, search, and workflow-driven interfaces.",
      "Design responsive screens for web, mobile, and enterprise portal experiences.",
      "Define clear feedback states, citations, and human-in-the-loop review flows.",
    ],
    outcome:
      "Intuitive, workflow-ready application designs built for user adoption.",
    icon: FaPalette,
  },
  {
    step: "STAGE 04",
    title: "AI Development & Integration",
    description:
      "Develop application components, integrate suitable AI models, implement RAG architectures where required, build AI agents, and connect enterprise systems.",
    details: [
      "Build frontend, backend, and API layers for custom AI applications.",
      "Integrate LLMs, RAG pipelines, prompt workflows, and AI agent orchestration.",
      "Connect enterprise data sources, business applications, and workflow platforms.",
    ],
    outcome:
      "A working AI application integrated with your systems and workflows.",
    icon: FaCogs,
  },
  {
    step: "STAGE 05",
    title: "Testing & AI Evaluation",
    description:
      "Validate application functionality, AI response quality, accuracy, performance, security, and reliability through structured testing and evaluation.",
    details: [
      "Test application features, integrations, and edge-case user workflows.",
      "Evaluate AI response relevance, grounding, accuracy, and latency.",
      "Verify access controls, error handling, and operational reliability.",
    ],
    outcome:
      "Validated application quality, dependable AI outputs, and production readiness.",
    icon: FaCheckDouble,
  },
  {
    step: "STAGE 06",
    title: "Deployment & Continuous Improvement",
    description:
      "Deploy AI applications, monitor application and model performance, optimize model usage, and improve functionality based on operational feedback.",
    details: [
      "Deploy applications to cloud or enterprise environments with monitoring in place.",
      "Track model usage, latency, response quality, and system health.",
      "Refine prompts, retrieval pipelines, and features from real user feedback.",
    ],
    outcome:
      "A reliable, continuously improving enterprise AI application.",
    icon: FaRocket,
  },
];

export default function AIAppDevelopmentProcess() {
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
                OUR DEVELOPMENT APPROACH
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                AI App Development Process
              </h2>

              {/* Divider */}
              <div className="w-14 h-px bg-white/40" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-orange-50/90`}>
                We follow a structured AI application development approach to ensure solutions align with business requirements, are technically feasible, and are designed for reliable enterprise adoption.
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
              {aiProcessSteps.map((item, index) => {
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
