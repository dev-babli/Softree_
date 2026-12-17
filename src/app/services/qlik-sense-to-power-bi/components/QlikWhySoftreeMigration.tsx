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
    title: "Offshore BI Engineering Teams",
    desc: "Access experienced, pre-vetted BI engineers with deep expertise in Qlik Sense, Set Analysis, DAX modeling, and Power BI.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver BI migrations under your consulting brand while Softree handles QVD refactoring, Star Schema design, and QA behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated offshore pods, fixed-scope app migration batches, or on-demand specialists.",
  },
  {
    icon: BrainCircuit,
    title: "AI, Fabric & Modern BI Expertise",
    desc: "Build and modernize solutions across Microsoft Fabric, Direct Lake, Copilot for Power BI, Paginated Reports, and Power Automate.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your internal analytics team, from Qlik discovery through dual-run validation and cutover.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to accelerate Qlik retirement while slashing BI licensing and delivery TCO.",
  },
];

export default function QlikWhySoftreeMigration() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
    />
  );
}
