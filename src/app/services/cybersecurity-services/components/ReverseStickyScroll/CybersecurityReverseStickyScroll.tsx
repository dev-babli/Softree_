"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import { typography } from "@/lib/typography";

import "./CybersecurityReverseStickyScroll.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

interface StickyServiceCard {
  num: string;
  tag: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
  features: string[];
  standards: string;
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
    titleLine1: "Adversary-Led",
    titleLine2: "Penetration Testing",
    desc: "Manual simulated cyberattacks across applications, APIs, and internal networks to expose chained business-logic flaws, privilege escalation, and lateral movement paths before attackers do.",
    features: [
      "Manual Multi-Step Exploit Validation",
      "Authentication & Role Bypass Testing",
      "Verified Proof-of-Concept Evidence",
      "Post-Fix Adversarial Retesting",
    ],
    standards: "PTES · OWASP Top 10 · ASVS",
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
    tag: "WEB & API SECURITY",
    titleLine1: "Web Application &",
    titleLine2: "API Security Testing",
    desc: "Deep protocol inspection across portals, SaaS apps, REST/GraphQL APIs, and webhook endpoints to catch BOLA/IDOR, JWT forgery, injection vulnerabilities, and data exposure.",
    features: [
      "OWASP API Top 10 & BOLA/IDOR Auditing",
      "JWT, OAuth2 & Session Token Security",
      "SSRF, Injection & Rate-Limit Testing",
      "Microservice & Gateway Isolation",
    ],
    standards: "OWASP API Top 10 · OpenAPI · CWE",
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
    tag: "CLOUD INFRASTRUCTURE",
    titleLine1: "Cloud & Kubernetes",
    titleLine2: "Security Assessments",
    desc: "Audit cloud IAM privileges, VPC segmentation, Kubernetes workloads, and storage policies across Azure, AWS, and GCP to eliminate misconfigurations and public exposure risks.",
    features: [
      "IAM Least-Privilege & Escalation Paths",
      "VPC Boundaries & Ingress Hardening",
      "Kubernetes & Container Posture Audit",
      "Storage Bucket & KMS Policy Review",
    ],
    standards: "CIS Benchmarks · NIST SP 800-53",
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
    tag: "MICROSOFT & M365",
    titleLine1: "Microsoft Platform &",
    titleLine2: "Entra ID Security",
    desc: "Specialized security assessments for Microsoft Entra ID, Power Platform, SharePoint, SPFx, and M365 tenants built around enterprise Microsoft architecture and governance controls.",
    features: [
      "Entra ID & Conditional Access Review",
      "Power Platform & Connector Permissions",
      "SharePoint External Sharing & DLP Audit",
      "Custom SPFx & Dataverse Security",
    ],
    standards: "Microsoft Zero Trust · ISO 27001",
    href: "#contact",
    bg: "#FF5812",
    text: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.24)",
    pillClass: "border-white/30 bg-black/15 text-white",
    btnClass:
      "border-white bg-white text-[#c82d0b] hover:bg-neutral-950 hover:text-white hover:border-neutral-950",
  },
  {
    num: "05",
    tag: "VAPT, DEVSECOPS & AI",
    titleLine1: "Continuous VAPT,",
    titleLine2: "DevSecOps & AI Audits",
    desc: "Unify vulnerability assessments, CI/CD SAST/DAST pipeline security gates, and prompt-injection validation so teams ship faster without blind spots or compliance blockers.",
    features: [
      "CI/CD SAST, DAST & Container Gates",
      "RAG & LLM Prompt-Injection Testing",
      "CVSS v3.1 Prioritized Remediation Queue",
      "SOC 2 & ISO 27001 Closure Proof",
    ],
    standards: "OWASP LLM Top 10 · CVSS v3.1 · SOC 2",
    href: "#contact",
    bg: "#18181b",
    text: "#f5f5f5",
    borderColor: "rgba(255, 255, 255, 0.14)",
    pillClass: "border-white/15 bg-white/10 text-orange-200",
    btnClass:
      "border-[#FF5812] bg-[#FF5812] text-white hover:bg-white hover:text-neutral-950 hover:border-white",
  },
];

export default function CybersecurityReverseStickyScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current || prefersReducedMotion()) return;

      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      const sections = gsap.utils.toArray<HTMLElement>(".cy_rss_section");

      sections.forEach((section, i) => {
        const innerContainer = section.querySelector<HTMLElement>(".cy_rss_container");
        if (!innerContainer) return;

        if (i > 0) {
          const startRotation = isMobile ? 7 : 18;
          gsap.set(innerContainer, {
            rotation: startRotation,
            transformOrigin: "bottom left",
          });

          gsap.to(innerContainer, {
            rotation: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top 25%",
              scrub: true,
            },
          });

          const prevContainer = sections[i - 1]?.querySelector<HTMLElement>(".cy_rss_container");
          if (prevContainer) {
            gsap.to(prevContainer, {
              scale: 0.96,
              opacity: 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 35%",
                end: "top top",
                scrub: true,
              },
            });
          }
        }

        if (i < sections.length - 1) {
          ScrollTrigger.create({
            trigger: section,
            start: "bottom bottom",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="capabilities"
      aria-labelledby="cybersecurity-capabilities-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Unified SEO Header Block */}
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

        {/* Reverse Sticky Scroll Service Cards */}
        <div ref={containerRef} className="cy_rss_wrap">
          {CYBERSECURITY_STICKY_SERVICES.map((card, idx) => (
            <div
              key={card.num}
              className="cy_rss_section"
              style={{ zIndex: idx + 1 }}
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

                {/* Bottom Details + Features + Explore Link Button */}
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
                      aria-label={`Explore ${card.titleLine1} ${card.titleLine2}`}
                      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812] ${card.btnClass}`}
                    >
                      <span>Explore Service</span>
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
