"use client";

import { useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import { typography } from "@/lib/typography";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface HirePowerBIFAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

const HIRE_POWER_BI_FAQS: HirePowerBIFAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What skills should I look for when hiring a Power BI developer?",
    answer:
      "When hiring a Power BI developer, look for a combination of technical expertise in data visualization, data transformation, data modeling, and business intelligence reporting, including Power BI Desktop, Power BI Service, DAX, Power Query, SQL, and semantic modeling. At Softree Technology, our Power BI development capabilities cover interactive dashboard development, advanced DAX calculations, Power Query transformations, SQL integration, optimized data models, and Microsoft Fabric or Azure data services so your development resources align with your business objectives, data architecture, and project scope.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Can I hire dedicated Power BI developers for long-term projects?",
    answer:
      "Yes. Softree Technology offers dedicated Power BI development engagement for organizations with ongoing business intelligence requirements. Dedicated developers work alongside your internal team to support continuous dashboard development, reporting improvements, data integration, semantic modeling, and analytics initiatives—collaborating with your stakeholders and working according to agreed project priorities whether you are expanding your current BI team or building a new reporting environment.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "Can Power BI developers build customized dashboards for my business?",
    answer:
      "Yes. Power BI developers can build customized dashboards and reports tailored to your organization's business objectives, operational requirements, KPIs, and reporting needs. Softree helps develop executive dashboards, financial reports, sales analytics, operational dashboards, and HR analytics featuring interactive charts, KPI cards, slicers, drill-through functionality, calculated measures, and your existing data sources to make business data easier to explore and use for informed decision-making.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can I hire Power BI developers to integrate multiple data sources?",
    answer:
      "Yes. Power BI developers can connect and consolidate information from SQL Server, MySQL, Excel, SharePoint, REST APIs, cloud databases, and other business data sources to create centralized reporting environments. Softree supports data extraction, transformation, preparation, and modeling using Power Query and SQL, as well as configuring data connectivity, gateways, refresh schedules, and access requirements so users can analyze related data through consistent Power BI dashboards.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Do your Power BI developers have experience with DAX and Power Query?",
    answer:
      "Yes. Softree's Power BI development capabilities include both DAX and Power Query. Our developers build reusable DAX measures, calculated columns, time intelligence calculations, Power Query transformations, data preparation workflows, and optimized semantic models, and can also review existing calculations, troubleshoot reporting issues, and improve data transformation logic based on your data model and analytical requirements.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Can I hire Power BI developers for Microsoft Fabric projects?",
    answer:
      "Yes. Softree Technology supports Power BI development requirements involving Microsoft Fabric and its integrated data platform capabilities, including Microsoft Fabric Lakehouse, Warehouse, OneLake, Data Factory pipelines, Dataflows Gen2, and Power BI integration. We help build reporting solutions that consume data from Fabric environments and organize it into suitable Power BI semantic models for organizations modernizing their data architecture or consolidating multi-source analytics.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Can Power BI developers improve my existing dashboards?",
    answer:
      "Yes. Power BI developers can review and improve existing dashboards, reports, data models, and reporting workflows without rebuilding the entire solution. Softree enhances existing Power BI environments through DAX optimization, semantic model improvements, Power Query refinement, relationship restructuring, query tuning, visualization updates, and resolving scheduled refresh or report loading issues so you get more value from your current Power BI investment.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "What engagement models are available for hiring Power BI developers?",
    answer:
      "Softree Technology offers flexible Power BI development engagement options based on your project scope, duration, and preferred level of developer involvement, including Dedicated Power BI Developers for ongoing BI initiatives, Part-Time Power BI Developers for selected working hours, Project-Based Power BI Development for defined deliverables, a Dedicated Power BI Development Team for broader analytics initiatives, and On-Demand Power BI Development Support for targeted troubleshooting, DAX optimization, and dashboard improvements.",
  },
];

const FAQ_INK = "#0a0a1a";
const FAQ_INK_MUTED = "#2a3348";

const FAQ_CARD_THEMES = [
  {
    from: "#F3F0EE",
    via: "#e8eeff",
    to: "#cdd9ff",
    accent: "#1852FF",
    scrim: "from-white/55 via-white/30 to-[#1852FF]/10",
  },
  {
    from: "#F3F0EE",
    via: "#fdeee4",
    to: "#ffd9c8",
    accent: "#FF5812",
    scrim: "from-white/55 via-white/30 to-[#FF5812]/10",
  },
  {
    from: "#F3F0EE",
    via: "#dce6ff",
    to: "#b8c9ff",
    accent: "#1852FF",
    scrim: "from-white/55 via-white/30 to-[#1852FF]/10",
  },
  {
    from: "#F3F0EE",
    via: "#ffe8dc",
    to: "#ffc9ad",
    accent: "#FF5812",
    scrim: "from-white/55 via-white/30 to-[#FF5812]/10",
  },
  {
    from: "#F3F0EE",
    via: "#d0dcff",
    to: "#a8baff",
    accent: "#1852FF",
    scrim: "from-white/55 via-white/30 to-[#1852FF]/10",
  },
] as const;

