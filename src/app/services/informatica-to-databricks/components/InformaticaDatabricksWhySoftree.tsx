"use client";

import {
  Users,
  Tag,
  Expand,
  BrainCircuit,
  UserPlus,
  Globe,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: Users,
    title: "Offshore Lakehouse Engineering Teams",
    desc: "Access experienced, pre-vetted data engineers with deep expertise in Informatica PowerCenter, PySpark, Delta Live Tables, and Databricks.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver lakehouse migrations under your consulting brand while Softree handles XML transpilation, DLT refactoring, and QA behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated offshore pods, fixed-scope workflow batches, or on-demand specialists.",
  },
  {
    icon: BrainCircuit,
    title: "AI, Lakehouse & Cloud Expertise",
    desc: "Build and modernize solutions across Delta Lake, Unity Catalog, Photon SQL, MLflow, Azure, AWS, and modern AI pipelines.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your internal data team, from repository discovery through dual-run validation and cutover.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to accelerate PowerCenter retirement while slashing ETL licensing and delivery TCO.",
  },
];

export default function InformaticaDatabricksWhySoftree() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
    />
  );
}
