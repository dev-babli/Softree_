"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FileText, AlertTriangle, Lightbulb } from "lucide-react";

import "swiper/css";

const caseStudies = [
  {
    title: "Intelligent QA Automation for Transportation Management Systems",
    category: "AI QA & Automation",
    summary:
      "Automated regression testing and release validation across complex transportation management workflows using AI-driven test generation.",
    challenge:
      "Manual QA cycles across multi-carrier TMS workflows slowed down releases and left edge-case regressions undetected.",
    solution:
      "Built an intelligent QA automation framework using LLM-assisted test authoring, self-healing selectors, and automated CI validation.",
    impact:
      "Achieved 70% faster QA cycles and a 99% defect detection rate across critical transportation workflows.",
    tech: ["Python", "AI Test Agents", "Playwright", "CI/CD", "LLMs"],
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/877bb895e6acc7c622b9eeaa6d8d218266ed7162-1536x1024.png?auto=format",
    href: "/case-studies/intelligent-qa-automation-transportation-management-systems",
  },
  {
    title: "AI Cold Chain Shipment Monitoring Agent",
    category: "Agentic AI & IoT",
    summary:
      "Real-time telemetry monitoring and proactive spoilage alerts for temperature-sensitive logistics using autonomous AI monitoring agents.",
    challenge:
      "Temperature excursions across cold-chain shipments were detected too late, causing avoidable cargo spoilage and compliance risks.",
    solution:
      "Deployed an event-driven AI monitoring agent ingesting live IoT sensor streams with anomaly detection and automated escalation workflows.",
    impact:
      "Enabled 24/7 real-time telemetry monitoring and reduced shipment spoilage risk by 45%.",
    tech: ["Python", "LangGraph", "AI Agents", "Streaming Telemetry", "Cloud AI"],
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/69f611d44619bc68125bb048e42001d0710314b9-1672x941.png?auto=format",
    href: "/case-studies/ai-cold-chain-shipment-monitoring-agent",
  },
  {
    title: "Operating Room Scheduling Optimization Agent",
    category: "Healthcare AI Agent",
    summary:
      "AI-assisted surgical block scheduling agent built to maximize operating room utilization and reduce patient wait times.",
    challenge:
      "Manual OR block allocation led to scheduling conflicts, underutilized surgical suites, and delayed patient procedures.",
    solution:
      "Engineered a constraint-aware AI scheduling agent integrating surgical duration forecasts, staff availability, and live room status.",
    impact:
      "Delivered 30% higher operating room utilization with zero scheduling conflicts.",
    tech: ["Python", "AI Agents", "Optimization", "Forecasting", "REST APIs"],
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/4336f30d7c53c3f88806ed65e750dd05f78c7779-1536x1024.png?auto=format",
    href: "/case-studies/operating-room-scheduling-optimization-agent",
  },
  {
    title: "Governed AI Data Intelligence Platform",
    category: "AI & Data Platform",
    summary:
      "Built a governed AI data intelligence platform combining unified lakehouse analytics, natural-language querying, and strict role-based access control.",
    challenge:
      "Teams lacked a secure way to run conversational AI queries over governed analytical datasets without risking data leakage.",
    solution:
      "Implemented a governed AI query layer with Unity Catalog permissions, semantic grounding, and auditable LLM response pipelines.",
    impact:
      "Delivered governed self-service AI insights with 100% RBAC compliance and faster decision cycles.",
    tech: ["Python", "RAG", "Unity Catalog", "Databricks", "Guardrails"],
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/b520d34302fc9be8aed988a4a73e72d82c7e421e-1672x941.png?auto=format",
    href: "/case-studies/governed-ai-data-intelligence-platform",
  },
];

