"use client";

import {
  FaClipboardList,
  FaUsers,
  FaComments,
  FaHandsHelping,
} from "react-icons/fa";

const processSteps = [
  {
    title: "Step 1 – Share Your Full Stack Requirements",
    description:
      "Tell us about your product roadmap, frontend and backend stack, API integrations, timeline, and preferred offshore engagement model.",
    icon: FaClipboardList,
  },
  {
    title: "Step 2 – Developer Shortlisting",
    description:
      "We shortlist vetted full stack developers matched to your stack and domain. Review profiles highlighting hands-on work with React, Next.js, Node.js, Python, and cloud platforms.",
    icon: FaUsers,
  },
  {
    title: "Step 3 – Technical Evaluation & Discussion",
    description:
      "Interview shortlisted developers directly to evaluate their system design, frontend craft, backend API skills, and communication fit.",
    icon: FaComments,
  },
  {
    title: "Step 4 – Developer Selection & Onboarding",
    description:
      "Select the developers who best fit your squad, finalize the engagement model, and onboard them immediately into your sprints and Git workflows.",
    icon: FaHandsHelping,
  },
];

export default function HireFullStackProcess() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 overflow-visible bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative w-full">
        <div className="relative rounded-[36px]">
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
              gap-12 lg:gap-24
              px-6 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-20
              bg-gradient-to-r from-black via-[#4c1c02] to-black
              backdrop-blur-2xl
              border border-white/10
              rounded-[36px]
            "
          >
            {/* LEFT – STICKY */}
            <div className="lg:sticky lg:top-32 self-start">
              <div className="max-w-xl space-y-6">
                <span
                  className="
                    inline-flex items-center px-4 py-1.5 rounded-full
                    bg-white/5 border border-white/15
                    text-xs tracking-wide text-gray-300 leading-snug
                  "
                >
                  A SIMPLE AND TRANSPARENT PROCESS FROM REQUIREMENTS TO ONBOARDING
                </span>

                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  Hire <span className="text-orange-500">Offshore Full Stack Developers</span> in Four Simple Steps
                </h2>

                <div className="w-14 h-px bg-white/30" />

                <p className="text-lg md:text-[1.1rem] leading-relaxed text-gray-400">
                  Finding the right full stack developers starts with understanding your architecture, sprint goals, and team culture. Softree follows a transparent hiring process to help you evaluate talent and onboard engineers fast.
                </p>
              </div>
            </div>

            {/* RIGHT – TIMELINE */}
            <div className="relative">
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
