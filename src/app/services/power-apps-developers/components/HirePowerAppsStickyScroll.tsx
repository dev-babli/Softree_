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
    kicker: "01 — Canvas Apps",
    title: "Power Apps Canvas App Development",
    description:
      "Build responsive, user-friendly Canvas Apps tailored to specific business processes, with customized screens, forms, controls, and interactive user experiences.",
    tags: ["Custom Application Interfaces", "Responsive App Development"],
  },
  {
    kicker: "02 — Model-Driven Apps",
    title: "Power Apps Model-Driven App Development",
    description:
      "Develop structured business applications using Dataverse, model-driven forms, views, dashboards, and business process flows to manage complex operations.",
    tags: ["Dataverse-Driven Applications", "Business Process Flows"],
  },
  {
    kicker: "03 — Dataverse Architecture",
    title: "Microsoft Dataverse Development",
    description:
      "Design and manage Dataverse environments with custom tables, relationships, business rules, and security roles to create reliable application data foundations.",
    tags: ["Custom Tables & Relationships", "Data Modeling & Security Roles"],
  },
  {
    kicker: "04 — Workflow Automation",
    title: "Power Automate Integration",
    description:
      "Connect Power Apps with automated workflows for approvals, notifications, task management, and business process automation using Power Automate.",
    tags: ["Automated Approval Workflows", "Cloud & Desktop Flows"],
  },
  {
    kicker: "05 — Microsoft 365 Ecosystem",
    title: "SharePoint & Microsoft 365 Integration",
    description:
      "Integrate Power Apps with SharePoint, Microsoft Teams, Outlook, and other Microsoft 365 services to build connected business application experiences.",
    tags: ["SharePoint Data Integration", "Microsoft 365 Connectivity"],
  },
  {
    kicker: "06 — APIs & Connectors",
    title: "Custom Connectors & API Integration",
    description:
      "Connect applications with external platforms and enterprise systems using REST APIs, custom connectors, and third-party service integrations.",
    tags: ["REST API Integration", "Custom Connector Development"],
  },
  {
    kicker: "07 — Custom UI Engineering",
    title: "Power Apps Component Framework (PCF)",
    description:
      "Extend application functionality with reusable custom components using the Power Apps Component Framework, JavaScript, TypeScript, and React.",
    tags: ["Custom UI Components", "Reusable Component Development"],
  },
  {
    kicker: "08 — Governance & Scale",
    title: "Power Platform Security & Optimization",
    description:
      "Improve application reliability through role-based access, environment management, performance optimization, solution deployment, and governance practices.",
    tags: [
      "Role-Based Access & Governance",
      "Application Performance Optimization",
    ],
  },
];

export const HirePowerAppsStickyScroll = () => {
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
      {/* Top Section Header (Eyebrow, Heading, Description placed at top above the cards) */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-12 sm:pt-16 md:pt-20 pb-0 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            SKILLED DEVELOPERS ACROSS THE MICROSOFT POWER PLATFORM ECOSYSTEM
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Power Apps Developers <br />
          <span className="text-[#FF6B2C]">
            with the Technical Skills Your Business Needs
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Find Power Apps developers who can build custom business applications, automate workflows, and connect enterprise systems. Our developers bring expertise across Canvas Apps, Model-Driven Apps, Dataverse, Power Automate, and Microsoft integrations to deliver scalable applications aligned with your business requirements.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackScroll
        cards={cards}
        heading="Power Apps Developers with the Technical Skills Your Business Needs"
        hideHeader={true}
        showProgress={false}
        height="clamp(500px, 64vh, 560px)"
        stepHeight="52svh"
        snap={false}
        virtualizeBackgrounds={true}
      />
    </section>
  );
};

export default HirePowerAppsStickyScroll;
export { HirePowerAppsStickyScroll as StickyScroll };
