"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { typography } from "@/lib/typography";
import "@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MIGRATION_STEPS = [
  {
    num: "01",
    tag: "ENVIRONMENT ASSESSMENT",
    title: "Cognos Environment & Report Assessment",
    titleSplit: "Cognos Environment<br />& Report Assessment",
    desc: "Audit your IBM Cognos Content Store to inventory active reports, Framework Manager packages, Transformer cubes, schedules, and data source dependencies.",
    points: [
      "Analyze report usage, complexity, and overlapping KPIs",
      "Identify reports to migrate, consolidate, redesign, or retire",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
  {
    num: "02",
    tag: "REPORT MAPPING & ARCHITECTURE",
    title: "Report Mapping & Target Power BI Architecture",
    titleSplit: "Report Mapping &<br />Target Architecture",
    desc: "Map each Cognos artifact to its Power BI equivalent and design a governed workspace, licensing, and semantic model architecture.",
    points: [
      "Map Report Studio, Query Studio, and dashboards to Power BI and Paginated Reports (.rdl)",
      "Plan workspaces, Microsoft Fabric integration, and gateway connectivity",
    ],
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    num: "03",
    tag: "DATA TRANSFORMATION & MODELING",
    title: "Framework Manager & Data Transformation",
    titleSplit: "Framework Manager<br />& Data Transformation",
    desc: "Convert Framework Manager packages and Transformer PowerCubes into star-schema Power BI semantic models with automated Power Query (M) pipelines.",
    points: [
      "Refactor relational layers, joins, and hierarchies for VertiPaq performance",
      "Consolidate data sources across SQL Server, Azure SQL, and Microsoft Fabric",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    num: "04",
    tag: "DAX & CALCULATION CONVERSION",
    title: "DAX Measures & Calculation Engineering",
    titleSplit: "DAX Measures &<br />Calculation Engineering",
    desc: "Translate Cognos expressions, summary filters, dimensional functions, and prompt parameters into clean, reusable DAX measures and dynamic slicers.",
    points: [
      "Rewrite legacy expressions idiomatically for Power BI filter context",
      "Standardize KPIs and time-intelligence logic across shared semantic models",
    ],
    bg: "#FF6B00",
    text: "#ffffff",
  },
  {
    num: "05",
    tag: "REPORT & DASHBOARD DEVELOPMENT",
    title: "Dashboard & Report Modernization",
    titleSplit: "Dashboard & Report<br />Modernization",
    desc: "Build interactive Power BI dashboards with drill-throughs, bookmarks, and cross-filtering alongside pixel-perfect Paginated Reports (.rdl) for operational exports.",
    points: [
      "Modernize visual hierarchy for faster executive and self-service analysis",
      "Preserve regulatory, financial, and burst-ready paginated layouts",
    ],
    bg: "#18181b",
    text: "#f5f5f5",
  },
  {
    num: "06",
    tag: "SECURITY & GOVERNANCE",
    title: "Row-Level Security & Access Governance",
    titleSplit: "Row-Level Security<br />& Access Governance",
    desc: "Map Cognos security groups, namespace permissions, and data-level filters to Microsoft Entra ID, Power BI workspace roles, and dynamic Row-Level Security (RLS).",
    points: [
      "Enforce RLS and Object-Level Security (OLS) across user personas",
      "Align workspace governance and scheduled refresh policies",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    num: "07",
    tag: "VALIDATION & DEPLOYMENT",
    title: "Report Validation, UAT & Production Cutover",
    titleSplit: "Report Validation,<br />UAT & Cutover",
    desc: "Run side-by-side data reconciliation against IBM Cognos, execute business stakeholder UAT, tune query performance, and deploy in controlled waves.",
    points: [
      "Verify row counts, measure totals, and filter parity before go-live",
      "Support parallel runs, user onboarding, and post-migration optimization",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
];

export const CognosToPowerBIStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop } = context.conditions ?? {
            isDesktop: true,
            isMobile: false,
          };
          let lenis: Lenis | null = null;
          let updateLenis: ((time: number) => void) | null = null;

          // Match ai-development-services: Lenis smooth scroll on desktop only; native touch scroll on mobile
          if (isDesktop) {
            lenis = new Lenis();
            lenis.on("scroll", ScrollTrigger.update);

            updateLenis = (time: number) => {
              lenis?.raf(time * 1000);
            };
            gsap.ticker.add(updateLenis);
          }

          const sections = Array.from(
            containerRef.current?.querySelectorAll<HTMLElement>(".rss_section") ?? []
          );

          sections.forEach((section, i) => {
            const innerContainer = section.querySelector<HTMLElement>(".rss_container");
            if (!innerContainer) return;

            if (i > 0) {
              const startRotation = isDesktop ? 20 : 8;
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
                  invalidateOnRefresh: true,
                },
              });

              const prevContainer = sections[i - 1]?.querySelector<HTMLElement>(".rss_container");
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
                    invalidateOnRefresh: true,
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
                anticipatePin: 1,
                invalidateOnRefresh: true,
              });
            }
          });

          const refreshTimer = window.setTimeout(() => {
            ScrollTrigger.refresh();
          }, 150);

          return () => {
            window.clearTimeout(refreshTimer);
            if (updateLenis) {
              gsap.ticker.remove(updateLenis);
            }
            lenis?.destroy();
          };
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <>
      <style>{`
        @media (max-width: 767px) {
          .cognos-rss-wrap .rss_big {
            font-size: clamp(2.15rem, 8.5vw, 3rem);
            overflow-wrap: break-word;
          }
          .cognos-rss-wrap .rss_tag {
            overflow-wrap: break-word;
          }
        }
      `}</style>
      <div className="w-full max-w-[1340px] mx-auto px-4 mt-12 md:mt-16 mb-8 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            OUR MIGRATION JOURNEY
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Cognos to Power BI <br />
          <span className="text-[#FF6B2C]">Migration Process</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
          Follow a structured, low-risk Cognos BI migration lifecycle covering Content Store assessment, report mapping, data transformation, DAX development, validation, and production deployment.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap cognos-rss-wrap">
        {MIGRATION_STEPS.map((card, idx) => (
          <section
            key={idx}
            className={`rss_section rss_s${idx + 1}`}
            style={{ zIndex: idx + 1 }}
          >
            <div
              className="rss_container flex flex-col items-start text-left"
              style={{ backgroundColor: card.bg, color: card.text }}
            >
              <p className="rss_tag">
                {card.num} — {card.tag}
              </p>
              <hr className="rss_hr w-full" />
              <div className="w-full text-left">
                <h3
                  className="rss_big text-left"
                  dangerouslySetInnerHTML={{ __html: card.titleSplit }}
                />
              </div>
              <hr className="rss_hr w-full" />
              <p className="rss_sub text-left">{card.desc}</p>

              <div className="mt-auto pt-6 sm:pt-10 flex flex-col gap-3 w-full text-left relative z-30">
                {card.points.map((point, pIdx) => (
                  <div
                    key={pIdx}
                    className="flex items-start gap-3 text-sm md:text-base font-medium opacity-90"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: card.text }}
                    />
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
};
