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

export const QlikMigrationStickyScroll = () => {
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
          Migrate Your Qlik Sense Assets <br />
          <span className="text-[#FF6B2C]">to Microsoft Power BI</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Softree re-engineers Qlik associative models, Set Analysis expressions, QVD load scripts, Section Access, and NPrinting jobs into governed Power BI and Microsoft Fabric solutions.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "ASSOCIATIVE TO STAR SCHEMA",
            titleSplit: "Associative Models<br />to Star Schemas",
            desc: "Eliminate synthetic keys and circular references by redesigning Qlik associative tables into clean Power BI dimensional Star Schemas on VertiPaq.",
            points: ["Explicit fact & dimension relationships", "Sub-second VertiPaq query speed"],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "SET ANALYSIS TO DAX",
            titleSplit: "Set Analysis & Aggr()<br />to Clean DAX",
            desc: "Translate Qlik Set Analysis modifiers, P()/E() operators, and Aggr() expressions into optimized DAX CALCULATE, TREATAS, and SUMMARIZE measures.",
            points: ["100% KPI & measure parity", "Reusable DAX calculation groups"],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "QVD & LOAD SCRIPTS",
            titleSplit: "Qlik Load Scripts<br />to Power Query & Fabric",
            desc: "Convert .qvs load scripts, ApplyMap() lookups, and QVD staging layers into Power Query (M), Power BI Dataflows, and Fabric OneLake Delta tables.",
            points: ["Incremental refresh & Fabric pipelines", "Centralized shared semantic models"],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "SECTION ACCESS TO RLS",
            titleSplit: "Section Access to<br />Dynamic Power BI RLS",
            desc: "Migrate Qlik Section Access inline tables into dynamic Row-Level Security (RLS) via USERPRINCIPALNAME() and Object-Level Security (OLS).",
            points: ["Microsoft Entra ID group mapping", "Tabular Editor OLS & workspace roles"],
            bg: "#FF6B00",
            text: "#ffffff"
          },
          {
            num: "05",
            tag: "NPRINTING & BURSTING",
            titleSplit: "Qlik NPrinting to<br />Paginated Reports",
            desc: "Replace legacy Qlik NPrinting scheduled tasks with Power BI Paginated Reports (.rdl), automated email subscriptions, and Power Automate bursting.",
            points: ["Pixel-perfect PDF & Excel exports", "Teams & SharePoint auto-delivery"],
            bg: "#18181b",
            text: "#f5f5f5"
          },
          {
            num: "06",
            tag: "DUAL-RUN VALIDATION",
            titleSplit: "Automated Parity &<br />Qlik Retirement",
            desc: "Validate every KPI, filter context, and visual total side-by-side against live Qlik Sense apps before decommissioning Qlik servers.",
            points: ["Zero calculation variance", "Smooth user adoption & Copilot"],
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

export default QlikMigrationStickyScroll;
