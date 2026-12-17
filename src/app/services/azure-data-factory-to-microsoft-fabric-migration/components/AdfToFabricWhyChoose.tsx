"use client";

import {
  Layers,
  GitMerge,
  Database,
  Zap,
  ShieldCheck,
  Settings,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: Layers,
    title: "Migration Architecture",
    desc: "Design future-proof data lakehouse architectures on Microsoft Fabric aligned with business goals.",
  },
  {
    icon: GitMerge,
    title: "Automated Conversion",
    desc: "Accelerate migration with programmatic conversion of legacy ADF and SSIS pipelines to Fabric.",
  },
  {
    icon: Database,
    title: "Unified Data Platform",
    desc: "Consolidate scattered data silos into a single source of truth on OneLake.",
  },
  {
    icon: Zap,
    title: "Performance Tuning",
    desc: "Optimize Spark notebooks and DirectLake BI models for sub-second query performance.",
  },
  {
    icon: ShieldCheck,
    title: "Governance & Security",
    desc: "Implement Purview data lineage, access controls, and sensitivity labels across your data estate.",
  },
  {
    icon: Settings,
    title: "Zero-Downtime Execution",
    desc: "Ensure seamless cutover with parallel runs, data parity validation, and CI/CD pipelines.",
  },
];

export default function AdfToFabricWhyChoose() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Softree"
      headingPrefix="Your Dedicated"
      headingAccent="Microsoft Fabric Migration Team"
      description={"We don't just move your data.\nWe re-engineer your data platform for the AI era."}
      whyChoose={whyChoose}
    />
  );
}
