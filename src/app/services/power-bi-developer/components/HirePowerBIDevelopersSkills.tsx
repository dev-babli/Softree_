"use client";

import React from "react";
import { typography } from "@/lib/typography";
import TiltStackCards, {
  type TiltStackCard,
} from "@/components/ui/tilt-stack-cards";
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
    kicker: "01 — Interactive Dashboards",
    title: "Power BI Dashboard Development",
    description:
      "Develop interactive dashboards, executive reports, KPI scorecards, and customized visualizations that make complex business data easier to understand.",
    tags: ["Interactive KPI Scorecards", "Custom Executive Visualizations"],
  },
  {
    kicker: "02 — Analytical Formulas",
    title: "DAX Development",
    description:
      "Create calculated columns, measures, time intelligence calculations, and advanced DAX expressions to support business reporting and analytical requirements.",
    tags: ["Calculated Columns & Measures", "Time-Intelligence Calculations"],
  },
  {
    kicker: "03 — ETL & Cleansing",
    title: "Power Query & Data Transformation",
    description:
      "Extract, clean, transform, and combine data from multiple sources using Power Query and M language to prepare reliable reporting datasets.",
    tags: ["M Language Transformations", "Multi-Source Data Cleansing"],
  },
  {
    kicker: "04 — Semantic Architecture",
    title: "Data Modeling & Architecture",
    description:
      "Design efficient data models using relationships, fact tables, dimension tables, and star schemas to support accurate reporting and optimized performance.",
    tags: ["Star Schema Semantic Models", "Fact & Dimension Relationships"],
  },
  {
    kicker: "05 — Data Connectivity",
    title: "SQL & Data Source Integration",
    description:
      "Connect Power BI with SQL Server, MySQL, Excel, SharePoint, APIs, and other business data sources to create consolidated reporting environments.",
    tags: ["SQL Server & Cloud Connectors", "APIs, SharePoint & Excel"],
  },
  {
    kicker: "06 — Unified Analytics",
    title: "Microsoft Fabric Integration",
    description:
      "Work with Microsoft Fabric Lakehouse, Warehouse, Dataflows Gen2, pipelines, and OneLake to support modern data engineering and analytics workflows.",
    tags: ["Lakehouse, Warehouse & OneLake", "Dataflows Gen2 & Pipelines"],
  },
  {
    kicker: "07 — Cloud Publishing",
    title: "Power BI Service & Deployment",
    description:
      "Publish reports, configure scheduled refresh, manage workspaces, implement sharing, and support report distribution through Power BI Service.",
    tags: ["Workspaces & Scheduled Refresh", "Secure Report Distribution"],
  },
  {
    kicker: "08 — Query & Model Tuning",
    title: "Power BI Performance Optimization",
    description:
      "Improve dashboard responsiveness through DAX optimization, data model improvements, query performance tuning, and efficient data transformation.",
    tags: ["DAX & Query Performance Tuning", "Semantic Model Optimization"],
  },
];

export const HirePowerBIDevelopersSkills = () => {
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
    <section className="relative w-full bg-transparent">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-12 lg:pt-16 pb-0 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            SKILLED DEVELOPERS ACROSS THE MICROSOFT BI ECOSYSTEM
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Power BI Developer Capabilities &amp; <br />
          <span className="text-[#FF6B2C]">
            Technical Skills You Need
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Work with a Power BI developer equipped with the technical expertise for Power BI dashboard development, semantic data modeling, DAX, Power Query, SQL integration, and Microsoft Fabric.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackCards
        cards={cards}
        heading="Hire Power BI Developers with the Technical Skills You Need"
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

export default HirePowerBIDevelopersSkills;
