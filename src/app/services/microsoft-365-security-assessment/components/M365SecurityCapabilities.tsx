"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  DatabaseZap,
  FolderLock,
  Layers,
  MailCheck,
  ShieldAlert,
  UserCheck,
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
    code: "01 · ENTRA ID",
    title: "Identity & Conditional Access Review",
    description:
      "Evaluate MFA enforcement, Conditional Access policies, privileged roles, and OAuth app consent controls across Microsoft Entra ID.",
    focus: "MFA coverage, legacy auth blocking, privileged roles, OAuth grants",
    standards: "Microsoft Zero Trust · CIS M365",
    href: "#contact",
    icon: UserCheck,
  },
  {
    number: "02",
    code: "02 · EXCHANGE & DEFENDER",
    title: "Email Security & Anti-Phishing Audit",
    description:
      "Review SPF, DKIM, DMARC, mail flow rules, auto-forwarding blocks, and Defender for Office 365 protection policies.",
    focus: "Email auth, Safe Links, Safe Attachments, forwarding blocks",
    standards: "DMARC · Defender for Office 365",
    href: "#contact",
    icon: MailCheck,
  },
  {
    number: "03",
    code: "03 · SHAREPOINT & TEAMS",
    title: "Collaboration & External Sharing Controls",
    description:
      "Assess external sharing settings, anonymous access links, guest permissions, and Microsoft Teams federation policies.",
    focus: "Guest governance, Anyone links, site permissions, Teams apps",
    standards: "CIS M365 · Collaboration Governance",
    href: "#contact",
    icon: FolderLock,
  },
  {
    number: "04",
    code: "04 · PURVIEW & DLP",
    title: "Data Loss Prevention & Sensitivity Labels",
    description:
      "Review Microsoft Purview DLP policies, sensitivity labeling, encryption settings, and Unified Audit Log coverage.",
    focus: "DLP rules, sensitivity labels, audit logging, retention",
    standards: "Microsoft Purview · ISO 27001",
    href: "#contact",
    icon: DatabaseZap,
  },
  {
    number: "05",
    code: "05 · INTUNE & ENDPOINTS",
    title: "Device Compliance & App Protection",
    description:
      "Inspect Microsoft Intune device compliance baselines, endpoint access policies, and mobile application protection rules.",
    focus: "Managed device enforcement, OS baselines, MAM policies",
    standards: "Microsoft Intune · Conditional Access",
    href: "#contact",
    icon: Layers,
  },
  {
    number: "06",
    code: "06 · SECURE SCORE",
    title: "Tenant Posture & Hardening Roadmap",
    description:
      "Benchmark your Microsoft 365 tenant against CIS baselines and deliver prioritized steps to close configuration gaps.",
    focus: "Secure Score gaps, tenant defaults, remediation verification",
    standards: "CIS M365 Foundations · NIST",
    href: "#contact",
    icon: ShieldAlert,
  },
];

export default function M365SecurityCapabilities() {
  return (
    <section
      id="m365-capabilities"
      aria-labelledby="m365-capabilities-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Block — Aligned Flush with Shared Page Grid */}
        <div className="flex flex-col justify-between gap-4 pb-7 sm:pb-9 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              MICROSOFT 365 SECURITY CAPABILITIES
            </span>

            <h2
              id="m365-capabilities-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Microsoft 365 Security Assessment{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Across Every Workload
              </span>
            </h2>
          </div>

          <p className={`max-w-md ${typography.description.default} text-neutral-600 lg:text-right`}>
            Targeted configuration reviews and hardening guidance across Entra ID, Exchange Online,
            SharePoint, Teams, Defender, and Microsoft Purview.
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
