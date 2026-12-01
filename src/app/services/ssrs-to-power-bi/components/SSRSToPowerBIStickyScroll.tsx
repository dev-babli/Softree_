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
    tag: "STEP 1 — FILE EXTRACTION AND REPORT INVENTORY",
    title: "File Extraction and Report Inventory",
    titleSplit: "File Extraction &<br />Report Inventory",
    desc: "Inventory existing SSRS RDL reports, shared datasets, data sources, parameters, expressions, and report dependencies. Assess complexity and migration suitability.",
    points: [
      "Catalog RDL definitions, subreports, subscriptions, and embedded SQL queries",
      "Classify reports for interactive Power BI dashboards, Power BI Paginated Reports, or retirement",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
  {
    num: "02",
    tag: "STEP 2 — VISUAL MAPPING AND EXPRESSION CONVERSION",
    title: "Visual Mapping and Expression Conversion",
    titleSplit: "Visual Mapping &<br />Expression Conversion",
    desc: "Map SSRS charts, tables, matrices, parameters, and report expressions to their appropriate Power BI equivalents. Identify calculations requiring DAX or Power Query M.",
    points: [
      "Separate data-preparation logic (Power Query M) from dynamic analytical measures (DAX)",
      "Translate VB.NET expressions, groupings, and cascading parameters cleanly",
    ],
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    num: "03",
    tag: "STEP 3 — REPORT RECONSTRUCTION",
    title: "Report Reconstruction",
    titleSplit: "Report<br />Reconstruction",
    desc: "Rebuild suitable interactive reports as Power BI reports and use Power BI Paginated Reports for appropriate paginated reporting requirements.",
    points: [
      "Develop governed Power BI semantic models and interactive dashboards with drill-throughs",
      "Modernize print-ready, multi-page RDL layouts in Power BI Report Builder with required adjustments",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    num: "04",
    tag: "STEP 4 — VALIDATION AND SECURITY MIGRATION",
    title: "Validation and Security Migration",
    titleSplit: "Validation &<br />Security Migration",
    desc: "Compare source SSRS outputs with the migrated reports. Validate calculations, formatting, data accuracy, access permissions, and security requirements.",
    points: [
      "Reconcile row counts, totals, parameter behavior, and visual formatting side-by-side",
      "Map SSRS permissions to Microsoft Entra ID, workspace roles, and Row-Level Security (RLS)",
    ],
    bg: "#FF6B00",
    text: "#ffffff",
  },
];

export const SSRSToPowerBIStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);

      const updateLenis = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(updateLenis);

      const sections = gsap.utils.toArray<HTMLElement>(".rss_section");

      sections.forEach((section, i) => {
        const innerContainer = section.querySelector(".rss_container");
        if (!innerContainer) return;

        if (i > 0) {
          const startRotation =
            typeof window !== "undefined" && window.innerWidth < 768 ? 14 : 25;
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

          const prevContainer = sections[i - 1]?.querySelector(".rss_container");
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

      return () => {
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <>
      <div className="w-full max-w-[1340px] mx-auto px-4 mt-12 md:mt-16 mb-8 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            OUR MIGRATION JOURNEY
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          SSRS to Power BI <br />
          <span className="text-[#FF6B2C]">Migration Process</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
          Follow a structured four-step SSRS to Power BI migration journey covering RDL file extraction, visual and expression mapping, interactive and paginated report reconstruction, and security validation.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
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

              <div className="mt-8 flex flex-col gap-3">
                {card.points.map((point, pIdx) => (
                  <div
                    key={pIdx}
                    className={`flex items-center gap-3 ${typography.body.default} font-medium opacity-90`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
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
