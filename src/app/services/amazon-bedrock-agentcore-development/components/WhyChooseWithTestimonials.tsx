"use client";

import {
  BrainCircuit,
  Bot,
  Plug,
  Database,
  Cloud,
  Settings,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: BrainCircuit,
    title: "AI Architecture",
    desc: "Design scalable agentic AI architectures aligned with your business requirements.",
  },
  {
    icon: Bot,
    title: "Agent Development",
    desc: "Build intelligent AI agents for reasoning, planning, tool use, and execution.",
  },
  {
    icon: Plug,
    title: "MCP & API Integration",
    desc: "Connect agents with MCP servers, APIs, databases, and enterprise systems.",
  },
  {
    icon: Database,
    title: "RAG",
    desc: "Connect AI agents with secure enterprise knowledge and trusted data.",
  },
  {
    icon: Cloud,
    title: "Cloud Engineering",
    desc: "Build and deploy scalable agentic AI solutions on AWS.",
  },
  {
    icon: Settings,
    title: "DevOps & Enterprise Integration",
    desc: "Ensure reliable deployment, monitoring, security, and enterprise connectivity.",
  },
];

export default function WhyChooseWithTestimonials() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Softree"
      headingPrefix="Your Offshore"
      headingAccent="Agentic AI Engineering Team"
      description={"We don't just configure AgentCore.\nWe engineer the complete solution around it."}
      whyChoose={whyChoose}
    />
  );
}
