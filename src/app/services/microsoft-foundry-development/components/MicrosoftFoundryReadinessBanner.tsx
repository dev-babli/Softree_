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

const FOUNDRY_CAPABILITIES = [
  {
    kicker: "01 — Platform Implementation",
    title: "Microsoft Foundry Platform Implementation",
    description:
      "Set up and configure structured Microsoft Foundry environments with Foundry Agent Service, model deployments, and workspace governance.",
    tags: ["Foundry Workspaces", "Foundry Agent Service"],
  },
  {
    kicker: "02 — AI Agent Engineering",
    title: "AI Agent Development",
    description:
      "Build prompt and hosted AI agents designed to perform defined business tasks, interact with systems, and support core workflows.",
    tags: ["Prompt & Hosted Agents", "Task Automation"],
  },
  {
    kicker: "03 — Agent Orchestration",
    title: "Multi-Agent Workflow Orchestration",
    description:
      "Design coordinated workflows where multiple specialized agents share context, route exceptions, and collaborate across complex processes.",
    tags: ["Multi-Agent Workflows", "Human-in-the-Loop"],
  },
  {
    kicker: "04 — Tools & MCP",
    title: "Tools and MCP Integration",
    description:
      "Connect AI agents with enterprise tools, Model Context Protocol (MCP) servers, custom functions, and REST APIs to extend capabilities.",
    tags: ["MCP Servers", "Custom Functions & APIs"],
  },
  {
    kicker: "05 — Data & Knowledge",
    title: "Business Data & Knowledge Grounding",
    description:
      "Ground AI agents in internal knowledge sources including Azure AI Search, SharePoint, and Microsoft Fabric with permission awareness.",
    tags: ["Azure AI Search", "SharePoint & Fabric"],
  },
  {
    kicker: "06 — System Connectivity",
    title: "Application and API Integration",
    description:
      "Integrate Foundry-based agents directly into existing business applications, ERP, CRM, and internal operational systems.",
    tags: ["REST APIs & Webhooks", "ERP & CRM Integration"],
  },
  {
    kicker: "07 — Evaluation & Observability",
    title: "Agent Evaluation and Monitoring",
    description:
      "Implement structured evaluation suites, execution tracing, and monitoring dashboards to validate agent behavior and improve reliability.",
    tags: ["Evaluation & Tracing", "Production Monitoring"],
  },
  {
    kicker: "08 — Security & Governance",
    title: "AI Security and Governance",
    description:
      "Configure Microsoft Entra ID identity, Role-Based Access Control (RBAC), scoped permissions, and responsible deployment guardrails.",
    tags: ["Microsoft Entra ID", "RBAC & Governance"],
  },
];

export const MicrosoftFoundryReadinessBanner = () => {
  const cards: TiltStackCard[] = FOUNDRY_CAPABILITIES.map((item, idx) => ({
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
    <section id="capabilities" className="relative w-full bg-transparent">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-12 lg:pt-16 pb-0 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            MICROSOFT FOUNDRY AI CAPABILITIES
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Build a Production-Ready Foundation for <br />
          <span className="text-[#FF6B2C]">
            AI Agents on Microsoft Foundry
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Move beyond AI experimentation with Microsoft Foundry. Build the foundations for connected, evaluated, and governed AI agents across Foundry Agent Service, multi-agent orchestration, MCP integrations, enterprise data, and secure deployment.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackCards
        cards={cards}
        heading="Build a Production-Ready Foundation for AI Agents on Microsoft Foundry"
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

export default MicrosoftFoundryReadinessBanner;
