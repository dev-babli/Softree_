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

const TESTING_METHODOLOGY_STEPS: RollingListItem[] = [
  {
    id: 1,
    step: "01",
    title: "Discovery & Planning",
    category: "STEP 01",
    description:
      "Map system architecture, trust boundaries, and crown-jewel assets so testing targets high-impact business risks from day one.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "Scope & Threat Model",
    outputSummary: "Attack trees, trust boundaries, and safe rules of engagement.",
    outputTags: ["Crown-Jewel Map", "Rules of Engagement"],
    icon: <Compass className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 2,
    step: "02",
    title: "Reconnaissance & Analysis",
    category: "STEP 02",
    description:
      "Enumerate public endpoints, authentication flows, API schemas, and cloud misconfigurations to pinpoint every viable entry point.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "Attack Surface Map",
    outputSummary: "Full inventory of exposed APIs, IAM roles, and weak points.",
    outputTags: ["API & Endpoint Audit", "Cloud Surface"],
    icon: <Radar className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 3,
    step: "03",
    title: "Security Testing",
    category: "STEP 03",
    description:
      "Execute manual penetration tests and controlled exploit chains against web apps, APIs, and cloud workloads to prove real impact.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "Exploit Validation Log",
    outputSummary: "Zero false positives: every finding verified by manual PoC.",
    outputTags: ["Manual VAPT", "OWASP · PTES"],
    icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 4,
    step: "04",
    title: "Reporting & Prioritization",
    category: "STEP 04",
    description:
      "Translate technical exploits into CVSS-scored risks, reproducible proof-of-concept steps, and code-level fixes engineers can ship fast.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "CVSS Risk & Fix Playbook",
    outputSummary: "Exploit-proven findings ranked by severity and business impact.",
    outputTags: ["CVSS v3.1", "Code-Level Fixes"],
    icon: <FileBarChart2 className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 5,
    step: "05",
    title: "Remediation & Retesting",
    category: "STEP 05",
    description:
      "Verify every deployed patch under adversarial retesting and deliver auditable closure proof for leadership, buyers, and compliance.",
    outputLabel: "DELIVERED ARTIFACT",
    outputTitle: "Closure Sign-Off Report",
    outputSummary: "Independent retest confirmation and updated risk posture.",
    outputTags: ["Patch Verification", "Audit Sign-Off"],
    icon: <BadgeCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
];

export default function CybersecurityTestingMethodology() {
  return (
    <section
      id="testing-methodology"
      aria-labelledby="testing-methodology-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              VAPT &amp; PENETRATION TESTING PROCESS
            </span>

            <h2
              id="testing-methodology-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Our Structured Penetration Testing{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                &amp; Assessment Methodology
              </span>
            </h2>
          </div>

          <p
            className={`${typography.description.default} text-left leading-relaxed text-neutral-600 lg:col-span-5 lg:border-l-2 lg:border-[#FF5812]/30 lg:pl-5`}
          >
            Automated scanners miss chained business-logic flaws. Our five-stage assessment
            combines threat modeling, manual exploitation, and verified retesting.
          </p>
        </div>

        {/* Interactive Rolling List Process Flow */}
        <div className="mt-8 sm:mt-10">
          <RollingTextList items={TESTING_METHODOLOGY_STEPS} />
        </div>
      </div>
    </section>
  );
}
