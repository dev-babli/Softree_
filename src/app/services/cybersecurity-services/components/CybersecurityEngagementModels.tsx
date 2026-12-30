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

const ENGAGEMENT_MODELS: SplitAccordionItem[] = [
  {
    id: "targeted-pentest",
    number: "01",
    tag: "FIXED SCOPE",
    title: "Targeted Penetration Testing",
    description:
      "Point-in-time manual penetration testing scoped around your web apps, APIs, cloud environments, or upcoming product releases with clear rules of engagement and verified findings.",
    bestFor: "Pre-launch security checks, quarterly VAPT cycles, or defined application scopes",
    highlights: ["Defined Scope & Timeline", "Manual PoC Evidence", "Retest Validation"],
    icon: ShieldCheck,
  },
  {
    id: "dedicated-security-team",
    number: "02",
    tag: "TEAM EXTENSION",
    title: "Dedicated Offshore Security Engineers",
    description:
      "Embed pre-vetted security testing and DevSecOps specialists directly alongside your engineering, QA, and cloud infrastructure teams to scale continuous security capacity.",
    bestFor: "Engineering organizations needing ongoing embedded application & cloud security",
    highlights: ["Embedded Workflow", "Dedicated Assessors", "Direct Slack & Jira Sync"],
    icon: Users,
  },
  {
    id: "continuous-devsecops",
    number: "03",
    tag: "ONGOING ASSURANCE",
    title: "Continuous VAPT & DevSecOps Retainer",
    description:
      "Scheduled recurring penetration testing combined with CI/CD pipeline scanning gates (SAST, DAST, container hygiene) so vulnerabilities are caught before production release.",
    bestFor: "High-velocity SaaS teams shipping frequent updates across cloud & Microsoft stacks",
    highlights: ["Recurring Testing Cycles", "CI/CD Security Gates", "Patch Verification"],
    icon: RefreshCw,
  },
  {
    id: "compliance-readiness",
    number: "04",
    tag: "AUDIT SUPPORT",
    title: "Compliance & Posture Readiness",
    description:
      "Structured security gap assessments across Entra ID, Microsoft 365, cloud IAM, and critical business systems aligned with enterprise audit and stakeholder security reviews.",
    bestFor: "Teams preparing for SOC 2, ISO 27001, or enterprise vendor security reviews",
    highlights: ["Control Gap Analysis", "Risk Prioritization", "Audit-Ready Documentation"],
    icon: ClipboardCheck,
  },
  {
    id: "white-label-partner",
    number: "05",
    tag: "PARTNER DELIVERY",
    title: "White-Label Security Testing Partner",
    description:
      "Behind-the-scenes penetration testing, vulnerability assessment, and clean unbranded reporting executed under your consultancy, MSP, or system integrator engagement.",
    bestFor: "IT consultancies, MSPs, and Microsoft partners expanding cybersecurity services",
    highlights: ["NDA Protected", "Partner-Branded Outputs", "Flexible Capacity"],
    icon: Building2,
  },
];

export default function CybersecurityEngagementModels() {
  return (
    <section
      id="engagement-models"
      aria-labelledby="cybersecurity-engagement-heading"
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
              id="cybersecurity-engagement-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Engagement Models Built Around{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Your Security Goals
              </span>
            </h2>
          </div>

          <p
            className={`${typography.description.default} text-left leading-relaxed text-neutral-600 lg:col-span-5 lg:border-l-2 lg:border-[#FF5812]/30 lg:pl-5`}
          >
            Start with a targeted penetration test, integrate continuous DevSecOps controls, or
            extend your team with dedicated security engineers.
          </p>
        </div>

        {/* Alqemist-Inspired Split Accordion Showcase */}
        <div className="mt-7 sm:mt-9">
          <SplitAccordionShowcase items={ENGAGEMENT_MODELS} />
        </div>
      </div>
    </section>
  );
}
