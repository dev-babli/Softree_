"use client";

import {
  Users,
  Bot,
  ShieldCheck,
  Database,
  Search,
  Expand,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: Users,
    title: "Offshore Logistics Testing Partner",
    desc: "Extend your engineering organization with an offshore logistics testing team.",
  },
  {
    icon: Bot,
    title: "Logistics + Automation Expertise",
    desc: "Combine logistics testing expertise with automated quality engineering.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance Focus",
    desc: "Protect shipment and customer data with security, privacy, access control, and compliance testing.",
  },
  {
    icon: Database,
    title: "Logistics Technology Experience",
    desc: "TMS, WMS, EDI, carrier APIs, visibility platforms, data, and logistics applications.",
  },
  {
    icon: Search,
    title: "End-to-End Testing Capability",
    desc: "Test logistics applications across functional, API, integration, security, performance, and regression scenarios.",
  },
  {
    icon: Expand,
    title: "White-Label Friendly",
    desc: "Support technology partners and consulting firms behind their brand.",
  },
];

export default function WhySoftreeLogisticsTesting() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Softree"
      headingPrefix="Why Partner With Softree for"
      headingAccent="Logistics Testing?"
      whyChoose={whyChoose}
      feedbackHeading="Trusted by Logistics Teams"
    />
  );
}
