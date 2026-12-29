"use client";

import React from "react";
import { typography } from "@/lib/typography";
import TiltStackCards, { type TiltStackCard } from "@/components/ui/tilt-stack-cards";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { FlowButton } from "@/components/ui/flow-button";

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
    kicker: "Pipeline Assessment",
    title: "ETL Pipeline Assessment",
    description:
      "Evaluate existing ETL workflows, data sources, transformations, and dependencies to identify processing bottlenecks and optimization opportunities.",
    tags: ["Workflow Audit", "Bottleneck Analysis"],
  },
  {
    kicker: "Performance Tuning",
    title: "ETL Performance Optimization",
    description:
      "Improve pipeline execution through optimized transformations, query performance, resource utilization, and efficient processing workflows.",
    tags: ["Query Tuning", "Resource Efficiency"],
  },
  {
    kicker: "Data Transformation",
    title: "Data Transformation Optimization",
    description:
      "Streamline complex data transformations, reduce unnecessary processing, and improve the consistency and efficiency of enterprise data workflows.",
    tags: ["Data Modeling", "Transformation Tuning"],
  },
  {
    kicker: "Incremental Loading",
    title: "Incremental Loading & Data Processing",
    description:
      "Implement suitable incremental data loading and change data capture approaches to process changing datasets more efficiently.",
    tags: ["Incremental Loads", "Change Data Capture"],
  },
  {
    kicker: "ETL & ELT Modernization",
    title: "ETL & ELT Modernization",
    description:
      "Modernize traditional ETL architectures with scalable ETL and ELT solutions using Microsoft Fabric, Azure, AWS, and modern data engineering technologies.",
    tags: ["Microsoft Fabric", "Azure & AWS"],
  },
  {
    kicker: "Pipeline Orchestration",
    title: "Data Pipeline Orchestration",
    description:
      "Improve workflow scheduling, pipeline dependencies, execution sequences, and automation to support reliable enterprise data integration.",
    tags: ["Workflow Scheduling", "Pipeline Automation"],
  },
  {
    kicker: "Data Quality",
    title: "Data Quality & Validation",
    description:
      "Strengthen data reliability through validation rules, consistency checks, transformation testing, and error-handling workflows.",
    tags: ["Validation Rules", "Data Reliability"],
  },
  {
    kicker: "Monitoring & Cost",
    title: "Pipeline Monitoring & Cost Optimization",
    description:
      "Identify inefficient workloads, monitor pipeline execution, optimize resource consumption, and improve the operational efficiency of data integration environments.",
    tags: ["Execution Monitoring", "Cost Efficiency"],
  },
];

export const ETLProcessOptimizationServices = () => {
  const cards: TiltStackCard[] = SERVICE_ITEMS.map((item, idx) => ({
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
    <section id="services" className="relative w-full bg-transparent pt-12 lg:pt-16">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-0 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="flex flex-col items-start text-left max-w-4xl">
          <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
            <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
              ETL PROCESS OPTIMIZATION CAPABILITIES
            </span>
          </div>

          <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
            ETL Process <span className="text-[#FF6B2C]">Optimization Services</span>
          </h2>

          <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
            Optimize enterprise data integration with scalable ETL and ELT solutions. Softree Technology helps businesses improve pipeline performance, streamline data transformations, strengthen data quality, and build reliable data workflows across modern cloud platforms.
          </p>
        </div>

        <div className="shrink-0">
          <FlowButton
            href="/services/data-migration-services"
            text="Explore Data Migration Services"
            variant="orange-filled"
          />
        </div>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackCards
        cards={cards}
        heading="ETL Process Optimization Services"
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

export default ETLProcessOptimizationServices;
