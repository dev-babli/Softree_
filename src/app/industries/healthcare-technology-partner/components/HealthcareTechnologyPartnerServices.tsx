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
    kicker: "01 — Mobile Applications",
    title: "Healthcare Mobile App Development",
    description:
      "Develop intuitive mobile applications that support patient engagement, appointment scheduling, healthcare communication and digital accessibility.",
    tags: ["Patient Engagement", "Appointment Scheduling"],
    cta: "Explore Mobile App Development",
    href: "/industries/healthcare-mobile-app-development/",
  },
  {
    kicker: "02 — Web Platforms",
    title: "Healthcare Web Application Development",
    description:
      "Build scalable web applications for healthcare management, patient portals, administrative operations and digital service delivery.",
    tags: ["Patient Portals", "React, Next.js & .NET Core"],
    cta: "Explore Web Application Development",
    href: "/industries/healthcare-web-application-development/",
  },
  {
    kicker: "03 — Data & Intelligence",
    title: "Healthcare Data & AI Solutions",
    description:
      "Transform healthcare data into meaningful insights through data engineering, analytics, business intelligence and artificial intelligence.",
    tags: ["Data Engineering", "Analytics & AI"],
    cta: "Explore Healthcare Data & AI",
    href: "/industries/healthcare-data-ai-solutions",
  },
  {
    kicker: "04 — Autonomous Workflows",
    title: "Healthcare Agentic AI Development",
    description:
      "Develop intelligent AI agents to assist with information retrieval, operational workflows, document processing and task automation.",
    tags: ["Azure OpenAI & RAG", "Task Automation"],
    cta: "Explore Agentic AI Development",
    href: "/industries/healthcare-agentic-ai-development",
  },
  {
    kicker: "05 — Low-Code & BI",
    title: "Healthcare Power Platform Solutions",
    description:
      "Improve operational efficiency with custom Power Apps, automated workflows using Power Automate and actionable Power BI dashboards.",
    tags: ["Power Apps & Automate", "Power BI Dashboards"],
    cta: "Explore Power Platform Solutions",
    href: "/industries/healthcare-power-platform-solutions",
  },
  {
    kicker: "06 — Data Modernization",
    title: "Healthcare Migration to Microsoft Fabric",
    description:
      "Modernize healthcare data infrastructure by migrating legacy data warehouses, Azure Synapse, SQL Server and Azure Data Factory workloads to Microsoft Fabric.",
    tags: ["Microsoft Fabric & OneLake", "Synapse & SQL Migration"],
    cta: "Explore Microsoft Fabric Migration",
    href: "/industries/healthcare-migration-to-microsoft-fabric",
  },
];

export const HealthcareTechnologyPartnerServices = () => {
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
    <section id="services" className="relative w-full bg-transparent">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-12 lg:pt-16 pb-0 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            OUR HEALTHCARE TECHNOLOGY SERVICES
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Technology Capabilities for <br />
          <span className="text-[#FF6B2C]">the Healthcare Industry</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Explore our healthcare technology services designed to support healthcare organizations in their digital transformation journey. From custom web and mobile applications to healthcare data engineering, AI agents, Power Platform automation, and Microsoft Fabric modernization, we build scalable solutions aligned with your operational goals.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackCards
        cards={cards}
        heading="Technology Capabilities for the Healthcare Industry"
        hideHeader={true}
        showProgress={false}
        height="clamp(470px, 64vh, 560px)"
        stepHeight="52svh"
        snap={false}
        virtualizeBackgrounds={true}
        useFlowButton={true}
      />
    </section>
  );
};

export default HealthcareTechnologyPartnerServices;
