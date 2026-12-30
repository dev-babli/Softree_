"use client";

import React from "react";
import {
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  FileText,
  Lock,
  ShieldAlert,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  SplitDeliverableSlider,
  type SplitDeliverableItem,
} from "@/components/ui/split-deliverable-slider";
import { typography } from "@/lib/typography";
import { cn } from "@/lib/utils";

function ReportPreviewFrame({
  docId,
  badge,
  children,
}: {
  docId: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5 shadow-2xl backdrop-blur-xs sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5812]/40 bg-[#FF5812]/15 px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#FFA366]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
          {badge}
        </span>
        <span className="font-mono text-[10px] text-neutral-400">{docId}</span>
      </div>
      {children}
    </div>
  );
}

const DELIVERABLES: SplitDeliverableItem[] = [
  {
    id: "exec-summary",
    number: "01",
    shortTitle: "Executive Summary",
    title: "Executive Summary",
    format: "Board Brief",
    summary:
      "Clear risk posture scorecard, systemic exposure patterns, and 30/60/90-day priorities tailored for leadership, legal teams, and enterprise compliance stakeholders.",
    highlights: [
      "Overall risk posture scorecard & severity distribution",
      "Business impact framing across customer & tenant boundaries",
      "Phased 30 / 60 / 90-day executive remediation roadmap",
    ],
    icon: FileText,
    preview: (
      <ReportPreviewFrame docId="RPT-EXEC-01" badge="EXECUTIVE SUMMARY">
        <div className="space-y-3">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Engagement Overview
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Enterprise Security Posture Brief
              </h4>
            </div>
            <div className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1">
              <span className="font-mono text-[10px] text-emerald-300">Posture Target</span>
              <span className="text-xs font-extrabold text-white">Grade A</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "Critical", count: "2", tone: "border-red-500/40 bg-red-500/10 text-red-300" },
              { label: "High", count: "5", tone: "border-[#FF5812]/45 bg-[#FF5812]/15 text-[#FFB38A]" },
              { label: "Medium", count: "9", tone: "border-amber-400/35 bg-amber-500/10 text-amber-200" },
              { label: "Low", count: "12", tone: "border-white/15 bg-white/[0.04] text-neutral-200" },
            ].map((stat) => (
              <div key={stat.label} className={cn("rounded-xl border p-2", stat.tone)}>
                <p className="font-mono text-[9.5px] uppercase tracking-wider opacity-80">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-white">{stat.count}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3">
            <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#FF8A3D]">
              Key Leadership Takeaways
            </p>
            <ul className="mt-1.5 space-y-1 text-xs text-neutral-200">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5812]" />
                <span>Top business risk concentrated in tenant API authorization boundaries.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5812]" />
                <span>Phased 14-day remediation roadmap resolves all Critical &amp; High items.</span>
              </li>
            </ul>
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "vapt-report",
    number: "02",
    shortTitle: "VAPT Report",
    title: "Detailed Vulnerability Assessment Report",
    format: "Full Audit PDF",
    summary:
      "Full asset-by-asset breakdown across web applications, APIs, cloud infrastructure, and CI/CD pipelines mapped against OWASP, PTES, and NIST controls.",
    highlights: [
      "Complete scope inventory & endpoint testing log",
      "OWASP ASVS, API Top 10 & CIS compliance mapping",
      "Environment-wide gap coverage across apps & cloud",
    ],
    icon: ShieldAlert,
    preview: (
      <ReportPreviewFrame docId="RPT-VAPT-02" badge="ASSESSMENT COVERAGE">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Scope &amp; Surface Coverage
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              Vulnerability Assessment Breakdown
            </h4>
          </div>

          <div className="space-y-1.5">
            {[
              {
                layer: "Web Applications",
                checks: "OWASP ASVS · Auth, Session & Business Logic",
                scope: "42 Modules",
                status: "Tested",
              },
              {
                layer: "REST & GraphQL APIs",
                checks: "OWASP API Top 10 · BOLA, JWT & Rate Limits",
                scope: "28 Endpoints",
                status: "Tested",
              },
              {
                layer: "Cloud Infrastructure",
                checks: "IAM Least Privilege, Storage & Network ACLs",
                scope: "3 Environments",
                status: "Tested",
              },
              {
                layer: "CI/CD & Secrets Hygiene",
                checks: "Pipeline Permissions, Token Scope & Containers",
                scope: "6 Repositories",
                status: "Tested",
              },
            ].map((row) => (
              <div
                key={row.layer}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white sm:text-[13px]">{row.layer}</p>
                  <p className="truncate text-[10.5px] text-neutral-400">{row.checks}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="hidden font-mono text-[10.5px] text-neutral-300 sm:inline">
                    {row.scope}
                  </span>
                  <span className="rounded-full border border-[#FF5812]/40 bg-[#FF5812]/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#FFB38A]">
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "risk-classification",
    number: "03",
    shortTitle: "Risk Matrix",
    title: "Risk Classification and Prioritization",
    format: "CVSS Matrix",
    summary:
      "Every finding scored by CVSS v3.1 severity, exploitability in your live architecture, and potential blast radius so engineering tackles top blockers first.",
    highlights: [
      "CVSS v3.1 base & contextual environmental scores",
      "Chained exploitability & business blast-radius ranking",
      "Sprint-ready SLA tiers (48h / 7d / 14d / 30d)",
    ],
    icon: BarChart3,
    preview: (
      <ReportPreviewFrame docId="RPT-RISK-03" badge="CVSS v3.1 MATRIX">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Prioritized Remediation Queue
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              Risk Classification &amp; Scoring
            </h4>
          </div>

          <div className="space-y-1.5">
            {[
              {
                tier: "CRITICAL · 9.4",
                title: "Cross-Tenant Object Access on Export Endpoint",
                sla: "Fix Within 48h",
                bar: "w-[94%] bg-red-500",
                pill: "border-red-500/40 bg-red-500/15 text-red-300",
              },
              {
                tier: "HIGH · 8.1",
                title: "Server-Side Request Forgery via Webhook URL",
                sla: "Sprint 1 · 7 Days",
                bar: "w-[81%] bg-[#FF5812]",
                pill: "border-[#FF5812]/45 bg-[#FF5812]/15 text-[#FFB38A]",
              },
              {
                tier: "MEDIUM · 5.8",
                title: "Overly Broad Cloud Storage Bucket Policy",
                sla: "Sprint 2 · 14 Days",
                bar: "w-[58%] bg-amber-400",
                pill: "border-amber-400/35 bg-amber-500/10 text-amber-200",
              },
              {
                tier: "LOW · 3.1",
                title: "Missing Strict Security Response Headers",
                sla: "Backlog · 30 Days",
                bar: "w-[31%] bg-neutral-400",
                pill: "border-white/15 bg-white/[0.05] text-neutral-300",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-black/30 p-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("rounded-md border px-2 py-0.5 font-mono text-[9px] font-bold", item.pill)}>
                    {item.tier}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-400">{item.sla}</span>
                </div>
                <p className="mt-1 truncate text-xs font-semibold text-white">
                  {item.title}
                </p>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className={cn("h-full rounded-full", item.bar)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "evidence-findings",
    number: "04",
    shortTitle: "Evidence & PoCs",
    title: "Evidence and Technical Findings",
    format: "PoC & Traces",
    summary:
      "Exact HTTP requests, sanitized payload traces, affected routes, and deterministic step-by-step reproduction proofs with zero guesswork for developers.",
    highlights: [
      "Full raw HTTP request / response proof-of-concept logs",
      "Affected source routes, parameters & auth roles",
      "Reproducible curl / test steps for instant triage",
    ],
    icon: Terminal,
    preview: (
      <ReportPreviewFrame docId="RPT-FIND-014" badge="TECHNICAL POC EVIDENCE">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Finding #SEC-014 · Broken Object Level Authorization
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Reproducible Request &amp; Response Trace
              </h4>
            </div>
            <span className="rounded-md border border-[#FF5812]/40 bg-[#FF5812]/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#FFB38A]">
              OWASP API1:2023
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/15 bg-black/65 p-3 font-mono text-[10.5px] leading-relaxed text-neutral-200">
            <p className="text-[#FF8A3D]">GET /api/v2/tenants/8492/audit-export HTTP/1.1</p>
            <p className="text-neutral-400">Host: app.enterprise-target.example</p>
            <p className="text-neutral-400">Authorization: Bearer eyJhbGciOi... (StandardUser)</p>
            <div className="my-2 h-px w-full bg-white/10" />
            <p className="text-red-300">HTTP/1.1 200 OK · Content-Type: application/json</p>
            <p className="text-neutral-300">
              {`{ "tenantId": "8492", "recordsExported": 1480, "status": "unauthorized_read" }`}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                Affected Component
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-white">
                /src/api/v2/tenants/[id]/export
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                Reproduction Result
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-neutral-200">
                Confirmed cross-tenant read without session tenant match
              </p>
            </div>
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "remediation",
    number: "05",
    shortTitle: "Remediation",
    title: "Remediation Recommendations",
    format: "Fix Playbook",
    summary:
      "Targeted code patches, IAM policy hardening, and architectural guardrails written specifically for your application framework and cloud stack.",
    highlights: [
      "Side-by-side vulnerable vs. hardened code diffs",
      "Least-privilege IAM, WAF & middleware rules",
      "Regression test assertions to prevent recurrence",
    ],
    icon: Wrench,
    preview: (
      <ReportPreviewFrame docId="RPT-FIX-05" badge="ENGINEERING REMEDIATION">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Code-Level Hardening · #SEC-014
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              Actionable Fix Guidance
            </h4>
          </div>

          <div className="space-y-2 font-mono text-[10.5px]">
            <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wider text-red-300">
                - Vulnerable Pattern
              </p>
              <p className="mt-1 text-neutral-200">
                const data = await repo.getExportByTenant(req.params.tenantId);
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                + Hardened Implementation
              </p>
              <p className="mt-1 text-white">
                const data = await repo.getExportForSession(req.params.tenantId, session.tenantId);
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#FF8A3D]">
              Defense-in-Depth Checklist
            </p>
            <div className="mt-1.5 grid grid-cols-1 gap-1.5 text-[11px] text-neutral-200 sm:grid-cols-2">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-[#FF5812]" aria-hidden="true" />
                Enforce tenant guard middleware
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-[#FF5812]" aria-hidden="true" />
                Add CI integration auth tests
              </span>
            </div>
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "retesting-report",
    number: "06",
    shortTitle: "Retest Report",
    title: "Retesting and Validation Report",
    format: "Closure Sign-Off",
    summary:
      "Independent post-fix adversarial retesting confirming every patched vulnerability is closed, ready for SOC 2, ISO 27001, and customer security reviews.",
    highlights: [
      "Hands-on re-exploitation check for every patched item",
      "Updated post-remediation severity & posture score",
      "Signed attestation letter for enterprise compliance audits",
    ],
    icon: BadgeCheck,
    preview: (
      <ReportPreviewFrame docId="RPT-RETEST-06" badge="POST-FIX VALIDATION">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Closure Verification Log
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Retesting &amp; Validation Sign-Off
              </h4>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Verified Closed
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              { id: "SEC-014", name: "Cross-Tenant API Authorization", status: "Verified Fixed" },
              { id: "SEC-019", name: "Outbound Webhook SSRF Filter", status: "Verified Fixed" },
              { id: "SEC-024", name: "Cloud IAM Wildcard Policy", status: "Verified Fixed" },
              { id: "SEC-031", name: "TLS & Security Headers Hardening", status: "Verified Fixed" },
            ].map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-3 py-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="font-mono text-[10.5px] font-bold text-neutral-400">{row.id}</span>
                  <span className="truncate text-xs font-medium text-white">
                    {row.name}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-bold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
];

export default function CybersecurityDeliverables() {
  return (
    <section
      id="deliverables"
      aria-labelledby="cybersecurity-deliverables-heading"
      className="relative w-full bg-transparent py-6 text-neutral-950 sm:py-8 lg:py-9"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Compact Section Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              ASSESSMENT REPORTS &amp; OUTPUTS
            </span>

            <h2
              id="cybersecurity-deliverables-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Audit-Ready Penetration Testing{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Reports &amp; Fix Guidance
              </span>
            </h2>
          </div>

          <p className={`max-w-md ${typography.description.default} text-neutral-600 lg:text-right`}>
            Executive risk summaries, CVSS prioritization, reproducible PoC evidence, and
            code-level remediation tailored for engineering and audit teams.
          </p>
        </div>

        {/* Single-Viewport 50/50 Editorial Split Deliverable Showcase */}
        <div className="mt-5 sm:mt-6">
          <SplitDeliverableSlider items={DELIVERABLES} />
        </div>
      </div>
    </section>
  );
}
