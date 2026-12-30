"use client";

import React from "react";
import {
  ClipboardCheck,
  Cloud,
  FileCheck2,
  Globe,
  LockKeyhole,
  Network,
  Radar,
  SearchCheck,
  Server,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Webhook,
} from "lucide-react";
import {
  MetroMapArchitecture,
  type MetroLine,
  type MetroStation,
} from "@/components/ui/metro-map-architecture";
import { typography } from "@/lib/typography";

const PENTEST_LINES: MetroLine[] = [
  {
    id: "app-api-flow",
    number: "1",
    name: "Assets & Assessment Flow",
    color: "#FF5812",
    pathD: "M 48 148 L 265 148 L 348 100 L 1032 100",
    startX: 48,
    startY: 148,
    endX: 1032,
    endY: 100,
  },
  {
    id: "scope-findings",
    number: "2",
    name: "Scope & Risk Analysis",
    color: "#B82E06",
    pathD: "M 48 46 L 320 46 L 570 192 L 1032 192",
    startX: 48,
    startY: 46,
    endX: 1032,
    endY: 192,
  },
  {
    id: "infra-remediation",
    number: "3",
    name: "Cloud & Remediation Track",
    color: "#EC8318",
    pathD: "M 48 192 L 490 192 L 740 46 L 1032 46",
    startX: 48,
    startY: 192,
    endX: 1032,
    endY: 46,
  },
];

