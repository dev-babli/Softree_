"use client";

import {
  BrainCircuit,
  Users,
  Tag,
  Expand,
  UserPlus,
  Globe,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: BrainCircuit,
    title: "Azure OpenAI Specialization",
    desc: "Focused Azure OpenAI consulting services and engineering across GPT-4o, Azure AI Foundry, Azure AI Search RAG, Microsoft Copilot, and enterprise AI governance.",
  },
  {
    icon: Users,
    title: "Offshore Engineering Teams",
    desc: "Access experienced, pre-vetted Azure OpenAI engineers that integrate seamlessly with your team, delivery timelines, and project workflows.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver Azure OpenAI solutions under your brand while Softree handles engineering, QA, security hardening, and production deployment.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale AI engineering capacity through dedicated teams, project-based delivery, or on-demand offshore resources as your needs evolve.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your AI engineering organization — from discovery and architecture through production deployment and governance.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global AI Delivery",
    desc: "Leverage India-based Azure OpenAI engineering teams to increase delivery capacity and reduce costs without compromising quality or security.",
  },
];

export function AzureOpenAIWhyChooseWithTestimonials() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Choose Softree for Azure OpenAI"
      headingAccent="Enterprise AI Impact"
      whyChoose={whyChoose}
    />
  );
}

export default AzureOpenAIWhyChooseWithTestimonials;
