"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
// Import original CSS to preserve EXACT styling
import '@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const CrystalReportsStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Initialize Lenis scroll smoothing
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      // gsap.ticker time is in seconds, lenis expects milliseconds
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);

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
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, { scope: containerRef });

  return (
    <>
      <div className="w-full max-w-[1340px] mx-auto px-4 mt-12 md:mt-16 mb-8 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className="typo-caption text-[#FF6B2C] uppercase">
            HOW WE MIGRATE
          </span>
        </div>

        <h2 className="typo-heading-2 text-slate-900 mb-4">
          Structured Crystal Reports to Power BI <br />
          <span className="text-[#FF6B2C]">Migration Roadmap</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          A proven, 6-phase engineering lifecycle that automates report discovery, simplifies data models, translates complex legacy business logic, and guarantees zero calculation variance.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "DISCOVERY & AUDIT",
            title: "Comprehensive Report Catalog & Dependency Audit",
            titleSplit: "Report Catalog &<br />Dependency Audit",
            desc: "Extract, catalog, and inventory all existing .rpt files, embedded SQL commands, stored procedures, database connection strings, subreport hierarchies, user permissions, and scheduled distributions to categorize reports by complexity and usage frequency.",
            points: ["Inventory .rpt files, data sources (ODBC/OLE DB), and subreports", "Identify redundant, duplicate, or obsolete reports for consolidation"],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "DATA MODELING",
            title: "Data Layer Modernization & Semantic Modeling",
            titleSplit: "Data Layer &<br />Semantic Modeling",
            desc: "Transition disparate multi-table joins and ad-hoc SQL queries into standardized Power BI Star Schema semantic data models. We optimize data ingestion using Power Query (M), Microsoft Fabric OneLake, or Azure Synapse for blazingly fast querying.",
            points: ["Consolidate fragmented SQL queries into unified star-schema models", "Implement centralized Power BI datasets with scheduled automated refreshes"],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "FORMULA TRANSLATION",
            title: "Crystal Formula Translation to DAX & M",
            titleSplit: "Crystal Formula Translation<br />to DAX & M",
            desc: "Deconstruct proprietary Crystal Syntax and Basic Syntax, global variables, running totals, and complex conditional formatting. We refactor these calculations into high-performance DAX measures for interactive analytics and optimized dataset expressions.",
            points: ["Translate Crystal running totals and variables to high-speed DAX measures", "Preserve complex mathematical formulas and financial rounding rules"],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "REPORT REDESIGN",
            title: "Interactive Dashboards & Paginated Reports (.RDL)",
            titleSplit: "Interactive Dashboards &<br />Paginated Reports (.RDL)",
            desc: "Re-author business reports according to purpose: analytical reports are rebuilt into interactive, drill-through Power BI dashboards; pixel-perfect operational documents (invoices, statements) are crafted in Power BI Report Builder as .rdl files.",
            points: ["Design modern, responsive Power BI visual dashboards for executive insights", "Author pixel-perfect Paginated Reports (.rdl) for print, PDF, and compliance"],
            bg: "#FF6B00",
            text: "#ffffff"
          },
          {
            num: "05",
            tag: "SECURITY & GOVERNANCE",
            title: "Enterprise Security & Automated Bursting",
            titleSplit: "Enterprise Security &<br />Automated Bursting",
            desc: "Replace static database credentials with Microsoft Entra ID (Azure AD) Single Sign-On and dynamic Row-Level Security (RLS). Replicate legacy report scheduling using Power BI automated email subscriptions, bursting, and Power Automate workflows.",
            points: ["Implement dynamic Row-Level Security (RLS) tied to Entra ID user identity", "Replicate scheduled distribution to email, SharePoint, and network drives"],
            bg: "#18181b",
            text: "#f5f5f5"
          },
          {
            num: "06",
            tag: "VALIDATION & CUTOVER",
            title: "Automated Data Reconciliation & Production Cutover",
            titleSplit: "Data Reconciliation &<br />Production Cutover",
            desc: "Execute side-by-side automated comparison between legacy Crystal Reports outputs and modernized Power BI datasets across historical periods. Validate subtotal aggregations, formatting, and performance before decommissioning legacy SAP runtimes.",
            points: ["Run automated parallel comparison scripts to verify 100% data matching", "Decommission legacy Crystal Server runtimes and provide end-user training"],
            bg: "#fcfbf9",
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
