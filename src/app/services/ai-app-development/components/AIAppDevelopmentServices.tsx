"use client";

import React from "react";
import { typography } from "@/lib/typography";
import TiltStackCards, { type TiltStackCard } from "@/components/ui/tilt-stack-cards";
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

const SERVICE_ITEMS = [
  {
    kicker: "01",
    title: "Custom AI Application Development",
    description:
      "Build intelligent applications tailored to your business requirements, workflows, and operational needs. Develop custom AI-powered solutions that integrate with your existing systems.",
    tags: [
      "Custom AI Apps",
      "Intelligent Business Apps",
      "AI-Enabled Web Apps",
      "Enterprise AI Software",
    ],
    cta: "Explore AI Development",
    href: "/services/ai-development-services",
  },
  {
    kicker: "02",
    title: "Generative AI Application Development",
    description:
      "Integrate generative AI capabilities into business applications to generate content, summarize information, answer questions, and automate knowledge-based tasks.",
    tags: [
      "Generative AI Apps",
      "AI Content Generation",
      "AI-Powered Search",
      "Intelligent Chatbots",
    ],
    cta: "Explore Generative AI",
    href: "/services/generative-ai",
  },
  {
    kicker: "03",
    title: "AI Agent Development",
    description:
      "Develop intelligent AI agents that understand instructions, use connected tools, execute tasks, and interact with enterprise applications and business systems.",
    tags: [
      "Custom AI Agents",
      "Multi-Agent Systems",
      "Tool Calling & MCP",
      "Enterprise AI Assistants",
    ],
    cta: "Explore AI Agents",
    href: "/services/ai-agents-development",
  },
  {
    kicker: "04",
    title: "LLM Application Development",
    description:
      "Build applications powered by large language models to support conversational interfaces, contextual understanding, and intelligent information processing.",
    tags: [
      "LLM Integration",
      "Prompt Engineering",
      "Model Integration",
      "LLM Architecture",
    ],
    cta: "Explore LangChain Development",
    href: "/services/lang-chain-development",
  },
  {
    kicker: "05",
    title: "Retrieval-Augmented Generation (RAG)",
    description:
      "Develop AI applications that retrieve relevant information from enterprise knowledge sources to generate contextual, knowledge-grounded responses.",
    tags: [
      "Enterprise RAG",
      "Document Q&A",
      "Vector Databases",
      "Semantic Search",
    ],
    cta: "Explore Enterprise RAG",
    href: "/services/enterprise-rag-development",
  },
  {
    kicker: "06",
    title: "AI-Powered Workflow Automation",
    description:
      "Integrate AI capabilities with enterprise applications, APIs, and workflow platforms to automate repetitive tasks and improve business process execution.",
    tags: [
      "Intelligent Automation",
      "Document Processing",
      "Workflow Automation",
      "Decision Support",
    ],
    cta: "Explore Multi-Agent Systems",
    href: "/services/multi-agent-systems-development",
  },
];

export const AIAppDevelopmentServices = () => {
  const cards: TiltStackCard[] = SERVICE_ITEMS.map((item, idx) => ({
    title: item.title,
    kicker: item.kicker,
    description: item.description,
    tags: item.tags,
    cta: item.cta,
    href: item.href,
    accent: "#FF6B2C",
    fallbackBackground: FALLBACK_GRADIENTS[idx % FALLBACK_GRADIENTS.length],
    bgComponent: (
      <AnimatedGradient config={GRADIENT_CONFIGS[idx % GRADIENT_CONFIGS.length]} />
    ),
  }));

  return (
    <section id="services" className="relative w-full bg-transparent pt-12 lg:pt-16">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-0">
        <div className="flex flex-col items-start text-left max-w-4xl">
          <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
            <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
              AI APPLICATION CAPABILITIES
            </span>
          </div>

          <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
            AI App Development Services
          </h2>

          <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
            We provide end-to-end AI application development services, from solution architecture and AI integration to application development, deployment, and continuous improvement. Softree helps businesses build intelligent applications that connect AI capabilities with real-world business workflows.
          </p>
        </div>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackCards
        cards={cards}
        heading="AI App Development Services"
        hideHeader={true}
        showProgress={false}
        height="clamp(520px, 70vh, 620px)"
        stepHeight="52svh"
        snap={false}
        virtualizeBackgrounds={true}
        useFlowButton={true}
      />
    </section>
  );
};

export default AIAppDevelopmentServices;
