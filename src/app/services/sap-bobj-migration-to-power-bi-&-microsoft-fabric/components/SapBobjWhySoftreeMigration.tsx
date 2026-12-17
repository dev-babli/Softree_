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
    desc: "Access experienced, pre-vetted BI architects with deep expertise in SAP BusinessObjects, DAX modeling, and Microsoft Fabric.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver reporting migrations under your consulting brand while Softree handles universe deconstruction, QA, and validation behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated squads, fixed-price phase deliveries, or on-demand offshore specialists.",
  },
  {
    icon: BrainCircuit,
    title: "AI, Microsoft & Modern BI Expertise",
    desc: "Build and modernize solutions across Copilot for Power BI, Microsoft Fabric, DAX, and automated data pipelines.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your internal data team, from discovery and universe mapping through production cutover.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to increase delivery capacity while maintaining quality and continuity.",
  },
];

export default function SapBobjWhySoftreeMigration() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
    />
  );
}
