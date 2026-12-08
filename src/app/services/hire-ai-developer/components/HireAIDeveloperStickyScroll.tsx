"use client";

import React from "react";
import { typography } from "@/lib/typography";
import TiltStackScroll, { type TiltStackCard } from "@/components/ui/tilt-stack-scroll";
import AnimatedGradient from "@/components/ui/animated-gradient";

const GRADIENT_CONFIGS = [
  {
    preset: "custom" as const,
    color1: "#050505",
    color2: "#FF4500",
    color3: "#050505",
    rotation: 0,
    proportion: 33,
    scale: 0.48,
    speed: 39,
    distortion: 4,
    swirl: 65,
    swirlIterations: 5,
    softness: 100,
    offset: -235,
    shape: "Edge" as const,
    shapeSize: 48,
  },
  {
    preset: "Lava" as const,
  },
  {
    preset: "custom" as const,
    color1: "#050505",
    color2: "#FF6B00",
    color3: "#1a0b04",
    rotation: -50,
    proportion: 1,
    scale: 0.01,
    speed: 30,
    distortion: 0,
    swirl: 50,
    swirlIterations: 16,
    softness: 47,
    offset: -299,
    shape: "Checks" as const,
    shapeSize: 45,
  },
  {
    preset: "custom" as const,
    color1: "#FF7300",
    color2: "#000000",
    color3: "#000000",
    rotation: 0,
    proportion: 63,
    scale: 0.75,
    speed: 30,
    distortion: 5,
    swirl: 61,
    swirlIterations: 5,
    softness: 100,
    offset: -168,
    shape: "Checks" as const,
    shapeSize: 28,
  },
  {
    preset: "custom" as const,
    color1: "#0a0a0a",
    color2: "#FF5500",
    color3: "#150800",
    rotation: 45,
    proportion: 40,
    scale: 0.5,
    speed: 35,
    distortion: 6,
    swirl: 70,
    swirlIterations: 8,
    softness: 90,
    offset: 120,
    shape: "Edge" as const,
    shapeSize: 35,
  },
  {
    preset: "Lava" as const,
    speed: 25,
    color1: "#FF8C00",
    color2: "#FF3B00",
    color3: "#050505",
  },
];

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #050505 0%, #5c1900 48%, #FF4500 80%, #050505 100%)",
  "linear-gradient(135deg, #0c0603 0%, #992200 45%, #FF6B2C 78%, #050505 100%)",
  "linear-gradient(135deg, #050505 0%, #4d1f00 50%, #FF6B00 82%, #1a0b04 100%)",
  "linear-gradient(135deg, #2b1200 0%, #8f3700 45%, #000000 85%)",
  "linear-gradient(135deg, #0a0a0a 0%, #662200 45%, #FF5500 75%, #150800 100%)",
  "linear-gradient(135deg, #050505 0%, #7a2900 48%, #FF8C00 80%, #050505 100%)",
];

const SKILL_ITEMS = [
  {
    kicker: "01 — Generative AI & LLMs",
    title: "LLM Integration, Prompting & Fine-Tuning",
    description:
      "Build production applications powered by OpenAI, Claude, Gemini, and open-weight models with structured outputs, caching, and latency tuning.",
    tags: ["OpenAI, Claude & Gemini", "Structured Outputs & LoRA"],
  },
  {
    kicker: "02 — RAG & Vector Search",
    title: "RAG Pipelines & Knowledge Retrieval",
    description:
      "Design hybrid semantic + keyword RAG pipelines using Pinecone, pgvector, Qdrant, and rerankers for accurate, cited answers.",
    tags: ["Hybrid RAG Architecture", "Pinecone, pgvector & Qdrant"],
  },
  {
    kicker: "03 — Agentic Workflows",
    title: "LangChain, LangGraph & Multi-Agent AI",
    description:
      "Orchestrate stateful, tool-calling AI agents with human-in-the-loop approvals, memory persistence, and deterministic fallback paths.",
    tags: ["LangChain & LangGraph", "Autonomous Tool Calling"],
  },
  {
    kicker: "04 — Document & Vision AI",
    title: "Document Parsing, OCR & Computer Vision",
    description:
      "Automate extraction from PDFs, invoices, contracts, and images using multimodal LLMs, Azure Document Intelligence, and OpenCV.",
    tags: ["Intelligent Document AI", "Multimodal Extraction"],
  },
  {
    kicker: "05 — Machine Learning",
    title: "Predictive ML, Forecasting & NLP",
    description:
      "Train and deploy regression, classification, churn, and demand-forecasting models using PyTorch, scikit-learn, and XGBoost.",
    tags: ["PyTorch & scikit-learn", "Time-Series Forecasting"],
  },
  {
    kicker: "06 — Cloud AI Platforms",
    title: "Azure AI Foundry, AWS Bedrock & Databricks",
    description:
      "Deploy scalable AI endpoints and data pipelines across Azure OpenAI, AWS Bedrock, Amazon Nova, and Databricks Mosaic AI.",
    tags: ["Azure AI & AWS Bedrock", "Databricks Mosaic AI"],
  },
  {
    kicker: "07 — AI Evaluation & Guardrails",
    title: "LLM Observability, Evals & Safety",
    description:
      "Implement automated evaluation benchmarks, prompt regression tests, PII masking, and token-usage telemetry for reliable AI releases.",
    tags: ["Automated AI Evals", "PII Guardrails & Tracing"],
  },
  {
    kicker: "08 — AI Product Engineering",
    title: "Full Stack AI Copilots & APIs",
    description:
      "Ship streaming chat interfaces, FastAPI/Node.js inference backends, and React/Next.js AI dashboards ready for real users.",
    tags: ["Streaming AI Interfaces", "FastAPI & Next.js Copilots"],
  },
];

export const HireAIDeveloperStickyScroll = () => {
  const cards: TiltStackCard[] = SKILL_ITEMS.map((item, idx) => ({
    title: item.title,
    kicker: item.kicker,
    description: item.description,
    tags: item.tags,
    accent: "#FF6B2C",
    fallbackBackground: FALLBACK_GRADIENTS[idx % FALLBACK_GRADIENTS.length],
    bgComponent: (
      <AnimatedGradient config={GRADIENT_CONFIGS[idx % GRADIENT_CONFIGS.length]} />
    ),
  }));

  return (
    <section className="relative w-full bg-white">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-12 sm:pt-16 md:pt-20 pb-0 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            SKILLED DEVELOPERS ACROSS THE MODERN AI ECOSYSTEM
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          AI Developers <br />
          <span className="text-[#FF6B2C]">
            with the Technical Skills Your Product Needs
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Find offshore AI developers who can architect RAG pipelines, orchestrate multi-agent workflows, and deploy custom machine learning models. Our engineers bring hands-on expertise across Python, LangChain, LangGraph, OpenAI, Azure AI, and AWS Bedrock.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackScroll
        cards={cards}
        heading="AI Developers with the Technical Skills Your Product Needs"
        hideHeader={true}
        showProgress={false}
        height="clamp(470px, 64vh, 560px)"
        stepHeight="52svh"
        snap={false}
        virtualizeBackgrounds={true}
      />
    </section>
  );
};

export default HireAIDeveloperStickyScroll;
export { HireAIDeveloperStickyScroll as StickyScroll };
