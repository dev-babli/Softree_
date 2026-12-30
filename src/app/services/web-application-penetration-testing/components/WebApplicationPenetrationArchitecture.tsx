"use client";

import React from "react";
import {
  ClipboardCheck,
  Database,
  FileCheck2,
  Globe,
  KeyRound,
  LockKeyhole,
  Plug,
  Radar,
  SearchCheck,
  Server,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Webhook,
} from "lucide-react";
import {
  MetroMapArchitecture,
  type MetroLine,
  type MetroStation,
} from "@/components/ui/metro-map-architecture";
import { typography } from "@/lib/typography";

const WEB_APP_PENTEST_LINES: MetroLine[] = [
  {
    id: "app-api-flow",
    number: "1",
    name: "Application Assets & Testing Flow",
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
    name: "Scope & Findings Analysis",
    color: "#B82E06",
    pathD: "M 48 46 L 320 46 L 570 192 L 1032 192",
    startX: 48,
    startY: 46,
    endX: 1032,
    endY: 192,
  },
  {
    id: "auth-remediation",
    number: "3",
    name: "Auth, Integrations & Remediation",
    color: "#EC8318",
    pathD: "M 48 192 L 490 192 L 740 46 L 1032 46",
    startX: 48,
    startY: 192,
    endX: 1032,
    endY: 46,
  },
];

