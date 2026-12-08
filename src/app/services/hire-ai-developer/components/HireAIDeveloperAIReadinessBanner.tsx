"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, LayoutDashboard, Database, Rocket, LucideIcon } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import {
  EditorialColumnShowcase,
  type ShowcaseSection,
} from "@/components/ui/editorial-column-showcase";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";

interface FeatureItem {
  id: string;
  indexLabel: string;
  icon: LucideIcon;
  labelTop: string;
  labelBottom: string;
  title: string;
  description: string;
  expandedCategory: string;
  expandedTitle: string;
  expandedParagraphs: string[];
  coreExpertise: string[];
  expandedCtaLabel: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: "experienced-ai-developers",
    indexLabel: "01",
    icon: Users,
    labelTop: "EXPERIENCED",
    labelBottom: "AI & ML DEVELOPERS",
    title: "Experienced AI & ML Developers",
    description:
      "Work with offshore AI developers skilled in LLMs, RAG architectures, LangChain, LangGraph, Python, and machine learning.",
    expandedCategory: "DEVELOPER EXPERTISE",
    expandedTitle: "Experienced Offshore AI Developers",
    expandedParagraphs: [
      "Work with skilled AI engineers who turn business use cases into accurate, observable AI systems that run reliably in production.",
      "Our developers bring hands-on expertise across OpenAI, Anthropic, Azure OpenAI, AWS Bedrock, LangChain, LangGraph, and vector databases.",
    ],
    coreExpertise: [
      "LLMs, Prompt Engineering & Fine-Tuning",
      "LangChain, LangGraph & Agentic Workflows",
      "Python, FastAPI & ML Engineering",
    ],
    expandedCtaLabel: "Work with AI Developers",
  },
  {
    id: "rag-and-agentic-ai-systems",
    indexLabel: "02",
    icon: LayoutDashboard,
    labelTop: "END-TO-END",
    labelBottom: "RAG & AI AGENTS",
    title: "End-to-End RAG & AI Agent Systems",
    description:
      "Build grounded retrieval-augmented generation (RAG) pipelines, AI copilots, and multi-agent automations with citation accuracy.",
    expandedCategory: "GENERATIVE AI ENGINEERING",
    expandedTitle: "Custom RAG Pipelines & Multi-Agent AI",
    expandedParagraphs: [
      "Transform unstructured documents, internal knowledge bases, and live APIs into context-aware AI copilots and autonomous task agents.",
      "We implement hybrid semantic search, chunking strategies, guardrails, and automated evaluation suites to minimize hallucinations.",
    ],
    coreExpertise: [
      "Hybrid Vector Search & Document AI",
      "Multi-Agent Orchestration & Tool Calling",
      "AI Guardrails & Eval Benchmarking",
    ],
    expandedCtaLabel: "Discuss Your AI Project",
  },
  {
    id: "seamless-ai-product-integration",
    indexLabel: "03",
    icon: Database,
    labelTop: "SEAMLESS",
    labelBottom: "DATA & APP INTEGRATION",
    title: "Seamless Data & App Integration",
    description:
      "Embed AI capabilities directly into your existing web apps, CRMs, ERPs, and cloud data platforms without disrupting workflows.",
    expandedCategory: "CONNECTED AI ECOSYSTEM",
    expandedTitle: "AI Integration & Cloud Deployment",
    expandedParagraphs: [
      "Connect LLMs and predictive models securely to PostgreSQL, Databricks, Microsoft Fabric, SharePoint, and REST/GraphQL APIs.",
      "Our engineers handle RBAC permissions, PII redaction, token cost optimization, and scalable cloud inference on AWS or Azure.",
    ],
    coreExpertise: [
      "Web App, CRM & ERP AI Integration",
      "Vector Databases (Pinecone, pgvector, Qdrant)",
      "Secure Auth, Guardrails & Cost Control",
    ],
    expandedCtaLabel: "Explore AI Integrations",
  },
  {
    id: "flexible-ai-developer-hiring",
    indexLabel: "04",
    icon: Rocket,
    labelTop: "FLEXIBLE",
    labelBottom: "OFFSHORE AI HIRING",
    title: "Flexible Offshore AI Hiring",
    description:
      "Hire dedicated offshore AI developers for long-term AI roadmaps or engage specialized engineers for targeted prototypes and launches.",
    expandedCategory: "FLEXIBLE ENGAGEMENT",
    expandedTitle: "Hire Dedicated AI Developers",
    expandedParagraphs: [
      "Choose an offshore hiring model tailored to your AI product roadmap, sprint velocity, and internal engineering structure.",
      "Engage dedicated AI developers for ongoing model iteration, augment your product team, or launch a fixed-scope AI MVP fast.",
    ],
    coreExpertise: [
      "Dedicated Offshore AI Developers",
      "Rapid AI POC-to-Production Delivery",
      "Team Augmentation & MLOps Support",
    ],
    expandedCtaLabel: "Hire Your AI Team",
  },
];

