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

export const DatabricksMigrationStickyScroll = () => {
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
          Migrate Your Databricks Lakehouse Workloads <br />
          <span className="text-[#FF6B2C]">to Microsoft Fabric</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Softree helps organizations modernize Databricks Delta Lake tables, PySpark notebooks, Unity Catalog metadata, and pipelines through a structured Microsoft Fabric migration approach.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "DELTA LAKE STORAGE",
            titleSplit: "Delta Lake<br />Storage & Tables",
            desc: "Mount existing ADLS Gen2/S3 Delta Lake storage directly into Fabric Lakehouses using OneLake Shortcuts without expensive data copying or egress fees.",
            points: ["Bronze, Silver & Gold Delta tables", "Zero-copy OneLake Shortcut virtualization"],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "SPARK NOTEBOOKS",
            titleSplit: "PySpark & Scala<br />Notebooks",
            desc: "Refactor proprietary Databricks runtime commands (dbutils, DBFS syntax, widgets) to run natively on Microsoft Fabric serverless Spark pools.",
            points: ["PySpark, Spark SQL & Scala code", "Key Vault secret & parameter redirection"],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "ETL & ORCHESTRATION",
            titleSplit: "Workflows &<br />Delta Live Tables",
            desc: "Transition Databricks Workflows, cron jobs, and Delta Live Tables (DLT) into high-performance Microsoft Fabric Data Pipelines and Data Factory activities.",
            points: ["Multi-task DAG job conversion", "Medallion ETL pipeline orchestrations"],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "GOVERNANCE & SECURITY",
            titleSplit: "Unity Catalog<br />to Purview",
            desc: "Port Unity Catalog schemas, data lineage, row/column access controls, and tags into Microsoft Purview and Fabric workspace security boundaries.",
            points: ["Purview metadata cataloging & lineage", "Row-level (RLS) & column-level security"],
            bg: "#FF6B00",
            text: "#ffffff"
          },
          {
            num: "05",
            tag: "POWER BI & DIRECT LAKE",
            titleSplit: "Direct Lake<br />Semantic Models",
            desc: "Replace slow Databricks SQL Warehouses and import mode refreshes with Power BI Direct Lake mode reading Delta Parquet tables at memory speed.",
            points: ["Sub-second DAX query performance", "Zero data refresh scheduling overhead"],
            bg: "#18181b",
            text: "#f5f5f5"
          },
          {
            num: "06",
            tag: "RECONCILIATION & CUTOVER",
            titleSplit: "Dual-Run Parity &<br />Production Cutover",
            desc: "Validate every partition, table row, schema definition, and statistical checksum across Databricks and Fabric before seamless DNS cutover.",
            points: ["Automated reconciliation checkpoints", "Zero-downtime production transition"],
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

export default DatabricksMigrationStickyScroll;
