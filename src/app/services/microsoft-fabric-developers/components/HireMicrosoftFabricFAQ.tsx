"use client";

import { useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

export const microsoftFabricFAQs: FAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What skills should I look for when hiring a Microsoft Fabric developer?",
    answer:
      "Look for experience with Microsoft Fabric, including OneLake, Lakehouse, Fabric Warehouse, Data Factory, Dataflows Gen2, Apache Spark, PySpark, SQL, and data pipelines. Depending on your project, knowledge of Power BI, semantic modeling, Azure data services, and data migration can also be valuable.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Can I hire dedicated Microsoft Fabric developers for long-term projects?",
    answer:
      "Yes. You can hire dedicated Microsoft Fabric developers for long-term data engineering and analytics initiatives. They can work alongside your internal team to build Lakehouse solutions, develop data pipelines, manage data warehouses, integrate analytics platforms, and provide ongoing platform support.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "Can Microsoft Fabric developers build custom Lakehouse and Data Warehouse solutions?",
    answer:
      "Yes. Microsoft Fabric developers can design and implement customized Lakehouse and Data Warehouse solutions based on your data architecture and business requirements. This includes OneLake storage, Delta Lake, medallion architecture, dimensional modeling, SQL-based warehousing, and scalable data management.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can Microsoft Fabric developers integrate data from multiple sources?",
    answer:
      "Yes. Microsoft Fabric developers can integrate data from SQL Server, Azure SQL, Azure Data Lake, SharePoint, APIs, cloud platforms, and other business applications. Using Data Factory pipelines, Dataflows Gen2, and other integration capabilities, they can consolidate and transform data for centralized analytics.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Do your Microsoft Fabric developers have experience with PySpark and data pipelines?",
    answer:
      "Our Microsoft Fabric development capabilities include Apache Spark, PySpark, Spark SQL, Fabric notebooks, Data Factory pipelines, and Dataflows Gen2. Developers can build data transformation workflows, automate data processing, orchestrate pipelines, and support large-scale data engineering requirements.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Can I hire Microsoft Fabric developers for data migration projects?",
    answer:
      "Yes. Microsoft Fabric developers can support migration from legacy data warehouses, ETL platforms, and existing analytics environments to Microsoft Fabric. Migration activities can include data assessment, architecture planning, pipeline modernization, Lakehouse implementation, data validation, and Power BI integration.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "What engagement models are available for hiring Microsoft Fabric developers?",
    answer:
      "You can choose from dedicated Microsoft Fabric developers, project-based development, team augmentation, offshore development, and consulting support. The right engagement model depends on your data engineering requirements, project scope, timeline, and preferred level of collaboration.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How quickly can I hire and onboard a Microsoft Fabric developer?",
    answer:
      "The hiring timeline depends on your required technical skills, experience level, project scope, and developer availability. After understanding your requirements, suitable Microsoft Fabric developer profiles can be shortlisted for review and technical discussions. Once you select the right developer and finalize the engagement details, onboarding can begin.",
  },
];

/** Brand palette: cream `#F3F0EE`, blue `#1852FF`, orange `#FF5812`, ink `#0a0a1a` */
const FAQ_INK = "#0a0a1a";
const FAQ_INK_MUTED = "#2a3348";

/** Same palette, alternating blue / orange at different shades */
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

