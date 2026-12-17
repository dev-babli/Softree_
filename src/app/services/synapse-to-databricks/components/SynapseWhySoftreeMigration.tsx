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
    title: "Offshore Azure & Databricks Teams",
    desc: "Access experienced, pre-vetted data engineers with deep expertise in Azure Synapse, T-SQL, Apache Spark, and Databricks.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver Synapse migrations under your consulting brand while Softree handles T-SQL refactoring, QA, and validation behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated offshore pods, fixed-scope migration waves, or on-demand specialists.",
  },
  {
    icon: BrainCircuit,
    title: "AI, Lakehouse & Cloud Expertise",
    desc: "Build and modernize solutions across Delta Lake, Unity Catalog, Photon SQL, MLflow, Azure, and modern AI pipelines.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your internal data team, from Synapse discovery through dual-run validation and cutover.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to accelerate Synapse retirement while reducing migration and cloud compute TCO.",
  },
];

export default function SynapseWhySoftreeMigration() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
    />
  );
}
