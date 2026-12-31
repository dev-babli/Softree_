"use client"

import { useState, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { Plus, Minus, HelpCircle } from "lucide-react"
import { prefersReducedMotion } from "@/lib/motion"

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface FAQItem {
  id: number
  serial: string
  question: string
  answer: string
}

interface LightFAQExactProps {
  faqs?: FAQItem[]
  containerClassName?: string
  sectionClassName?: string
  eyebrow?: string
  headingLead?: string
  headingAccent?: string
  description?: string
}

const defaultFaqs: FAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What does Softree Technology do?",
    answer:
      "Softree Technology is an offshore technology and engineering partner providing Agentic AI, Generative AI, AI automation, Microsoft Fabric, Power Platform, data engineering, cloud engineering, software development, and digital transformation services. We help technology companies, consulting firms, Microsoft partners, SaaS companies, AI companies, and other organizations extend their engineering capabilities and build modern digital solutions.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Is Softree Technology an offshore technology partner?",
    answer:
      "Yes. Softree Technology provides offshore software development and engineering services from India. We work as an extension of client engineering and delivery teams, providing dedicated developers, specialized technology teams, and project-based engineering capabilities. Our expertise spans Agentic AI, Microsoft technologies, data and analytics, cloud, automation, and modern application development.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "What Agentic AI services does Softree provide?",
    answer:
      "Softree provides Agentic AI development services for organizations looking to build AI-powered applications and intelligent workflows. Our capabilities include AI agents, multi-agent systems, AI workflow automation, AI copilots, enterprise RAG, Generative AI applications, voice AI, intelligent business applications, and AI orchestration. We work with technologies and platforms including Amazon Bedrock, Amazon Nova, Microsoft Azure AI, Azure OpenAI, and modern AI development frameworks.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "Does Softree provide Microsoft Fabric services?",
    answer:
      "Yes. Softree provides Microsoft Fabric consulting and development services covering data engineering, data integration, data warehousing, analytics, Power BI, and data modernization. We help organizations build modern data platforms that connect enterprise data with analytics, business intelligence, automation, and AI workloads.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Does Softree provide Power Platform development services?",
    answer:
      "Yes. Softree provides Microsoft Power Platform services including Power Apps, Power Automate, Power BI, Dataverse, integrations, and business process automation. Our teams help organizations replace manual processes, build business applications, automate workflows, and connect business data across Microsoft and enterprise systems.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Can Softree provide dedicated offshore development teams?",
    answer:
      "Yes. Softree provides dedicated offshore development teams that can operate as an extension of an existing engineering organization. Teams can be formed around specific technologies or business requirements, including AI, Microsoft Fabric, Power Platform, cloud, data engineering, React, Next.js, Node.js, Python, FastAPI, SQL, and modern full-stack development.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "Does Softree provide white-label technology development?",
    answer:
      "Yes. Softree works as a white-label technology development partner for agencies, consulting firms, system integrators, Microsoft partners, and technology companies. Our teams can work behind the scenes under the partner's delivery model and support software development, AI engineering, Microsoft solutions, data engineering, automation, and cloud projects while the partner maintains the client relationship.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "Who does Softree Technology work with?",
    answer:
      "Softree works with technology companies, Microsoft partners, independent technology consultants, consulting firms, digital agencies, system integrators, SaaS companies, AI startups, and organizations that need additional engineering capacity or specialized technology expertise. We support both direct clients and technology partners looking for an offshore engineering or white-label delivery partner.",
  },
  {
    id: 9,
    serial: "question 09",
    question: "Can Softree work with an existing engineering team?",
    answer:
      "Yes. Softree can work alongside an existing engineering organization through dedicated engineers, extended development teams, specialized technology teams, or project-based delivery. Our teams can take ownership of specific development workstreams or provide additional expertise where an organization has technology or capacity gaps.",
  },
  {
    id: 10,
    serial: "question 10",
    question: "What technologies does Softree Technology specialize in?",
    answer:
      "Softree's technology capabilities span Agentic AI and Generative AI, Microsoft Fabric, Power Platform, Power BI, Azure AI, Amazon Bedrock, cloud engineering, data engineering, automation, and modern application development. Our modern engineering stack also includes technologies such as React, Next.js, Node.js, Python, FastAPI, SQL, MongoDB, APIs, microservices, Docker, Kubernetes, and cloud platforms.",
  },
  {
    id: 11,
    serial: "question 11",
    question: "Can Softree support AI and digital transformation projects from strategy through development?",
    answer:
      "Yes. Softree can support organizations across the AI and digital transformation lifecycle, including technology discovery, architecture, proof of concept, application development, integration, automation, data engineering, deployment, and ongoing engineering support. This enables organizations to combine AI, data, automation, cloud, and modern application engineering within a single technology partnership.",
  },
  {
    id: 12,
    serial: "question 12",
    question: "Why do companies work with Softree Technology?",
    answer:
      "Organizations work with Softree when they need specialized engineering expertise, additional development capacity, or an offshore technology delivery partner across AI, Microsoft, data, cloud, automation, and modern software development. Softree offers flexible engagement models ranging from dedicated engineering resources and extended teams to specialized project delivery and white-label technology development.",
  },
]

