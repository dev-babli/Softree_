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
    format: "Executive Brief",
    summary:
      "A clear overview of your Microsoft 365 tenant security posture, key risks, Secure Score standing, and priority recommendations for leadership and IT teams.",
    highlights: [
      "Tenant security posture & severity breakdown",
      "Key risks across Entra ID, email, SharePoint & Teams",
      "Priority recommendations for business & IT stakeholders",
    ],
    icon: FileText,
    preview: (
      <ReportPreviewFrame docId="M365-EXEC-01" badge="EXECUTIVE SUMMARY">
        <div className="space-y-3">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Tenant Engagement Overview
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Microsoft 365 Security Posture Brief
              </h4>
            </div>
            <div className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1">
              <span className="font-mono text-[10px] text-emerald-300">Scope Status</span>
              <span className="text-xs font-extrabold text-white">Reviewed</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "Critical", count: "2", tone: "border-red-500/40 bg-red-500/10 text-red-300" },
              { label: "High", count: "5", tone: "border-[#FF5812]/45 bg-[#FF5812]/15 text-[#FFB38A]" },
              { label: "Medium", count: "9", tone: "border-amber-400/35 bg-amber-500/10 text-amber-200" },
              { label: "Low", count: "11", tone: "border-white/15 bg-white/[0.04] text-neutral-200" },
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
                <span>Top risk concentrated in legacy auth gaps and overly broad admin roles.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5812]" />
                <span>Prioritized hardening plan resolves all Critical &amp; High tenant items.</span>
              </li>
            </ul>
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "m365-assessment-report",
    number: "02",
    shortTitle: "Assessment Report",
    title: "Microsoft 365 Security Assessment Report",
    format: "Full Audit PDF",
    summary:
      "A detailed assessment report documenting misconfigurations, affected M365 workloads, benchmark gaps, and potential security impact.",
    highlights: [
      "Workload-by-workload policy & configuration audit",
      "CIS Microsoft 365 & Zero Trust alignment checks",
      "Detailed exposure impact across tenant services",
    ],
    icon: ShieldAlert,
    preview: (
      <ReportPreviewFrame docId="M365-RPT-02" badge="TENANT COVERAGE">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Workload &amp; Policy Coverage
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              Microsoft 365 Assessment Breakdown
            </h4>
          </div>

          <div className="space-y-1.5">
            {[
              {
                layer: "Microsoft Entra ID",
                checks: "MFA, Conditional Access, Admin Roles & Apps",
                scope: "Identity",
                status: "Reviewed",
              },
              {
                layer: "Exchange Online & Defender",
                checks: "SPF/DKIM/DMARC, Anti-Phishing & Forwarding",
                scope: "Email",
                status: "Reviewed",
              },
              {
                layer: "SharePoint, OneDrive & Teams",
                checks: "External Sharing, Guest Links & Federation",
                scope: "Collaboration",
                status: "Reviewed",
              },
              {
                layer: "Purview, Intune & Audit Logs",
                checks: "DLP Rules, Device Compliance & Unified Audit",
                scope: "Governance",
                status: "Reviewed",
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
    id: "m365-risk-matrix",
    number: "03",
    shortTitle: "Risk Matrix",
    title: "Tenant Risk & Gap Prioritization Matrix",
    format: "Risk Matrix",
    summary:
      "A prioritized breakdown of Microsoft 365 configuration risks ranked by severity, exploitability, and operational impact.",
    highlights: [
      "Severity & exposure ranking across M365 workloads",
      "Identity & external sharing blast-radius analysis",
      "Clear remediation order for IT administrators",
    ],
    icon: BarChart3,
    preview: (
      <ReportPreviewFrame docId="M365-RISK-03" badge="TENANT RISK MATRIX">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Prioritized Hardening Queue
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              M365 Risk &amp; Gap Prioritization
            </h4>
          </div>

          <div className="space-y-1.5">
            {[
              {
                tier: "CRITICAL · 9.2",
                title: "Legacy Authentication Protocols Enabled on Tenant",
                sla: "Priority 1",
                bar: "w-[92%] bg-red-500",
                pill: "border-red-500/40 bg-red-500/15 text-red-300",
              },
              {
                tier: "HIGH · 8.1",
                title: "Excessive Standing Global Administrator Accounts",
                sla: "Priority 2",
                bar: "w-[81%] bg-[#FF5812]",
                pill: "border-[#FF5812]/45 bg-[#FF5812]/15 text-[#FFB38A]",
              },
              {
                tier: "MEDIUM · 5.8",
                title: "Unrestricted Anonymous Sharing on SharePoint Sites",
                sla: "Priority 3",
                bar: "w-[58%] bg-amber-400",
                pill: "border-amber-400/35 bg-amber-500/10 text-amber-200",
              },
              {
                tier: "LOW · 3.4",
                title: "Missing DMARC Reject Policy & Alert Thresholds",
                sla: "Priority 4",
                bar: "w-[34%] bg-neutral-400",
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
    id: "policy-evidence",
    number: "04",
    shortTitle: "Policy Evidence",
    title: "Configuration Evidence & Findings",
    format: "Audit Evidence",
    summary:
      "Documented policy exports, affected tenant settings, and verified evidence explaining each security gap clearly.",
    highlights: [
      "Verified Entra ID, Exchange & SharePoint policy evidence",
      "Affected tenant settings & security baseline checks",
      "Clear reproduction & validation notes for admins",
    ],
    icon: Terminal,
    preview: (
      <ReportPreviewFrame docId="M365-EVD-009" badge="CONFIGURATION EVIDENCE">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Finding #M365-009 · Unblocked Legacy Authentication
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Tenant Policy Audit Evidence
              </h4>
            </div>
            <span className="rounded-md border border-[#FF5812]/40 bg-[#FF5812]/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#FFB38A]">
              CIS M365 1.1.3
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/15 bg-black/65 p-3 font-mono text-[10.5px] leading-relaxed text-neutral-200">
            <p className="text-[#FF8A3D]">Policy: CA-Block-Legacy-Auth · State: Disabled</p>
            <p className="text-neutral-400">Scope: All Users · Client Apps: Exchange ActiveSync, Other</p>
            <div className="my-2 h-px w-full bg-white/10" />
            <p className="text-red-300">Finding: Legacy IMAP/SMTP sign-ins bypass MFA controls</p>
            <p className="text-neutral-300">
              {`{ "state": "disabled", "clientAppTypes": ["exchangeActiveSync", "other"] }`}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                Affected Workload
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-white">
                Entra ID · Conditional Access
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                Security Impact
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-neutral-200">
                Increases password-spray &amp; MFA bypass exposure
              </p>
            </div>
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "remediation-playbook",
    number: "05",
    shortTitle: "Hardening Playbook",
    title: "Microsoft 365 Hardening Playbook",
    format: "Fix Playbook",
    summary:
      "Practical policy steps and configuration guidance to remediate identity risks, phishing gaps, oversharing, and compliance blind spots.",
    highlights: [
      "Step-by-step Conditional Access & MFA enforcement",
      "Email auth, DLP & SharePoint sharing safeguards",
      "Least-privilege role & app consent recommendations",
    ],
    icon: Wrench,
    preview: (
      <ReportPreviewFrame docId="M365-FIX-05" badge="TENANT HARDENING PLAYBOOK">
        <div className="space-y-2.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Policy Hardening Guidance · #M365-009
            </p>
            <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
              Practical Remediation Steps
            </h4>
          </div>

          <div className="space-y-2 font-mono text-[10.5px]">
            <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wider text-red-300">
                - Current Tenant Setting
              </p>
              <p className="mt-1 text-neutral-200">
                Legacy Authentication Allowed · User Consent Enabled
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                + Recommended Hardened Policy
              </p>
              <p className="mt-1 text-white">
                Block Legacy Auth via CA · Require Admin Approval for OAuth Apps
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/30 p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#FF8A3D]">
              Tenant Hardening Checklist
            </p>
            <div className="mt-1.5 grid grid-cols-1 gap-1.5 text-[11px] text-neutral-200 sm:grid-cols-2">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-[#FF5812]" aria-hidden="true" />
                Enforce MFA for all users &amp; admins
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-[#FF5812]" aria-hidden="true" />
                Restrict SharePoint Anyone links
              </span>
            </div>
          </div>
        </div>
      </ReportPreviewFrame>
    ),
  },
  {
    id: "retesting-closure",
    number: "06",
    shortTitle: "Verification Report",
    title: "Verification & Closure Report",
    format: "Closure Sign-Off",
    summary:
      "Post-remediation verification confirming implemented M365 policy changes, resolved findings, and remaining tenant risks.",
    highlights: [
      "Verification of updated Entra ID & M365 security policies",
      "Confirmation status for each remediated configuration",
      "Clear documentation of any accepted or open items",
    ],
    icon: BadgeCheck,
    preview: (
      <ReportPreviewFrame docId="M365-CLOSE-06" badge="VERIFICATION & CLOSURE">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Policy Verification Summary
              </p>
              <h4 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
                Verification &amp; Closure Report
              </h4>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Verified Closed
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              { id: "M365-009", name: "Block Legacy Authentication via CA", status: "Resolved" },
              { id: "M365-014", name: "Enforce SPF, DKIM & DMARC Reject", status: "Resolved" },
              { id: "M365-019", name: "Restrict Anonymous SharePoint Links", status: "Resolved" },
              { id: "M365-023", name: "Enable Unified Audit Log & Alerts", status: "Resolved" },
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

export default function M365SecurityDeliverables() {
  return (
    <section
      id="deliverables"
      aria-labelledby="m365-security-deliverables-heading"
      className="relative w-full bg-transparent py-6 text-neutral-950 sm:py-8 lg:py-9"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Compact Section Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              CLEAR REPORTING &amp; ACTIONABLE INSIGHTS
            </span>

            <h2
              id="m365-security-deliverables-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Microsoft 365 Security Assessment{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Reports &amp; Remediation Guidance
              </span>
            </h2>
          </div>

          <p
            className={`${typography.description.default} text-left leading-relaxed text-neutral-600 lg:col-span-5 lg:border-l-2 lg:border-[#FF5812]/30 lg:pl-5`}
          >
            Receive clear tenant security findings, risk-based prioritization, documented policy
            evidence, and practical hardening guidance across Microsoft 365.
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