export function HirePowerBIDevelopersFAQ() {
  const [activeLeft, setActiveLeft] = useState<number>(0);
  const [activeRight, setActiveRight] = useState<number>(1);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const faqsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 30%",
          toggleActions: "play none none none",
        },
      });

      tl.from(titleRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      tl.from(
        faqsRef.current,
        {
          y: 80,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.4"
      );
    },
    { scope: sectionRef }
  );

  const handleClick = (index: number) => {
    const isLeft = index % 2 === 0;
    if (isLeft) {
      setActiveLeft(activeLeft === index ? -1 : index);
    } else {
      setActiveRight(activeRight === index ? -1 : index);
    }
  };

  const renderFAQCard = (faq: HirePowerBIFAQItem, index: number) => {
    const isActive =
      index % 2 === 0 ? index === activeLeft : index === activeRight;
    const theme = FAQ_CARD_THEMES[index % FAQ_CARD_THEMES.length];

    return (
      <div
        key={faq.id}
        className={`group/card relative w-full overflow-hidden rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isActive
            ? "bg-white shadow-xl"
            : "bg-white/90 shadow-sm hover:shadow-md"
        }`}
        style={{
          borderColor: isActive ? `${theme.accent}40` : `${theme.accent}22`,
          boxShadow: isActive ? `0 12px 40px ${theme.accent}22` : undefined,
          order: index,
        }}
      >
        {!isActive && (
          <>
            <div
              className="absolute inset-0 transition-all duration-500 group-hover/card:opacity-90"
              style={{
                background: `linear-gradient(135deg, ${theme.from} 0%, ${theme.via} 50%, ${theme.to} 100%)`,
              }}
            />
            <div
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-10 transition-opacity duration-500 group-hover/card:opacity-20"
              style={{ backgroundColor: theme.accent }}
            />
            <div
              className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full opacity-5 transition-opacity duration-500 group-hover/card:opacity-15"
              style={{ backgroundColor: theme.accent }}
            />
            <div
              className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
              style={{
                boxShadow: `inset 0 0 0 1px ${theme.accent}28, 0 0 30px ${theme.accent}14`,
              }}
            />
          </>
        )}

        {isActive && (
          <div className="absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${theme.from} 0%, ${theme.via} 58%, ${theme.to} 100%)`,
              }}
            />
            <div className={`absolute inset-0 bg-gradient-to-b ${theme.scrim}`} />
            <div className="absolute inset-0 bg-white/20" />
          </div>
        )}

        <div className="relative flex flex-col justify-between p-5 md:p-6">
          <button
            type="button"
            aria-expanded={isActive}
            aria-controls={isActive ? `faq-answer-${faq.id}` : undefined}
            onClick={() => handleClick(index)}
            className="flex w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1852FF]/50 focus-visible:ring-offset-2"
          >
            <div className="flex w-full flex-shrink-0 items-center justify-between">
              <span
                className={`${typography.caption.meta} font-semibold uppercase tracking-wider transition-colors duration-500`}
                style={{
                  color: isActive ? `${FAQ_INK_MUTED}cc` : FAQ_INK_MUTED,
                }}
              >
                {faq.serial}
              </span>
              <div className="relative h-6 w-6 flex-shrink-0">
                <Plus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${
                    isActive
                      ? "scale-0 opacity-0 rotate-90"
                      : "scale-100 opacity-100 rotate-0"
                  }`}
                  style={{ color: theme.accent }}
                />
                <Minus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${
                    isActive
                      ? "scale-100 opacity-100 rotate-0"
                      : "scale-0 opacity-0 -rotate-90"
                  }`}
                  style={{ color: theme.accent }}
                />
              </div>
            </div>

            <div className="mt-auto flex flex-col transition-all duration-500">
              <div className="mb-2">
                <h3
                  className={`${typography.heading.h4} font-semibold leading-snug transition-colors duration-500 ${
                    isActive ? "text-base md:text-lg" : "text-sm lg:text-[13px]"
                  }`}
                  style={{ color: FAQ_INK }}
                >
                  {faq.question}
                </h3>
              </div>
            </div>
          </button>

          {isActive && (
            <div id={`faq-answer-${faq.id}`} className="mt-2">
              <div className="pt-2 md:pt-3">
                <h4
                  className={`${typography.caption.meta} mb-1.5 font-semibold uppercase tracking-wider`}
                  style={{ color: `${FAQ_INK_MUTED}99` }}
                >
                  Question Answer:
                </h4>
                <div
                  className="mb-3 h-px w-14"
                  style={{ backgroundColor: `${theme.accent}35` }}
                />
                <p
                  className={`${typography.body.sm} mb-4 leading-relaxed`}
                  style={{ color: `${FAQ_INK}d9` }}
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-zinc-50 via-white to-zinc-50 py-12 lg:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            dateModified: "2026-12-02",
            mainEntity: HIRE_POWER_BI_FAQS.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.answer,
              },
            })),
          }),
        }}
      />
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div ref={titleRef} className="mb-8 md:mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1852FF]/20 bg-[#1852FF]/8 px-4 py-2">
            <HelpCircle className="h-4 w-4 text-[#1852FF]" />
            <span className={`${typography.caption.default} text-[#1852FF]`}>
              ANSWERS TO COMMON HIRING QUESTIONS
            </span>
          </div>
          <h2 className={`${typography.heading.h2} text-[#0a0a1a]`}>
            Frequently Asked Questions About{" "}
            <span className="bg-gradient-to-r from-[#1852FF] to-[#FF5812] bg-clip-text text-transparent">
              Power BI Developer Services
            </span>
          </h2>
          <p className={`mt-4 max-w-3xl ${typography.description.sm} text-[#0a0a1a]/70`}>
            Explore answers to common questions about working with a Power BI developer or Power BI consultant, technical expertise, engagement models, Power BI dashboard development, data integration, and Microsoft Fabric projects.
          </p>
        </div>

        <div
          ref={faqsRef}
          className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:items-start lg:gap-3"
        >
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {HIRE_POWER_BI_FAQS.map((faq, index) =>
              index % 2 === 0 ? renderFAQCard(faq, index) : null
            )}
          </div>
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {HIRE_POWER_BI_FAQS.map((faq, index) =>
              index % 2 !== 0 ? renderFAQCard(faq, index) : null
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HirePowerBIDevelopersFAQ;