const PENTEST_STATIONS: MetroStation[] = [
  // Line 1: Assets & Assessment Flow
  {
    id: "web-mobile-assets",
    lineId: "app-api-flow",
    title: "Web & Mobile Apps",
    subtitle: "01 · Digital Assets",
    description:
      "Catalog web applications and mobile applications within the target environment to establish an accurate baseline of user-facing components.",
    tags: ["Web Applications", "Mobile Applications"],
    checks: [
      "Customer portals, SaaS dashboards, and internal web apps",
      "iOS and Android mobile application surfaces",
      "Authentication flows and user role boundaries",
    ],
    badge: "01 · ASSETS",
    x: 130,
    y: 148,
    labelPosition: "top",
    icon: <Globe className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "api-enterprise-assets",
    lineId: "app-api-flow",
    title: "APIs & Enterprise",
    subtitle: "01 · Digital Assets",
    description:
      "Identify business APIs and enterprise systems that exchange data across applications, integrations, and internal workflows.",
    tags: ["Business APIs", "Enterprise Systems"],
    checks: [
      "REST, GraphQL, and integration API endpoints",
      "Connected enterprise platforms and backend services",
      "Data-exchange boundaries between systems",
    ],
    badge: "01 · ASSETS",
    x: 238,
    y: 148,
    labelPosition: "top",
    icon: <Webhook className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "app-api-testing",
    lineId: "app-api-flow",
    title: "App & API Testing",
    subtitle: "03 · Security Assessment",
    description:
      "Perform authorized application security testing and API security testing to identify authentication, authorization, and logic weaknesses.",
    tags: ["Application Security", "API Security"],
    checks: [
      "Application security testing across key user flows",
      "API security testing for access control and data exposure",
      "Input validation and session management checks",
    ],
    badge: "03 · ASSESS",
    x: 478,
    y: 100,
    labelPosition: "top",
    icon: <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "network-infra-testing",
    lineId: "app-api-flow",
    title: "Network & Infra",
    subtitle: "03 · Security Assessment",
    description:
      "Conduct authorized network security testing and infrastructure assessment to evaluate exposed services and segmentation controls.",
    tags: ["Network Security", "Infrastructure"],
    checks: [
      "Network security testing within approved IP ranges",
      "Infrastructure assessment for exposed ports and services",
      "Evaluation of internal and external access paths",
    ],
    badge: "03 · ASSESS",
    x: 588,
    y: 100,
    labelPosition: "top",
    icon: <Server className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "remediation-guidance",
    lineId: "app-api-flow",
    title: "Remediation Plan",
    subtitle: "05 · Remediation & Validation",
    description:
      "Deliver prioritized remediation recommendations that help engineering and security teams implement targeted security improvements.",
    tags: ["Recommendations", "Security Improvements"],
    checks: [
      "Prioritized remediation recommendations by risk",
      "Actionable guidance for security improvements",
      "Alignment with technical team sprint planning",
    ],
    badge: "05 · VALIDATE",
    x: 915,
    y: 100,
    labelPosition: "bottom",
    icon: <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },

  // Line 2: Scope & Risk Analysis
  {
    id: "internal-networks",
    lineId: "scope-findings",
    title: "Internal Networks",
    subtitle: "01 · Digital Assets",
    description:
      "Map internal network segments, shared resources, and enterprise connectivity designated for authorized security evaluation.",
    tags: ["Internal Networks", "Segmentation"],
    checks: [
      "Internal subnet and resource mapping",
      "Administrative and service access boundaries",
      "Interconnected enterprise system pathways",
    ],
    badge: "01 · ASSETS",
    x: 148,
    y: 46,
    labelPosition: "top",
    icon: <Network className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "scope-definition",
    lineId: "scope-findings",
    title: "Scope Definition",
    subtitle: "02 · Authorized Testing Scope",
    description:
      "Complete asset discovery and scope definition with explicit testing authorization before any active assessment activity begins.",
    tags: ["Asset Discovery", "Scope Definition"],
    checks: [
      "Asset discovery aligned with business owners",
      "Formal scope definition and target inventory",
      "Documented testing authorization and contacts",
    ],
    badge: "02 · SCOPE",
    x: 285,
    y: 46,
    labelPosition: "top",
    icon: <SearchCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "evidence-collection",
    lineId: "scope-findings",
    title: "Findings & Evidence",
    subtitle: "04 · Findings & Risk Analysis",
    description:
      "Document vulnerability identification with sanitized evidence collection to help technical teams verify and reproduce each issue.",
    tags: ["Vulnerability ID", "Evidence Collection"],
    checks: [
      "Structured vulnerability identification logs",
      "Controlled evidence collection for confirmed findings",
      "Clear affected asset and component mapping",
    ],
    badge: "04 · FINDINGS",
    x: 472,
    y: 135,
    labelPosition: "left",
    icon: <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "final-report",
    lineId: "scope-findings",
    title: "Retesting & Report",
    subtitle: "05 · Remediation & Validation",
    description:
      "Execute agreed retesting on addressed findings and issue a final assessment report reflecting the updated security posture.",
    tags: ["Retesting", "Final Assessment Report"],
    checks: [
      "Targeted retesting of remediated findings",
      "Verification status recorded per issue",
      "Final assessment report for stakeholders",
    ],
    badge: "05 · VALIDATE",
    x: 910,
    y: 192,
    labelPosition: "bottom",
    icon: <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />,
  },

  // Line 3: Cloud & Remediation Track
  {
    id: "cloud-infrastructure",
    lineId: "infra-remediation",
    title: "Cloud Infrastructure",
    subtitle: "01 · Digital Assets",
    description:
      "Include cloud accounts, hosted infrastructure, and managed platform services agreed within the authorized assessment scope.",
    tags: ["Cloud Infra", "Supported Clouds"],
    checks: [
      "Cloud infrastructure and network exposure boundaries",
      "Identity and access management configurations",
      "Storage and hosted workload components",
    ],
    badge: "01 · ASSETS",
    x: 168,
    y: 192,
    labelPosition: "bottom",
    icon: <Cloud className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "access-boundaries",
    lineId: "infra-remediation",
    title: "Access Boundaries",
    subtitle: "02 · Authorized Testing Scope",
    description:
      "Establish strict access boundaries, testing authorization, and operational safeguards to keep assessment activities safe and controlled.",
    tags: ["Access Boundaries", "Authorization"],
    checks: [
      "Explicit access boundaries and excluded systems",
      "Written testing authorization prior to execution",
      "Agreed testing windows and communication channels",
    ],
    badge: "02 · SCOPE",
    x: 345,
    y: 192,
    labelPosition: "bottom",
    icon: <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "config-review",
    lineId: "infra-remediation",
    title: "Config Review",
    subtitle: "03 · Security Assessment",
    description:
      "Perform targeted configuration reviews across systems, cloud resources, and network controls to identify misconfigurations.",
    tags: ["Configuration Review", "Security Controls"],
    checks: [
      "Cloud and infrastructure configuration review",
      "Access policy and exposure verification",
      "Alignment with agreed security baselines",
    ],
    badge: "03 · ASSESS",
    x: 460,
    y: 192,
    labelPosition: "bottom",
    icon: <Radar className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "risk-classification",
    lineId: "infra-remediation",
    title: "Risk Assessment",
    subtitle: "04 · Findings & Risk Analysis",
    description:
      "Apply severity classification and risk assessment to prioritize identified weaknesses based on exposure and potential business impact.",
    tags: ["Severity Classification", "Risk Assessment"],
    checks: [
      "Consistent severity classification per finding",
      "Contextual risk assessment across connected systems",
      "Clear prioritization for remediation planning",
    ],
    badge: "04 · FINDINGS",
    x: 778,
    y: 46,
    labelPosition: "top",
    icon: <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "validation-closure",
    lineId: "infra-remediation",
    title: "Closure Validation",
    subtitle: "05 · Remediation & Validation",
    description:
      "Confirm completion of agreed security improvements and document closure status for technical and business stakeholders.",
    tags: ["Security Improvements", "Closure Status"],
    checks: [
      "Verification of implemented security improvements",
      "Updated risk summary post-remediation",
      "Clear sign-off documentation for the scope",
    ],
    badge: "05 · VALIDATE",
    x: 932,
    y: 46,
    labelPosition: "top",
    icon: <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
];

export default function PenetrationTestingArchitecture() {
  return (
    <section
      id="security-architecture"
      aria-labelledby="penetration-testing-architecture-heading"
      className="relative w-full bg-transparent py-10 text-neutral-950 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Compact Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className={`inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 uppercase text-[#FF5812] ${typography.caption.default}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            SECURITY ASSESSMENT ARCHITECTURE
          </span>

          <h2
            id="penetration-testing-architecture-heading"
            className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
          >
            Penetration Testing Architecture
          </h2>

          <p className={`mt-3 ${typography.description.default} mx-auto max-w-2xl text-neutral-600`}>
            Assess interconnected applications, APIs, networks, and cloud infrastructure within
            clearly defined, authorized testing boundaries.
          </p>
        </div>

        {/* Unified White Console Shell + Seamless Map + Inspector Card */}
        <div className="mt-5 sm:mt-6">
          <MetroMapArchitecture
            lines={PENTEST_LINES}
            stations={PENTEST_STATIONS}
            initialActiveId="app-api-testing"
          />
        </div>
      </div>
    </section>
  );
}
