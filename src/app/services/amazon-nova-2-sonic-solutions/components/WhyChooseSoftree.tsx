"use client";

import {
  BrainCircuit,
  Globe,
  Expand,
  Users,
  Tag,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: BrainCircuit,
    title: "AI ENGINEERING",
    desc: "Voice agents · Agentic workflows · RAG · Tool calling",
  },
  {
    icon: Globe,
    title: "MODERN APPLICATION ENGINEERING",
    desc: "React · FastAPI · WebSocket · APIs",
  },
  {
    icon: Expand,
    title: "CLOUD ENGINEERING",
    desc: "AWS · Docker · Kubernetes · Production deployment",
  },
  {
    icon: Users,
    title: "ENTERPRISE INTEGRATION",
    desc: "CRM · ERP · Business APIs · Knowledge systems",
  },
  {
    icon: Tag,
    title: "WHITE-LABEL DELIVERY",
    desc: "Your client. Your brand. Our engineering.\nExtend your team without building a complete AI engineering capability internally.",
  },
];

export default function WhyChooseSoftree() {
  return (
    <WhyChooseTestimonialsSection
      headingPrefix="Your Offshore Voice AI"
      headingAccent="Engineering Team"
      headingBreak
      whyChoose={whyChoose}
    />
  );
}
