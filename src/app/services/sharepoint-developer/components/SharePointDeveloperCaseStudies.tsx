"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FileText, AlertTriangle, Lightbulb } from "lucide-react";
import { typography } from "@/lib/typography";

import "swiper/css";
import "swiper/css/pagination";

const caseStudies = [
  {
    title: "LabTrack Pro Pathology Reports",
    category: "SharePoint",
    summary:
      "A SharePoint Online pathology reporting platform ensuring regulatory standards compliance and secure, automated PDF diagnostics dispatch.",
    challenge:
      "Medical lab reporting suffered from manual processing lag and compliance risks due to decentralized diagnostic record storage.",
    solution:
      "Built a custom SPFx dashboard integrated with Power Automate and secure SharePoint document library indexing.",
    impact:
      "Reduced report generation time by 80% and achieved 100% HIPAA compliance audits.",
    tech: ["SharePoint Online", "SPFx", "Power Automate", "Office 365 Groups"],
    image: "/images/case-study/sharepoint/pdf.webp",
    href: "https://www.softreetechnology.com/case-studies/labtrack-pro-pathology-report-management",
  },
  {
    title: "SharePoint Asset Tracker",
    category: "SharePoint",
    summary:
      "100% asset traceability platform built for enterprise retail inventory control and checkout tracking.",
    challenge:
      "Retail stock counts and store floor IT gear checkouts were untracked, causing inventory losses and accounting conflicts.",
    solution:
      "Developed a real-time barcode-scanning responsive SPFx interface and integrated Power Automate stock level alerts.",
    impact:
      "Eliminated retail inventory leakages, saving thousands in annual hardware replacement costs.",
    tech: ["SharePoint Online", "SPFx", "Power Automate", "Barcode Scanner"],
    image: "/images/case-study/sharepoint/contact.webp",
    href: "https://www.softreetechnology.com/case-studies/sharepoint-asset-tracker-app",
  },
  {
    title: "SharePoint Site Pages to PDF",
    category: "SharePoint",
    summary:
      "Automated high-fidelity PDF generation from SharePoint Site Pages for regulatory compliance and document archival.",
    challenge:
      "Standard browser print actions generated misaligned headers, broken page layouts, and missed crucial metadata.",
    solution:
      "Designed a custom SPFx solution to render pixel-perfect PDF documents preserving typography, branding, and layouts.",
    impact:
      "Reduced manual layout adjustments by 95% and automated PDF compilation workflows for auditing.",
    tech: ["SPFx", "PDF Engine", "SharePoint API", "TypeScript"],
    image: "/images/case-study/sharepoint/pdf.webp",
    href: "https://www.softreetechnology.com/case-studies/sharepoint-site-pages-to-pdf",
  },
  {
    title: "SharePoint & SPFx Automation Testing",
    category: "SharePoint",
    summary:
      "Automated validation framework for SPFx components to secure continuous delivery pipelines.",
    challenge:
      "Manual QA checks on dynamic custom web parts delayed code releases and risked visual regression on live portals.",
    solution:
      "Designed a comprehensive unit, integration, and UI testing framework using Jest and Playwright.",
    impact:
      "Accelerated release cycles by 70% and captured 99% of regression bugs before staging deployment.",
    tech: ["SPFx", "Jest", "Playwright", "CI/CD Pipeline"],
    image: "/images/case-study/sharepoint/sp.webp",
    href: "https://www.softreetechnology.com/case-studies/sharepoint-spfx-automation-testing-quality-assurance",
  },
  {
    title: "CareSync 360 Multilingual Patient Portal",
    category: "SharePoint",
    summary:
      "Built a secure multilingual appointment management and customer support system inside SharePoint Online.",
    challenge:
      "Managing patient scheduling across different language barriers created high administrative burden and scheduling errors.",
    solution:
      "Created a multilingual patient portal inside SharePoint using React SPFx web parts and Azure Cognitive Services.",
    impact:
      "Handled over 50k monthly patient requests, improving patient onboarding speed by 60%.",
    tech: ["SharePoint Online", "SPFx", "React", "Azure AI Translation"],
    image: "/images/case-study/sharepoint/claim.webp",
    href: "https://www.softreetechnology.com/case-studies/multilingual-patient-appointment-portal",
  },
];

export default function SharePointDeveloperCaseStudies() {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative py-12 lg:py-16 bg-transparent">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-8 w-full">
        {/* ================= HEADER ================= */}
        <div className="text-center">
          <span className={`${typography.caption.default} inline-block px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 uppercase`}>
            REAL-WORLD SHAREPOINT DEVELOPMENT EXPERIENCE
          </span>

          <h2 className={`${typography.heading.h2} mt-3 text-gray-900`}>
            Explore SharePoint Development Solutions Built for{" "}
            <span className="text-orange-600">Real Business Challenges</span>
          </h2>

          <p className={`${typography.description.default} mt-2 max-w-4xl mx-auto text-gray-600`}>
            Discover how SharePoint development helps businesses improve collaboration, modernize workplace applications, and streamline business operations. Explore practical examples of custom SharePoint applications, Microsoft 365 integrations, document management solutions, and workflow automation.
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
                {/* FULL WIDTH CARD */}
                <div className="relative w-full h-full overflow-hidden rounded-[32px]">
                  {/* Border */}
                  <div className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-white/15" />

                  {/* CARD BODY */}
                  <div
                    className="
                          w-full
                          h-full
                          bg-gradient-to-r from-black via-[#4c1c02] to-black
                          p-10
                          flex flex-col justify-center
                        "
                  >
                    {/* Header */}
                    <div className="text-center mb-6">
                      <h3 className={`${typography.heading.h3} font-semibold text-white`}>
                        {item.title} — Case Study
                      </h3>

                      <p className={`mt-2 ${typography.body.sm} text-slate-300 flex items-center justify-center gap-2`}>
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
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>

                      {/* Text */}
                      <div className="space-y-5 min-w-0 w-full">
                        {/* SUMMARY */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-orange-400" />
                            <h4 className={`${typography.caption.meta} font-semibold tracking-wide text-orange-400 uppercase`}>
                              Summary
                            </h4>
                          </div>
                          <p className={`${typography.body.sm} text-slate-300 leading-relaxed`}>
                            {item.summary}
                          </p>
                        </div>

                        {/* PROBLEM */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-rose-400" />
                            <h4 className={`${typography.caption.meta} font-semibold tracking-wide text-rose-400 uppercase`}>
                              Problem
                            </h4>
                          </div>
                          <p className={`${typography.body.sm} text-slate-300 leading-relaxed`}>
                            {item.challenge}
                          </p>
                        </div>

                        {/* SOLUTION */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-cyan-400" />
                            <h4 className={`${typography.caption.meta} font-semibold tracking-wide text-cyan-400 uppercase`}>
                              Solution
                            </h4>
                          </div>
                          <p className={`${typography.body.sm} text-slate-300 leading-relaxed`}>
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
                            <p className="text-xs uppercase tracking-wider text-white/70 truncate">
                              Impact
                            </p>
                            <p className="text-sm font-semibold leading-snug break-words">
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
                text-xs font-semibold uppercase tracking-wide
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
        {/* ================= PAGINATION (clean spacing) ================= */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 shadow-md">
            <div className="flex items-center gap-5">
              {caseStudies.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                  className={`text-xs font-medium tracking-widest transition
                ${
                  activeIndex === i
                    ? "text-orange-600 scale-125"
                    : "text-gray-400 hover:text-gray-700"
                }
              `}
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