/** Brand palette: cream `#F3F0EE`, blue `#1852FF`, orange `#FF5812`, ink `#0a0a1a` */
const FAQ_INK = "#0a0a1a"
const FAQ_INK_MUTED = "#2a3348"
const FAQ_DESKTOP_HEIGHT = 420
const FAQ_MOBILE_ACTIVE_MIN = 228
const FAQ_MOBILE_COLLAPSED_MIN = 52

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
] as const

export default function LightFAQExact({
  faqs: customFaqs,
  containerClassName = "mx-auto max-w-[1400px] px-6 md:px-12",
  sectionClassName = "",
  eyebrow = "FAQ",
  headingLead = "Frequently Asked",
  headingAccent = "Questions.",
  description,
}: LightFAQExactProps) {
  const faqs = customFaqs || defaultFaqs
  const [activeLeft, setActiveLeft] = useState<number>(faqs.length > 0 ? 0 : -1)
  const [activeRight, setActiveRight] = useState<number>(faqs.length > 1 ? 1 : -1)
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const faqsRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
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
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      force3D: true,
    })

    tl.from(faqsRef.current, {
      y: 40,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      force3D: true,
    }, "-=0.3")
  }, { scope: sectionRef })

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
        className={`group/card relative overflow-hidden rounded-2xl border transition-[box-shadow,border-color] duration-300 w-full ${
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
        {/* Grainient Background for Inactive Cards */}
        {!isActive && (
          <>
            {/* Base Gradient */}
            <div
              className="absolute inset-0 transition-all duration-500 group-hover/card:opacity-90"
              style={{
                background: `linear-gradient(135deg, ${theme.from} 0%, ${theme.via} 50%, ${theme.to} 100%)`,
              }}
            />
            {/* Accent Glow */}
            <div
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-10 transition-opacity duration-500 group-hover/card:opacity-20"
              style={{ backgroundColor: theme.accent }}
            />
            <div
              className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full opacity-5 transition-opacity duration-500 group-hover/card:opacity-15"
              style={{ backgroundColor: theme.accent }}
            />
            {/* Subtle Border Glow */}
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
                {/* Plus Icon */}
                <Plus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${
                    isActive
                      ? "scale-0 opacity-0 rotate-90"
                      : "scale-100 opacity-100 rotate-0"
                  }`}
                  style={{ color: theme.accent }}
                />
                {/* Minus Icon */}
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

            {/* Bottom Content / Middle content */}
            <div className="mt-auto flex flex-col transition-all duration-500">
              {/* Question */}
              <div className="mb-2">
                <h3
                  className="typo-heading-4 transition-colors duration-500"
                  style={{
                    color: FAQ_INK,
                  }}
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
    )
  }

  return (
    <section ref={sectionRef} className={`relative w-full bg-white py-7 lg:py-9 ${sectionClassName}`}>
      {/* FAQPage JSON-LD — enables AI Overview, ChatGPT/Claude/Gemini citation,
         and Google rich results. Each answer is 30-50 words for optimal
         AEO extraction (the LLM sweet spot). */}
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
      <div className={containerClassName}>
        {/* Section Title */}
        <div ref={titleRef} className="mb-6 transform-gpu will-change-transform">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1852FF]/20 bg-[#1852FF]/8 px-4 py-2">
            <HelpCircle className="h-4 w-4 text-[#1852FF]" />
            <span className="text-sm font-medium text-[#1852FF]">{eyebrow}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#0a0a1a] leading-tight">
            {headingLead}{" "}
            <span className="bg-gradient-to-r from-[#1852FF] to-[#FF5812] bg-clip-text text-transparent">
              {headingAccent}
            </span>
          </h2>
          {description ? (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
              {description}
            </p>
          ) : null}
        </div>

        {/* FAQ Accordion
         *  • Mobile / tablet (<lg)  : vertical stack — each card full width,
         *    `auto` height when active, `64px` when collapsed.
         *  • Desktop (≥lg)         : original horizontal slot accordion. */}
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
  )
}