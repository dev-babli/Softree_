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

export const aiDeveloperFAQs: FAQItem[] = [
  {
    id: 1,
    serial: "question 01",
    question: "What technologies do your offshore AI developers specialize in?",
    answer:
      "Our AI developers specialize in Python, FastAPI, LangChain, LangGraph, OpenAI, Claude, Gemini, Azure AI Foundry, AWS Bedrock, PyTorch, scikit-learn, and vector databases such as Pinecone, pgvector, and Qdrant.",
  },
  {
    id: 2,
    serial: "question 02",
    question: "Can I hire dedicated AI developers for long-term AI product development?",
    answer:
      "Yes. You can hire dedicated offshore AI developers on a monthly or long-term basis to work directly inside your Slack, Jira, and Git workflows—handling LLM integrations, RAG tuning, agent workflows, and MLOps.",
  },
  {
    id: 3,
    serial: "question 03",
    question: "Do your AI developers build custom RAG pipelines and AI agents?",
    answer:
      "Yes. Our engineers design hybrid semantic search and RAG pipelines with citation tracking, alongside stateful multi-agent systems using LangGraph for tool calling, approvals, and automated task execution.",
  },
  {
    id: 4,
    serial: "question 04",
    question: "How do you reduce hallucinations and ensure AI accuracy?",
    answer:
      "We use grounded RAG retrieval, strict structured-output schemas, automated evaluation benchmarks, prompt regression testing, and human-in-the-loop guardrails so model responses stay accurate and verifiable.",
  },
  {
    id: 5,
    serial: "question 05",
    question: "Can your AI engineers integrate models into our existing web apps and data?",
    answer:
      "Yes. Our AI developers embed LLMs and predictive models into React/Next.js web apps, CRMs, ERPs, PostgreSQL, Databricks, and Microsoft Fabric with role-based access control and PII protection.",
  },
  {
    id: 6,
    serial: "question 06",
    question: "Do you support both generative AI and traditional machine learning?",
    answer:
      "Yes. Beyond generative AI and LLMs, our engineers build predictive ML models for demand forecasting, anomaly detection, churn prediction, NLP classification, and document/computer-vision extraction.",
  },
  {
    id: 7,
    serial: "question 07",
    question: "What engagement models are available for hiring AI developers?",
    answer:
      "You can choose from dedicated offshore AI developers, fixed-scope project delivery (POC to production), AI team augmentation, white-label agency pods, or AI architecture and MLOps consulting.",
  },
  {
    id: 8,
    serial: "question 08",
    question: "How quickly can I interview and onboard an offshore AI developer?",
    answer:
      "Once you share your AI use case and stack requirements, we shortlist vetted AI engineer profiles for technical interviews and can typically onboard selected developers within days.",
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
  {
    from: "#F3F0EE",
    via: "#fdeee4",
    to: "#ffd9c8",
    accent: "#FF5812",
    scrim: "from-white/55 via-white/30 to-[#FF5812]/10",
  },
] as const;

export default function HireAIDeveloperFAQ({ faqs = aiDeveloperFAQs }: { faqs?: FAQItem[] }) {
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
        className={`group/card relative overflow-hidden rounded-2xl border transition-[box-shadow,border-color] duration-300 w-full ${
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
                className="typo-caption transition-colors duration-500"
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
            dateModified: new Date().toISOString().split("T")[0],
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
              Hiring AI Developers
            </span>
          </h2>
          <p className="mt-4 max-w-3xl text-base md:text-lg leading-relaxed text-[#2a3348]">
            Find answers to common questions about hiring offshore AI developers, LLM and RAG capabilities, guardrails, engagement models, and onboarding timelines.
          </p>
        </div>

        <div
          ref={faqsRef}
          className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:items-start transform-gpu will-change-transform"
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
  );
}
