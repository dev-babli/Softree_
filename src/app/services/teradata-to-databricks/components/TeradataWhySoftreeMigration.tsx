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
    title: "Offshore Data Engineering Teams",
    desc: "Access experienced, pre-vetted lakehouse engineers with deep expertise in Teradata BTEQ, Apache Spark, and Databricks.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver warehouse migrations under your consulting brand while Softree handles SQL conversion, QA, and reconciliation behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated offshore squads, fixed-scope migration waves, or on-demand specialists.",
  },
  {
    icon: BrainCircuit,
    title: "AI, Lakehouse & Cloud Expertise",
    desc: "Build and modernize solutions across Delta Lake, Unity Catalog, Photon SQL, Azure, AWS, and modern AI pipelines.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your internal data team, from BTEQ discovery through dual-run validation and cutover.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to accelerate Teradata retirement while reducing migration and licensing TCO.",
  },
];

export default function TeradataWhySoftreeMigration() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
    />
  );
}