export default function HireMicrosoftFabricFAQ({ faqs = microsoftFabricFAQs }: { faqs?: FAQItem[] }) {
  const [activeLeft, setActiveLeft] = useState<number>(faqs.length > 0 ? 0 : -1);
  const [activeRight, setActiveRight] = useState<number>(faqs.length > 1 ? 1 : -1);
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
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        force3D: true,
      });

      tl.from(
        faqsRef.current,
        {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          force3D: true,
        },
        "-=0.3"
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

  const renderFAQCard = (faq: FAQItem, index: number) => {
    const isActive = index % 2 === 0 ? index === activeLeft : index === activeRight;
    const theme = FAQ_CARD_THEMES[index % FAQ_CARD_THEMES.length];

    return (
      <div
        key={faq.id}
        className={`group/card relative overflow-hidden rounded-2xl border transition-[box-shadow,border-color] duration-300 w-full ${isActive ? "bg-white shadow-xl" : "bg-white/90 shadow-sm hover:shadow-md"
          }`}
        style={{
          borderColor: isActive ? `${theme.accent}40` : `${theme.accent}22`,
          boxShadow: isActive ? `0 12px 40px ${theme.accent}22` : undefined,
          order: index,
        }}
      >
        {/* Grainient Background for Inactive Cards */}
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

        {/* Static Background for Active Card */}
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

        {/* Content */}
        <div className="relative flex h-full flex-col p-5 md:p-6 justify-between">
          <button
            type="button"
            aria-expanded={isActive}
            aria-controls={isActive ? `faq-answer-${faq.id}` : undefined}
            onClick={() => handleClick(index)}
            className="flex w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1852FF]/50 focus-visible:ring-offset-2"
          >
            {/* Top Row: always visible */}
            <div className="flex items-center justify-between w-full flex-shrink-0">
              <span
                className="typo-caption transition-colors duration-500"
                style={{ color: isActive ? `${FAQ_INK_MUTED}cc` : FAQ_INK_MUTED }}
              >
                {faq.serial}
              </span>
              <div className="relative h-6 w-6 flex-shrink-0">
                <Plus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${isActive ? "scale-0 opacity-0 rotate-90" : "scale-100 opacity-100 rotate-0"
                    }`}
                  style={{ color: theme.accent }}
                />
                <Minus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${isActive ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 -rotate-90"
                    }`}
                  style={{ color: theme.accent }}
                />
              </div>
            </div>

            {/* Bottom Content / Middle content */}
            <div className="mt-auto flex flex-col transition-all duration-500">
              <div className="mb-2">
                <h3
                  className="typo-heading-4 transition-colors duration-500"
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
                <h4 className="mb-1.5 typo-caption" style={{ color: `${FAQ_INK_MUTED}99` }}>
                  Question Answer:
                </h4>
                <div className="mb-3 h-px w-14" style={{ backgroundColor: `${theme.accent}35` }} />
                <p className="mb-4 typo-body-sm" style={{ color: `${FAQ_INK}d9` }}>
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
    <section ref={sectionRef} className="relative w-full bg-white py-12 sm:py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            dateModified: "2026-09-25",
            mainEntity: faqs.map((f) => ({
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
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12 w-full">
        {/* Section Title */}
        <div ref={titleRef} className="mb-8 md:mb-10 transform-gpu will-change-transform">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1852FF]/20 bg-[#1852FF]/8 px-4 py-2">
            <HelpCircle className="h-4 w-4 text-[#1852FF]" />
            <span className="text-xs md:text-sm font-medium uppercase tracking-wide text-[#1852FF]">
              ANSWERS TO COMMON HIRING QUESTIONS
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#0a0a1a] leading-tight">
            Frequently Asked Questions About{" "}
            <span className="bg-gradient-to-r from-[#1852FF] to-[#FF5812] bg-clip-text text-transparent">
              Microsoft Fabric Developers
            </span>
          </h2>
          <p className="mt-4 max-w-3xl text-base md:text-lg leading-relaxed text-[#2a3348]">
            Find answers to common questions about hiring  Microsoft Fabric developers, technical expertise, development capabilities, engagement models, and  Microsoft Fabric solutions.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div
          ref={faqsRef}
          className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:items-start transform-gpu will-change-transform"
        >
          {/* Left Column (even indices) */}
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {faqs.map((faq, index) => (index % 2 === 0 ? renderFAQCard(faq, index) : null))}
          </div>
          {/* Right Column (odd indices) */}
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {faqs.map((faq, index) => (index % 2 !== 0 ? renderFAQCard(faq, index) : null))}
          </div>
        </div>
      </div>
    </section>
  );
}
