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
    tag: "STEP 1 – ASSESS",
    title: "Assess Existing DataStage Environment",
    titleSplit: "Assess Existing<br />DataStage Environment",
    desc: "Inventory existing IBM DataStage jobs, stages, job sequences, and dependencies to understand the legacy ETL environment and modernization requirements.",
    points: [
      "Catalog active DataStage jobs, sequences, parameter sets, and source-target mappings",
      "Identify redundant workloads, transformation complexity, and target platform priorities",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
  {
    num: "02",
    tag: "STEP 2 – CONVERT",
    title: "Convert ETL Transformation Logic",
    titleSplit: "Convert ETL<br />Transformation Logic",
    desc: "Analyze transformation logic and determine how existing DataStage processes can be recreated in the target environment—whether directly in Microsoft Fabric or via a phased open integration layer.",
    points: [
      "Map DataStage stages and sequences to Fabric Data Pipelines, Fabric Notebooks, or Talend",
      "Preserve business rules, lookups, aggregations, and error-handling behavior",
    ],
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    num: "03",
    tag: "STEP 3 – VALIDATE",
    title: "Validate Data Parity & Accuracy",
    titleSplit: "Validate Data<br />Parity & Accuracy",
    desc: "Compare the outputs of the modernized workflows against the original IBM DataStage jobs to verify data parity, transformation accuracy, and business logic.",
    points: [
      "Run source-to-target reconciliation on row counts, schemas, and aggregate totals",
      "Resolve discrepancies and edge-case transformation differences before cutover",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    num: "04",
    tag: "STEP 4 – MIGRATE",
    title: "Migrate Workloads in Planned Phases",
    titleSplit: "Migrate Workloads<br />in Planned Phases",
    desc: "Move the validated ETL workloads to the selected modern data platform—such as Microsoft Fabric, OneLake, Snowflake, or Databricks—in controlled phases.",
    points: [
      "Execute wave-based production cutovers aligned with business priorities",
      "Support parallel runs and scheduling handoff without disrupting downstream reporting",
    ],
    bg: "#FF6B00",
    text: "#ffffff",
  },
  {
    num: "05",
    tag: "STEP 5 – OPTIMIZE",
    title: "Optimize Performance & Governance",
    titleSplit: "Optimize Performance<br />& Governance",
    desc: "Improve pipeline performance, operational efficiency, cost management, and data governance after migration so your modernized platform stays reliable at scale.",
    points: [
      "Tune Spark notebooks, pipeline concurrency, and OneLake storage layouts",
      "Establish monitoring, lineage, and cost controls for ongoing cloud operations",
    ],
    bg: "#18181b",
    text: "#f5f5f5",
  },
];

export const IBMDataStageModernizationStickyScroll = () => {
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
            FIVE-STEP MODERNIZATION FRAMEWORK
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          IBM DataStage <br />
          <span className="text-[#FF6B2C]">Modernization Process</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
          Follow a structured, low-risk IBM DataStage migration execution framework covering Assess, Convert, Validate, Migrate, and Optimize—or a two-phase transition via an intermediate open integration layer when needed.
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
                    className={`${typography.body.default} flex items-center gap-3 font-medium opacity-90`}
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
