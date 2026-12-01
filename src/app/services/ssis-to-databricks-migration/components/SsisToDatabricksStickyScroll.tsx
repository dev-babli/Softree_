"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { typography } from "@/lib/typography";
// Import original CSS to preserve EXACT styling
import "@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const SsisToDatabricksStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      // Initialize Lenis scroll smoothing
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);

      let rafId: number;
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      // Grab all section elements inside our container
      const sections = gsap.utils.toArray<HTMLElement>(".rss_section");

      sections.forEach((section, i) => {
        const innerContainer = section.querySelector(".rss_container");
        if (!innerContainer) return;

        // 1. Entrance Rotation Animation (for sections after the first one)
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

          // Keep previous card fully visible & interactive while the new card is entering.
          // Only subtly scale/dim as the new card actually takes over the upper viewport.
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

        // 2. Sticky Pinning Animation (for sections before the last one)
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

      // Cleanup function
      return () => {
        cancelAnimationFrame(rafId);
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
            WHAT WE BUILD
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Databricks Solutions Built <br />
          <span className="text-[#FF6B2C]">for Modern Data Engineering</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
          Softree modernizes legacy SSIS environments with Databricks, PySpark, and Delta Lake solutions—from ETL package conversion and data pipeline development to scalable data processing and analytics.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            title: "SSIS Package Assessment",
            titleSplit: "SSIS Package<br/>Assessment",
            desc: "Analyze existing SSIS packages, control flows, data flows, connections, dependencies, and transformations to identify migration requirements and define a structured migration roadmap.",
            points: [
              "Package & Workflow Analysis",
              "Migration Complexity Assessment",
            ],
            bg: "#C94716",
            text: "#ffffff",
          },
          {
            num: "02",
            title: "SSIS to PySpark Conversion",
            titleSplit: "PySpark<br/>Conversion",
            desc: "Convert legacy SSIS data flows, transformations, and business logic into Python and PySpark code. Rebuild ETL processes using distributed processing capabilities in Databricks.",
            points: [
              "SSIS to PySpark Code Conversion",
              "Business Logic Transformation",
            ],
            bg: "#111111",
            text: "#f5f5f5",
          },
          {
            num: "03",
            title: "Databricks ETL Pipeline Development",
            titleSplit: "ETL Pipeline<br/>Development",
            desc: "Build scalable ETL and ELT pipelines on Databricks to replace traditional SSIS workflows. Develop reusable data processing solutions that support complex enterprise workloads.",
            points: [
              "Scalable ETL Pipeline Development",
              "Automated Data Processing",
            ],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "04",
            title: "Data Integration & Connectivity",
            titleSplit: "Data<br/>Integration",
            desc: "Connect Databricks with relational databases, cloud storage, APIs, and enterprise data sources. Modernize existing SSIS connections and establish reliable data ingestion workflows.",
            points: ["Multi-Source Data Integration", "Automated Data Ingestion"],
            bg: "#FF6B00",
            text: "#ffffff",
          },
          {
            num: "05",
            title: "Delta Lake Implementation",
            titleSplit: "Delta Lake<br/>Implementation",
            desc: "Implement Delta Lake to support reliable data storage, structured data processing, and efficient analytics. Modernize legacy data workflows with scalable lakehouse architecture.",
            points: ["Delta Lake Table Development", "Reliable Data Management"],
            bg: "#C94716",
            text: "#ffffff",
          },
          {
            num: "06",
            title: "Data Validation & Reconciliation",
            titleSplit: "Data<br/>Validation",
            desc: "Validate migrated SSIS workflows by comparing source and target data, transformation results, record counts, and business rules to maintain data accuracy throughout migration.",
            points: [
              "Source-to-Target Validation",
              "Data Reconciliation & Quality Checks",
            ],
            bg: "#111111",
            text: "#f5f5f5",
          },
          {
            num: "07",
            title: "Workflow Scheduling & Orchestration",
            titleSplit: "Workflow<br/>Orchestration",
            desc: "Modernize SSIS job scheduling and workflow dependencies with Databricks Workflows. Configure job execution, task dependencies, monitoring, and failure handling.",
            points: [
              "Automated Job Scheduling",
              "Workflow Monitoring & Management",
            ],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "08",
            title: "Performance Optimization & Migration Support",
            titleSplit: "Performance<br/>Optimization",
            desc: "Optimize migrated Databricks workloads through Spark performance tuning, efficient data processing, and resource configuration. Support deployment, monitoring, and ongoing improvements.",
            points: [
              "Apache Spark Performance Tuning",
              "Deployment & Ongoing Support",
            ],
            bg: "#FF6B00",
            text: "#ffffff",
          },
        ].map((card, idx) => (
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
                {card.num} — {card.title}
              </p>
              <hr className="rss_hr w-full" />
              <div className="w-full text-left">
                <h2
                  className="rss_big text-left"
                  dangerouslySetInnerHTML={{ __html: card.titleSplit }}
                ></h2>
              </div>
              <hr className="rss_hr w-full" />
              <p className="rss_sub text-left">{card.desc}</p>

              <div className="mt-8 flex flex-col gap-3">
                {card.points.map((point, pIdx) => (
                  <div
                    key={pIdx}
                    className="flex items-center gap-3 text-sm md:text-base font-medium opacity-90"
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

export default SsisToDatabricksStickyScroll;
export { SsisToDatabricksStickyScroll as StickyScroll };