const WEB_APP_PENTEST_STATIONS: MetroStation[] = [
  // Line 1: Application Assets & Testing Flow
  {
    id: "web-frontend",
    lineId: "app-api-flow",
    title: "Web Frontend",
    subtitle: "01 · Application Assets",
    description:
      "Assess client-facing web interfaces, single-page applications, forms, and browser-side behavior within the authorized scope.",
    tags: ["Web Frontend", "Client UI"],
    checks: [
      "Customer portals, dashboards, and public web pages",
      "Input handling, forms, and browser-side controls",
      "Client-to-server request flows and headers",
    ],
    badge: "01 · ASSETS",
    x: 130,
    y: 148,
    labelPosition: "top",
    icon: <Globe className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "application-apis",
    lineId: "app-api-flow",
    title: "Backend & APIs",
    subtitle: "01 · Application Assets",
    description:
      "Map backend services and application APIs that handle business logic, user requests, and data exchange across the web application.",
    tags: ["Backend Services", "Application APIs"],
    checks: [
      "REST, GraphQL, and internal application endpoints",
      "Backend services supporting core workflows",
      "Third-party integrations and webhook interfaces",
    ],
    badge: "01 · ASSETS",
    x: 238,
    y: 148,
    labelPosition: "top",
    icon: <Webhook className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "auth-session-testing",
    lineId: "app-api-flow",
    title: "Auth & Session",
    subtitle: "03 · Application Security Testing",
    description:
      "Conduct authentication testing, authorization testing, and session management testing across user roles and protected application routes.",
    tags: ["Authentication", "Session Management"],
    checks: [
      "Authentication testing for login and account flows",
      "Authorization testing across user roles and privileges",
      "Session management testing for tokens and cookies",
    ],
    badge: "03 · TESTING",
    x: 478,
    y: 100,
    labelPosition: "top",
    icon: <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "input-api-testing",
    lineId: "app-api-flow",
    title: "Input & API Testing",
    subtitle: "03 · Application Security Testing",
    description:
      "Execute input validation testing, API security testing, and business logic testing to uncover application-layer security weaknesses.",
    tags: ["Input Validation", "API Security"],
    checks: [
      "Input validation testing across forms and parameters",
      "API security testing for permissions and data exposure",
      "Business logic testing on selected application workflows",
    ],
    badge: "03 · TESTING",
    x: 588,
    y: 100,
    labelPosition: "top",
    icon: <Server className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "security-recommendations",
    lineId: "app-api-flow",
    title: "Remediation Plan",
    subtitle: "05 · Remediation & Validation",
    description:
      "Deliver practical security recommendations to support application security improvements across frontend, backend, and API layers.",
    tags: ["Recommendations", "Security Improvements"],
    checks: [
      "Prioritized application security recommendations",
      "Targeted guidance for development and security teams",
      "Structured tracking for application security improvements",
    ],
    badge: "05 · VALIDATE",
    x: 915,
    y: 100,
    labelPosition: "bottom",
    icon: <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },

  // Line 2: Scope & Findings Analysis
  {
    id: "databases",
    lineId: "scope-findings",
    title: "Databases",
    subtitle: "01 · Application Assets",
    description:
      "Review how the web application interacts with underlying databases to evaluate query handling, data exposure, and access isolation.",
    tags: ["Databases", "Data Layer"],
    checks: [
      "Application-to-database query and input boundaries",
      "Protection of sensitive stored records",
      "Access separation across accounts and roles",
    ],
    badge: "01 · ASSETS",
    x: 148,
    y: 46,
    labelPosition: "top",
    icon: <Database className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "app-discovery-scope",
    lineId: "scope-findings",
    title: "Discovery & Scope",
    subtitle: "02 · Testing Scope",
    description:
      "Perform application discovery and endpoint identification to define the authorized testing scope before active security testing begins.",
    tags: ["Application Discovery", "Endpoint ID"],
    checks: [
      "Application discovery across pages and modules",
      "Endpoint identification for web and API routes",
      "Documented authorized testing scope and safeguards",
    ],
    badge: "02 · SCOPE",
    x: 285,
    y: 46,
    labelPosition: "top",
    icon: <SearchCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "vuln-evidence",
    lineId: "scope-findings",
    title: "Findings & Evidence",
    subtitle: "04 · Findings & Risk Analysis",
    description:
      "Document vulnerability identification with sanitized evidence collection so engineering teams can verify affected endpoints and components.",
    tags: ["Vulnerability ID", "Evidence Collection"],
    checks: [
      "Structured vulnerability identification records",
      "Evidence collection with clear reproduction context",
      "Mapping of affected routes and application components",
    ],
    badge: "04 · FINDINGS",
    x: 472,
    y: 135,
    labelPosition: "left",
    icon: <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "retesting-report",
    lineId: "scope-findings",
    title: "Retesting & Report",
    subtitle: "05 · Remediation & Validation",
    description:
      "Perform agreed retesting of remediated issues and deliver clear validation reporting reflecting updated application security status.",
    tags: ["Retesting", "Validation Reporting"],
    checks: [
      "Targeted retesting of resolved vulnerabilities",
      "Clear verification status per finding",
      "Validation reporting for stakeholders",
    ],
    badge: "05 · VALIDATE",
    x: 910,
    y: 192,
    labelPosition: "bottom",
    icon: <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />,
  },

  // Line 3: Auth, Integrations & Remediation
  {
    id: "auth-services",
    lineId: "auth-remediation",
    title: "Auth & Integrations",
    subtitle: "01 · Application Assets",
    description:
      "Include authentication services and third-party integrations connected to the web application within the authorized assessment boundary.",
    tags: ["Auth Services", "Integrations"],
    checks: [
      "Identity and authentication services supporting login",
      "Third-party integrations exchanging application data",
      "Trust boundaries between external and internal services",
    ],
    badge: "01 · ASSETS",
    x: 168,
    y: 192,
    labelPosition: "bottom",
    icon: <Plug className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "roles-boundaries",
    lineId: "auth-remediation",
    title: "Roles & Boundaries",
    subtitle: "02 · Testing Scope",
    description:
      "Define user roles, permissions, authentication boundaries, and rules governing the authorized testing scope.",
    tags: ["User Roles", "Auth Boundaries"],
    checks: [
      "In-scope user roles and permission tiers",
      "Authentication boundaries and test accounts",
      "Agreed operational safeguards and exclusions",
    ],
    badge: "02 · SCOPE",
    x: 345,
    y: 192,
    labelPosition: "bottom",
    icon: <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "business-logic-testing",
    lineId: "auth-remediation",
    title: "Logic Testing",
    subtitle: "03 · Application Security Testing",
    description:
      "Evaluate selected business workflows and application logic to detect flaws that automated scanners alone may miss.",
    tags: ["Business Logic", "Workflow Review"],
    checks: [
      "Multi-step workflow and state transition review",
      "Permission enforcement across user actions",
      "Edge-case abuse scenarios within scope",
    ],
    badge: "03 · TESTING",
    x: 460,
    y: 192,
    labelPosition: "bottom",
    icon: <Radar className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "severity-risk",
    lineId: "auth-remediation",
    title: "Severity & Risk",
    subtitle: "04 · Findings & Risk Analysis",
    description:
      "Apply consistent severity classification and application risk assessment to prioritize vulnerabilities by potential business impact.",
    tags: ["Severity", "Risk Assessment"],
    checks: [
      "Severity classification for validated findings",
      "Application risk assessment across affected flows",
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
    lineId: "auth-remediation",
    title: "Security Validation",
    subtitle: "05 · Remediation & Validation",
    description:
      "Confirm implementation of agreed application security improvements and finalize closure status for technical teams.",
    tags: ["App Improvements", "Closure Status"],
    checks: [
      "Verification of implemented security fixes",
      "Updated risk posture after remediation",
      "Documented validation outcome per issue",
    ],
    badge: "05 · VALIDATE",
    x: 932,
    y: 46,
    labelPosition: "top",
    icon: <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />,
  },
];

export default function WebApplicationPenetrationArchitecture() {
  return (
    <section
      id="security-architecture"
      aria-labelledby="web-app-pentest-architecture-heading"
      className="relative w-full bg-transparent py-10 text-neutral-950 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Compact Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className={`inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 uppercase text-[#FF5812] ${typography.caption.default}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            WEB APPLICATION SECURITY ARCHITECTURE
          </span>

          <h2
            id="web-app-pentest-architecture-heading"
            className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
          >
            Web Application Testing Architecture
          </h2>

          <p className={`mt-3 ${typography.description.default} mx-auto max-w-2xl text-neutral-600`}>
            Evaluate web application components and their connections to APIs, authentication
            services, databases, and supporting infrastructure through an organized application
            security testing approach.
          </p>
        </div>

        {/* Unified White Console Shell + Seamless Map + Inspector Card */}
        <div className="mt-5 sm:mt-6">
          <MetroMapArchitecture
            lines={WEB_APP_PENTEST_LINES}
            stations={WEB_APP_PENTEST_STATIONS}
            initialActiveId="auth-session-testing"
          />
        </div>
      </div>
    </section>
  );
}
