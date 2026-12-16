"use client"

import { useState, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { Plus, Minus } from "lucide-react"
import { prefersReducedMotion } from "@/lib/motion"
import { typography } from "@/lib/typography"

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface FAQItem {
  id: number
  serial: string
  question: string
  answer: string
}

interface HealthcarePowerPlatformFAQProps {
  faqs?: FAQItem[]
}

const defaultFaqs: FAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What healthcare Power Platform solutions does Softree build?",
    answer:
      "Softree builds HIPAA-ready Power Apps for patient intake and care coordination, Power Automate workflows for prior authorizations and referrals, Power BI clinical dashboards, Dataverse healthcare data models, Power Pages portals, and Copilot Studio agents.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Can Power Platform integrate with existing EHRs, FHIR APIs, and HL7 feeds?",
    answer:
      "Yes. Our Power Platform developers build secure custom connectors for FHIR R4, HL7 v2, Azure Health Data Services, and billing APIs—enabling bi-directional data exchange between Power Apps, Dataverse, and clinical systems.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "How does Softree ensure HIPAA-ready security and governance in Power Platform?",
    answer:
      "We configure Managed Environments, strict Data Loss Prevention (DLP) policies, Microsoft Entra ID authentication, Dataverse column-level PHI security, and automated audit logging so sensitive clinical data stays protected.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Can you automate prior authorizations and medical document processing?",
    answer:
      "Yes. We combine Power Automate cloud and desktop flows with AI Builder OCR and Azure OpenAI to extract referral packets, insurance forms, and clinical notes—routing exceptions for human review with full auditability.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Can Microsoft Dataverse and Power BI unify clinical and operational reporting?",
    answer:
      "Yes. Softree structures patient, encounter, and operational records inside Microsoft Dataverse and connects them with Microsoft Fabric and Power BI dashboards—giving clinical leaders real-time visibility into bed capacity, lab turnaround, and revenue cycle KPIs.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Can Copilot Studio agents assist patients and care coordinators safely?",
    answer:
      "Yes. We build Copilot Studio agents grounded in approved clinical protocols and scheduling APIs inside Managed Environments—helping patients with intake and appointment questions while routing complex clinical requests to care staff.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "How long does it take to launch a healthcare Power Platform solution?",
    answer:
      "Focused Power Apps or Power Automate workflows typically launch in 3 to 6 weeks, while multi-site Dataverse, FHIR connector, and Power BI analytics programs roll out in phased 2-week sprints.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "Do you offer dedicated Power Platform developers or white-label delivery?",
    answer:
      "Yes. You can engage dedicated Power Platform developers, augment your internal Microsoft team, or partner with Softree for white-label delivery under your brand with full IP ownership.",
  },
]

const FAQ_INK = "#0a0a1a"
const FAQ_INK_MUTED = "#2a3348"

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
] as const

export default function HealthcarePowerPlatformFAQ({
  faqs: customFaqs,
}: HealthcarePowerPlatformFAQProps) {
  const faqs = customFaqs || defaultFaqs
  const [activeLeft, setActiveLeft] = useState<number>(faqs.length > 0 ? 0 : -1)
  const [activeRight, setActiveRight] = useState<number>(faqs.length > 1 ? 1 : -1)
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const faqsRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 30%",
          toggleActions: "play none none none",
        },
      })

      tl.from(titleRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })

      tl.from(
        faqsRef.current,
        {
          y: 80,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.4"
      )
    },
    { scope: sectionRef }
  )

  const handleClick = (index: number) => {
    const isLeft = index % 2 === 0
    if (isLeft) {
      setActiveLeft(activeLeft === index ? -1 : index)
    } else {
      setActiveRight(activeRight === index ? -1 : index)
    }
  }

  const renderFAQCard = (faq: FAQItem, index: number) => {
    const isActive = index % 2 === 0 ? index === activeLeft : index === activeRight
    const theme = FAQ_CARD_THEMES[index % FAQ_CARD_THEMES.length]

    return (
      <div
        key={faq.id}
        className={`group/card relative overflow-hidden rounded-2xl border transition-all duration-500 ease-[var(--legacy-ease-0_4_0_0_2_1)] w-full ${
          isActive ? "bg-white shadow-xl" : "bg-white/90 shadow-sm hover:shadow-md"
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

        <div className="relative flex h-full flex-col p-5 md:p-6 justify-between">
          <button
            type="button"
            aria-expanded={isActive}
            aria-controls={isActive ? `faq-answer-${faq.id}` : undefined}
            onClick={() => handleClick(index)}
            className="flex w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1852FF]/50 focus-visible:ring-offset-2"
          >
            <div className="flex items-center justify-between w-full flex-shrink-0">
              <span
                className="typo-caption uppercase tracking-wider transition-colors duration-500"
                style={{ color: isActive ? `${FAQ_INK_MUTED}cc` : FAQ_INK_MUTED }}
              >
                {faq.serial}
              </span>
              <div className="relative h-6 w-6 flex-shrink-0">
                <Plus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${
                    isActive ? "scale-0 opacity-0 rotate-90" : "scale-100 opacity-100 rotate-0"
                  }`}
                  style={{ color: theme.accent }}
                />
                <Minus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${
                    isActive ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 -rotate-90"
                  }`}
                  style={{ color: theme.accent }}
                />
              </div>
            </div>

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
                <h4 className="typo-caption uppercase mb-1.5" style={{ color: `${FAQ_INK_MUTED}99` }}>
                  Question Answer:
                </h4>
                <div className="mb-3 h-px w-14" style={{ backgroundColor: `${theme.accent}35` }} />
                <p className="typo-body mb-4" style={{ color: `${FAQ_INK}d9` }}>
                  {faq.answer}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <section ref={sectionRef} className="relative w-full bg-[#F3F0EE] py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            dateModified: "2026-05-09",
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
      <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-[2cm]">
        <div ref={titleRef} className="mb-10 md:mb-14">
          <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
            <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>FAQ</span>
          </div>
          <h2 className={`${typography.heading.h2} text-[#0a0a1a] max-w-4xl mb-4`}>
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-[#1852FF] to-[#FF5812] bg-clip-text text-transparent">
              Questions.
            </span>
          </h2>
          <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
            Find answers to common questions about healthcare Power Platform development, Power Apps, Power Automate, Dataverse, FHIR integrations, and HIPAA governance.
          </p>
        </div>

        <div
          ref={faqsRef}
          className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:items-start"
        >
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {faqs.map((faq, index) => (index % 2 === 0 ? renderFAQCard(faq, index) : null))}
          </div>
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {faqs.map((faq, index) => (index % 2 !== 0 ? renderFAQCard(faq, index) : null))}
          </div>
        </div>
      </div>
    </section>
  )
}
