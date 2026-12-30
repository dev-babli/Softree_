"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CloudCog,
  Cpu,
  GlobeLock,
  Layers,
  ShieldAlert,
  Webhook,
} from "lucide-react";
import { typography } from "@/lib/typography";

interface SecurityCapability {
  number: string;
  code: string;
  title: string;
  description: string;
  focus: string;
  standards: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CAPABILITIES: SecurityCapability[] = [
  {
    number: "01",
    code: "01 · WEB APPS",
    title: "Web Application Penetration Testing",
    description:
      "Manual adversary testing of authentication, session management, role access controls, and chained business-logic flaws across enterprise portals and SaaS applications.",
    focus: "Auth bypass, IDOR/BOLA, injection, business logic",
    standards: "OWASP Top 10 · ASVS · PTES",
    href: "#contact",
    icon: GlobeLock,
  },
  {
    number: "02",
    code: "02 · APIS",
    title: "API & Microservices Security",
    description:
      "Deep protocol inspection across REST, GraphQL, and webhook endpoints to catch broken object-level authorization, JWT flaws, and sensitive data exposure.",
    focus: "Object authorization, token validation, rate limits, SSRF",
    standards: "OWASP API Top 10 · OpenAPI",
    href: "#contact",
    icon: Webhook,
  },
  {
    number: "03",
    code: "03 · CLOUD",
    title: "Cloud & Infrastructure Assessments",
    description:
      "Audit cloud IAM privileges, network segmentation, Kubernetes clusters, and storage policies across Azure, AWS, and GCP before misconfigurations are exploited.",
    focus: "IAM least privilege, VPC boundaries, K8s & storage ACLs",
    standards: "CIS Benchmarks · NIST 800-53",
    href: "#contact",
    icon: CloudCog,
  },
  {
    number: "04",
    code: "04 · MICROSOFT",
    title: "Microsoft Platform & M365 Security",
    description:
      "Targeted security reviews for Entra ID, SharePoint, Power Platform, and Microsoft 365 environments built around enterprise Microsoft architecture.",
    focus: "Tenant policies, DLP rules, connector & SPFx permissions",
    standards: "Microsoft Zero Trust · ISO 27001",
    href: "#contact",
    icon: Layers,
  },
  {
    number: "05",
    code: "05 · VAPT",
    title: "Vulnerability Assessment (VAPT)",
    description:
      "Combined perimeter discovery and engineer-verified exploitation to surface network, host, and third-party dependency exposures with zero scanner noise.",
    focus: "External/internal perimeter, CVEs, exposed services",
    standards: "CVSS v3.1 · CWE · Verified PoCs",
    href: "#contact",
    icon: ShieldAlert,
  },
  {
    number: "06",
    code: "06 · DEVSECOPS & AI",
    title: "DevSecOps & AI Security Validation",
    description:
      "Integrate SAST, DAST, container scanning, and prompt-injection resilience testing into CI/CD pipelines for continuous pre-release assurance.",
    focus: "Pipeline gates, container hygiene, RAG & LLM guardrails",
    standards: "OWASP LLM Top 10 · SOC 2 Readiness",
    href: "#contact",
    icon: Cpu,
  },
];

export default function CybersecurityCapabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="cybersecurity-capabilities-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Block — Aligned Flush with Shared Page Grid */}
        <div className="flex flex-col justify-between gap-4 pb-7 sm:pb-9 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              PENETRATION TESTING &amp; SECURITY SERVICES
            </span>

            <h2
              id="cybersecurity-capabilities-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Enterprise Security Testing{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Across Every Layer
              </span>
            </h2>
          </div>

          <p className={`max-w-md ${typography.description.default} text-neutral-600 lg:text-right`}>
            Manual penetration testing and security assessments across web applications, APIs,
            cloud infrastructure, and Microsoft platforms.
          </p>
        </div>

        {/* 6 Architectural Security Capability Cards */}
        <div className="grid grid-cols-1 border-l border-t border-neutral-200 md:grid-cols-2">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.number}
                  className="group relative flex flex-col justify-between border-b border-r border-neutral-200 bg-white p-6 transition-colors duration-200 hover:bg-[#FFFBF8] sm:p-8 lg:p-10"
                >
                  <div>
                    {/* Top Metadata + Icon */}
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400 transition-colors group-hover:text-[#FF5812]">
                        <span className="h-1.5 w-1.5 rounded-full bg-neutral-300 transition-colors group-hover:bg-[#FF5812]" />
                        {cap.code}
                      </span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200/90 bg-[#FAF8F6] text-neutral-700 transition-all duration-200 group-hover:border-[#FF5812] group-hover:bg-[#FF5812] group-hover:text-white group-hover:shadow-sm">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Title + Signature Expanding Accent Stroke */}
                    <div className="mt-5">
                      <div
                        className="mb-3 h-[3px] w-8 bg-[#FF5812] transition-all duration-300 group-hover:w-16 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                      <h3 className="text-xl font-extrabold tracking-tight text-neutral-950 sm:text-2xl">
                        {cap.title}
                      </h3>
                    </div>

                    {/* Capability Description */}
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                      {cap.description}
                    </p>
                  </div>

                  {/* Specimen Key/Value Plate + Action Link */}
                  <div className="mt-7 space-y-5">
                    <dl className="divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200/90 bg-[#FAF8F6]/75">
                      <div className="grid grid-cols-[5.75rem_1fr] items-baseline gap-3 px-4 py-2.5">
                        <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                          FOCUS
                        </dt>
                        <dd className="text-xs font-medium text-neutral-800 sm:text-[13px]">
                          {cap.focus}
                        </dd>
                      </div>
                      <div className="grid grid-cols-[5.75rem_1fr] items-baseline gap-3 px-4 py-2.5">
                        <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                          STANDARDS
                        </dt>
                        <dd className="font-mono text-[11px] font-semibold text-[#FF5812]">
                          {cap.standards}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex items-center justify-end">
                      <Link
                        href={cap.href}
                        aria-label={`Explore ${cap.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200/90 bg-white px-4 py-1.5 text-xs font-semibold text-neutral-900 shadow-2xs transition-all duration-200 hover:border-[#FF5812] hover:bg-[#FF5812] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]"
                      >
                        <span>Explore Capability</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
        </div>
      </div>
    </section>
  );
}
