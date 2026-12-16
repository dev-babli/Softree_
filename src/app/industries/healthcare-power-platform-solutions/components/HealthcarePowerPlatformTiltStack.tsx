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

const HEALTHCARE_PP_ITEMS = [
  {
    kicker: "01 — Power Apps for Care Teams",
    title: "Custom Clinical & Patient Power Apps",
    description:
      "Build responsive canvas and model-driven Power Apps for patient intake, ward rounding, bed tracking, and care coordination.",
    tags: ["Canvas & Model-Driven Apps", "Mobile & Tablet Care UI"],
  },
  {
    kicker: "02 — Power Automate Workflows",
    title: "Automated Referrals, Prior Auths & Approvals",
    description:
      "Eliminate manual clinical paperwork with cloud and desktop flows automating referrals, insurance verification, and discharge checklists.",
    tags: ["Cloud & RPA Flows", "AI Builder Document OCR"],
  },
  {
    kicker: "03 — Power BI Healthcare Analytics",
    title: "Clinical, Operational & RCM Power BI Dashboards",
    description:
      "Deliver real-time visibility into bed occupancy, ED wait times, surgical suite utilization, and claims denials with Microsoft Fabric.",
    tags: ["Power BI & Microsoft Fabric", "Real-Time Clinical KPIs"],
  },
  {
    kicker: "04 — Microsoft Dataverse",
    title: "HIPAA-Ready Healthcare Data Modeling",
    description:
      "Structure patient, encounter, and operational records in Microsoft Dataverse with role-based PHI security and audit trails.",
    tags: ["Dataverse Schema Design", "Column-Level PHI Security"],
  },
  {
    kicker: "05 — Copilot Studio",
    title: "Patient Triage & Staff Copilot Agents",
    description:
      "Deploy conversational Copilot Studio agents grounded in clinical protocols and scheduling APIs to assist patients and care coordinators.",
    tags: ["Copilot Studio Agents", "Grounded Clinical RAG"],
  },
  {
    kicker: "06 — FHIR & EHR Connectors",
    title: "Custom FHIR R4, HL7 & EHR Integrations",
    description:
      "Connect Power Platform apps and flows to EHR systems, Azure Health Data Services, and lab platforms via secure custom connectors.",
    tags: ["FHIR R4 Custom Connectors", "Bi-Directional EHR Sync"],
  },
  {
    kicker: "07 — Power Pages Portals",
    title: "External Patient, Provider & Partner Portals",
    description:
      "Launch secure Power Pages portals for patient onboarding, provider credentialing, and referral status tracking with Entra ID.",
    tags: ["Power Pages Portals", "External Auth & RBAC"],
  },
  {
    kicker: "08 — Governance & ALM",
    title: "Managed Environments, DLP & CI/CD Pipelines",
    description:
      "Enforce Data Loss Prevention policies, environment isolation, and automated Power Platform deployment pipelines across clinics.",
    tags: ["DLP & Managed Environments", "Automated Solution ALM"],
  },
];

export const HealthcarePowerPlatformTiltStack = () => {
  const cards: TiltStackCard[] = HEALTHCARE_PP_ITEMS.map((item, idx) => ({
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
            HEALTHCARE POWER PLATFORM CAPABILITIES
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Healthcare Power Platform Engineers <br />
          <span className="text-[#FF6B2C]">
            with the Technical Depth Your Care Workflows Need
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Partner with Microsoft Power Platform developers who build HIPAA-ready Power Apps, Power Automate flows, Power BI dashboards, Dataverse schemas, and Copilot Studio agents for healthcare teams.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackScroll
        cards={cards}
        heading="Healthcare Power Platform Engineers with the Technical Depth Your Care Workflows Need"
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

export default HealthcarePowerPlatformTiltStack;
