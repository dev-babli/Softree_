"use client";

import React from "react";
import {
  BadgeCheck,
  Compass,
  FileBarChart2,
  Radar,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import { RollingTextList, type RollingListItem } from "@/components/ui/rolling-list";
import { typography } from "@/lib/typography";

const TESTING_METHODOLOGY_STEPS: RollingListItem[] = [
  {
    id: 1,
    step: "01",
    title: "Scope & Authorization",
    category: "STAGE 01",
    description:
      "Define the assessment objectives, target assets, authorized testing boundaries, access requirements, and agreed testing limitations.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Authorized Testing Scope",
    outputSummary: "Documented target assets, boundaries, access needs, and testing limitations.",
    outputTags: ["Objectives", "Authorization"],
    icon: <Compass className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 2,
    step: "02",
    title: "Information Gathering",
    category: "STAGE 02",
    description:
      "Review available system information, architecture, technologies, and exposed assets within the approved scope.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Approved Asset Context",
    outputSummary: "Structured overview of in-scope architecture, technologies, and exposed assets.",
    outputTags: ["System Review", "In-Scope Assets"],
    icon: <Radar className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 3,
    step: "03",
    title: "Vulnerability Identification",
    category: "STAGE 03",
    description:
      "Evaluate applications, APIs, networks, and infrastructure for potential weaknesses and security misconfigurations.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Candidate Findings Log",
    outputSummary: "Cataloged potential weaknesses and misconfigurations across target components.",
    outputTags: ["Apps & APIs", "Networks & Infra"],
    icon: <SearchCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 4,
    step: "04",
    title: "Controlled Security Validation",
    category: "STAGE 04",
    description:
      "Validate selected findings through authorized testing techniques while respecting the agreed scope and operational safeguards.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Validated Findings",
    outputSummary: "Confirmed issues documented safely within agreed operational safeguards.",
    outputTags: ["Authorized Testing", "Safeguards"],
    icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 5,
    step: "05",
    title: "Risk Analysis & Reporting",
    category: "STAGE 05",
    description:
      "Document confirmed findings, supporting evidence, severity, potential impact, and remediation recommendations.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Assessment Report",
    outputSummary: "Clear findings with evidence, severity, impact context, and fix guidance.",
    outputTags: ["Severity", "Remediation Plan"],
    icon: <FileBarChart2 className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 6,
    step: "06",
    title: "Remediation & Retesting",
    category: "STAGE 06",
    description:
      "Support remediation activities and perform agreed follow-up testing to verify whether addressed vulnerabilities have been resolved.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Follow-Up Validation",
    outputSummary: "Verification status confirming whether addressed vulnerabilities are resolved.",
    outputTags: ["Fix Support", "Retesting"],
    icon: <BadgeCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
];

export default function PenetrationTestingMethodology() {
  return (
    <section
      id="testing-methodology"
      aria-labelledby="penetration-testing-methodology-heading"
      className="relative w-full bg-transparent py-10 text-neutral-950 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className={`inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 uppercase text-[#FF5812] ${typography.caption.default}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              OUR TESTING APPROACH
            </span>

            <h2
              id="penetration-testing-methodology-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Structured Penetration Testing{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Methodology &amp; Validation
              </span>
            </h2>
          </div>

          <p className={`max-w-sm ${typography.description.default} text-neutral-600 lg:text-right`}>
            A six-stage authorized approach to identify weaknesses, document findings, and guide
            remediation.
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
