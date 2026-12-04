"use client";

import { useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import { typography } from "@/lib/typography";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface SharePointDeveloperFAQItem {
  id: number;
  serial: string;
  question: string;
  answer: string;
}

const SHAREPOINT_DEVELOPER_FAQS: SharePointDeveloperFAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What does a SharePoint developer do?",
    answer:
      "A SharePoint Developer designs, builds, customizes, and maintains collaboration portals, modern intranets, document management systems, and custom business applications within SharePoint Online and Microsoft 365. At Softree Technology, our SharePoint developers, consultants, and engineers develop custom SharePoint Framework (SPFx) web parts and extensions using React and TypeScript, automate business processes with Power Automate and Power Apps, and connect SharePoint with Microsoft Graph and enterprise APIs to improve workplace productivity.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "What skills should I look for in a SharePoint developer?",
    answer:
      "When evaluating a SharePoint Developer, look for hands-on proficiency in SharePoint Online, SharePoint Framework (SPFx), React, TypeScript, PnP JS, SharePoint REST APIs, Microsoft Graph, and Fluent UI, along with Power Automate, Power Apps, and SharePoint migration experience. Softree Technology vets every SharePoint specialist across modern frontend engineering, SharePoint permissions and governance, App Catalog deployment, and Microsoft 365 integration patterns so your project is backed by well-rounded technical expertise.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "What SharePoint development services does Softree Technology provide?",
    answer:
      "Softree Technology provides end-to-end SharePoint Development Services, including modern SharePoint Online intranet development, custom SPFx web part and extension engineering, SharePoint Application Development, SharePoint Workflow Automation with Power Automate, Power Apps list and canvas app customization, SharePoint API and Microsoft Graph integrations, SharePoint Migration Services, and ongoing maintenance and support tailored to your Microsoft 365 environment.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can SharePoint developers build custom SPFx applications?",
    answer:
      "Yes. Experienced SharePoint developers build custom SPFx applications, interactive web parts, application customizers, field customizers, and Adaptive Card Extensions that run natively inside SharePoint Online and Microsoft Teams. Softree Technology engineers modular SPFx solutions using React, TypeScript, PnP JS, and Fluent UI, following Microsoft 365 security, responsiveness, and App Catalog packaging best practices.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Can SharePoint developers integrate SharePoint with Microsoft 365?",
    answer:
      "Yes. SharePoint developers routinely integrate SharePoint Online with Microsoft Teams, Outlook, OneDrive, Entra ID, Power Platform, and external enterprise systems through Microsoft Graph and SharePoint REST APIs. Softree Technology builds seamless Microsoft 365 integrations that surface relevant business data inside SharePoint portals, synchronize documents and notifications, and automate cross-application workflows.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Can a SharePoint developer work on existing SharePoint applications?",
    answer:
      "Yes. A SharePoint Developer can step into existing SharePoint Online or SharePoint Server environments to add new features, refactor legacy code, upgrade SPFx packages, troubleshoot issues, and optimize portal performance. Softree Technology starts by reviewing your current customizations, list schemas, API integrations, and permissions, then implements targeted improvements safely without disrupting active users.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Can SharePoint developers support migration and modernization projects?",
    answer:
      "Yes. SharePoint developers support comprehensive migration and modernization initiatives, including moving content from on-premises SharePoint Server or network file shares to SharePoint Online, restructuring site architectures, replacing classic scripts or InfoPath forms with SPFx and Power Apps, and modernizing user experiences. Softree Technology executes phased SharePoint Migration Services with metadata mapping, permission preservation, and post-migration validation.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How can I engage a SharePoint developer for my project?",
    answer:
      "You can engage a SharePoint Developer through either Softree Technology's Dedicated SharePoint Developers model for ongoing development and team augmentation, or our Project-Based SharePoint Development model for clearly scoped deliverables, custom applications, and migrations. Simply share your business objectives, target Microsoft 365 technologies, and timeline—our team will align the right SharePoint expertise and get your project started quickly.",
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

export function SharePointDeveloperFAQ() {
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

  const renderFAQCard = (faq: SharePointDeveloperFAQItem, index: number) => {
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
            dateModified: "2026-12-03",
            mainEntity: SHAREPOINT_DEVELOPER_FAQS.map((f) => ({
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
              ANSWERS TO COMMON SHAREPOINT DEVELOPMENT QUESTIONS
            </span>
          </div>
          <h2 className={`${typography.heading.h2} text-[#0a0a1a]`}>
            Frequently Asked Questions About{" "}
            <span className="bg-gradient-to-r from-[#1852FF] to-[#FF5812] bg-clip-text text-transparent">
              SharePoint Developers
            </span>
          </h2>
          <p className={`mt-4 max-w-3xl ${typography.description.sm} text-[#0a0a1a]/70`}>
            Explore answers to common questions about SharePoint developer capabilities, SPFx application development, Microsoft 365 integrations, migration support, and engagement models at Softree Technology.
          </p>
        </div>

        <div
          ref={faqsRef}
          className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:items-start lg:gap-3"
        >
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {SHAREPOINT_DEVELOPER_FAQS.map((faq, index) =>
              index % 2 === 0 ? renderFAQCard(faq, index) : null
            )}
          </div>
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {SHAREPOINT_DEVELOPER_FAQS.map((faq, index) =>
              index % 2 !== 0 ? renderFAQCard(faq, index) : null
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SharePointDeveloperFAQ;
