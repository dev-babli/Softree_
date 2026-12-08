"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import '@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const TeradataMigrationStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const sections = gsap.utils.toArray<HTMLElement>('.rss_section');

    sections.forEach((section, i) => {
      const innerContainer = section.querySelector('.rss_container');
      if (!innerContainer) return;

      if (i > 0) {
        const startRotation = typeof window !== 'undefined' && window.innerWidth < 768 ? 14 : 25;
        gsap.set(innerContainer, {
          rotation: startRotation,
          transformOrigin: 'bottom left',
        });

        gsap.to(innerContainer, {
          rotation: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top 25%',
            scrub: true,
          },
        });

        const prevContainer = sections[i - 1]?.querySelector('.rss_container');
        if (prevContainer) {
          gsap.to(prevContainer, {
            scale: 0.96,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 35%',
              end: 'top top',
              scrub: true,
            },
          });
        }
      }

      if (i < sections.length - 1) {
        ScrollTrigger.create({
          trigger: section,
          start: 'bottom bottom',
          end: 'bottom top',
          pin: true,
          pinSpacing: false,
        });
      }
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, { scope: containerRef });

  return (
    <>
      <div id="roadmap" className="w-full max-w-[1340px] mx-auto px-4 mt-12 md:mt-16 mb-8 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className="typo-caption text-[#FF6B2C] uppercase">
            WHAT WE MIGRATE
          </span>
        </div>

        <h2 className="typo-heading-2 text-slate-900 mb-4">
          Migrate Your Teradata Workloads <br />
          <span className="text-[#FF6B2C]">to Databricks Lakehouse</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Softree modernizes Teradata BTEQ scripts, SPL stored procedures, TPT/FastLoad pipelines, and MPP schemas through a structured, Lakebridge-assisted Databricks migration approach.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "BTEQ & SPL PROCEDURES",
            titleSplit: "BTEQ Scripts &<br />SPL Stored Procedures",
            desc: "Convert Teradata BTEQ dot-commands (.IF ERRORCODE, .EXPORT), volatile tables, macros, and cursor-heavy SPL logic into modular Spark SQL and PySpark.",
            points: ["Automated Lakebridge SQL translation", "Volatile tables to Spark temp views"],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "TPT, FASTLOAD & MULTILOAD",
            titleSplit: "Legacy Ingestion to<br />Auto Loader & MERGE",
            desc: "Replace proprietary TPT, FastLoad, and MultiLoad utilities with Databricks Auto Loader (cloudFiles), COPY INTO, and Delta Lake MERGE INTO pipelines.",
            points: ["High-throughput cloud object ingestion", "Incremental Lakeflow Jobs orchestration"],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "MPP TABLES TO DELTA LAKE",
            titleSplit: "Primary Indexes to<br />Liquid Clustering",
            desc: "Re-architect Teradata Primary Indexes (PI), PPIs, and SET/MULTISET tables into open Delta Parquet tables with Liquid Clustering and Photon speed.",
            points: ["Zero vendor lock-in Delta Lake format", "SET table deduplication & type parity"],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "SQL & BI WORKLOADS",
            titleSplit: "Teradata SQL to<br />Databricks SQL & Photon",
            desc: "Refactor NOT CASESPECIFIC comparisons, ZEROIFNULL, and Teradata date math into optimized Spark SQL running on serverless Databricks SQL Warehouses.",
            points: ["Sub-second Photon query acceleration", "Seamless Power BI & Tableau connectivity"],
            bg: "#FF6B00",
            text: "#ffffff"
          },
          {
            num: "05",
            tag: "SECURITY & LINEAGE",
            titleSplit: "Roles & Views to<br />Unity Catalog",
            desc: "Migrate Teradata user roles, database grants, and row-level views into Databricks Unity Catalog with automated column-level lineage and auditing.",
            points: ["Centralized Unity Catalog governance", "Fine-grained row & column masking"],
            bg: "#18181b",
            text: "#f5f5f5"
          },
          {
            num: "06",
            tag: "DUAL-RUN VALIDATION",
            titleSplit: "Automated Parity &<br />Appliance Retirement",
            desc: "Execute parallel dual-run reconciliation across Teradata and Databricks to verify row counts, checksums, and BI totals before decommissioning.",
            points: ["Automated cell-level reconciliation", "Zero-downtime production cutover"],
            bg: "#f0ece1",
            text: "#111111"
          }
        ].map((card, idx) => (
          <section key={idx} className={`rss_section rss_s${idx + 1}`} style={{ zIndex: idx + 1 }}>
            <div className="rss_container flex flex-col items-start text-left" style={{ backgroundColor: card.bg, color: card.text }}>
              <p className="rss_tag">{card.num} — {card.tag}</p>
              <hr className="rss_hr w-full" />
              <div className="w-full text-left">
                <h2 className="rss_big text-left" dangerouslySetInnerHTML={{ __html: card.titleSplit }}></h2>
              </div>
              <hr className="rss_hr w-full" />
              <p className="rss_sub text-left">{card.desc}</p>

              <div className="mt-8 flex flex-col gap-3">
                {card.points.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-3 text-sm md:text-base font-medium opacity-90">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: card.text }} />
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

export default TeradataMigrationStickyScroll;
