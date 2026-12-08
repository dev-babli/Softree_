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

export const InformaticaMigrationStickyScroll = () => {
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
          Migrate Your Informatica ETL Workloads <br />
          <span className="text-[#FF6B2C]">to Microsoft Fabric</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Softree helps organizations modernize Informatica PowerCenter repositories, workflows, mappings, parameter files, and IDMC pipelines through an automated, structured Microsoft Fabric migration approach.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "WORKFLOWS & SESSIONS",
            titleSplit: "PowerCenter Workflows<br />& Session Tasks",
            desc: "Convert multi-task workflows, worklets, event-wait tasks, and session configurations directly into Microsoft Fabric Data Pipelines with robust error alerting.",
            points: ["Multi-task DAG pipeline orchestrations", "Parameter file redirection & Azure Key Vault"],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "MAPPINGS & LOGIC",
            titleSplit: "Complex Mappings<br />& Transformations",
            desc: "Refactor Source Qualifiers, Routers, Expressions, Aggregators, and Lookups into high-speed Fabric Dataflow Gen2 and PySpark Lakehouse code.",
            points: ["Automated XML transformation mapping", "Unconnected Lookups to cached Spark tables"],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "STAGING & ONELAKE",
            titleSplit: "Relational Staging<br />to OneLake Medallion",
            desc: "Replace heavy on-premise relational staging databases with standardized OneLake Bronze, Silver, and Gold Delta Parquet lakehouses.",
            points: ["Zero-copy OneLake Shortcuts & ADLS Gen2", "ACID transactional Delta Lake tables"],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "AUTOMATION & SCRIPTS",
            titleSplit: "pmcmd Scripts &<br />External Schedulers",
            desc: "Decommission legacy pmcmd command-line utilities and batch scripts in favor of native Fabric REST APIs, webhook triggers, and Azure Logic Apps.",
            points: ["Fabric REST API job execution", "Control-M & Autosys webhook integration"],
            bg: "#FF6B00",
            text: "#ffffff"
          },
          {
            num: "05",
            tag: "GOVERNANCE & PURVIEW",
            titleSplit: "Catalog Metadata<br />to Microsoft Purview",
            desc: "Transition Informatica EDC, Axon, and repository metadata into Microsoft Purview for automated end-to-end lineage, classification, and RBAC governance.",
            points: ["Automated pipeline-to-report lineage", "Granular Row & Column-Level Security (RLS/CLS)"],
            bg: "#18181b",
            text: "#f5f5f5"
          },
          {
            num: "06",
            tag: "DUAL-RUN VALIDATION",
            titleSplit: "Reconciliation Parity<br />& Production Cutover",
            desc: "Execute automated dual-run testing comparing source-to-target row counts, column checksums, and business logic before zero-downtime cutover.",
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

export default InformaticaMigrationStickyScroll;
