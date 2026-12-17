"use client";

import {
  Users,
  Bot,
  ShieldCheck,
  Search,
  Database,
  Expand,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: Users,
    title: "Dedicated AI Testing Expertise",
    desc: "Work with experienced testing professionals focused on AI agents, LLM applications, RAG systems, intelligent workflows, and AI quality engineering.",
  },
  {
    icon: Bot,
    title: "Scalable AI Evaluation Frameworks",
    desc: "Build reusable evaluation frameworks that support AI agents, LLM applications, prompts, workflows, and enterprise AI systems.",
  },
  {
    icon: ShieldCheck,
    title: "Comprehensive AI Quality Validation",
    desc: "Evaluate AI accuracy, relevance, groundedness, safety, consistency, task completion, and application behavior.",
  },
  {
    icon: Search,
    title: "AI Security & Risk Testing",
    desc: "Identify AI-specific risks including prompt injection, data leakage, unsafe outputs, unauthorized actions, and insecure tool interactions.",
  },
  {
    icon: Database,
    title: "Continuous AI Testing",
    desc: "Integrate AI evaluation into development and CI/CD workflows to continuously validate AI behavior as applications evolve.",
  },
  {
    icon: Expand,
    title: "Flexible AI Testing Partnership",
    desc: "Scale AI testing resources around your product roadmap, AI architecture, development requirements, release schedules, and quality goals.",
  },
];

export default function WhySoftreeAgenticAITesting() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Softree"
      headingPrefix="Why Partner With Softree for"
      headingAccent="Agentic AI Testing?"
      whyChoose={whyChoose}
      feedbackHeading="Trusted by Software Teams"
    />
  );
}
