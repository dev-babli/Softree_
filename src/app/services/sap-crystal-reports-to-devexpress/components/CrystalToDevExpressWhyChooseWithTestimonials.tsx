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
    desc: "Certified .NET and reporting engineers with deep expertise across SAP Crystal Reports, DevExpress XtraReports, and C# expressions.",
  },
  {
    icon: Tag,
    title: "Zero-Variance Reconciliation",
    desc: "Automated pixel-level visual regression and mathematical data-diff testing guarantee 100% parity before production cutover.",
  },
  {
    icon: Expand,
    title: "Flexible Engagement Models",
    desc: "Turnkey project-based report migration waves, dedicated offshore engineering pods, or white-label partner capacity.",
  },
  {
    icon: BrainCircuit,
    title: "Modern .NET & Web Architecture",
    desc: "Migrate legacy 32-bit COM dependencies to native .NET 8/9, ASP.NET Core, Blazor, Angular, and React document viewers.",
  },
  {
    icon: UserPlus,
    title: "Seamless Team Extension",
    desc: "Work with Softree as an agile extension of your development team, collaborating via Azure DevOps, Jira, GitHub, and Slack.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage experienced India-based engineering teams to reduce migration costs by 60% while maintaining high engineering velocity.",
  },
];

export function CrystalToDevExpressWhyChooseWithTestimonials() {
  return (
    <WhyChooseTestimonialsSection
      headingPrefix="Engineered for"
      headingAccent="Precision & Scale"
      whyChoose={whyChoose}
    />
  );
}

export default CrystalToDevExpressWhyChooseWithTestimonials;
