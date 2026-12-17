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
    title: "Offshore RPA Engineering Teams",
    desc: "Access experienced, pre-vetted automation engineers with deep expertise in UiPath, Power Automate Cloud Flows, and Power Automate Desktop.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver RPA migrations under your consulting brand while Softree handles .xaml refactoring, API conversion, QA, and validation behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated RPA pods, fixed-scope bot migration batches, or on-demand offshore specialists.",
  },
  {
    icon: BrainCircuit,
    title: "AI, Microsoft & Modern Automation Expertise",
    desc: "Build and modernize workflows across AI Builder, Copilot Studio, Azure Logic Apps, Dataverse, and Microsoft Power Platform.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your Automation CoE, from bot inventory discovery through dual-run validation and cutover.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to accelerate RPA modernization while slashing per-bot licensing and delivery TCO.",
  },
];

export default function UiPathWhySoftreeMigration() {
  return (
    <WhyChooseTestimonialsSection
      whyChoose={whyChoose}
    />
  );
}
