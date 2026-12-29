"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { typography } from "@/lib/typography";

const FAQ_INK = "#0a0a1a";
const FAQ_INK_MUTED = "#2a3348";

const faqs = [
  {
    id: 1,
    serial: "01",
    question: "What is AI app development?",
    answer:
      "AI app development involves building software applications that use artificial intelligence technologies such as machine learning, generative AI, large language models, and AI agents to provide intelligent functionality. These applications can understand information, generate responses, automate tasks, and support business decisions. Softree develops custom AI applications that integrate these capabilities into web applications, mobile platforms, and enterprise software based on specific business requirements.",
  },
  {
    id: 2,
    serial: "02",
    question: "What types of AI applications can Softree develop?",
    answer:
      "Softree develops a range of AI-powered applications, including intelligent web and mobile applications, enterprise assistants, RAG-based knowledge applications, document intelligence solutions, conversational chatbots, and AI workflow automation systems. We help businesses identify suitable AI capabilities and integrate them into practical application workflows. The development approach depends on the intended users, business objectives, available data, integrations, and required application functionality.",
  },
  {
    id: 3,
    serial: "03",
    question: "Can you integrate ChatGPT or other LLMs into existing applications?",
    answer:
      "Yes. Softree can integrate suitable large language models and hosted AI services into existing web applications, mobile applications, and enterprise software. Depending on the use case, integrations may include OpenAI APIs, Azure OpenAI, Azure AI Foundry, and other supported model providers. We also consider prompt design, data connectivity, response handling, access controls, and application architecture to make the integration suitable for the intended business workflow.",
  },
  {
    id: 4,
    serial: "04",
    question: "Can you develop custom RAG-based AI applications?",
    answer:
      "Yes. Softree develops Retrieval-Augmented Generation (RAG) applications that connect AI models with relevant enterprise information. These solutions can retrieve contextual information from approved documents, knowledge repositories, and other supported data sources before generating responses. Depending on the architecture, we can implement document ingestion, embeddings, vector search, retrieval workflows, and LLM integration to support enterprise knowledge access and document-based question answering.",
  },
  {
    id: 5,
    serial: "05",
    question: "Can you build custom AI agents?",
    answer:
      "Yes. Softree develops custom AI agents that can interpret instructions, interact with connected tools, retrieve information, and execute defined tasks within approved workflows. Depending on the requirements, applications can use tool calling, API integrations, agent orchestration, and multi-agent architectures. We assess the required level of autonomy, business rules, permissions, and human oversight before designing an appropriate AI agent solution.",
  },
  {
    id: 6,
    serial: "06",
    question: "Can AI applications integrate with Microsoft 365 and SharePoint?",
    answer:
      "Yes. Softree can develop AI applications that connect with SharePoint, Microsoft 365, Dynamics 365, Dataverse, and other enterprise systems through appropriate APIs and integration methods. These integrations can support document search, knowledge retrieval, business workflow automation, and access to relevant enterprise information. The implementation depends on available permissions, API capabilities, data structures, and the client's existing Microsoft environment.",
  },
  {
    id: 7,
    serial: "07",
    question: "How long does it take to develop an AI application?",
    answer:
      "The development timeline depends on application complexity, user requirements, data availability, AI model selection, external integrations, security considerations, and deployment scope. A focused AI proof of concept may require a different timeline from a full enterprise application with RAG, agent orchestration, or multiple system integrations. Softree assesses the project requirements and technical dependencies before defining an estimated delivery plan.",
  },
  {
    id: 8,
    serial: "08",
    question: "Do you provide ongoing AI application maintenance and support?",
    answer:
      "Yes. Softree provides ongoing engineering support for AI applications after deployment. This can include application enhancements, AI model and API integration updates, prompt improvements, evaluation workflows, bug fixes, performance optimization, and infrastructure-related maintenance. Support requirements are planned according to the application's architecture, business priorities, model dependencies, and expected usage so that the solution can continue evolving with organizational needs.",
  },
];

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

