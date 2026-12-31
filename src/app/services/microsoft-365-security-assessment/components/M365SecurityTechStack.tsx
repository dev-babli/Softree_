"use client";

import React from "react";
import { FaMicrosoft } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import {
  BellRing,
  CheckCircle2,
  DatabaseZap,
  FileCheck2,
  FolderLock,
  KeyRound,
  Layers,
  LockKeyhole,
  MailCheck,
  MessageSquareLock,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Terminal,
  UserCheck,
} from "lucide-react";
import {
  TechStackIconsGrid,
  type TechStackIconItem,
} from "@/components/ui/tech-stack-icons";
import { typography } from "@/lib/typography";

const M365_SECURITY_TOOLS: TechStackIconItem[] = [
  { id: "microsoft-365", label: "Microsoft 365", icon: <FaMicrosoft className="h-7 w-7" aria-hidden="true" /> },
  { id: "entra-id", label: "Microsoft Entra ID", icon: <UserCheck className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "defender-o365", label: "Defender for Office 365", icon: <ShieldCheck className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "defender-cloud-apps", label: "Defender for Cloud Apps", icon: <Radar className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "microsoft-purview", label: "Microsoft Purview", icon: <DatabaseZap className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "microsoft-intune", label: "Microsoft Intune", icon: <Smartphone className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "exchange-online", label: "Exchange Online", icon: <MailCheck className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "sharepoint-online", label: "SharePoint Online", icon: <FolderLock className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "microsoft-teams", label: "Microsoft Teams", icon: <MessageSquareLock className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "conditional-access", label: "Conditional Access", icon: <LockKeyhole className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "microsoft-secure-score", label: "Microsoft Secure Score", icon: <CheckCircle2 className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "microsoft-sentinel", label: "Microsoft Sentinel", icon: <BellRing className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "azure-security", label: "Azure Security", icon: <VscAzure className="h-8 w-8" aria-hidden="true" /> },
  { id: "cis-benchmarks", label: "CIS M365 Benchmarks", icon: <FileCheck2 className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "powershell-graph", label: "Graph & PowerShell", icon: <Terminal className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "pim", label: "Privileged Identity Mgmt", icon: <KeyRound className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "dlp-policies", label: "DLP & Labeling", icon: <ShieldAlert className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
  { id: "zero-trust", label: "Microsoft Zero Trust", icon: <Layers className="h-7 w-7 stroke-[1.75]" aria-hidden="true" /> },
];

export default function M365SecurityTechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="m365-security-techstack-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            MICROSOFT 365 SECURITY CONTROLS &amp; TOOLS
          </span>

          <h2
            id="m365-security-techstack-heading"
            className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
          >
            Microsoft 365 Security Stack &amp;{" "}
            <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
              Assessment Technologies
            </span>
          </h2>

          <p className={`mt-3 ${typography.description.default} mx-auto max-w-2xl text-neutral-600`}>
            We evaluate native Microsoft 365 security tooling, benchmark baselines, and audit
            scripts to assess controls accurately across your tenant.
          </p>
        </div>

        {/* Minimalist Shadcn Icon Grid */}
        <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
          <TechStackIconsGrid items={M365_SECURITY_TOOLS} compactLabels />
        </div>
      </div>
    </section>
  );
}
