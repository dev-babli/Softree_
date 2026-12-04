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

const SKILL_ITEMS = [
  {
    kicker: "01 — SharePoint Online",
    title: "SharePoint Online Development",
    description:
      "Build modern sites, collaboration portals, custom lists, document libraries, hub architectures, and structured governance tailored for your Microsoft 365 organization.",
    tags: ["Modern Sites & Portals", "Lists & Document Libraries"],
  },
  {
    kicker: "02 — SPFx Engineering",
    title: "SharePoint Framework (SPFx) Development",
    description:
      "Develop custom SPFx web parts, application customizers, field customizers, and Adaptive Card Extensions using React, TypeScript, PnP JS, and Fluent UI.",
    tags: ["Custom Web Parts & Customizers", "React & TypeScript SPFx"],
  },
  {
    kicker: "03 — Microsoft 365 Ecosystem",
    title: "SharePoint & Microsoft 365 Integration",
    description:
      "Connect SharePoint Online with Microsoft Graph, Microsoft Teams, Outlook, OneDrive, and external enterprise applications for unified data access and collaboration.",
    tags: ["Microsoft Graph & M365", "External App Integration"],
  },
  {
    kicker: "04 — Workflow Automation",
    title: "Power Automate Development",
    description:
      "Implement SharePoint workflow automation with Power Automate to streamline document approvals, notifications, onboarding, and cross-system business processes.",
    tags: ["SharePoint Workflow Automation", "Business Process Flows"],
  },
  {
    kicker: "05 — Custom Business Apps",
    title: "Power Apps Development",
    description:
      "Build custom SharePoint list forms, canvas apps, and model-driven business applications connected directly to SharePoint Online and Microsoft Dataverse.",
    tags: ["Custom Forms & Canvas Apps", "SharePoint Application Development"],
  },
  {
    kicker: "06 — APIs & Customization",
    title: "SharePoint API & Customization",
    description:
      "Extend SharePoint functionality using SharePoint REST APIs, PnP JS, webhooks, Azure Functions, and custom backend services for tailored enterprise workflows.",
    tags: ["SharePoint API & PnP JS", "Webhooks & Custom Extensions"],
  },
  {
    kicker: "07 — Platform Modernization",
    title: "SharePoint Migration & Modernization",
    description:
      "Deliver SharePoint migration services from legacy SharePoint Server, classic sites, and file shares to modern SharePoint Online architectures with minimal disruption.",
    tags: ["SharePoint Migration Services", "Classic to Modern Upgrades"],
  },
  {
    kicker: "08 — Ongoing Reliability",
    title: "SharePoint Maintenance & Support",
    description:
      "Provide ongoing troubleshooting, SPFx package upgrades, performance tuning, permission audits, and continuous enhancements for production SharePoint portals.",
    tags: ["SPFx Upgrades & Troubleshooting", "Performance & Security Audits"],
  },
];

export const SharePointDeveloperSkills = () => {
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
    <section id="skills" className="relative w-full bg-transparent">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-12 lg:pt-16 pb-0 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            SKILLED DEVELOPERS ACROSS THE SHAREPOINT ECOSYSTEM
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          SharePoint Developer Skills Across <br />
          <span className="text-[#FF6B2C]">
            SharePoint Online, SPFx &amp; Microsoft 365
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Explore SharePoint development expertise across modern collaboration platforms, custom application development, frontend technologies, API integrations, and workflow automation. Our capabilities cover SharePoint Online, SPFx, React, TypeScript, PnP JS, Power Platform, and Microsoft 365 integrations.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackCards
        cards={cards}
        heading="SharePoint Developer Skills Across SharePoint Online, SPFx & Microsoft 365"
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

export default SharePointDeveloperSkills;
