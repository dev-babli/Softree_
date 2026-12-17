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
    title: "Dedicated Migration Engineers",
    desc: "Certified Power BI specialists with deep legacy expertise across Crystal Reports, SAP BusinessObjects, SQL, and DAX.",
  },
  {
    icon: Tag,
    title: "Zero-Variance Reconciliation",
    desc: "Automated parallel validation scripts guarantee 100% mathematical, subtotal, and formatting parity before go-live.",
  },
  {
    icon: Expand,
    title: "Flexible Engagement Models",
    desc: "Turnkey project-based migration waves, white-label partner capacity, or dedicated offshore engineering pods.",
  },
  {
    icon: BrainCircuit,
    title: "Dual Interactive & Paginated Delivery",
    desc: "Re-author analytical views as interactive Power BI dashboards while preserving pixel-perfect printouts via Paginated Reports (.rdl).",
  },
  {
    icon: UserPlus,
    title: "Seamless Team Extension",
    desc: "Collaborate directly via your Teams/Slack workflows, sprint ceremonies, and Azure DevOps or GitHub boards.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Offshore Advantage",
    desc: "Reduce migration and maintenance costs by 60% with experienced India-based engineering teams and overlapping US/UK hours.",
  },
];

export function CrystalReportsWhyChooseWithTestimonials() {
  return (
    <WhyChooseTestimonialsSection
      headingPrefix="Engineered for"
      headingAccent="Precision & Scale"
      whyChoose={whyChoose}
    />
  );
}

export default CrystalReportsWhyChooseWithTestimonials;
