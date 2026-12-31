"use client";

import React from "react";
import {
  BadgeCheck,
  Compass,
  FileBarChart2,
  Radar,
  ShieldCheck,
} from "lucide-react";
import { RollingTextList, type RollingListItem } from "@/components/ui/rolling-list";
import { typography } from "@/lib/typography";

const M365_METHODOLOGY_STEPS: RollingListItem[] = [
  {
    id: 1,
    step: "01",
    title: "Tenant Discovery & Scoping",
    category: "STEP 01",
    description:
      "Review licensing tier, enabled workloads, identity setup, and assessment boundaries across your Microsoft 365 tenant.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "M365 Assessment Scope",
    outputSummary: "Defined tenant workloads, licensing baseline, and review boundaries.",
    outputTags: ["Tenant Inventory", "Assessment Scope"],
    icon: <Compass className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 2,
    step: "02",
    title: "Configuration & Identity Review",
    category: "STEP 02",
    description:
      "Inspect Entra ID policies, MFA coverage, Conditional Access rules, admin privileges, and OAuth app permissions.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "Identity & Policy Findings",
    outputSummary: "Entra ID, MFA, and privileged role configuration review.",
    outputTags: ["Entra ID Audit", "Policy Review"],
    icon: <Radar className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 3,
    step: "03",
    title: "Workload & Data Security Check",
    category: "STEP 03",
    description:
      "Evaluate Exchange Online, Defender policies, SharePoint/OneDrive sharing, Microsoft Teams, Purview DLP, and Intune controls.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "Workload Assessment Results",
    outputSummary: "Email, collaboration, DLP, and endpoint posture findings.",
    outputTags: ["Workload Findings", "CIS Benchmark Checks"],
    icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 4,
    step: "04",
    title: "Risk Prioritization & Reporting",
    category: "STEP 04",
    description:
      "Prioritize identified misconfigurations and access gaps by severity, business impact, and remediation effort.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "M365 Security Assessment Report",
    outputSummary: "Prioritized risks with practical tenant hardening steps.",
    outputTags: ["Risk Prioritization", "Remediation Guidance"],
    icon: <FileBarChart2 className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 5,
    step: "05",
    title: "Hardening Support & Verification",
    category: "STEP 05",
    description:
      "Verify implemented policy updates and configuration changes to confirm resolved findings across the tenant.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "Verification & Closure Report",
    outputSummary: "Confirmed policy updates and final tenant security status.",
    outputTags: ["Fix Verification", "Final Security Status"],
    icon: <BadgeCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
];

export default function M365SecurityTestingMethodology() {
  return (
    <section
      id="testing-methodology"
      aria-labelledby="m365-methodology-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              MICROSOFT 365 ASSESSMENT PROCESS
            </span>

            <h2
              id="m365-methodology-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Microsoft 365 Security Assessment{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Process and Methodology
              </span>
            </h2>
          </div>

          <p
            className={`${typography.description.default} text-left leading-relaxed text-neutral-600 lg:col-span-5 lg:border-l-2 lg:border-[#FF5812]/30 lg:pl-5`}
          >
            Softree follows a structured assessment process to review Microsoft 365 configurations, identify tenant security gaps, prioritize risks, and strengthen identity, email, and data protection controls.
          </p>
        </div>

        {/* Interactive Rolling List Process Flow */}
        <div className="mt-8 sm:mt-10">
          <RollingTextList items={M365_METHODOLOGY_STEPS} compact />
        </div>
      </div>
    </section>
  );
}
