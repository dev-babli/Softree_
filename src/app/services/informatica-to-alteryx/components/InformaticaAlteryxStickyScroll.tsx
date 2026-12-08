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

export const InformaticaAlteryxStickyScroll = () => {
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
          Migrate Your Informatica Workflows <br />
          <span className="text-[#FF6B2C]">to Alteryx Designer & Server</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Softree modernizes Informatica PowerCenter XML mappings, mapplets, parameter files, and Workflow Manager schedules into visual Alteryx .yxmd workflows and .yxmc macros.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "XML MAPPINGS TO .YXMD",
            titleSplit: "PowerCenter Mappings<br />to Alteryx (.yxmd)",
            desc: "Parse PowerCenter XML exports to convert Source Qualifiers, Expressions, Lookups, Joiners, and Aggregators into Formula, Join, and Summarize tools.",
            points: ["Automated XML repository parsing", "Filter, Find Replace & Union parity"],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "MAPPLETS TO MACROS",
            titleSplit: "Mapplets & Worklets<br />to Alteryx Macros (.yxmc)",
            desc: "Re-architect reusable Informatica mapplets and worklets into modular Alteryx Standard, Batch, and Iterative Macros (.yxmc).",
            points: ["Centralized reusable workflow logic", "Clean nested macro orchestration"],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "PARAMETERS & DCM",
            titleSplit: "Parameter Files to<br />Analytic Apps & DCM",
            desc: "Transition PowerCenter .prm parameter files and global variables into Alteryx Constants, Analytic App inputs, and Data Connection Manager (DCM).",
            points: ["Secure DCM credential management", "Dynamic control table configurations"],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "IN-DB PUSHDOWN",
            titleSplit: "Heavy Batch ETL to<br />Alteryx In-DB Tools",
            desc: "Prevent worker node bottlenecks by leveraging Alteryx In-Database (In-DB) tools and cloud warehouse pushdown across Snowflake, Databricks, and SQL.",
            points: ["Zero unnecessary data movement", "Optimized Join & Sort execution"],
            bg: "#FF6B00",
            text: "#ffffff"
          },
          {
            num: "05",
            tag: "ALTERYX SERVER & GALLERY",
            titleSplit: "Workflow Monitor to<br />Alteryx Server Gallery",
            desc: "Replace PowerCenter Workflow Manager schedules and pmcmd scripts with Alteryx Server automated schedules, Gallery apps, and REST APIs.",
            points: ["Role-based Gallery access control", "Automated worker node scheduling"],
            bg: "#18181b",
            text: "#f5f5f5"
          },
          {
            num: "06",
            tag: "DUAL-RUN VALIDATION",
            titleSplit: "Automated Parity &<br />PowerCenter Retirement",
            desc: "Execute parallel dual-run testing comparing Informatica and Alteryx .yxmd outputs across rounding, null handling, and row counts before cutover.",
            points: ["Zero rounding or null drift", "Clean PowerCenter server shutdown"],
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

export default InformaticaAlteryxStickyScroll;
