"use client";

import React from "react";
import {
  Building2,
  ClipboardCheck,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  SplitAccordionShowcase,
  type SplitAccordionItem,
} from "@/components/ui/split-accordion-showcase";
import { typography } from "@/lib/typography";

const M365_ENGAGEMENT_MODELS: SplitAccordionItem[] = [
  {
    id: "targeted-m365-assessment",
    number: "01",
    tag: "FIXED SCOPE",
    title: "Targeted Microsoft 365 Security Assessment",
    description:
      "A focused assessment of Microsoft 365 environments covering Entra ID, Exchange Online, SharePoint, Teams, and security configurations to identify risks and recommend improvements.",
    bestFor:
      "Organizations looking to identify Microsoft 365 security gaps, review tenant configurations, or validate security before major changes.",
    highlights: [
      "Tenant Configuration Review",
      "Identity & Access Audit",
      "Security Findings Report",
    ],
    icon: ShieldCheck,
  },
  {
    id: "dedicated-m365-engineers",
    number: "02",
    tag: "DEDICATED TEAM",
    title: "Dedicated Microsoft 365 Security Engineers",
    description:
      "Extend your internal team with dedicated security engineers to review Microsoft 365 configurations, assess access controls, and support ongoing tenant security improvements.",
    bestFor:
      "Businesses needing ongoing Microsoft 365 security expertise to manage tenant risks and strengthen security controls.",
    highlights: [
      "Dedicated Security Expertise",
      "Tenant Security Monitoring",
      "Configuration Reviews",
    ],
    icon: Users,
  },
  {
    id: "continuous-m365-review",
    number: "03",
    tag: "ONGOING SUPPORT",
    title: "Continuous Microsoft 365 Security Review",
    description:
      "Schedule recurring assessments to identify emerging security weaknesses, review tenant changes, and validate the effectiveness of Microsoft 365 security controls.",
    bestFor:
      "Organizations that require regular security reviews as users, applications, permissions, and Microsoft 365 configurations change.",
    highlights: [
      "Periodic Security Reviews",
      "Access Control Validation",
      "Configuration Reassessment",
    ],
    icon: RefreshCw,
  },
  {
    id: "m365-compliance-posture",
    number: "04",
    tag: "COMPLIANCE FOCUSED",
    title: "Compliance & Security Posture Assessment",
    description:
      "Evaluate Microsoft 365 security configurations, identity policies, data protection controls, and governance practices against relevant organizational and compliance requirements.",
    bestFor:
      "Businesses preparing for security audits or looking to improve Microsoft 365 governance and compliance readiness.",
    highlights: ["Security Control Assessment", "Governance & DLP Review", "Audit-Ready Findings"],
    icon: ClipboardCheck,
  },
  {
    id: "white-label-m365-partner",
    number: "05",
    tag: "PARTNER DELIVERY",
    title: "White-Label Microsoft 365 Security Partner",
    description:
      "Partner with Softree Technology to deliver Microsoft 365 security assessments, configuration reviews, and actionable findings under your service brand.",
    bestFor:
      "IT consultancies and managed service providers that need specialist Microsoft 365 security assessment support for their clients.",
    highlights: [
      "White-Label Assessment Support",
      "Technical Security Reports",
      "Flexible Delivery",
    ],
    icon: Building2,
  },
];

export default function M365SecurityEngagementModels() {
  return (
    <section
      id="engagement-models"
      aria-labelledby="m365-security-engagement-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              ENGAGEMENT MODELS
            </span>

            <h2
              id="m365-security-engagement-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Microsoft 365 Security Assessment{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Engagement Models
              </span>
            </h2>
          </div>

          <p
            className={`${typography.description.default} text-left leading-relaxed text-neutral-600 lg:col-span-5 lg:border-l-2 lg:border-[#FF5812]/30 lg:pl-5`}
          >
            Choose a focused security assessment, ongoing tenant protection, or dedicated expertise
            to strengthen your Microsoft 365 environment.
          </p>
        </div>

        {/* Split Accordion Showcase */}
        <div className="mt-7 sm:mt-9">
          <SplitAccordionShowcase items={M365_ENGAGEMENT_MODELS} />
        </div>
      </div>
    </section>
  );
}
