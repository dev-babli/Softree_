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

const FABRIC_HEALTHCARE_ITEMS = [
  {
    kicker: "01 — OneLake Healthcare Foundation",
    title: "Unified OneLake & Medallion Lakehouses",
    description:
      "Consolidate siloed EHR, claims, lab, and billing databases into governed bronze-silver-gold Delta Parquet tables inside OneLake.",
    tags: ["OneLake & Delta Parquet", "Medallion Lakehouse"],
  },
  {
    kicker: "02 — SSIS & ETL Modernization",
    title: "Legacy SSIS & ADF to Fabric Data Factory",
    description:
      "Migrate brittle on-premises SSIS packages, stored procedures, and Informatica jobs into scalable Fabric Data Pipelines and Dataflows Gen2.",
    tags: ["Fabric Data Factory", "PySpark & Dataflows Gen2"],
  },
  {
    kicker: "03 — Healthcare Data Solutions",
    title: "FHIR, HL7 & DICOM Ingestion in Fabric",
    description:
      "Deploy Microsoft Fabric healthcare data foundations to ingest, normalize, and query clinical FHIR R4, HL7 v2, and imaging metadata.",
    tags: ["FHIR R4 & HL7 v2", "Healthcare Data Foundations"],
  },
  {
    kicker: "04 — Synapse & SQL Server Migration",
    title: "Legacy Warehouse to Fabric Warehouse",
    description:
      "Transition SQL Server, Azure Synapse, and Teradata clinical warehouses into elastic Fabric Warehouses with zero-downtime parity checks.",
    tags: ["Fabric Warehouse T-SQL", "Automated Data Parity"],
  },
  {
    kicker: "05 — Power BI Direct Lake",
    title: "Real-Time Clinical & RCM BI Dashboards",
    description:
      "Upgrade slow import-mode reports to Power BI Direct Lake over OneLake for sub-second bed occupancy, ED throughput, and claims analytics.",
    tags: ["Power BI Direct Lake", "Zero-Copy Semantic Models"],
  },
  {
    kicker: "06 — Real-Time Intelligence",
    title: "Eventstreams for Clinical Telemetry & Alerts",
    description:
      "Stream real-time ADT patient movement events, lab turnaround metrics, and IoT medical device telemetry with Fabric Eventhouse.",
    tags: ["Fabric Eventstreams", "KQL & Real-Time Alerts"],
  },
  {
    kicker: "07 — Purview & HIPAA Governance",
    title: "PHI Security, Lineage & Access Controls",
    description:
      "Enforce column-level PHI masking, Entra ID RBAC, Microsoft Purview lineage, and Private Link isolation across every Fabric workspace.",
    tags: ["Microsoft Purview", "PHI Masking & Audit"],
  },
  {
    kicker: "08 — Data Science & Clinical AI",
    title: "MLflow, Predictive Models & Copilot Readiness",
    description:
      "Prepare clean, governed OneLake clinical datasets to power readmission prediction, staffing models, and grounded healthcare AI.",
    tags: ["Fabric Data Science", "AI-Ready Clinical Data"],
  },
];

export const HealthcareFabricTiltStack = () => {
  const cards: TiltStackCard[] = FABRIC_HEALTHCARE_ITEMS.map((item, idx) => ({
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
            HEALTHCARE MICROSOFT FABRIC CAPABILITIES
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Microsoft Fabric Engineers <br />
          <span className="text-[#FF6B2C]">
            Built for Healthcare Data Migration
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Partner with Microsoft Fabric developers who migrate legacy healthcare warehouses, SSIS workflows, and EHR feeds into HIPAA-ready OneLake lakehouses and Power BI Direct Lake analytics.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackScroll
        cards={cards}
        heading="Microsoft Fabric Engineers Built for Healthcare Data Migration"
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

export default HealthcareFabricTiltStack;
