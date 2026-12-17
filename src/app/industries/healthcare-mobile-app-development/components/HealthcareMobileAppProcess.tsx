"use client";

import {
  FaSearch,
  FaDraftingCompass,
  FaMobileAlt,
  FaShieldAlt,
  FaRocket,
} from "react-icons/fa";
import { typography } from "@/lib/typography";

const healthcareMobileProcessSteps = [
  {
    step: "STEP 01",
    title: "Discovery & Requirement Analysis",
    description:
      "Understand your healthcare application objectives, intended users, business workflows, existing technology environment and required mobile capabilities.",
    details: [
      "Identify target user groups across patients, clinicians, and operational teams.",
      "Map appointment, consultation, and administrative workflow requirements.",
      "Review existing backend systems, databases, and approved integration endpoints.",
      "Evaluate platform targets across iOS, Android, or cross-platform frameworks.",
      "Align project scope, milestones, and delivery priorities.",
    ],
    outcome:
      "A clear functional specification and mobile application roadmap aligned with your healthcare objectives.",
    icon: FaSearch,
  },
  {
    step: "STEP 02",
    title: "UX Design & Architecture Planning",
    description:
      "Define application structure, user journeys, interface requirements, technical architecture, backend requirements and integration approach.",
    details: [
      "Design intuitive mobile user journeys for accessibility and ease of navigation.",
      "Define mobile client architecture using React Native, Flutter, or native stacks.",
      "Architect backend APIs with .NET Core or Node.js on Microsoft Azure.",
      "Plan authentication, role-based access, and secure data exchange patterns.",
      "Establish API contracts for approved enterprise system integrations.",
    ],
    outcome:
      "Approved UX wireframes, mobile architecture blueprints, and integration specifications.",
    icon: FaDraftingCompass,
  },
  {
    step: "STEP 03",
    title: "Mobile Application Development",
    description:
      "Build custom healthcare mobile application functionality for the agreed platforms, including user interfaces, backend services and relevant business workflows.",
    details: [
      "Develop responsive mobile interfaces for iOS and Android experiences.",
      "Implement appointment management, notifications, and digital consultation flows.",
      "Build scalable backend services, business logic, and REST APIs.",
      "Configure role-based user access and identity management.",
      "Deliver iterative builds for stakeholder review and feedback.",
    ],
    outcome:
      "Functional healthcare mobile application builds with connected backend services and workflows.",
    icon: FaMobileAlt,
  },
  {
    step: "STEP 04",
    title: "Integration & Quality Assurance",
    description:
      "Integrate approved systems and APIs, validate application functionality, test user experiences and review performance and security requirements.",
    details: [
      "Connect mobile clients with approved enterprise APIs and cloud services.",
      "Execute functional, regression, and multi-device responsiveness testing.",
      "Validate authentication, authorization, and secure API data transmission.",
      "Verify performance, offline/network handling, and usability across screen sizes.",
      "Confirm readiness against agreed acceptance criteria.",
    ],
    outcome:
      "Tested, integrated healthcare mobile application verified for reliability and security.",
    icon: FaShieldAlt,
  },
  {
    step: "STEP 05",
    title: "Deployment & Continuous Improvement",
    description:
      "Prepare the application for deployment, support the agreed release process, monitor application performance and address ongoing enhancement requirements.",
    details: [
      "Prepare release builds and support deployment to agreed distribution channels.",
      "Monitor backend API health, app stability, and operational analytics.",
      "Provide technical documentation and handoff for internal teams.",
      "Iterate on mobile features and workflow enhancements as needs evolve.",
      "Deliver ongoing maintenance, OS updates, and engineering support.",
    ],
    outcome:
      "A production-ready healthcare mobile application supported for ongoing reliability and growth.",
    icon: FaRocket,
  },
];

export default function HealthcareMobileAppProcess() {
  return (
    <section className="relative py-12 md:py-16 bg-transparent overflow-visible">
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
                OUR MOBILE APPLICATION DEVELOPMENT APPROACH
              </span>

              {/* Heading */}
              <h2 className={`${typography.heading.h2} text-white leading-tight`}>
                Our Healthcare{" "}
                <span className="text-orange-500">Mobile App Development Process</span>
              </h2>

              {/* Divider (neutral) */}
              <div className="w-14 h-px bg-white/30" />

              {/* Description */}
              <p className={`${typography.description.default} leading-relaxed text-gray-400`}>
                We follow a structured development approach to understand healthcare requirements, plan application architecture, build intuitive mobile experiences and integrate relevant systems. From initial discovery to deployment and ongoing improvement, we focus on delivering applications aligned with organizational needs.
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
              {healthcareMobileProcessSteps.map((item, index) => {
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
