"use client";

import {
  CheckCircle2,
  KeyRound,
  Layers,
  MailCheck,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const M365_SECURITY_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: ShieldCheck,
    title: "Microsoft 365 Security Expertise",
    desc: "Assessors review Entra ID, Defender, Purview, Exchange, SharePoint, and Teams for misconfigurations and exposure risks.",
  },
  {
    icon: Layers,
    title: "CIS & Zero Trust Alignment",
    desc: "Benchmark tenant policies against CIS Microsoft 365 Foundations and Microsoft Zero Trust best practices.",
  },
  {
    icon: KeyRound,
    title: "Identity & Privileged Access Focus",
    desc: "Uncover weak Conditional Access rules, standing admin privileges, legacy auth exposure, and risky OAuth app grants.",
  },
  {
    icon: MailCheck,
    title: "Email & Collaboration Protection",
    desc: "Evaluate SPF/DKIM/DMARC, anti-phishing policies, external sharing settings, and guest access controls.",
  },
  {
    icon: Wrench,
    title: "Practical Hardening Guidance",
    desc: "Receive prioritized findings and step-by-step recommendations tailored to your Microsoft 365 licensing and workflows.",
  },
  {
    icon: CheckCircle2,
    title: "Post-Fix Verification Support",
    desc: "Verify applied policy updates and confirm resolved security gaps across your Microsoft 365 tenant.",
  },
];

export default function M365SecurityWhyChoose() {
  return (
    <WhyChooseTestimonialsSection
      eyebrow="WHY CHOOSE SOFTREE"
      headingPrefix="Your Specialized Partner for"
      headingAccent="Microsoft 365 Security"
      whyChoose={M365_SECURITY_WHY_CHOOSE}
      feedbackHeading="Trusted by Security & Engineering Teams"
      containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
    />
  );
}
