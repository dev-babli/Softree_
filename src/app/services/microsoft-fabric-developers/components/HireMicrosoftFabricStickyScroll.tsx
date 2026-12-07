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
    kicker: "01 — Lakehouse",
    title: "Microsoft Fabric Lakehouse Development",
    description:
      "Build scalable Lakehouse solutions using OneLake, Delta Lake, and medallion architecture to manage structured and unstructured data.",
    tags: ["OneLake Data Management", "Medallion Architecture"],
  },
  {
    kicker: "02 — Data Warehouse",
    title: "Microsoft Fabric Data Warehouse Development",
    description:
      "Develop modern data warehouses using Fabric Warehouse, SQL, and dimensional modeling to support business reporting and analytics.",
    tags: ["SQL-Based Data Warehousing", "Dimensional Data Modeling"],
  },
  {
    kicker: "03 — OneLake",
    title: "OneLake Architecture & Data Management",
    description:
      "Centralize organizational data with OneLake architecture, shortcuts, and data management strategies for seamless access across workloads.",
    tags: ["OneLake Architecture", "Data Shortcuts & Integration"],
  },
  {
    kicker: "04 — Data Factory",
    title: "Data Factory & ETL Development",
    description:
      "Build data integration workflows using Fabric Data Factory pipelines and Dataflows Gen2 to extract, transform, and load data.",
    tags: ["Data Factory Pipelines", "Dataflows Gen2 Development"],
  },
  {
    kicker: "05 — Apache Spark",
    title: "Apache Spark & Notebook Development",
    description:
      "Develop scalable data processing solutions using PySpark, Spark SQL, and Fabric notebooks for complex data transformation.",
    tags: ["PySpark & Spark SQL", "Fabric Notebook Development"],
  },
  {
    kicker: "06 — Automation",
    title: "Data Pipeline Development & Automation",
    description:
      "Create automated data workflows with orchestration, scheduling, monitoring, and error handling for reliable data processing.",
    tags: ["Pipeline Orchestration", "Automated Data Workflows"],
  },
  {
    kicker: "07 — Power BI Integration",
    title: "Power BI & Microsoft Fabric Integration",
    description:
      "Connect Fabric Lakehouses and Warehouses with Power BI to deliver integrated reporting, semantic models, and business intelligence solutions.",
    tags: ["Power BI Semantic Models", "Fabric Analytics Integration"],
  },
  {
    kicker: "08 — Migration & Optimization",
    title: "Data Migration & Performance Optimization",
    description:
      "Modernize legacy data platforms by migrating workloads to Microsoft Fabric and optimizing data pipelines, queries, and processing performance.",
    tags: ["Legacy Data Platform Migration", "Query & Pipeline Optimization"],
  },
];

export const HireMicrosoftFabricStickyScroll = () => {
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
            SKILLED DEVELOPERS ACROSS THE MICROSOFT FABRIC ECOSYSTEM
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Microsoft Fabric Developers <br />
          <span className="text-[#FF6B2C]">
            with the Technical Skills Your Business Needs
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Find Microsoft Fabric developers who can build modern data platforms, streamline data engineering, and deliver scalable analytics solutions. Our developers bring expertise across OneLake, Lakehouse, Data Warehouse, Data Factory, Spark, and Power BI integration.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackScroll
        cards={cards}
        heading="Microsoft Fabric Developers with the Technical Skills Your Business Needs"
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

export default HireMicrosoftFabricStickyScroll;
export { HireMicrosoftFabricStickyScroll as StickyScroll };
