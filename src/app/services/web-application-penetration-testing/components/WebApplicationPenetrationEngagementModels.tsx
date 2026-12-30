"use client";

import React from "react";
import {
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import {
  SplitAccordionShowcase,
  type SplitAccordionItem,
} from "@/components/ui/split-accordion-showcase";
import { typography } from "@/lib/typography";

const ENGAGEMENT_MODELS: SplitAccordionItem[] = [
  {
    id: "single-application",
    number: "01",
    tag: "APPLICATION SCOPE",
    title: "Single Application Assessment",
    description:
      "Assess a defined web application to identify vulnerabilities across its functionality, access controls, authentication, and supported APIs.",
    bestFor: "Defined web applications with specific functionality and endpoint boundaries",
    highlights: ["Defined Scope", "Access & Auth Checks", "Clear Findings"],
    icon: ShieldCheck,
  },
  {
    id: "authenticated-testing",
    number: "02",
    tag: "AUTHENTICATED SCOPE",
    title: "Authenticated Application Testing",
    description:
      "Evaluate application functionality and protected areas using approved test accounts and authorized user roles to assess access control and session security.",
    bestFor: "Multi-role SaaS platforms, portals, and authenticated web applications",
    highlights: ["Approved Test Accounts", "Role Boundaries", "Session Security"],
    icon: KeyRound,
  },
  {
    id: "application-api",
    number: "03",
    tag: "APP & API SCOPE",
    title: "Application & API Security Assessment",
    description:
      "Assess web application endpoints, API integrations, authentication mechanisms, and data exchange workflows within the agreed scope.",
    bestFor: "Web applications integrated with REST, GraphQL, or partner APIs",
    highlights: ["API Endpoints", "Integration Flows", "Data Exposure Review"],
    icon: Webhook,
  },
  {
    id: "retesting-ongoing",
    number: "04",
    tag: "FOLLOW-UP SUPPORT",
    title: "Retesting & Ongoing Assessment",
    description:
      "Arrange follow-up validation after remediation and additional assessments when application functionality or architecture changes.",
    bestFor: "Teams verifying resolved vulnerabilities and planning release-driven testing",
    highlights: ["Retesting Validation", "Change-Driven Reviews", "Flexible Scheduling"],
    icon: RefreshCw,
  },
];

export default function WebApplicationPenetrationEngagementModels() {
  return (
    <section
      id="engagement-models"
      aria-labelledby="web-app-pentest-engagement-heading"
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
              id="web-app-pentest-engagement-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Web Application Testing{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Engagement Models
              </span>
            </h2>
          </div>

          <p
            className={`${typography.description.default} text-left leading-relaxed text-neutral-600 lg:col-span-5 lg:border-l-2 lg:border-[#FF5812]/30 lg:pl-5`}
          >
            Flexible testing options aligned with your application architecture, scope, and
            timelines.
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
