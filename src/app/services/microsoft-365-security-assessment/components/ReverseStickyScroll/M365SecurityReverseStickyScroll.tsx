"use client";

import React from "react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";

import "./M365SecurityReverseStickyScroll.css";

interface StickyServiceCard {
  num: string;
  tag: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
  features: string[];
  standards: string;
  bg: string;
  text: string;
  borderColor: string;
  pillClass: string;
}

const M365_SECURITY_STICKY_SERVICES: StickyServiceCard[] = [
  {
    num: "01",
    tag: "IDENTITY & ACCESS",
    titleLine1: "Entra ID & Conditional",
    titleLine2: "Access Assessment",
    desc: "Evaluate identity controls, MFA enforcement, conditional access policies, and privileged role assignments across your Microsoft 365 tenant.",
    features: [
      "Conditional Access Policy Review",
      "MFA & Legacy Authentication Audit",
      "Privileged Role & Admin Access Review",
      "Risky Sign-In & Identity Controls",
    ],
    standards: "Zero Trust · Entra ID · CIS M365",
    bg: "#C94716",
    text: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.16)",
    pillClass: "border-white/25 bg-black/15 text-white",
  },
  {
    num: "02",
    tag: "EMAIL & COLLABORATION",
    titleLine1: "Exchange Online &",
    titleLine2: "Defender for Office 365",
    desc: "Assess email authentication, anti-phishing policies, mail flow rules, and external forwarding controls to reduce impersonation and phishing risks.",
    features: [
      "SPF, DKIM & DMARC Configuration Review",
      "Anti-Phishing & Safe Links Policy Audit",
      "External Auto-Forwarding & Transport Rules",
      "Shared Mailbox & Delegation Security",
    ],
    standards: "Defender · DMARC · M365 Security",
    bg: "#111111",
    text: "#f5f5f5",
    borderColor: "rgba(255, 255, 255, 0.12)",
    pillClass: "border-white/15 bg-white/10 text-orange-200",
  },
  {
    num: "03",
    tag: "SHAREPOINT & TEAMS",
    titleLine1: "SharePoint, OneDrive &",
    titleLine2: "Teams Security Review",
    desc: "Review external sharing policies, anonymous links, guest access controls, and Teams federation settings to protect sensitive workplace data.",
    features: [
      "External Sharing & Guest Access Audit",
      "Anonymous Link & Site Permission Review",
      "Microsoft Teams Federation & App Policies",
      "OneDrive Retention & Sharing Guardrails",
    ],
    standards: "Purview · Teams Security · CIS Benchmark",
    bg: "#FAF8F6",
    text: "#111111",
    borderColor: "rgba(23, 23, 23, 0.14)",
    pillClass: "border-neutral-300 bg-white text-[#C94716]",
  },
  {
    num: "04",
    tag: "DATA GOVERNANCE",
    titleLine1: "Data Loss Prevention &",
    titleLine2: "Microsoft Purview Review",
    desc: "Evaluate sensitivity labels, DLP policies, audit logging, and data governance controls across Microsoft 365 applications and endpoints.",
    features: [
      "Microsoft Purview DLP Policy Review",
      "Sensitivity Labels & Encryption Controls",
      "Unified Audit Log & Alert Coverage",
      "Sensitive Data Exposure Assessment",
    ],
    standards: "Microsoft Purview · ISO 27001 · NIST",
    bg: "#FF5812",
    text: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.24)",
    pillClass: "border-white/30 bg-black/15 text-white",
  },
  {
    num: "05",
    tag: "TENANT HARDENING",
    titleLine1: "M365 Tenant Configuration",
    titleLine2: "& Secure Score Review",
    desc: "Assess tenant-wide security posture, app consent policies, endpoint compliance baselines, and Microsoft Secure Score recommendations.",
    features: [
      "Enterprise App & OAuth Consent Review",
      "Intune Device Compliance Baseline Check",
      "Microsoft Secure Score Gap Analysis",
      "Tenant Hardening & Remediation Roadmap",
    ],
    standards: "CIS M365 · Intune · Secure Score",
    bg: "#18181b",
    text: "#f5f5f5",
    borderColor: "rgba(255, 255, 255, 0.14)",
    pillClass: "border-white/15 bg-white/10 text-orange-200",
  },
];

export default function M365SecurityReverseStickyScroll() {
  return (
    <section
      id="capabilities"
      aria-labelledby="m365-security-capabilities-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Unified SEO Header Block */}
        <div className="flex flex-col justify-between gap-6 pb-7 sm:pb-9 lg:flex-row lg:items-end lg:gap-10">
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              MICROSOFT 365 SECURITY ASSESSMENT SERVICES
            </span>

            <h2
              id="m365-security-capabilities-heading"
              className={`mt-3 ${typography.heading.h2} max-w-[22ch] font-extrabold tracking-tight leading-[1.12] text-neutral-950 lg:max-w-[26ch]`}
            >
              Microsoft 365 Security Assessment {" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Services to Protect Your Business Data
              </span>
            </h2>

            <p className={`mt-3.5 max-w-2xl ${typography.description.default} text-left leading-relaxed text-neutral-600`}>
              Softree Technology helps businesses uncover misconfigurations, excessive privileges,
              and data exposure risks across Microsoft 365. We evaluate identity, email, collaboration,
              and governance controls with practical hardening recommendations.
            </p>
          </div>

          <div className="shrink-0">
            <FlowButton
              href="/services/cybersecurity-services"
              text="Explore Cybersecurity Services"
              variant="orange-filled"
            />
          </div>
        </div>

        {/* Compositor-Native Sticky Deck Service Cards */}
        <div className="m365_rss_wrap">
          {M365_SECURITY_STICKY_SERVICES.map((card, idx) => (
            <div
              key={card.num}
              className="m365_rss_section"
              style={{
                zIndex: idx + 1,
                ["--card-index" as string]: idx,
              }}
            >
              <article
                className="m365_rss_container border"
                style={{
                  backgroundColor: card.bg,
                  color: card.text,
                  borderColor: card.borderColor,
                }}
              >
                {/* Top Row: Tag + Standards Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="m365_rss_tag">
                    {card.num} &mdash; {card.tag}
                  </p>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${card.pillClass}`}
                  >
                    {card.standards}
                  </span>
                </div>

                <hr className="m365_rss_hr" />

                {/* Oversized Two-Line Service Title */}
                <div className="w-full text-left">
                  <h3 className="m365_rss_big text-left">
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h3>
                </div>

                <hr className="m365_rss_hr" />

                {/* Bottom Details + Features */}
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                  <div className="space-y-4 sm:space-y-5">
                    <p className="m365_rss_sub opacity-90">{card.desc}</p>

                    <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {card.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-sm font-medium opacity-90 sm:text-[15px]"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-80" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
