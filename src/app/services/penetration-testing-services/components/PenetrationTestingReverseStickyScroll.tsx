"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import { typography } from "@/lib/typography";

import "./PenetrationTestingReverseStickyScroll.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

interface StickyOverviewCard {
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

const PENETRATION_TESTING_STICKY_CARDS: StickyOverviewCard[] = [
  {
    num: "01",
    tag: "VULNERABILITY IDENTIFICATION",
    titleLine1: "Identify Security",
    titleLine2: "Vulnerabilities",
    desc: "Examine applications, networks, APIs, and infrastructure to identify weaknesses in configurations, authentication, authorization, and security controls.",
    features: [
      "Application & API Endpoint Review",
      "Authentication & Authorization Checks",
      "Network & Infrastructure Configuration",
      "Control Gap Documentation",
    ],
    standards: "PHASE 01 · DISCOVERY",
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
    tag: "RISK EVALUATION",
    titleLine1: "Evaluate Potential",
    titleLine2: "Security Risks",
    desc: "Assess identified vulnerabilities in the context of affected systems, possible exposure, and potential business impact.",
    features: [
      "System Exposure Analysis",
      "Potential Business Impact Framing",
      "Chained Weakness Context",
      "Risk-Based Prioritization",
    ],
    standards: "PHASE 02 · RISK CONTEXT",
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
    tag: "CONTROL VALIDATION",
    titleLine1: "Validate Security",
    titleLine2: "Controls",
    desc: "Evaluate how selected systems and security controls respond to authorized testing activities within the agreed assessment scope.",
    features: [
      "Authorized Scope Boundaries",
      "Access Control Response Checks",
      "Defensive Posture Verification",
      "Controlled Assessment Safeguards",
    ],
    standards: "PHASE 03 · VALIDATION",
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
    tag: "REMEDIATION PLANNING",
    titleLine1: "Prioritize",
    titleLine2: "Remediation",
    desc: "Provide clear findings, severity classifications, and practical recommendations that help technical teams plan security improvements.",
    features: [
      "Severity Classifications",
      "Clear Technical Evidence",
      "Practical Fix Recommendations",
      "Actionable Improvement Roadmap",
    ],
    standards: "PHASE 04 · REMEDIATION",
    href: "#contact",
    bg: "#FF5812",
    text: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.24)",
    pillClass: "border-white/30 bg-black/15 text-white",
    btnClass:
      "border-white bg-white text-[#c82d0b] hover:bg-neutral-950 hover:text-white hover:border-neutral-950",
  },
];

export default function PenetrationTestingReverseStickyScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current || prefersReducedMotion()) return;

      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      const sections = gsap.utils.toArray<HTMLElement>(".pt_rss_section");

      sections.forEach((section, i) => {
        const innerContainer = section.querySelector<HTMLElement>(".pt_rss_container");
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

          const prevContainer = sections[i - 1]?.querySelector<HTMLElement>(".pt_rss_container");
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
      id="overview"
      aria-labelledby="penetration-testing-overview-heading"
      className="relative w-full bg-transparent py-10 text-neutral-950 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Unified SEO Header Block — Heading & Description Left, Single Button Right */}
        <div className="flex flex-col justify-between gap-5 pb-7 sm:pb-9 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className={`inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 uppercase text-[#FF5812] ${typography.caption.default}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              PENETRATION TESTING CAPABILITIES
            </span>

            <h2
              id="penetration-testing-overview-heading"
              className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
            >
              Comprehensive Penetration Testing{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
                Across Every Digital Layer
              </span>
            </h2>

            <p className={`mt-3 max-w-2xl ${typography.description.default} text-neutral-600`}>
              Controlled security assessments that identify vulnerabilities, evaluate exposure, and
              prioritize improvements across your environment.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/services/cybersecurity-services/"
              className={`inline-flex items-center gap-2 rounded-full border border-neutral-950 bg-neutral-950 px-5 py-2.5 text-white shadow-sm transition-all duration-200 hover:border-[#FF5812] hover:bg-[#FF5812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812] ${typography.button.sm}`}
            >
              <span>Explore Cybersecurity Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Reverse Sticky Scroll Cards */}
        <div ref={containerRef} className="pt_rss_wrap">
          {PENETRATION_TESTING_STICKY_CARDS.map((card, idx) => (
            <div
              key={card.num}
              className="pt_rss_section"
              style={{ zIndex: idx + 1 }}
            >
              <article
                className="pt_rss_container border"
                style={{
                  backgroundColor: card.bg,
                  color: card.text,
                  borderColor: card.borderColor,
                }}
              >
                {/* Top Row: Tag + Phase Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="pt_rss_tag">
                    {card.num} &mdash; {card.tag}
                  </p>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${card.pillClass}`}
                  >
                    {card.standards}
                  </span>
                </div>

                <hr className="pt_rss_hr" />

                {/* Oversized Two-Line Title */}
                <div className="w-full text-left">
                  <h3 className="pt_rss_big text-left">
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h3>
                </div>

                <hr className="pt_rss_hr" />

                {/* Bottom Details + Features */}
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div className="space-y-5">
                    <p className={`pt_rss_sub opacity-90 ${typography.description.sm}`}>{card.desc}</p>

                    <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {card.features.map((feature) => (
                        <li
                          key={feature}
                          className={`flex items-center gap-2.5 font-medium opacity-90 ${typography.body.sm}`}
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
