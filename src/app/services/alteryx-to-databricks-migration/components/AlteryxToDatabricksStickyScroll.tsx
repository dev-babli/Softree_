"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { typography } from "@/lib/typography";
// Import original CSS to preserve EXACT styling
import '@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const AlteryxToDatabricksStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Initialize Lenis scroll smoothing
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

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
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, { scope: containerRef });

  return (
    <>
      <div className="w-full max-w-[1340px] mx-auto px-4 mt-12 md:mt-16 mb-8 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            WHAT WE BUILD
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Alteryx to Databricks Migration Solutions <br />
          <span className="text-[#FF6B2C]">for Modern Data Engineering</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
          Transform existing Alteryx workflows into scalable Databricks solutions. Softree helps modernize data processing, migrate workflow logic, and build efficient data pipelines using Python, PySpark, and Delta Lake.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            title: "Alteryx Workflow Migration",
            titleSplit: "Alteryx Workflow<br/>Migration",
            desc: "Rebuild existing Alteryx workflows in Databricks by converting tools, transformations, formulas, and business logic into scalable data engineering processes.",
            points: ["Alteryx Tool & Workflow Conversion", "Workflow Logic Modernization"],
            bg: "#C94716", text: "#ffffff"
          },
          {
            num: "02",
            title: "PySpark & Python Development",
            titleSplit: "PySpark<br/>Development",
            desc: "Convert Alteryx data preparation and transformation logic into Python and PySpark code. Build reusable notebooks and scalable processing solutions for complex data workloads.",
            points: ["Alteryx to PySpark Conversion", "Python-Based Data Transformations"],
            bg: "#111111", text: "#f5f5f5"
          },
          {
            num: "03",
            title: "Data Pipeline Modernization",
            titleSplit: "Databricks Data<br/>Pipeline Development",
            desc: "Transform Alteryx ETL workflows into reliable Databricks pipelines. Organize data ingestion, transformation, and processing using modern data engineering practices.",
            points: ["Automated ETL Pipeline Development", "Scalable Data Processing"],
            bg: "#fcfbf9", text: "#111111"
          },
          {
            num: "04",
            title: "Data Integration & Source Migration",
            titleSplit: "Data Source &<br/>Integration Migration",
            desc: "Migrate existing Alteryx data connections and source integrations into Databricks. Establish reliable connectivity across databases, cloud storage, and enterprise data platforms.",
            points: ["Data Source Connectivity Migration", "Cloud & Database Integration"],
            bg: "#FF6B00", text: "#ffffff"
          },
          {
            num: "05",
            title: "Data Validation & Testing",
            titleSplit: "Migration Validation<br/>& Testing",
            desc: "Validate migrated workflows by comparing source and target outputs, checking transformation logic, and identifying data inconsistencies to support accurate migration results.",
            points: ["Workflow & Data Reconciliation", "Transformation Accuracy Testing"],
            bg: "#C94716", text: "#ffffff"
          },
          {
            num: "06",
            title: "Databricks Optimization",
            titleSplit: "Databricks Performance<br/>Optimization",
            desc: "Optimize migrated workflows for scalable execution using efficient PySpark transformations, Delta Lake capabilities, and Databricks processing features.",
            points: ["Query & Pipeline Optimization", "Delta Lake Implementation"],
            bg: "#111111", text: "#f5f5f5"
          }
        ].map((card, idx) => (
          <section key={idx} className={`rss_section rss_s${idx + 1}`} style={{ zIndex: idx + 1 }}>
            <div className="rss_container flex flex-col items-start text-left" style={{ backgroundColor: card.bg, color: card.text }}>
              <p className="rss_tag">{card.num} — {card.title}</p>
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

export default AlteryxToDatabricksStickyScroll;
export { AlteryxToDatabricksStickyScroll as StickyScroll };
