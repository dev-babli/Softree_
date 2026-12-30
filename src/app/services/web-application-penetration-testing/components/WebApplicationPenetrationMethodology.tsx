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

const WEB_APP_METHODOLOGY_STEPS: RollingListItem[] = [
  {
    id: 1,
    step: "01",
    title: "Scope & Authorization",
    category: "STAGE 01",
    description:
      "Identify the target web applications, testing environments, user roles, application boundaries, and authorized testing activities.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Authorized Application Scope",
    outputSummary:
      "Documented target web applications, environments, user roles, and testing boundaries.",
    outputTags: ["Target Apps", "Authorization"],
    icon: <Compass className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 2,
    step: "02",
    title: "Application Discovery",
    category: "STAGE 02",
    description:
      "Review application functionality, architecture, exposed endpoints, technologies, authentication flows, and relevant integrations within the agreed scope.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Application Map & Flows",
    outputSummary:
      "Structured review of endpoints, technologies, authentication flows, and integrations.",
    outputTags: ["Endpoints", "Auth Flows"],
    icon: <Radar className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 3,
    step: "03",
    title: "Vulnerability Identification",
    category: "STAGE 03",
    description:
      "Evaluate authentication, authorization, session handling, input validation, API security, application configuration, and selected business logic.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Application Findings Log",
    outputSummary:
      "Cataloged potential weaknesses across authentication, access controls, APIs, and logic.",
    outputTags: ["Auth & Access", "APIs & Logic"],
    icon: <SearchCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
  {
    id: 4,
    step: "04",
    title: "Controlled Security Validation",
    category: "STAGE 04",
    description:
      "Validate potential findings through authorized testing methods while following agreed operational safeguards and scope limitations.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Validated Vulnerabilities",
    outputSummary:
      "Confirmed application issues verified safely within agreed operational safeguards.",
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
      "Document validated vulnerabilities, technical evidence, affected application components, severity, potential impact, and remediation recommendations.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Application Security Report",
    outputSummary:
      "Actionable findings with technical evidence, severity, impact, and fix guidance.",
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
      "Support remediation activities and perform agreed follow-up testing to verify whether identified application vulnerabilities have been resolved.",
    outputLabel: "STAGE OUTPUT",
    outputTitle: "Follow-Up Validation",
    outputSummary:
      "Verification confirming whether addressed application vulnerabilities are resolved.",
    outputTags: ["Fix Support", "Retesting"],
    icon: <BadgeCheck className="h-4 w-4" aria-hidden="true" />,
    color: "orange",
  },
];

export default function WebApplicationPenetrationMethodology() {
  return (
    <section
      id="testing-methodology"
      aria-labelledby="web-app-pentest-methodology-heading"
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
              id="web-app-pentest-methodology-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Web Application Testing Methodology{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                &amp; Security Validation
              </span>
            </h2>
          </div>

          <p className={`max-w-sm ${typography.description.default} text-neutral-600 lg:text-right`}>
            A six-stage authorized approach to identify vulnerabilities, validate findings, and
            guide remediation.
          </p>
        </div>

        {/* Interactive Rolling List Process Flow */}
        <div className="mt-8 sm:mt-10">
          <RollingTextList items={WEB_APP_METHODOLOGY_STEPS} />
        </div>
      </div>
    </section>
  );
}
