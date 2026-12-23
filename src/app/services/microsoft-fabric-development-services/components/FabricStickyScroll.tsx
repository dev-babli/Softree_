"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { ArrowRight } from 'lucide-react';
// Import original CSS to preserve EXACT styling
import '@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FabricCapabilityCard {
  id: string;
  num: string;
  tag: string;
  title: string;
  titleSplit: string;
  desc: string;
  points: string[];
  bg: string;
  text: string;
}

const FABRIC_CAPABILITY_CARDS: FabricCapabilityCard[] = [
  {
    id: "data-integration-orchestration",
    num: "01",
    tag: "DATA INTEGRATION & ORCHESTRATION",
    title: "Enterprise Data Integration & Orchestration",
    titleSplit: "Enterprise Data Integration<br />&amp; Orchestration",
    desc: "Connect enterprise data sources and modernize data integration with Microsoft Fabric Data Factory. Build automated pipelines that bring data together from different business systems and prepare it for unified analytics through OneLake.",
    points: [
      "Fabric Data Factory Pipelines",
      "Dataflows Gen2",
      "Enterprise Data Source Integration",
      "Automated Data Orchestration",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
  {
    id: "lakehouse-data-engineering",
    num: "02",
    tag: "LAKEHOUSE & DATA ENGINEERING",
    title: "Lakehouse & Data Engineering",
    titleSplit: "Lakehouse &amp;<br />Data Engineering",
    desc: "Build scalable lakehouse architectures with Microsoft Fabric and OneLake. Develop data engineering workflows to ingest, transform, organize, and prepare enterprise data for reliable analytics and downstream workloads.",
    points: [
      "Fabric Lakehouse Architecture",
      "OneLake Data Storage",
      "Apache Spark Notebooks",
      "Medallion Data Architecture",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    id: "enterprise-data-warehousing",
    num: "03",
    tag: "ENTERPRISE DATA WAREHOUSING",
    title: "Enterprise Data Warehousing",
    titleSplit: "Enterprise Data<br />Warehousing",
    desc: "Design modern analytical data warehouses using Microsoft Fabric Warehouse. Organize enterprise data into structured analytical models that support consistent reporting, business intelligence, and enterprise decision-making.",
    points: [
      "Microsoft Fabric Warehouse",
      "SQL-Based Data Analytics",
      "Dimensional Data Modeling",
      "Enterprise Reporting Architecture",
    ],
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    id: "power-bi-semantic-models",
    num: "04",
    tag: "POWER BI & SEMANTIC MODELS",
    title: "Power BI & Semantic Models",
    titleSplit: "Power BI &amp;<br />Semantic Models",
    desc: "Connect Microsoft Fabric data with Power BI to deliver consistent, trusted business intelligence. Develop reusable semantic models, business measures, and interactive dashboards that help teams understand enterprise performance.",
    points: [
      "Power BI Integration",
      "Semantic Model Development",
      "DAX Measures & Calculations",
      "Enterprise Dashboards & Reporting",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
  {
    id: "real-time-intelligence",
    num: "05",
    tag: "REAL-TIME INTELLIGENCE",
    title: "Real-Time Data Intelligence",
    titleSplit: "Real-Time Data<br />Intelligence",
    desc: "Use Microsoft Fabric Real-Time Intelligence to process streaming data, monitor business events, and identify emerging patterns. Turn continuously generated data into timely operational insights.",
    points: [
      "Fabric Real-Time Intelligence",
      "Event Streams & Event Processing",
      "Real-Time Data Monitoring",
      "Operational Analytics",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
  {
    id: "data-science-ai",
    num: "06",
    tag: "DATA SCIENCE & AI",
    title: "Data Science & AI-Ready Data",
    titleSplit: "Data Science &amp;<br />AI-Ready Data",
    desc: "Prepare enterprise data for advanced analytics and AI initiatives using Microsoft Fabric data science capabilities. Develop data preparation workflows and analytical environments that support predictive modeling and machine learning.",
    points: [
      "Fabric Data Science",
      "Data Preparation & Exploration",
      "Machine Learning Workflows",
      "AI-Ready Data Foundations",
    ],
    bg: "#111111",
    text: "#f5f5f5",
  },
  {
    id: "data-governance-security",
    num: "07",
    tag: "DATA GOVERNANCE & SECURITY",
    title: "Enterprise Data Governance & Security",
    titleSplit: "Enterprise Data<br />Governance &amp; Security",
    desc: "Establish structured data governance across Microsoft Fabric environments. Manage data access, permissions, lineage, and organizational controls to support secure and well-managed enterprise analytics.",
    points: [
      "Data Access & Permissions",
      "Data Lineage & Visibility",
      "Governance & Security Controls",
      "Enterprise Data Management",
    ],
    bg: "#C94716",
    text: "#ffffff",
  },
  {
    id: "migration-optimization",
    num: "08",
    tag: "MIGRATION & OPTIMIZATION",
    title: "Data Platform Migration & Optimization",
    titleSplit: "Data Platform Migration<br />&amp; Optimization",
    desc: "Modernize legacy data environments by transitioning suitable workloads to Microsoft Fabric. Assess existing platforms, plan migration strategies, validate migrated data, and optimize the resulting data architecture.",
    points: [
      "Azure Data Platform Migration",
      "Legacy Data Warehouse Modernization",
      "Data Pipeline Migration",
      "Fabric Architecture Optimization",
    ],
    bg: "#fcfbf9",
    text: "#111111",
  },
];

const OUTCOME_STAGES = [
  { label: "OneLake", highlight: true },
  { label: "Unified Data", highlight: false },
  { label: "Trusted Analytics", highlight: false },
  { label: "AI-Ready Enterprise", highlight: true },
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
            MICROSOFT FABRIC CAPABILITIES
          </span>
        </div>

        <h2 className="typo-heading-2 text-slate-900 mb-4">
          What We Do with <span className="text-[#FF6B2C]">Microsoft Fabric</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Softree Technology uses Microsoft Fabric to unify enterprise data—from data integration and lakehouse engineering to Power BI, real-time intelligence, and AI-ready analytics.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {FABRIC_CAPABILITY_CARDS.map((card, idx) => (
          <section key={card.id} className={`rss_section rss_s${idx + 1}`} style={{ zIndex: idx + 1 }}>
            <div className="rss_container flex flex-col items-start text-left" style={{ backgroundColor: card.bg, color: card.text }}>
              <p className="rss_tag">{card.num} — {card.tag}</p>
              <hr className="rss_hr w-full" />
              <div className="w-full text-left">
                <h3 className="rss_big text-left break-words" dangerouslySetInnerHTML={{ __html: card.titleSplit }}></h3>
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
            </div>
          </section>
        ))}
      </div>

      <div className="w-full max-w-[1340px] mx-auto px-4 mt-6 mb-12">
        <div className="rounded-2xl bg-[#fcfbf9] border-2 border-[#FF6B2C] shadow-[0_10px_30px_rgba(255,107,44,0.06)] p-5 sm:p-6">
          <div className="flex items-center mb-4">
            <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-white px-3.5 py-1 rounded-full border border-orange-100 inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B2C]" />
              <span className="typo-caption text-[#FF6B2C] uppercase">
                THE OUTCOME
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {OUTCOME_STAGES.map((stage, idx) => (
              <div
                key={stage.label}
                className="flex items-center justify-between gap-3 rounded-xl bg-white border border-orange-200/60 px-4 py-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-[#FF6B2C]/10 text-[#FF6B2C] text-xs font-bold flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-[15px] font-semibold text-slate-900 truncate">
                    {stage.label}
                  </span>
                </div>
                {idx < OUTCOME_STAGES.length - 1 ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#FF6B2C]/65 shrink-0"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#FF6B2C] shrink-0"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
