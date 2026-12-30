"use client";

import React from "react";
import {
  Cloud,
  Network,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  SplitAccordionShowcase,
  type SplitAccordionItem,
} from "@/components/ui/split-accordion-showcase";
import { typography } from "@/lib/typography";

const ENGAGEMENT_MODELS: SplitAccordionItem[] = [
  {
    id: "application-based",
    number: "01",
    tag: "APPLICATION SCOPE",
    title: "Application-Based Assessment",
    description:
      "Assess a defined web application, API, or software system to identify security weaknesses within the agreed testing scope.",
    bestFor: "Defined web applications, business APIs, or targeted software systems",
    highlights: ["Defined Scope", "Web & API Coverage", "Clear Findings"],
    icon: ShieldCheck,
  },
  {
    id: "network-infrastructure",
    number: "02",
    tag: "INFRASTRUCTURE SCOPE",
    title: "Network & Infrastructure Assessment",
    description:
      "Evaluate internal networks, external-facing systems, and supported infrastructure environments for potential security vulnerabilities.",
    bestFor: "Internal networks, external-facing assets, and enterprise infrastructure",
    highlights: ["Internal & External", "Configuration Review", "Risk Prioritization"],
    icon: Network,
  },
  {
    id: "cloud-security",
    number: "03",
    tag: "CLOUD SCOPE",
    title: "Cloud Security Assessment",
    description:
      "Assess supported cloud environments, configurations, access controls, and infrastructure exposure within the agreed scope.",
    bestFor: "Organizations evaluating cloud configurations, IAM policies, and exposure",
    highlights: ["Access Controls", "Network Exposure", "Config Assessment"],
    icon: Cloud,
  },
  {
    id: "retesting-ongoing",
    number: "04",
    tag: "FOLLOW-UP SUPPORT",
    title: "Retesting & Ongoing Assessment Support",
    description:
      "Arrange follow-up validation after remediation and plan additional assessments as applications, infrastructure, and business requirements evolve.",
    bestFor: "Teams verifying resolved vulnerabilities and planning recurring assessments",
    highlights: ["Retesting Validation", "Remediation Verification", "Flexible Scheduling"],
    icon: RefreshCw,
  },
];

export default function PenetrationTestingEngagementModels() {
  return (
    <section
      id="engagement-models"
      aria-labelledby="penetration-testing-engagement-heading"
      className="relative w-full bg-transparent py-10 text-neutral-950 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className={`inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 uppercase text-[#FF5812] ${typography.caption.default}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              ENGAGEMENT MODELS
            </span>

            <h2
              id="penetration-testing-engagement-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Engagement Models Built for{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Your Testing Scope
              </span>
            </h2>
          </div>

          <p
            className={`${typography.description.default} text-left leading-relaxed text-neutral-600 lg:col-span-5 lg:border-l-2 lg:border-[#FF5812]/30 lg:pl-5`}
          >
            Flexible penetration testing options tailored to your applications, infrastructure, and
            assessment timelines.
          </p>
        </div>

        {/* Split Accordion Showcase */}
        <div className="mt-7 sm:mt-9">
          <SplitAccordionShowcase items={ENGAGEMENT_MODELS} />
        </div>
      </div>
    </section>
  );
}
