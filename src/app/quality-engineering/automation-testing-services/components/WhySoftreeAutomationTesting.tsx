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
    title: "Dedicated Automation Expertise",
    desc: "Work with experienced QA automation engineers focused on reliable, maintainable, and scalable test automation.",
  },
  {
    icon: Bot,
    title: "Scalable Automation Frameworks",
    desc: "Build reusable automation frameworks that support web, mobile, API, regression, and end-to-end testing as your application grows.",
  },
  {
    icon: ShieldCheck,
    title: "Accelerate Testing & Releases",
    desc: "Reduce repetitive manual testing, increase test coverage, and get faster feedback throughout your software development lifecycle.",
  },
  {
    icon: Database,
    title: "Built for Continuous Testing",
    desc: "Integrate automated tests into CI/CD pipelines to validate application changes continuously and improve release confidence.",
  },
  {
    icon: Search,
    title: "End-to-End Quality Engineering",
    desc: "Combine test automation with functional, API, integration, regression, performance, and end-to-end quality engineering practices.",
  },
  {
    icon: Expand,
    title: "Flexible Automation Partnership",
    desc: "Scale automation testing resources according to your application needs, project requirements, release schedules, and long-term quality goals.",
  },
];

export default function WhySoftreeAutomationTesting() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Softree"
      headingPrefix="Why Partner With Softree for"
      headingAccent="Automation Testing?"
      whyChoose={whyChoose}
      feedbackHeading="Trusted by Software Teams"
    />
  );
}
