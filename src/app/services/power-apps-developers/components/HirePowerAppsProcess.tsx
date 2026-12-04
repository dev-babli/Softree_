"use client";

import {
  FaClipboardList,
  FaUsers,
  FaComments,
  FaHandsHelping,
} from "react-icons/fa";

const processSteps = [
  {
    title: "Step 1 – Share Your Power Apps Requirements",
    description:
      "Tell us about your application requirements, business workflows, preferred Power Apps type (Canvas or Model-driven), Dataverse needs, integrations, required skills, and engagement preferences.",
    icon: FaClipboardList,
  },
  {
    title: "Step 2 – Developer Shortlisting",
    description:
      "We identify suitable Power Apps developers based on your project scope and technical expectations. Review developer profiles highlighting their experience with Power Apps, Power Automate, Dataverse, and Microsoft Power Platform.",
    icon: FaUsers,
  },
  {
    title: "Step 3 – Technical Evaluation & Discussion",
    description:
      "Interact with shortlisted developers to assess their technical knowledge, application development experience, problem-solving skills, and ability to work with your existing team.",
    icon: FaComments,
  },
  {
    title: "Step 4 – Developer Selection & Onboarding",
    description:
      "Select the developers who best match your requirements, finalize the engagement model, and onboard them to begin building, customizing, and supporting your Power Apps solutions.",
    icon: FaHandsHelping,
  },
];

export default function HirePowerAppsProcess() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 overflow-visible bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative w-full">
        <div className="relative rounded-[36px]">
          {/* 🔥 CONNECTED GLASS BACKGROUND (VISUAL ONLY) */}
          <div
            className="
              absolute inset-0
              rounded-[36px]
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
              rounded-[36px]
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
                className="
                  inline-flex items-center px-4 py-1.5 rounded-full
                  bg-white/5 border border-white/15
                  text-xs tracking-wide text-gray-300 leading-snug
                "
              >
                A SIMPLE AND TRANSPARENT PROCESS FROM REQUIREMENTS TO ONBOARDING
              </span>

              {/* Heading */}
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Partner with <span className="text-orange-500">Power Apps Developers</span> in Four Simple Steps
              </h2>

              {/* Divider (neutral) */}
              <div className="w-14 h-px bg-white/30" />

              {/* Description */}
              <p className="text-lg md:text-[1.1rem] leading-relaxed text-gray-400">
                Finding the right Power Apps developers starts with understanding your business requirements, application needs, and technical expectations. Softree follows a structured hiring process to help you identify skilled Power Platform developers, evaluate their expertise, and onboard the right resources for your project.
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
              {processSteps.map((step, index) => {
                const Icon = step.icon;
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
                    <div className="pt-1">
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed max-w-md">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