export default function AIAppDevelopmentFAQ() {
  const [activeLeft, setActiveLeft] = useState<number>(
    faqs.length > 0 ? 0 : -1
  );
  const [activeRight, setActiveRight] = useState<number>(
    faqs.length > 1 ? 1 : -1
  );

  const handleClick = (index: number) => {
    const isLeft = index % 2 === 0;
    if (isLeft) {
      setActiveLeft(activeLeft === index ? -1 : index);
    } else {
      setActiveRight(activeRight === index ? -1 : index);
    }
  };

  const renderFAQCard = (faq: (typeof faqs)[0], index: number) => {
    const isActive =
      index % 2 === 0 ? index === activeLeft : index === activeRight;
    const theme = FAQ_CARD_THEMES[index % FAQ_CARD_THEMES.length];

    return (
      <div
        key={faq.id}
        className={`group/card relative flex w-full flex-col overflow-hidden rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isActive
            ? "bg-white shadow-xl"
            : "bg-white/90 shadow-sm hover:shadow-md"
          }`}
        style={{
          borderColor: isActive ? `${theme.accent}40` : `${theme.accent}22`,
          boxShadow: isActive ? `0 12px 40px ${theme.accent}22` : undefined,
        }}
      >
        {/* Backgrounds */}
        {!isActive && (
          <>
            <div
              className="absolute inset-0 opacity-100 transition-all duration-500 group-hover/card:opacity-90"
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
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${theme.from} 0%, ${theme.via} 58%, ${theme.to} 100%)`,
              }}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-b ${theme.scrim}`}
            />
            <div className="absolute inset-0 bg-white/20" />
          </div>
        )}

        {/* Content Container */}
        <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
          <button
            type="button"
            aria-expanded={isActive}
            onClick={() => handleClick(index)}
            className="flex w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1852FF]/50 focus-visible:ring-offset-2"
          >
            <div className="flex w-full flex-shrink-0 items-center justify-between">
              <span
                className="text-xs font-semibold uppercase tracking-wider transition-colors duration-500"
                style={{
                  color: isActive ? `${FAQ_INK_MUTED}cc` : FAQ_INK_MUTED,
                }}
              >
                {faq.serial}
              </span>
              <div className="relative h-6 w-6 flex-shrink-0">
                <Plus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${isActive
                      ? "rotate-90 scale-0 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                    }`}
                  style={{ color: theme.accent }}
                />
                <Minus
                  className={`absolute inset-0 h-6 w-6 transition-all duration-500 ${isActive
                      ? "rotate-0 scale-100 opacity-100"
                      : "-rotate-90 scale-0 opacity-0"
                    }`}
                  style={{ color: theme.accent }}
                />
              </div>
            </div>

            <div className="mt-auto flex flex-col transition-all duration-500">
              <div className="mb-2">
                <h3
                  className={`font-semibold leading-snug transition-colors duration-500 ${isActive ? "text-base md:text-lg" : "text-sm lg:text-[13px]"
                    }`}
                  style={{ color: FAQ_INK }}
                >
                  {faq.question}
                </h3>
              </div>
            </div>
          </button>

          <AnimatePresence initial={false}>
            {isActive && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-2 md:pt-3">
                  <div
                    className="mb-3 h-px w-14"
                    style={{ backgroundColor: `${theme.accent}35` }}
                  />
                  <p
                    className="mb-4 text-sm leading-relaxed"
                    style={{ color: `${FAQ_INK}d9` }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  return (
    <section className="relative w-full bg-[#F3F0EE] py-12 lg:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 md:mb-10"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1852FF]/20 bg-[#1852FF]/8 px-4 py-2">
            <HelpCircle className="h-4 w-4 text-[#1852FF]" />
            <span className={`${typography.caption.default} font-medium text-[#1852FF]`}>
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>
          <h2 className={`${typography.heading.h2} text-[#0a0a1a]`}>
            Frequently Asked Questions About AI App Development
          </h2>
        </motion.div>

        <motion.div
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:items-start lg:gap-3"
        >
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {faqs.map((faq, index) =>
              index % 2 === 0 ? renderFAQCard(faq, index) : null
            )}
          </div>
          <div className="contents lg:flex lg:flex-col lg:gap-3">
            {faqs.map((faq, index) =>
              index % 2 !== 0 ? renderFAQCard(faq, index) : null
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
