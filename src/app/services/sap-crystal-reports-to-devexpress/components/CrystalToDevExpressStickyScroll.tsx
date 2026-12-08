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

export const CrystalToDevExpressStickyScroll = () => {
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
          Structured Crystal Reports to DevExpress <br />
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
            title: "Report Catalog & Dependency Discovery",
            titleSplit: "Report Catalog &<br />Dependency Discovery",
            desc: "Extract, catalog, and inventory all existing .rpt files, embedded SQL commands, stored procedures, database connections (ODBC, OLE DB), subreport hierarchies, parameters, and formula dependencies to categorize reports by complexity tier.",
            points: ["Inventory .rpt files, data sources, parameters, and subreports", "Identify redundant, duplicate, or obsolete reports for consolidation"],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "DATA LAYER MODERNIZATION",
            title: "Data Access & Query Modernization",
            titleSplit: "Data Access &<br />Query Modernization",
            desc: "Refactor legacy database connections and disparate SQL queries into standardized DevExpress SqlDataSource instances, Entity Framework Core models, or typed business objects with optimized connection pooling.",
            points: ["Convert legacy ODBC/OLE DB connections to SqlDataSource or EF Core", "Optimize stored procedures and parameters for multi-threaded performance"],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "FORMULA TRANSLATION",
            title: "Crystal Formula Translation to DevExpress Expressions",
            titleSplit: "Formula Translation to<br />DevExpress Expressions",
            desc: "Deconstruct proprietary Crystal Syntax and Basic Syntax, global variables, running totals, and conditional suppression rules. We translate them into native DevExpress Expressions, calculated fields, or C# script handlers.",
            points: ["Translate Crystal running totals and variables to DevExpress Expressions", "Preserve complex mathematical formulas and financial rounding rules"],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "LAYOUT RE-AUTHORING",
            title: "Band Structure & Subreport Re-authoring",
            titleSplit: "Band Structure &<br />Subreport Re-authoring",
            desc: "Re-author reports within DevExpress Report Designer (.repx format). We configure ReportHeader, Detail, GroupHeader, GroupFooter, and ReportFooter bands, refactoring nested subreports into efficient DetailReportBand hierarchies.",
            points: ["Rebuild report bands, group sorting, page breaks, and summary fields", "Implement master-detail hierarchies and high-speed XRSubreport bindings"],
            bg: "#FF6B00",
            text: "#ffffff"
          },
          {
            num: "05",
            tag: "VIEWER INTEGRATION",
            title: "UI Viewer & End-User Designer Integration",
            titleSplit: "UI Viewer & End-User<br />Designer Integration",
            desc: "Embed modern DevExpress document viewers into desktop (WinForms, WPF) or cross-platform web applications (ASP.NET Core, Blazor, Angular, React). We configure export formats (PDF, Excel, Word) and customize End-User Report Designers.",
            points: ["Embed responsive web & desktop document viewers with custom toolbars", "Deploy secure, permission-controlled End-User Report Designers"],
            bg: "#18181b",
            text: "#f5f5f5"
          },
          {
            num: "06",
            tag: "VALIDATION & CUTOVER",
            title: "Automated Visual & Data Reconciliation",
            titleSplit: "Visual & Data<br />Reconciliation",
            desc: "Execute side-by-side automated visual and numerical reconciliation comparing legacy Crystal Reports outputs against modernized DevExpress reports across representative historical data to ensure 100% variance-free sign-off.",
            points: ["Automated side-by-side visual and data-diff comparison testing", "Decommission legacy Crystal runtimes and deliver engineering documentation"],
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
