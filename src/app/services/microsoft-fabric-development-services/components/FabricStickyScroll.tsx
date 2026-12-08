"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import Link from 'next/link';
// Import original CSS to preserve EXACT styling
import '@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FabricMigrationCard {
  id: string;
  num: string;
  tag: string;
  title: string;
  titleSplit: string;
  desc: string;
  points: string[];
  link: string;
  bg: string;
  text: string;
}

const FABRIC_MIGRATION_CARDS: FabricMigrationCard[] = [
  {
    id: "adf-to-fabric",
    num: "01",
    tag: "DATA PIPELINE MODERNIZATION",
    title: "Azure Data Factory to Microsoft Fabric",
    titleSplit: "Azure Data Factory<br />to Microsoft Fabric",
    desc: "Modernize existing Azure Data Factory pipelines by transitioning suitable data integration workflows into Microsoft Fabric Data Factory. Build integrated data pipelines and connect enterprise data sources with OneLake.",
    points: [
      "Fabric Data Factory Pipelines",
      "Dataflows Gen2",
      "OneLake Integration",
      "Pipeline Modernization",
    ],
    link: "/services/azure-data-factory-to-microsoft-fabric-migration",
    bg: "#C94716",
    text: "#ffffff",
  },
  {
    id: "synapse-to-fabric",
    num: "02",
    tag: "CLOUD ANALYTICS MODERNIZATION",
    title: "Azure Synapse to Microsoft Fabric",
    titleSplit: "Azure Synapse<br />to Microsoft Fabric",
    desc: "Modernize existing Azure Synapse Analytics environments by transitioning suitable data warehouse, SQL and analytics workloads into Microsoft Fabric. Build a unified analytics environment using OneLake and Fabric Lakehouse capabilities.",
    points: [
      "Synapse Analytics Assessment",
      "Data Warehouse Modernization",
      "OneLake Integration",
      "Fabric Analytics Architecture",
    ],
    link: "/services/azure-synapse-to-microsoft-fabric-migration",
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    id: "sql-server-to-fabric",
    num: "03",
    tag: "DATABASE MODERNIZATION",
    title: "SQL Server to Microsoft Fabric",
    titleSplit: "SQL Server<br />to Microsoft Fabric",
    desc: "Modernize SQL Server data environments by migrating suitable database and analytical workloads into Microsoft Fabric. Organize enterprise data using Fabric Lakehouse and Warehouse capabilities to support modern analytics.",
    points: [
      "SQL Server Assessment",
      "Database Schema Migration",
      "Fabric Warehouse",
      "OneLake Data Architecture",
    ],
    link: "/services/sql-server-to-microsoft-fabric-migration",
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    id: "databricks-to-fabric",
    num: "04",
    tag: "DATA PLATFORM MODERNIZATION",
    title: "Databricks to Microsoft Fabric",
    titleSplit: "Databricks<br />to Microsoft Fabric",
    desc: "Evaluate existing Databricks environments and modernize suitable data engineering and analytics workloads with Microsoft Fabric. Transition relevant data pipelines, transformations and workloads into an integrated Microsoft data platform.",
    points: [
      "Databricks Workload Assessment",
      "Spark Workload Modernization",
      "Lakehouse Architecture",
      "OneLake Integration",
    ],
    link: "/services/databricks-to-microsoft-fabrics",
    bg: "#FF6B00",
    text: "#ffffff",
  },
  {
    id: "alteryx-to-fabric",
    num: "05",
    tag: "ETL WORKFLOW MODERNIZATION",
    title: "Alteryx to Microsoft Fabric",
    titleSplit: "Alteryx<br />to Microsoft Fabric",
    desc: "Modernize existing Alteryx workflows and data transformation processes using Microsoft Fabric. Reassess workflow logic and rebuild suitable data integration and preparation processes using Fabric Data Factory, Dataflows Gen2 and Notebooks.",
    points: [
      "Alteryx Workflow Assessment",
      "ETL Logic Modernization",
      "Fabric Data Factory",
      "Dataflows Gen2 and Notebooks",
    ],
    link: "/services/alteryx-to-microsoft-fabric",
    bg: "#18181b",
    text: "#f5f5f5",
  },
  {
    id: "informatica-to-fabric",
    num: "06",
    tag: "DATA INTEGRATION MODERNIZATION",
    title: "Informatica to Microsoft Fabric",
    titleSplit: "Informatica<br />to Microsoft Fabric",
    desc: "Modernize existing Informatica data integration environments by assessing and transitioning suitable ETL workflows to Microsoft Fabric. Rebuild relevant data integration processes using Fabric pipelines, Dataflows Gen2 and other appropriate Fabric capabilities.",
    points: [
      "Informatica Workflow Assessment",
      "ETL Transformation Migration",
      "Fabric Data Pipelines",
      "OneLake Integration",
    ],
    link: "/services/information-to-microsoft-fabric",
    bg: "#2A2A2A",
    text: "#f5f5f5",
  },
];

export const FabricStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Initialize Lenis scroll smoothing
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Grab all section elements inside our container
    const sections = gsap.utils.toArray<HTMLElement>('.rss_section');

    sections.forEach((section, i) => {
      const innerContainer = section.querySelector('.rss_container');
      if (!innerContainer) return;

      // 1. Entrance Rotation Animation (for sections after the first one)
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

        // Keep previous card fully visible & interactive while the new card is entering.
        // Only subtly scale/dim as the new card actually takes over the upper viewport.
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

      // 2. Sticky Pinning Animation (for sections before the last one)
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

    // Cleanup function
    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, { scope: containerRef });

  return (
    <>
      <div className="w-full max-w-[1340px] mx-auto px-4 mt-12 md:mt-16 mb-8 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className="typo-caption text-[#FF6B2C] uppercase">
            WHAT WE DO WITH MICROSOFT FABRIC
          </span>
        </div>

        <h2 className="typo-heading-2 text-slate-900 mb-4">
          Modernize Your Data Ecosystem <br />
          with <span className="text-[#FF6B2C]">Microsoft Fabric</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Explore how Microsoft Fabric helps modernize legacy data platforms, transform ETL workflows, and build unified architectures—from data integration and analytics migration to scalable Lakehouse and Warehouse environments with Softree Technology.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {FABRIC_MIGRATION_CARDS.map((card, idx) => (
          <section key={card.id} className={`rss_section rss_s${idx + 1}`} style={{ zIndex: idx + 1 }}>
            <div className="rss_container flex flex-col items-start text-left" style={{ backgroundColor: card.bg, color: card.text }}>
              <p className="rss_tag">{card.num} — {card.tag}</p>
              <hr className="rss_hr w-full" />
              <div className="w-full text-left">
                <h3 className="rss_big text-left" dangerouslySetInnerHTML={{ __html: card.titleSplit }}></h3>
              </div>
              <hr className="rss_hr w-full" />
              <p className="rss_sub text-left">{card.desc}</p>

              <div className="mt-8 flex flex-col gap-3">
                {card.points.map((point) => (
                  <div key={point} className="flex items-center gap-3 text-sm md:text-base font-medium opacity-90">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: card.text }} />
                    {point}
                  </div>
                ))}
              </div>

              <div className="rss_btn_wrap mt-auto pt-10 flex justify-start w-full relative z-30 pointer-events-auto">
                <Link
                  href={card.link}
                  prefetch={true}
                  className="typo-button-lg inline-flex items-center gap-2 px-8 py-3.5 border rounded-full transition-all duration-300 hover:opacity-75 hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto select-auto"
                  style={{ borderColor: card.text, color: card.text }}
                >
                  Explore Migration <span className="text-lg leading-none">→</span>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
};
