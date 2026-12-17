"use client";

import {
  FaSearch,
  FaDraftingCompass,
  FaCode,
  FaShieldAlt,
  FaRocket,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const healthcareWebProcessSteps = [
  {
    step: "STEP 01",
    title: "Discovery & Requirement Analysis",
    description:
      "Understand your healthcare application objectives, intended users, business workflows, existing technology environment, features and integration requirements.",
    details: [
      "Identify user roles across patients, clinicians, and administrative teams.",
      "Map current workflows, scheduling bottlenecks, and portal requirements.",
      "Review existing systems, Microsoft 365 environments, and API availability.",
      "Define functional scope, priorities, and delivery milestones.",
    ],
    outcome:
      "A clear requirements specification and aligned scope for your healthcare web application.",
    icon: FaSearch,
  },
  {
    step: "STEP 02",
    title: "UI/UX Design & Architecture Planning",
    description:
      "Define application structure, user journeys, responsive interface requirements, technical architecture, backend requirements and database design.",
    details: [
      "Design accessible, responsive user journeys for desktop and mobile browsers.",
      "Plan frontend architecture using React, Next.js, or SharePoint SPFx.",
      "Define backend services with Node.js, Express.js, or .NET Core.",
      "Structure database schemas, role-based access, and authentication flows.",
    ],
    outcome:
      "An actionable UI/UX blueprint and scalable technical architecture ready for development.",
    icon: FaDraftingCompass,
  },
  {
    step: "STEP 03",
    title: "Web Application Development",
    description:
      "Develop custom frontend interfaces, backend services, application functionality, database interactions and required business workflows.",
    details: [
      "Build modular, responsive frontend components and patient/staff dashboards.",
      "Implement backend APIs, business logic, and MongoDB or enterprise data layers.",
      "Develop self-service scheduling, consultation, and document workflows.",
      "Configure role-based permissions and identity integration.",
    ],
    outcome:
      "A custom healthcare web application built cleanly around your operational workflows.",
    icon: FaCode,
  },
  {
    step: "STEP 04",
    title: "Integration & Quality Assurance",
    description:
      "Integrate relevant systems and APIs, validate application functionality, perform testing and review application performance, accessibility and security requirements.",
    details: [
      "Connect REST APIs, Microsoft Graph API, and calendar integrations.",
      "Execute functional, API, and automated regression testing.",
      "Validate Azure Active Directory, JWT authentication, and access permissions.",
      "Review cross-browser responsiveness, performance, and accessibility.",
    ],
    outcome:
      "Verified, reliable web application functionality and integrations ready for release.",
    icon: FaShieldAlt,
  },
  {
    step: "STEP 05",
    title: "Deployment & Continuous Improvement",
    description:
      "Deploy the developed application, support the agreed release process, monitor performance and provide enhancements as organizational requirements evolve.",
    details: [
      "Deploy to Microsoft Azure or your agreed cloud hosting environment.",
      "Support release verification, documentation, and team onboarding.",
      "Monitor application health, uptime, and integration reliability.",
      "Deliver iterative enhancements as healthcare workflows evolve.",
    ],
    outcome:
      "A production-ready healthcare web platform supported for long-term reliability and growth.",
    icon: FaRocket,
  },
];

export default function HealthcareWebApplicationProcess() {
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
                OUR HEALTHCARE WEB APPLICATION DEVELOPMENT APPROACH
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                Our Healthcare Web Application{" "}
                <span className="text-orange-500">Development Process</span>
              </h2>

              {/* Divider (neutral) */}
              <div className="w-14 h-px bg-white/30" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-gray-400`}>
                We follow a structured development approach to understand healthcare requirements, define application architecture, build responsive web experiences and integrate relevant systems. From discovery and planning to testing, deployment and ongoing improvements, we focus on delivering applications aligned with your organization&apos;s requirements.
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
              {healthcareWebProcessSteps.map((item, index) => {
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
