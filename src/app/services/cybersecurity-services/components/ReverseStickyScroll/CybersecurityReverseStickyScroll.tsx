"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { typography } from "@/lib/typography";

import "./CybersecurityReverseStickyScroll.css";

interface StickyServiceCard {
  num: string;
  tag: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
  features: string[];
  standards: string;
  ctaLabel: string;
  /** Temporary #contact until dedicated service routes are created */
  href: string;
  bg: string;
  text: string;
  borderColor: string;
  pillClass: string;
  btnClass: string;
}

const CYBERSECURITY_STICKY_SERVICES: StickyServiceCard[] = [
  {
    num: "01",
    tag: "PENETRATION TESTING SERVICES",
    titleLine1: "Penetration",
    titleLine2: "Testing Services",
    desc: "Identify vulnerabilities across your networks, infrastructure and IT systems through controlled penetration testing. Understand potential attack paths and receive actionable recommendations to address security weaknesses.",
    features: [
      "Network & IT Systems Testing",
      "Controlled Attack-Path Discovery",
      "Manual Exploit Verification",
      "Actionable Risk Recommendations",
    ],
    standards: "PTES · OWASP · NIST",
    ctaLabel: "Explore Penetration Testing",
    // Suggested URL: /services/penetration-testing-services
    href: "#contact",
    bg: "#C94716",
    text: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.16)",
    pillClass: "border-white/25 bg-black/15 text-white",
    btnClass:
      "border-white/30 bg-white text-[#b83209] hover:bg-black hover:text-white hover:border-black",
  },
  {
    num: "02",
    tag: "WEB APPLICATION PENETRATION TESTING",
    titleLine1: "Web Application",
    titleLine2: "Penetration Testing",
    desc: "Evaluate web applications and APIs for security vulnerabilities, authentication weaknesses and potential data exposure. Identify application-level risks before they affect your business.",
    features: [
      "Web Application Vulnerability Audits",
      "API Security & Object Authorization",
      "Authentication & Session Testing",
      "Sensitive Data Exposure Prevention",
    ],
    standards: "OWASP TOP 10 · ASVS · API SECURITY",
    ctaLabel: "Explore Web Application Testing",
    // Suggested URL: /services/web-application-penetration-testing
    href: "#contact",
    bg: "#111111",
    text: "#f5f5f5",
    borderColor: "rgba(255, 255, 255, 0.12)",
    pillClass: "border-white/15 bg-white/10 text-orange-200",
    btnClass:
      "border-[#FF5812] bg-[#FF5812] text-white hover:bg-white hover:text-neutral-950 hover:border-white",
  },
  {
    num: "03",
    tag: "CLOUD PENETRATION TESTING",
    titleLine1: "Cloud Penetration",
    titleLine2: "Testing",
    desc: "Assess cloud infrastructure, configurations, workloads and access controls to identify security gaps across your cloud environments, including relevant Azure and Kubernetes environments.",
    features: [
      "Azure & Multi-Cloud Configuration Audit",
      "Kubernetes & Container Workload Security",
      "IAM Roles & Access Control Testing",
      "Network Exposure & Storage Review",
    ],
    standards: "AZURE · KUBERNETES · CIS BENCHMARKS",
    ctaLabel: "Explore Cloud Security Testing",
    // Suggested URL: /services/cloud-penetration-testing
    href: "#contact",
    bg: "#FAF8F6",
    text: "#111111",
    borderColor: "rgba(23, 23, 23, 0.14)",
    pillClass: "border-neutral-300 bg-white text-[#C94716]",
    btnClass:
      "border-neutral-950 bg-neutral-950 text-white hover:bg-[#FF5812] hover:border-[#FF5812]",
  },
  {
    num: "04",
    tag: "MICROSOFT 365 SECURITY ASSESSMENT",
    titleLine1: "Microsoft 365",
    titleLine2: "Security Assessment",
    desc: "Evaluate Microsoft 365 environments, SharePoint Online, Teams and identity configurations to identify security weaknesses and improve the protection of your business collaboration environment.",
    features: [
      "Microsoft 365 Tenant Configuration",
      "SharePoint Online & Teams Security",
      "Entra ID & Identity Hardening",
      "Collaboration & DLP Policy Review",
    ],
    standards: "MICROSOFT 365 · ENTRA ID · ZERO TRUST",
    ctaLabel: "Explore Microsoft 365 Security",
    // Suggested URL: /services/microsoft-365-security-assessment
    href: "#contact",
    bg: "#FF5812",
    text: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.24)",
    pillClass: "border-white/30 bg-black/15 text-white",
    btnClass:
      "border-white bg-white text-[#c82d0b] hover:bg-neutral-950 hover:text-white hover:border-neutral-950",
  },
];

export default function CybersecurityReverseStickyScroll() {
  return (
    <section
      id="capabilities"
      aria-labelledby="cybersecurity-capabilities-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Unified SEO Header Block */}
        <div className="grid grid-cols-1 gap-5 pb-7 sm:pb-9 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              OUR CYBERSECURITY SERVICES
            </span>

            <h2
              id="cybersecurity-capabilities-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Comprehensive Cybersecurity Testing Services{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                for Your Business
              </span>
            </h2>
          </div>

          <p
            className={`${typography.description.default} text-left leading-relaxed text-neutral-600 lg:col-span-5 lg:border-l-2 lg:border-[#FF5812]/30 lg:pl-5`}
          >
            Every business has different security requirements. Our cybersecurity services cover
            applications, infrastructure, cloud environments and Microsoft platforms, helping
            organizations identify vulnerabilities and understand potential security risks.
          </p>
        </div>

        {/* Compositor-Native Sticky Deck Service Cards */}
        <div className="cy_rss_wrap">
          {CYBERSECURITY_STICKY_SERVICES.map((card, idx) => (
            <div
              key={card.num}
              className="cy_rss_section"
              style={{
                zIndex: idx + 1,
                ["--card-index" as string]: idx,
              }}
            >
              <article
                className="cy_rss_container border"
                style={{
                  backgroundColor: card.bg,
                  color: card.text,
                  borderColor: card.borderColor,
                }}
              >
                {/* Top Row: Tag + Standards Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="cy_rss_tag">
                    {card.num} &mdash; {card.tag}
                  </p>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${card.pillClass}`}
                  >
                    {card.standards}
                  </span>
                </div>

                <hr className="cy_rss_hr" />

                {/* Oversized Two-Line Service Title */}
                <div className="w-full text-left">
                  <h3 className="cy_rss_big text-left">
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h3>
                </div>

                <hr className="cy_rss_hr" />

                {/* Bottom Details + Features + Service CTA Link */}
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div className="space-y-5">
                    <p className="cy_rss_sub opacity-90">{card.desc}</p>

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

                  <div className="cy_rss_btn_wrap shrink-0">
                    <Link
                      href={card.href}
                      aria-label={card.ctaLabel}
                      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812] ${card.btnClass}`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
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
