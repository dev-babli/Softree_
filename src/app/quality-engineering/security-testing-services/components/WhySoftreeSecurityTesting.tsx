"use client";

import {
  Users,
  Bot,
  Search,
  ShieldCheck,
  Database,
  Expand,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const whyChoose: WhyChooseItem[] = [
  {
    icon: Users,
    title: "Dedicated Security Testing Expertise",
    desc: "Work with experienced security testing engineers focused on identifying vulnerabilities and improving application security.",
  },
  {
    icon: Bot,
    title: "Scalable Security Testing Frameworks",
    desc: "Build reusable security testing frameworks that support web, mobile, API, enterprise, and regression testing.",
  },
  {
    icon: Search,
    title: "Identify Vulnerabilities Earlier",
    desc: "Detect security weaknesses earlier in the software lifecycle and provide development teams with actionable findings.",
  },
  {
    icon: ShieldCheck,
    title: "Built for Continuous Security",
    desc: "Integrate security testing into CI/CD pipelines to continuously validate application security and release readiness.",
  },
  {
    icon: Database,
    title: "End-to-End Security QA",
    desc: "Combine application, API, mobile, vulnerability, regression, and security testing practices across the software lifecycle.",
  },
  {
    icon: Expand,
    title: "Flexible Security Testing Partnership",
    desc: "Scale security testing resources according to your application needs, project requirements, release schedules, and long-term security goals.",
  },
];

export default function WhySoftreeSecurityTesting() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Softree"
      headingPrefix="Why Partner With Softree for"
      headingAccent="Security Testing?"
      whyChoose={whyChoose}
      feedbackHeading="Trusted by Software Teams"
    />
  );
}
