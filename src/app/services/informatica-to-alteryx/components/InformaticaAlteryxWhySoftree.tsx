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
    title: "Offshore Analytics Engineering Teams",
    desc: "Access experienced, pre-vetted engineers with deep expertise in Informatica PowerCenter, Alteryx Designer, and Alteryx Server.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver workflow migrations under your consulting brand while Softree handles XML parsing, .yxmd conversion, QA, and validation.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated offshore pods, fixed-scope workflow batches, or on-demand specialists.",
  },
  {
    icon: BrainCircuit,
    title: "In-DB, Spatial & Cloud Expertise",
    desc: "Build and modernize workflows across Alteryx In-DB, Snowflake, Databricks, Power BI, and Alteryx Analytics Cloud.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your internal analytics team, from repository audit through dual-run validation and cutover.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to accelerate PowerCenter retirement while slashing ETL licensing and delivery TCO.",
  },
];

export default function InformaticaAlteryxWhySoftree() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
    />
  );
}