export default function HireAIDeveloperCaseStudies() {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative py-12 sm:py-16 md:py-20 flex items-center bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-8 w-full">
        {/* HEADER */}
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 typo-caption uppercase">
            REAL-WORLD AI DEVELOPMENT EXPERIENCE
          </span>

          <h2 className="typo-heading-2 text-gray-900 mt-2">
            <span className="block">AI Engineering in Action:</span>
            <span className="block text-orange-600">
              Intelligent AI Systems Built
            </span>
            <span className="block text-orange-600">
              for Real-World Challenges
            </span>
          </h2>

          <p className="mt-2 max-w-4xl mx-auto typo-description text-gray-600">
            Explore how our offshore AI developers help businesses ship production LLM apps, RAG knowledge systems, predictive ML models, and autonomous AI agents.
          </p>
        </div>

        <div
          className="
            w-full
            h-auto min-h-[680px] md:h-[70vh] md:max-h-[680px]
            bg-gradient-to-r from-[#eef2f7] via-[#ffedd5] to-[#eef2f7]
            rounded-[32px]
            border border-slate-200
            shadow-xl
            overflow-hidden
          "
        >
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            loop
            observer={true}
            observeParents={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={900}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="h-full w-full overflow-hidden"
          >
            {caseStudies.map((item, index) => (
              <SwiperSlide key={index} className="h-full w-full">
                <div className="relative w-full h-full overflow-hidden rounded-[32px]">
                  <div className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-white/15" />

                  <div
                    className="
                      w-full
                      h-full
                      bg-gradient-to-r from-black via-[#4c1c02] to-black
                      p-6 sm:p-8 md:p-10
                      flex flex-col justify-center
                    "
                  >
                    {/* Header */}
                    <div className="text-center mb-6">
                      <h3 className="typo-heading-3 text-white">
                        {item.title} — Case Study
                      </h3>

                      <p className="mt-2 typo-body-sm text-slate-300 flex items-center justify-center gap-2">
                        📍 Client Country
                        <span className="font-medium text-white">
                          United States 🇺🇸
                        </span>
                      </p>
                    </div>

                    {/* Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                      {/* Image */}
                      <div className="flex justify-center w-full min-w-0 max-w-sm mx-auto lg:max-w-none">
                        <div className="w-full aspect-video overflow-hidden rounded-xl shadow-md ring-1 ring-white/10 shrink-0 bg-black/40">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>

                      {/* Text */}
                      <div className="space-y-5 min-w-0 w-full">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-orange-400" />
                            <h4 className="typo-caption-meta text-orange-400 uppercase">
                              Summary
                            </h4>
                          </div>
                          <p className="typo-body-sm text-slate-300 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-rose-400" />
                            <h4 className="typo-caption-meta text-rose-400 uppercase">
                              Problem
                            </h4>
                          </div>
                          <p className="typo-body-sm text-slate-300 leading-relaxed">
                            {item.challenge}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-cyan-400" />
                            <h4 className="typo-caption-meta text-cyan-400 uppercase">
                              Solution
                            </h4>
                          </div>
                          <p className="typo-body-sm text-slate-300 leading-relaxed">
                            {item.solution}
                          </p>
                        </div>

                        {/* IMPACT BOX */}
                        <div
                          className="
                            relative
                            rounded-xl
                            px-5 py-4
                            flex flex-col gap-4
                            xl:flex-row xl:items-center xl:justify-between
                            bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500
                            text-white
                            shadow-lg
                            overflow-hidden
                            w-full
                          "
                        >
                          <div className="relative z-10 space-y-0.5 flex-1 min-w-0 pr-3">
                            <p className="typo-caption-meta text-white/70 truncate uppercase">
                              Impact
                            </p>
                            <p className="typo-body-sm font-semibold break-words">
                              {item.impact}
                            </p>
                          </div>

                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                              relative z-10
                              inline-flex items-center justify-center
                              px-4 py-2
                              typo-button-sm uppercase
                              rounded-full
                              bg-white text-orange-700
                              hover:scale-105
                              transition-all duration-300
                              whitespace-nowrap
                              flex-shrink-0
                            "
                          >
                            View Case Study →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 shadow-md">
            <div className="flex items-center gap-5">
              {caseStudies.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                  className={`text-xs font-medium tracking-widest transition ${
                    activeIndex === i
                      ? "text-orange-600 scale-125"
                      : "text-gray-400 hover:text-gray-700"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
            </div>

            <div className="w-36 h-[3px] bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-600 to-amber-500 transition-all duration-500"
                style={{
                  width: `${((activeIndex + 1) / caseStudies.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