export default function HireAIDeveloperAIReadinessBanner() {
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  const showcaseSections: ShowcaseSection[] = FEATURES.map((item) => {
    const Icon = item.icon;
    return {
      id: item.id,
      indexLabel: item.indexLabel,
      labelTop: item.labelTop,
      labelBottom: item.labelBottom,
      description: item.description,
      expandedCategory: item.expandedCategory,
      expandedTitle: item.expandedTitle,
      expandedParagraphs: item.expandedParagraphs,
      bulletTitle: "Core Expertise",
      bullets: item.coreExpertise,
      expandedCtaLabel: item.expandedCtaLabel,
      expandedCtaHref: "/contact",
      icon: <Icon className="w-5 h-5" />,
    };
  });

  return (
    <section className="relative w-full py-12 sm:py-16 md:py-20 bg-white overflow-hidden font-sans">
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Top Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-8 sm:mb-10 md:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm mb-4">
              <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
              <span
                className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
              >
                THE RIGHT EXPERTISE FOR YOUR AI &amp; AUTOMATION NEEDS
              </span>
            </div>

            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              Accelerate Your AI Roadmap with{" "}
              <span className="text-[#FF6B2C]">
                Experienced Offshore AI Developers
              </span>
            </h2>

            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Partner with experienced offshore AI developers to build custom LLM applications, RAG knowledge systems, and intelligent automation. Softree helps you move from AI experiments to reliable, production-grade software.
            </p>
          </div>

          <div className="shrink-0">
            <FlowButton
              href="/services/ai-development-services"
              text="Discover Our AI Services"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive 4-Column Architectural Showcase */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree AI Engineering"
            sections={showcaseSections}
            stageBackground={
              <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={1} />
            }
            showTopChrome={false}
            showIdleDescriptions={false}
            showPreviewBubble={false}
            showCustomCursor={false}
            theme="dark"
            overviewLabel="All Capabilities"
            scrollHintLabel="Next capability"
            aspectClassName="h-[500px] lg:h-[540px]"
            className="rounded-[24px] border border-slate-200/80 shadow-xl"
          />
        </div>

        {/* Mobile Fallback Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            const isMobileOpen = expandedMobileId === item.id;
            return (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#140804] via-[#4c1c02] to-black p-6 text-white shadow-md transition-all"
              >
                <button
                  type="button"
                  onClick={() => setExpandedMobileId(isMobileOpen ? null : item.id)}
                  aria-expanded={isMobileOpen}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-black/40 px-2.5 py-0.5 text-xs font-bold text-white/90">
                      {item.indexLabel}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-[#FF6B2C]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className={`${typography.heading.h4} text-white mb-2`}>
                    {isMobileOpen ? item.expandedTitle : item.title}
                  </h3>
                  {!isMobileOpen && (
                    <span className="inline-block text-xs font-medium text-white/80 mt-1">
                      Tap to expand ↘
                    </span>
                  )}
                </button>

                {isMobileOpen && (
                  <div className="mt-3 space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-bold tracking-wider text-[#FF6B2C] uppercase">
                      {item.expandedCategory}
                    </div>
                    <div className="space-y-2.5 text-sm text-white/85 leading-relaxed">
                      {item.expandedParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                    <div className="rounded-xl border border-white/15 bg-black/40 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B2C] mb-2">
                        Core Expertise
                      </p>
                      <ul className="space-y-2">
                        {item.coreExpertise.map((bullet, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-white/90">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <FlowButton
                      href="/contact"
                      text={item.expandedCtaLabel}
                      variant="orange-filled"
                      className="px-6 py-2.5 text-xs"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
