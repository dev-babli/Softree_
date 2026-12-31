"use client";

import React from "react";
import {
  Cloud,
  DatabaseZap,
  FileCheck2,
  FolderLock,
  KeyRound,
  LockKeyhole,
  MailCheck,
  Radar,
  Shield,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import {
  MetroMapArchitecture,
  type MetroLine,
  type MetroStation,
} from "@/components/ui/metro-map-architecture";
import { typography } from "@/lib/typography";

const M365_SECURITY_LINES: MetroLine[] = [
  {
    id: "identity-access",
    number: "1",
    name: "Identity & Access",
    color: "#FF5812",
    pathD: "M 48 148 L 265 148 L 348 100 L 1032 100",
    startX: 48,
    startY: 148,
    endX: 1032,
    endY: 100,
  },
  {
    id: "email-collaboration",
    number: "2",
    name: "Email & Collaboration",
    color: "#B82E06",
    pathD: "M 48 46 L 320 46 L 570 192 L 1032 192",
    startX: 48,
    startY: 46,
    endX: 1032,
    endY: 192,
  },
  {
    id: "data-protection-governance",
    number: "3",
    name: "Data Protection & Governance",
    color: "#EC8318",
    pathD: "M 48 192 L 490 192 L 740 46 L 1032 46",
    startX: 48,
    startY: 192,
    endX: 1032,
    endY: 46,
  },
];

const IDENTITY_CHECKS = [
  "MFA & Conditional Access Configuration",
  "Privileged Role Assignments",
  "User and Guest Account Permissions",
  "Enterprise App & Service Principal Access",
];

const EMAIL_CHECKS = [
  "SPF, DKIM & DMARC Configuration",
  "Anti-Phishing & Anti-Malware Policies",
  "Mailbox Delegation & Forwarding Rules",
  "Defender for Office 365 Settings",
];

const DATA_CHECKS = [
  "SharePoint & OneDrive Sharing Permissions",
  "Data Loss Prevention Policy Configuration",
  "Sensitivity Labels & Retention Settings",
  "External Access & Data Exposure Controls",
];

const M365_SECURITY_STATIONS: MetroStation[] = [
  // Track 01 — Identity & Access (4 nodes)
  {
    id: "entra-id-sso",
    lineId: "identity-access",
    title: "Entra ID & SSO",
    cardTitle: "Microsoft Entra ID & Access Security",
    subtitle: "IDENTITY CONTROL PLANE",
    description:
      "Review identity configurations, authentication policies, and privileged permissions across your Microsoft 365 tenant.",
    tags: ["Entra ID", "SSO"],
    checks: IDENTITY_CHECKS,
    badge: "TRACK 01",
    x: 155,
    y: 148,
    labelPosition: "top",
    icon: <Shield className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "mfa-conditional-access",
    lineId: "identity-access",
    title: "MFA & Conditional Access",
    cardTitle: "Microsoft Entra ID & Access Security",
    subtitle: "IDENTITY CONTROL PLANE",
    description:
      "Review identity configurations, authentication policies, and privileged permissions across your Microsoft 365 tenant.",
    tags: ["MFA", "Conditional Access"],
    checks: IDENTITY_CHECKS,
    badge: "TRACK 01",
    x: 450,
    y: 100,
    labelPosition: "top",
    icon: <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "privileged-identity-management",
    lineId: "identity-access",
    title: "Privileged Identity Management",
    cardTitle: "Microsoft Entra ID & Access Security",
    subtitle: "IDENTITY CONTROL PLANE",
    description:
      "Review identity configurations, authentication policies, and privileged permissions across your Microsoft 365 tenant.",
    tags: ["PIM", "Privileged Roles"],
    checks: IDENTITY_CHECKS,
    badge: "TRACK 01",
    x: 705,
    y: 100,
    labelPosition: "top",
    icon: <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "guest-external-access",
    lineId: "identity-access",
    title: "Guest & External Access",
    cardTitle: "Microsoft Entra ID & Access Security",
    subtitle: "IDENTITY CONTROL PLANE",
    description:
      "Review identity configurations, authentication policies, and privileged permissions across your Microsoft 365 tenant.",
    tags: ["Guest Accounts", "Service Principals"],
    checks: IDENTITY_CHECKS,
    badge: "TRACK 01",
    x: 940,
    y: 100,
    labelPosition: "top",
    icon: <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },

  // Track 02 — Email & Collaboration (4 nodes)
  {
    id: "exchange-online",
    lineId: "email-collaboration",
    title: "Exchange Online",
    cardTitle: "Exchange Online & Email Protection",
    subtitle: "MESSAGING SECURITY",
    description:
      "Examine email security settings and threat protection policies to help safeguard business communications.",
    tags: ["Exchange Online", "Messaging"],
    checks: EMAIL_CHECKS,
    badge: "TRACK 02",
    x: 155,
    y: 46,
    labelPosition: "top",
    icon: <MailCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "email-authentication",
    lineId: "email-collaboration",
    title: "Email Authentication",
    cardTitle: "Exchange Online & Email Protection",
    subtitle: "MESSAGING SECURITY",
    description:
      "Examine email security settings and threat protection policies to help safeguard business communications.",
    tags: ["SPF", "DKIM & DMARC"],
    checks: EMAIL_CHECKS,
    badge: "TRACK 02",
    x: 315,
    y: 46,
    labelPosition: "top",
    icon: <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "defender-for-office-365",
    lineId: "email-collaboration",
    title: "Defender for Office 365",
    cardTitle: "Exchange Online & Email Protection",
    subtitle: "MESSAGING SECURITY",
    description:
      "Examine email security settings and threat protection policies to help safeguard business communications.",
    tags: ["Anti-Phishing", "Defender"],
    checks: EMAIL_CHECKS,
    badge: "TRACK 02",
    x: 685,
    y: 192,
    labelPosition: "bottom",
    icon: <Radar className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "mailbox-permissions",
    lineId: "email-collaboration",
    title: "Mailbox Permissions",
    cardTitle: "Exchange Online & Email Protection",
    subtitle: "MESSAGING SECURITY",
    description:
      "Examine email security settings and threat protection policies to help safeguard business communications.",
    tags: ["Delegation", "Forwarding Rules"],
    checks: EMAIL_CHECKS,
    badge: "TRACK 02",
    x: 930,
    y: 192,
    labelPosition: "bottom",
    icon: <Users className="h-3.5 w-3.5" aria-hidden="true" />,
  },

  // Track 03 — Data Protection & Governance (4 nodes)
  {
    id: "sharepoint-onedrive",
    lineId: "data-protection-governance",
    title: "SharePoint & OneDrive",
    cardTitle: "Microsoft 365 Data Protection & Governance",
    subtitle: "DATA SECURITY PLANE",
    description:
      "Evaluate how organizational information is classified, shared, and protected across Microsoft 365 applications.",
    tags: ["SharePoint", "OneDrive"],
    checks: DATA_CHECKS,
    badge: "TRACK 03",
    x: 160,
    y: 192,
    labelPosition: "bottom",
    icon: <Cloud className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "data-loss-prevention",
    lineId: "data-protection-governance",
    title: "Data Loss Prevention",
    cardTitle: "Microsoft 365 Data Protection & Governance",
    subtitle: "DATA SECURITY PLANE",
    description:
      "Evaluate how organizational information is classified, shared, and protected across Microsoft 365 applications.",
    tags: ["DLP Policies", "Purview"],
    checks: DATA_CHECKS,
    badge: "TRACK 03",
    x: 405,
    y: 192,
    labelPosition: "bottom",
    icon: <DatabaseZap className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "sensitivity-labels",
    lineId: "data-protection-governance",
    title: "Sensitivity Labels",
    cardTitle: "Microsoft 365 Data Protection & Governance",
    subtitle: "DATA SECURITY PLANE",
    description:
      "Evaluate how organizational information is classified, shared, and protected across Microsoft 365 applications.",
    tags: ["Labels", "Retention"],
    checks: DATA_CHECKS,
    badge: "TRACK 03",
    x: 760,
    y: 46,
    labelPosition: "top",
    icon: <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "external-sharing-controls",
    lineId: "data-protection-governance",
    title: "External Sharing Controls",
    cardTitle: "Microsoft 365 Data Protection & Governance",
    subtitle: "DATA SECURITY PLANE",
    description:
      "Evaluate how organizational information is classified, shared, and protected across Microsoft 365 applications.",
    tags: ["External Sharing", "Exposure Controls"],
    checks: DATA_CHECKS,
    badge: "TRACK 03",
    x: 945,
    y: 46,
    labelPosition: "top",
    icon: <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />,
  },
];

export default function M365SecurityArchitecture() {
  return (
    <section
      id="security-architecture"
      aria-labelledby="m365-security-architecture-heading"
      className="relative w-full bg-transparent py-6 text-neutral-950 sm:py-8 lg:py-9"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Compact Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            MICROSOFT 365 SECURITY COVERAGE
          </span>

          <h2
            id="m365-security-architecture-heading"
            className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
          >
            Discover Security Gaps Across Your{" "}
            <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
              Microsoft 365 Environment
            </span>
          </h2>

          <p className={`mt-3 ${typography.description.default} mx-auto max-w-2xl text-neutral-600`}>
            Softree assesses Microsoft 365 identities, email systems, collaboration tools, and data
            protection settings to uncover configuration weaknesses and strengthen tenant security.
          </p>
        </div>

        {/* Unified White Console Shell + Seamless Map + max-w-5xl Inspector Card */}
        <div className="mt-5 sm:mt-6">
          <MetroMapArchitecture
            lines={M365_SECURITY_LINES}
            stations={M365_SECURITY_STATIONS}
            initialActiveId="entra-id-sso"
            checksHeading="WHAT WE ASSESS"
          />
        </div>
      </div>
    </section>
  );
}
