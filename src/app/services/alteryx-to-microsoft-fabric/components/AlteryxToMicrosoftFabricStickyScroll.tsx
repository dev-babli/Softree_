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
    tag: "DISCOVERY AND ASSESSMENT",
    title: "Discovery and Assessment",
    titleSplit: "Discovery and<br />Assessment",
    desc: "Identify existing Alteryx Designer workflows, standard and batch macros, analytic apps, data sources, schedules, and business requirements.",
    points: [
      "Catalog active workflows, downstream consumers, and source dependencies",
      "Rationalize redundant or unused workflows before conversion begins",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
  {
    num: "02",
    tag: "WORKFLOW ANALYSIS AND MAPPING",
    title: "Workflow Analysis and Mapping",
    titleSplit: "Workflow Analysis<br />and Mapping",
    desc: "Evaluate existing transformation logic, custom formulas, and macro parameters to determine the right Microsoft Fabric implementation.",
    points: [
      "Map visual prep steps to Dataflows Gen2 and complex logic to Fabric Notebooks",
      "Design orchestration patterns using Fabric Data Factory pipelines",
    ],
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    num: "03",
    tag: "DATA PIPELINE MODERNIZATION",
    title: "Data Pipeline Modernization",
    titleSplit: "Data Pipeline<br />Modernization",
    desc: "Rebuild suitable Alteryx workflows using Fabric Data Factory, Dataflows Gen2, Apache Spark notebooks, and parameterized pipelines.",
    points: [
      "Refactor macros into reusable Power Query functions or PySpark modules",
      "Replace local file dependencies with cloud-native connectors and gateways",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    num: "04",
    tag: "DATA ARCHITECTURE IMPLEMENTATION",
    title: "Data Architecture Implementation",
    titleSplit: "Data Architecture<br />Implementation",
    desc: "Organize curated datasets using OneLake, Fabric Lakehouse, and Fabric Warehouse capabilities aligned to project and reporting needs.",
    points: [
      "Structure Medallion layers (Bronze, Silver, Gold) in Delta Parquet format",
      "Enable seamless Direct Lake connectivity for Power BI and AI workloads",
    ],
    bg: "#FF6B00",
    text: "#ffffff",
  },
  {
    num: "05",
    tag: "VALIDATION AND TESTING",
    title: "Validation and Testing",
    titleSplit: "Validation<br />and Testing",
    desc: "Compare source Alteryx outputs against target Microsoft Fabric tables to validate transformation logic, schema parity, and data quality.",
    points: [
      "Verify row counts, aggregations, null handling, and edge-case calculations",
      "Run parallel execution waves and stakeholder UAT prior to cutover",
    ],
    bg: "#18181b",
    text: "#f5f5f5",
  },
  {
    num: "06",
    tag: "DEPLOYMENT AND OPTIMIZATION",
    title: "Deployment and Optimization",
    titleSplit: "Deployment and<br />Optimization",
    desc: "Deploy the migrated solution into production workspaces and optimize Spark/capacity performance, governance, and long-term maintainability.",
    points: [
      "Configure Microsoft Entra ID access, alerts, and CI/CD deployment pipelines",
      "Fine-tune capacity usage, refresh schedules, and operational monitoring",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
];

export const AlteryxToMicrosoftFabricStickyScroll = () => {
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
          Alteryx to Microsoft Fabric <br />
          <span className="text-[#FF6B2C]">Migration Process</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
          Follow a structured, low-risk Alteryx workflow migration lifecycle covering discovery, logic mapping, pipeline modernization, OneLake architecture, validation, and production optimization.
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
