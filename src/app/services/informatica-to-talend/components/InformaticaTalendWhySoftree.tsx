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
    title: "Offshore ETL Engineering Teams",
    desc: "Access experienced, pre-vetted data engineers with deep expertise in Informatica PowerCenter, Talend Studio, and Qlik Talend Cloud.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver ETL migrations under your consulting brand while Softree handles XML parsing, tMap conversion, QA, and validation behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated offshore pods, fixed-scope job conversion batches, or on-demand specialists.",
  },
  {
    icon: BrainCircuit,
    title: "Java, Cloud & Data Quality Expertise",
    desc: "Build and modernize pipelines across Talend Data Fabric, Snowflake, Databricks, Git/Maven CI/CD, and Talend Data Quality.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your internal data team, from repository audit through dual-run validation and cutover.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to accelerate PowerCenter retirement while slashing ETL licensing and delivery TCO.",
  },
];

export default function InformaticaTalendWhySoftree() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
    />
  );
}
