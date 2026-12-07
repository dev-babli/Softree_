"use client";

import {
  FaSearch,
  FaUserCheck,
  FaComments,
  FaRocket,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const hiringProcessSteps = [
  {
    step: "STEP 01",
    title: "Share Your Requirements",
    description:
      "Start by sharing your business intelligence requirements with our team. Explain your project objectives, existing reporting environment, data sources, dashboard requirements, technical expectations, and preferred engagement model.",
    details: [
      "Project scope and business objectives.",
      "Power BI dashboard and reporting requirements.",
      "Required technical skills and experience.",
      "Data sources and integration requirements.",
      "Preferred engagement model and resource requirements.",
    ],
    outcome:
      "A clear understanding of your Power BI development requirements and the technical expertise needed.",
    icon: FaSearch,
  },
  {
    step: "STEP 02",
    title: "Developer Shortlisting",
    description:
      "Based on your requirements, we identify suitable Power BI developers with relevant technical skills and project experience. We share appropriate developer profiles for your evaluation and help align the shortlisted resources with your business intelligence objectives.",
    details: [
      "Review relevant Power BI technical expertise.",
      "Identify experience with DAX and Power Query.",
      "Assess data modeling and SQL capabilities.",
      "Consider Microsoft Fabric integration requirements.",
      "Share suitable developer profiles for evaluation.",
    ],
    outcome:
      "A shortlist of potential Power BI developers aligned with your technical and project requirements.",
    icon: FaUserCheck,
  },
  {
    step: "STEP 03",
    title: "Technical Discussion & Evaluation",
    description:
      "Evaluate shortlisted developers through technical discussions and interviews. Review their understanding of Power BI development, dashboard design, DAX calculations, data transformations, data modeling, SQL integration, and reporting requirements before making your selection.",
    details: [
      "Discuss Power BI Desktop and Power BI Service.",
      "Evaluate DAX and Power Query knowledge.",
      "Review data modeling and dashboard development experience.",
      "Discuss SQL and data integration capabilities.",
      "Assess communication and project collaboration requirements.",
    ],
    outcome:
      "An informed selection based on relevant technical capabilities and project expectations.",
    icon: FaComments,
  },
  {
    step: "STEP 04",
    title: "Developer Onboarding & Project Kickoff",
    description:
      "Finalize your selected Power BI developers, confirm the engagement model, align on project responsibilities, and establish the working arrangements. Begin your business intelligence development activities with clearly defined objectives and communication expectations.",
    details: [
      "Confirm selected developer resources.",
      "Finalize engagement scope and working arrangements.",
      "Align on responsibilities and deliverables.",
      "Establish communication and collaboration processes.",
      "Begin Power BI development activities.",
    ],
    outcome:
      "Your selected Power BI developers are aligned with the project requirements and ready to begin the agreed engagement.",
    icon: FaRocket,
  },
];

export default function HirePowerBIDevelopersHiringProcess() {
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
                A SIMPLE AND TRANSPARENT PROCESS FROM REQUIREMENTS TO ONBOARDING
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                Work with a Power BI Developer in{" "}
                <span className="text-orange-500">Four Simple Steps</span>
              </h2>

              {/* Divider (neutral) */}
              <div className="w-14 h-px bg-white/30" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-gray-400`}>
                Finding the right Power BI developer starts with understanding your data, reporting requirements, and technical expectations. Our structured hiring process helps you identify suitable developers, evaluate their technical capabilities, and get started with your business intelligence project through a clear and organized selection process.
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
              {hiringProcessSteps.map((item, index) => {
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
