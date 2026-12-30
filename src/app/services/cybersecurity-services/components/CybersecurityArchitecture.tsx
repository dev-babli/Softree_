"use client";

import React from "react";
import {
  Cloud,
  DatabaseZap,
  GitBranch,
  KeyRound,
  LockKeyhole,
  Network,
  Radar,
  Server,
  Shield,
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

const SECURITY_LINES: MetroLine[] = [
  {
    id: "edge-app",
    number: "1",
    name: "Edge & Application Flow",
    color: "#FF5812",
    pathD: "M 48 148 L 265 148 L 348 100 L 1032 100",
    startX: 48,
    startY: 148,
    endX: 1032,
    endY: 100,
  },
  {
    id: "identity-access",
    number: "2",
    name: "Identity & Access Mesh",
    color: "#B82E06",
    pathD: "M 48 46 L 320 46 L 570 192 L 1032 192",
    startX: 48,
    startY: 46,
    endX: 1032,
    endY: 192,
  },
  {
    id: "cloud-devsecops",
    number: "3",
    name: "Cloud, Data & DevSecOps",
    color: "#EC8318",
    pathD: "M 48 192 L 490 192 L 740 46 L 1032 46",
    startX: 48,
    startY: 192,
    endX: 1032,
    endY: 46,
  },
];

const SECURITY_STATIONS: MetroStation[] = [
  // Line 1: Edge & Application Flow
  {
    id: "waf-edge",
    lineId: "edge-app",
    title: "WAF & Edge Perimeter",
    subtitle: "Ingress Filtering Layer",
    description:
      "Validate TLS posture, rate limiting, bot protections, and perimeter firewall rules against bypass attempts before traffic reaches application workloads.",
    tags: ["TLS 1.3", "WAF Bypass Audit"],
    checks: [
      "WAF rule evasion and payload smuggling tests",
      "Rate limiting, brute-force, and DDoS threshold checks",
      "TLS cipher hygiene and HSTS header enforcement",
    ],
    badge: "PERIMETER",
    x: 130,
    y: 148,
    labelPosition: "top",
    icon: <Shield className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "api-gateway",
    lineId: "edge-app",
    title: "API Gateway",
    subtitle: "Schema & Auth Edge",
    description:
      "Test REST, GraphQL, and webhook routes for broken object-level authorization (BOLA), JWT forgery, schema drift, and injection flaws.",
    tags: ["OWASP API", "JWT Security"],
    checks: [
      "Broken Object Level Authorization (BOLA / IDOR) probing",
      "JWT signature, expiry, and claim tampering validation",
      "SSRF, mass assignment, and rate-limit bypass checks",
    ],
    badge: "PEN-TESTED",
    x: 238,
    y: 148,
    labelPosition: "top",
    icon: <Webhook className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "app-core",
    lineId: "edge-app",
    title: "App & Business Logic",
    subtitle: "Application Workload Core",
    description:
      "Simulate chained multi-step attacks across user workflows, session boundaries, file uploads, and privilege escalation paths.",
    tags: ["OWASP ASVS", "Business Logic"],
    checks: [
      "Multi-step workflow abuse and race-condition testing",
      "Privilege escalation across standard and admin roles",
      "Injection, CSRF, and session fixation verification",
    ],
    badge: "MANUAL VAPT",
    x: 478,
    y: 100,
    labelPosition: "top",
    icon: <Server className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "service-mesh",
    lineId: "edge-app",
    title: "Zero-Trust Mesh",
    subtitle: "East-West Isolation",
    description:
      "Verify mutual TLS enforcement, lateral-movement containment, and strict network segmentation between internal microservices.",
    tags: ["mTLS", "Lateral Guard"],
    checks: [
      "East-west service-to-service authorization checks",
      "Mutual TLS certificate pinning and rotation review",
      "Container escape and lateral pivot containment",
    ],
    badge: "HARDENED",
    x: 588,
    y: 100,
    labelPosition: "top",
    icon: <Network className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "hardened-release",
    lineId: "edge-app",
    title: "Production Assurance",
    subtitle: "Verified Baseline",
    description:
      "Sign off on zero critical exposures with independent adversarial retesting and hardened production runtime security controls.",
    tags: ["Retest Sign-Off", "Runtime Headers"],
    checks: [
      "Adversarial retesting of every remediated finding",
      "CSP, CORS, and runtime security header verification",
      "Executive closure sign-off for enterprise audits",
    ],
    badge: "VERIFIED",
    x: 915,
    y: 100,
    labelPosition: "bottom",
    icon: <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },

  // Line 2: Identity & Access Mesh
  {
    id: "entra-sso",
    lineId: "identity-access",
    title: "Entra ID & SSO",
    subtitle: "Identity Control Plane",
    description:
      "Assess federated SSO, MFA enforcement, conditional access policies, and OAuth2 / SAML token lifetime hygiene.",
    tags: ["Entra ID", "MFA & OAuth2"],
    checks: [
      "OAuth2 / OIDC redirect and token-replay security",
      "Conditional access and MFA bypass path testing",
      "Service principal and app registration permission audit",
    ],
    badge: "IDENTITY",
    x: 148,
    y: 46,
    labelPosition: "top",
    icon: <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "rbac-gate",
    lineId: "identity-access",
    title: "RBAC & Tenant Gate",
    subtitle: "Authorization Layer",
    description:
      "Test cross-tenant boundaries, admin role scoping, and Microsoft 365 / Power Platform connector permissions.",
    tags: ["Least Privilege", "Tenant Isolation"],
    checks: [
      "Cross-tenant isolation and object ownership assertions",
      "Power Platform & SharePoint external sharing checks",
      "Over-privileged admin role and group inheritance review",
    ],
    badge: "ACCESS",
    x: 285,
    y: 46,
    labelPosition: "top",
    icon: <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "secrets-vault",
    lineId: "identity-access",
    title: "Secrets & Vault",
    subtitle: "Credential Hygiene",
    description:
      "Audit key rotation, managed identities, and code repositories to eliminate hardcoded tokens or long-lived static credentials.",
    tags: ["HashiCorp Vault", "KMS Rotation"],
    checks: [
      "Git history and CI environment secret-leak scanning",
      "KMS / Key Vault key-rotation and access-policy review",
      "Workload managed-identity scoping verification",
    ],
    badge: "SECRETS",
    x: 472,
    y: 135,
    labelPosition: "left",
    icon: <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "audit-governance",
    lineId: "identity-access",
    title: "Audit & Compliance",
    subtitle: "Evidence Trail",
    description:
      "Align security controls and immutable audit logs with ISO 27001, SOC 2, and enterprise security governance standards.",
    tags: ["ISO 27001", "SOC 2 Ready"],
    checks: [
      "Immutable log retention and tamper-protection checks",
      "ISO 27001 and SOC 2 evidence control mapping",
      "SIEM alerting coverage for privileged security events",
    ],
    badge: "GOVERNANCE",
    x: 910,
    y: 192,
    labelPosition: "bottom",
    icon: <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },

  // Line 3: Cloud, Data & DevSecOps
  {
    id: "cicd-gates",
    lineId: "cloud-devsecops",
    title: "CI/CD Security Gates",
    subtitle: "Pipeline Scanning",
    description:
      "Embed automated SAST, dependency checks, and container vulnerability scanning directly into pull-request release pipelines.",
    tags: ["SAST / DAST", "Container Scan"],
    checks: [
      "Pull-request SAST and third-party CVE blocking gates",
      "Container image SBOM and Trivy vulnerability scans",
      "Signed artifact provenance and runner isolation",
    ],
    badge: "DEVSECOPS",
    x: 168,
    y: 192,
    labelPosition: "bottom",
    icon: <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "cloud-iam",
    lineId: "cloud-devsecops",
    title: "Cloud Network & IAM",
    subtitle: "Infrastructure Layer",
    description:
      "Evaluate Azure, AWS, and Kubernetes configurations against CIS benchmarks and public exposure risks.",
    tags: ["Azure / AWS", "CIS Hardening"],
    checks: [
      "Wildcard IAM policy and privilege-escalation graph review",
      "VPC subnet exposure, security groups, and private links",
      "Kubernetes pod security and RBAC hardening",
    ],
    badge: "CLOUD",
    x: 415,
    y: 192,
    labelPosition: "bottom",
    icon: <Cloud className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "data-ai-guard",
    lineId: "cloud-devsecops",
    title: "Data & AI Guardrails",
    subtitle: "Data Protection",
    description:
      "Validate database encryption, DLP policies, and prompt-injection defenses across enterprise RAG and AI agent pipelines.",
    tags: ["DLP Controls", "OWASP LLM"],
    checks: [
      "At-rest and in-transit database encryption verification",
      "DLP policy enforcement for sensitive enterprise records",
      "Prompt-injection and RAG data-leakage red-teaming",
    ],
    badge: "DATA & AI",
    x: 778,
    y: 46,
    labelPosition: "top",
    icon: <DatabaseZap className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "continuous-retest",
    lineId: "cloud-devsecops",
    title: "Continuous Retesting",
    subtitle: "Ongoing Assurance",
    description:
      "Re-verify remediated controls and monitor external attack-surface changes as new features ship to production.",
    tags: ["Attack Surface", "Fix Verification"],
    checks: [
      "Regression verification after major releases and migrations",
      "External domain, port, and certificate drift monitoring",
      "Updated risk posture reporting for leadership",
    ],
    badge: "CONTINUOUS",
    x: 932,
    y: 46,
    labelPosition: "top",
    icon: <Radar className="h-3.5 w-3.5" aria-hidden="true" />,
  },
];

export default function CybersecurityArchitecture() {
  return (
    <section
      id="security-architecture"
      aria-labelledby="cybersecurity-architecture-heading"
      className="relative w-full bg-transparent py-6 text-neutral-950 sm:py-8 lg:py-9"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Compact Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            SECURITY COVERAGE
          </span>

          <h2
            id="cybersecurity-architecture-heading"
            className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
          >
            Identify Security Risks Across Your{" "}
            <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
              Entire Technology Architecture
            </span>
          </h2>

          <p className={`mt-3 ${typography.description.default} mx-auto max-w-2xl text-neutral-600`}>
            Security risks can exist at different layers of your technology environment. Our
            assessment capabilities help organizations examine applications, APIs, infrastructure,
            cloud platforms and identity systems to identify potential vulnerabilities and security
            gaps.
          </p>
        </div>

        {/* Unified White Console Shell + Seamless Map + max-w-5xl Inspector Card */}
        <div className="mt-5 sm:mt-6">
          <MetroMapArchitecture
            lines={SECURITY_LINES}
            stations={SECURITY_STATIONS}
            initialActiveId="api-gateway"
          />
        </div>
      </div>
    </section>
  );
}
