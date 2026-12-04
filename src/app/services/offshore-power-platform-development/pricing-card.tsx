"use client";

import {
  Clock,
  Users,
  Headset,
  CheckCircle2,
  ArrowRight,
  Workflow,
  ShieldCheck,
} from "lucide-react";

export default function HirePowerAppsPricing() {
  return (
    <section id="plan-pricing" className="relative py-14">
      <div className="mx-auto max-w-7xl px-6">
        {/* ================= HEADING ================= */}
        <div className="mx-auto max-w-5xl text-center mb-16">
          <h2 className="mb-6 text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Hire{" "}
            <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
              Microsoft Power Platform Developers
            </span>{" "}
            <br className="hidden lg:block" />
            for Business-Driven Digital Solutions
          </h2>
          <p className="text-lg md:text-[1.1rem] leading-relaxed text-gray-600 max-w-3xl mx-auto">
            Scale your Microsoft Power Platform development with experienced offshore developers and dedicated engineering teams. Softree delivers Power Apps development, Power Automate workflows, Power BI solutions, Power Pages portals, and Dataverse integration through flexible engagement models tailored to your project needs.
          </p>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          {/* ================= LEFT HIGHLIGHTS ================= */}
          <div className="h-full flex flex-col gap-5">
            {[
              { icon: Clock, title: "Flexible Engagement Models" },
              { icon: Users, title: "Certified Power Platform Experts" },
              { icon: Headset, title: "End-to-End Support & Governance" },
            ].map((item, i) => (
              <div
                key={i}
                className="
        group relative overflow-hidden
        flex flex-1 items-center gap-4
        rounded-2xl
        bg-gradient-to-br from-white via-white to-orange-50/50
        border border-gray-200
        p-6
        shadow-[0_4px_14px_rgba(0,0,0,0.05)]
        hover:shadow-[0_10px_28px_rgba(0,0,0,0.10)]
        hover:-translate-y-1
        transition-all duration-300
      "
              >
                <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-b-2xl bg-gradient-to-r from-black via-[#4c1c02] to-black opacity-80" />

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition group-hover:bg-orange-600 group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </div>

                <h3 className="text-sm font-medium tracking-tight text-gray-900">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>

          {/* ================= PRICING CARDS ================= */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:col-span-3">
            {[
              {
                title: "Hourly Consultation",
                features: [
                  "Pay for the Power Platform development or consulting hours you need.",
                  "Get support for troubleshooting, enhancements, integrations, and technical guidance.",
                  "Track working hours and project progress transparently.",
                ],
              },
              {
                title: "Dedicated Power Platform Developer",
                highlight: true,
                features: [
                  "Add a dedicated Power Platform developer to your existing engineering team.",
                  "Choose a monthly engagement with agreed responsibilities and delivery priorities.",
                  "Extend your capacity for ongoing app development, workflow automation, and platform improvements.",
                ],
              },
              {
                title: "Fixed-Scope Power Platform Development",
                features: [
                  "Define project scope, milestones, timelines, and deliverables upfront.",
                  "Agree on project pricing and delivery expectations before development begins.",
                  "Ideal for defined Power Apps, Power Automate, integration, and business application projects.",
                ],
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-3xl p-8 transition-all duration-300 ${plan.highlight
                  ? `
              bg-gradient-to-r from-black via-[#4c1c02] to-black
              text-white
              shadow-[0_18px_50px_rgba(249,115,22,0.4)]
              scale-[1.03]
            `
                  : `
              bg-white
              border border-gray-200
              shadow-sm
              hover:shadow-md
            `
                  }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1 text-[11px] font-semibold text-orange-700 shadow-md">
                    MOST POPULAR
                  </span>
                )}

                <h3
                  className={`mb-6 text-lg font-semibold ${plan.highlight ? "text-white" : "text-gray-900"
                    }`}
                >
                  {plan.title}
                </h3>

                <ul className="space-y-3">
                  {plan.features.map((f, idx) => (
                    <li
                      key={idx}
                      className={`flex gap-3 text-sm ${plan.highlight ? "text-white/90" : "text-gray-600"
                        }`}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${plan.highlight ? "text-white" : "text-orange-600"
                          }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ================= CTA ================= */}
        <div className="mt-14 text-center">
          <a
            href="/services/power-apps-developers"
            className="
              inline-flex items-center gap-3
              rounded-full
              bg-gradient-to-r from-orange-600 to-amber-500
              px-10 py-4
              text-sm font-semibold
              text-white
              shadow-md
              hover:shadow-lg
              hover:scale-105
              transition
            "
          >
            Explore Power Apps Developers
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
