"use client";

import {
  FaSearch,
  FaUserCheck,
  FaDraftingCompass,
  FaRocket,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const developmentProcessSteps = [
  {
    step: "STEP 01",
    title: "Understand Your Requirements",
    description:
      "Understand the business objectives, existing SharePoint environment, required technologies, functionality, integrations, and project scope.",
    details: [
      "Business objectives and operational goals.",
      "Existing SharePoint Online or Server environment.",
      "Required SPFx, React, TypeScript, and API capabilities.",
      "Document library, intranet, and workflow automation scope.",
      "Microsoft 365 and third-party integration needs.",
    ],
    outcome:
      "A clear understanding of your SharePoint development scope and technical priorities.",
    icon: FaSearch,
  },
  {
    step: "STEP 02",
    title: "Identify the Right Technical Expertise",
    description:
      "Identify the relevant SharePoint development capabilities needed for the project, including SPFx, React, TypeScript, Power Platform, and Microsoft 365 integrations.",
    details: [
      "Match SharePoint Developer, Architect, and Engineer skills.",
      "Confirm SPFx, PnP JS, and Fluent UI proficiency.",
      "Align Power Automate and Power Apps expertise.",
      "Verify SharePoint REST API and Microsoft Graph experience.",
      "Select the right resource or team structure.",
    ],
    outcome:
      "The right SharePoint technical specialists aligned with your project requirements.",
    icon: FaUserCheck,
  },
  {
    step: "STEP 03",
    title: "Plan the Development Approach",
    description:
      "Define the implementation approach, application architecture, development activities, integration requirements, and project deliverables.",
    details: [
      "Define SharePoint application and site architecture.",
      "Plan SPFx components, lists, and data models.",
      "Map Power Automate workflows and API connectors.",
      "Establish milestone deliverables and QA checkpoints.",
      "Align communication cadence and repository setup.",
    ],
    outcome:
      "An actionable SharePoint implementation plan with clear milestones and technical governance.",
    icon: FaDraftingCompass,
  },
  {
    step: "STEP 04",
    title: "Begin Development & Collaboration",
    description:
      "Start implementation, collaborate with stakeholders, validate functionality, and support the ongoing development requirements.",
    details: [
      "Build custom SPFx web parts, extensions, and workflows.",
      "Collaborate directly with your internal stakeholders.",
      "Validate functionality, responsiveness, and permissions.",
      "Deploy packages to the SharePoint App Catalog.",
      "Support ongoing enhancements and platform maintenance.",
    ],
    outcome:
      "Production-ready SharePoint solutions delivered and supported for long-term reliability.",
    icon: FaRocket,
  },
];

export default function SharePointDeveloperProcess() {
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
                A STRUCTURED APPROACH TO SHAREPOINT DEVELOPMENT
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                Our Process for Delivering{" "}
                <span className="text-orange-500">SharePoint Development Solutions</span>
              </h2>

              {/* Divider (neutral) */}
              <div className="w-14 h-px bg-white/30" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-gray-400`}>
                From understanding business requirements to implementation and ongoing support, our development process focuses on delivering SharePoint solutions that align with your Microsoft 365 environment, technical requirements, and business objectives.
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
              {developmentProcessSteps.map((item, index) => {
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
