"use client";

import {
  Briefcase,
  FileBarChart2,
  Layers,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const CYBERSECURITY_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: Terminal,
    title: "Technical Expertise",
    desc: "In-depth assessments across web applications, APIs, cloud platforms, infrastructure, and Microsoft technologies.",
  },
  {
    icon: Layers,
    title: "End-to-End Security Coverage",
    desc: "Broad vulnerability visibility across interconnected apps, networks, cloud environments, and critical systems.",
  },
  {
    icon: ShieldAlert,
    title: "Risk-Based Security Assessments",
    desc: "Prioritize remediation effectively by evaluating severity, exploitability, and business impact.",
  },
  {
    icon: FileBarChart2,
    title: "Detailed Findings & Actionable Reporting",
    desc: "Structured reports with vulnerability details, risk classifications, evidence, and remediation guidance.",
  },
  {
    icon: Briefcase,
    title: "Business-Aligned Security Approach",
    desc: "Assessments tailored to your technology stack, operational realities, and security objectives.",
  },
];

export default function CybersecurityWhyChoose() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="WHY CHOOSE US"
      headingPrefix="Strengthen Your Security with"
      headingAccent="Expert Cybersecurity Services"
      description="Softree delivers accurate assessments across apps, APIs, cloud infrastructure, networks, and Microsoft platforms with risk prioritization and actionable insights."
      whyChoose={CYBERSECURITY_WHY_CHOOSE}
      feedbackEyebrow="Client Experiences"
      feedbackHeading="What Our Clients Say About Working With Us"
      containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
    />
  );
}
