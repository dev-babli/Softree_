"use client";

import {
  CheckCircle2,
  CloudCog,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const CYBERSECURITY_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: Terminal,
    title: "Manual Penetration Testing",
    desc: "Senior assessors uncover chained business-logic and authorization exploits scanners miss.",
  },
  {
    icon: Layers,
    title: "Microsoft & Cloud Stack Depth",
    desc: "Targeted assessments across Azure, AWS, Entra ID, M365, and Power Platform.",
  },
  {
    icon: CheckCircle2,
    title: "Zero Noise, Verified PoCs",
    desc: "Every vulnerability is confirmed manually with reproducible HTTP traces and clear impact.",
  },
  {
    icon: CloudCog,
    title: "CIS, NIST & OWASP Alignment",
    desc: "Practical IAM, network, and application hardening mapped directly to enterprise standards.",
  },
  {
    icon: GitBranch,
    title: "CI/CD DevSecOps Integration",
    desc: "Embed SAST, DAST, and container security gates directly into release pipelines.",
  },
  {
    icon: ShieldCheck,
    title: "Post-Fix Retesting & Sign-Off",
    desc: "Verify every deployed patch with adversarial retesting and auditable closure proof.",
  },
];

export default function CybersecurityWhyChoose() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="Why Choose Softree"
      headingPrefix="Your Specialized Partner for"
      headingAccent="Penetration Testing"
      whyChoose={CYBERSECURITY_WHY_CHOOSE}
      feedbackHeading="Trusted by Security & Engineering Teams"
      containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
    />
  );
}
