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
      "A concise overview of the tested application, assessment scope, major security findings, and overall observations.",
    highlights: [
      "Tested application and assessment scope overview",
      "Major security findings summarized by severity",
      "Overall observations for leadership stakeholders",
    ],
    icon: FileText,
    preview: (
      <ReportPreviewFrame docId="WAPT-EXEC-01" badge="EXECUTIVE SUMMARY">
        <div className="space-y-3">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Application Overview
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Web Application Security Summary Brief
              </h4>
            </div>
            <div className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1">
              <span className="font-mono text-[10px] text-emerald-300">Scope</span>
              <span className="text-xs font-extrabold text-white">Completed</span>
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
              Sample Leadership Takeaways
            </p>
            <ul className="mt-1.5 space-y-1 text-xs text-neutral-200">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5812]" />
                <span>Priority risks focused around access control and session handling boundaries.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5812]" />
                <span>Clear remediation guidance helps development teams address critical issues first.</span>
              </li>
            </ul>
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "app-assessment-report",
    number: "02",
    shortTitle: "Assessment Report",
    title: "Application Security Assessment Report",
    format: "Full Report PDF",
    summary:
      "Detailed documentation of identified application vulnerabilities, affected endpoints, components, and testing observations.",
    highlights: [
      "Identified vulnerabilities across web app layers",
      "Affected endpoints, modules, and components",
      "Structured testing observations per finding",
    ],
    icon: ShieldAlert,
    preview: (
      <ReportPreviewFrame docId="WAPT-RPT-02" badge="ASSESSMENT COVERAGE">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Application Surface Coverage
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              Web Application Testing Breakdown
            </h4>
          </div>

          <div className="space-y-1.5">
            {[
              {
                layer: "Authentication & Sessions",
                checks: "Login, Password Reset, Tokens & Cookies",
                scope: "In-Scope",
                status: "Assessed",
              },
              {
                layer: "Authorization & Roles",
                checks: "Role Boundaries, Object Access & Privileges",
                scope: "In-Scope",
                status: "Assessed",
              },
              {
                layer: "Application APIs",
                checks: "API Permissions, Inputs & Data Exposure",
                scope: "In-Scope",
                status: "Assessed",
              },
              {
                layer: "Business Logic Flows",
                checks: "Multi-Step Workflows & State Transitions",
                scope: "In-Scope",
                status: "Assessed",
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
    id: "severity-classification",
    number: "03",
    shortTitle: "Severity Classification",
    title: "Vulnerability Severity Classification",
    format: "Severity Matrix",
    summary:
      "Prioritized findings based on severity, affected functionality, and assessed potential business impact.",
    highlights: [
      "Severity classification per validated finding",
      "Affected functionality and exposure context",
      "Prioritized ordering by potential business impact",
    ],
    icon: BarChart3,
    preview: (
      <ReportPreviewFrame docId="WAPT-RISK-03" badge="SEVERITY MATRIX">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Sample Remediation Queue
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              Vulnerability Severity &amp; Priority
            </h4>
          </div>

          <div className="space-y-1.5">
            {[
              {
                tier: "CRITICAL",
                title: "Broken Object-Level Authorization on Account API",
                sla: "Priority 1",
                bar: "w-[92%] bg-red-500",
                pill: "border-red-500/40 bg-red-500/15 text-red-300",
              },
              {
                tier: "HIGH",
                title: "Weak Session Token Invalidation on Logout",
                sla: "Priority 2",
                bar: "w-[78%] bg-[#FF5812]",
                pill: "border-[#FF5812]/45 bg-[#FF5812]/15 text-[#FFB38A]",
              },
              {
                tier: "MEDIUM",
                title: "Insufficient Input Validation on Search Parameter",
                sla: "Priority 3",
                bar: "w-[55%] bg-amber-400",
                pill: "border-amber-400/35 bg-amber-500/10 text-amber-200",
              },
              {
                tier: "LOW",
                title: "Missing Recommended HTTP Security Headers",
                sla: "Priority 4",
                bar: "w-[30%] bg-neutral-400",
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
    id: "evidence-reproduction",
    number: "04",
    shortTitle: "Evidence & Steps",
    title: "Technical Evidence & Reproduction Details",
    format: "Sanitized Evidence",
    summary:
      "Relevant testing evidence and clear reproduction information for validated findings, within the agreed reporting scope.",
    highlights: [
      "Affected application routes and parameters",
      "Clear reproduction details for validated findings",
      "Sanitized technical evidence for triage",
    ],
    icon: Terminal,
    preview: (
      <ReportPreviewFrame docId="WAPT-FIND-014" badge="TECHNICAL EVIDENCE">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Sample Finding · Access Control Weakness
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Sanitized Evidence Snapshot
              </h4>
            </div>
            <span className="rounded-md border border-[#FF5812]/40 bg-[#FF5812]/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#FFB38A]">
              SAMPLE
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/15 bg-black/65 p-3 font-mono text-[10.5px] leading-relaxed text-neutral-200">
            <p className="text-[#FF8A3D]">GET /api/v2/records/8492/export HTTP/1.1</p>
            <p className="text-neutral-400">Host: app.example-target.internal</p>
            <p className="text-neutral-400">Authorization: Bearer &lt;sanitized-token&gt;</p>
            <div className="my-2 h-px w-full bg-white/10" />
            <p className="text-red-300">HTTP/1.1 200 OK · Content-Type: application/json</p>
            <p className="text-neutral-300">
              {`{ "accountId": "8492", "status": "access_check_missing" }`}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                Affected Endpoint
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-white">
                /api/v2/records/[id]/export
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                Observation
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-neutral-200">
                Authorization validation missing on target record ID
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
    title: "Application Remediation Recommendations",
    format: "Action Plan",
    summary:
      "Practical guidance to help development and security teams address identified vulnerabilities and strengthen application controls.",
    highlights: [
      "Practical fix guidance for development teams",
      "Authentication and access-control recommendations",
      "Steps to strengthen application security controls",
    ],
    icon: Wrench,
    preview: (
      <ReportPreviewFrame docId="WAPT-FIX-05" badge="REMEDIATION GUIDANCE">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Sample Fix Guidance
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              Application Remediation Recommendations
            </h4>
          </div>

          <div className="space-y-2 font-mono text-[10.5px]">
            <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wider text-red-300">
                - Current Pattern
              </p>
              <p className="mt-1 text-neutral-200">
                const data = await repo.getExportByAccount(req.params.accountId);
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                + Recommended Pattern
              </p>
              <p className="mt-1 text-white">
                const data = await repo.getExportForSession(req.params.accountId, session.accountId);
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#FF8A3D]">
              Follow-Up Checklist
            </p>
            <div className="mt-1.5 grid grid-cols-1 gap-1.5 text-[11px] text-neutral-200 sm:grid-cols-2">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-[#FF5812]" aria-hidden="true" />
                Enforce account ownership check
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-[#FF5812]" aria-hidden="true" />
                Verify with regression test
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
    title: "Retesting & Validation Report",
    format: "Closure Summary",
    summary:
      "Documentation of agreed follow-up testing and verification of application vulnerabilities that have been addressed.",
    highlights: [
      "Agreed follow-up testing documented",
      "Verification status of addressed vulnerabilities",
      "Updated application security summary",
    ],
    icon: BadgeCheck,
    preview: (
      <ReportPreviewFrame docId="WAPT-RETEST-06" badge="POST-FIX VALIDATION">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Sample Closure Log
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Retesting &amp; Validation Summary
              </h4>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Sample Verified
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              { id: "WA-001", name: "Account API Authorization Check", status: "Resolved" },
              { id: "WA-002", name: "Session Token Invalidation", status: "Resolved" },
              { id: "WA-003", name: "Search Input Validation Fix", status: "Resolved" },
              { id: "WA-004", name: "HTTP Security Headers", status: "Resolved" },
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

export default function WebApplicationPenetrationDeliverables() {
  return (
    <section
      id="deliverables"
      aria-labelledby="web-app-pentest-deliverables-heading"
      className="relative w-full bg-transparent py-10 text-neutral-950 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Compact Section Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className={`inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 uppercase text-[#FF5812] ${typography.caption.default}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              OUR DELIVERABLES
            </span>

            <h2
              id="web-app-pentest-deliverables-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Web Application Security Reports{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                &amp; Remediation Guidance
              </span>
            </h2>
          </div>

          <p className={`max-w-sm ${typography.description.default} text-neutral-600 lg:text-right`}>
            Clear vulnerability findings, severity rankings, and practical steps to guide your
            remediation plan.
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
