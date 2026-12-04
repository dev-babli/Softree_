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

export const UiPathMigrationStickyScroll = () => {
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
          Migrate Your UiPath RPA Workloads <br />
          <span className="text-[#FF6B2C]">to Microsoft Power Automate</span>
        </h2>

        <p className="typo-description text-slate-500 max-w-2xl">
          Softree modernizes UiPath .xaml bots, REFramework state machines, Orchestrator queues, and Document Understanding pipelines through a structured, API-first Power Automate migration framework.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "REFRAMEWORK & .XAML",
            titleSplit: "UiPath .XAML &<br />REFramework Bots",
            desc: "Deconstruct complex .xaml state machines, retry scopes, and VB.NET/C# Invoke Code blocks into modular Power Automate Cloud Flows and PAD subflows.",
            points: ["Automated .xaml dependency & selector audit", "VB.NET/C# to Power Fx & Azure Functions"],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "API-FIRST CLOUD FLOWS",
            titleSplit: "Screen-Scraping to<br />Native Cloud APIs",
            desc: "Eliminate brittle UI clicks across Microsoft 365, SharePoint, SAP, and Salesforce by replacing legacy desktop steps with 1,000+ native cloud connectors.",
            points: ["Event-driven triggers & REST API actions", "Up to 5x faster end-to-end execution"],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "POWER AUTOMATE DESKTOP",
            titleSplit: "Attended & Unattended<br />Desktop Flows (PAD)",
            desc: "Rebuild legacy ERP, mainframe, and Citrix UI interactions in Power Automate Desktop with resilient UI selectors and Microsoft Hosted Machine Groups.",
            points: ["Hosted RPA machines reducing VDI overhead", "Graceful exception scopes & screenshot logs"],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "ORCHESTRATOR TO DATAVERSE",
            titleSplit: "Queues, Assets &<br />Credential Vaults",
            desc: "Migrate UiPath Orchestrator queues, triggers, and credential assets into Dataverse Work Queues, Environment Variables, and Azure Key Vault.",
            points: ["High-throughput Dataverse Work Queues", "Microsoft Entra ID & DLP governance"],
            bg: "#FF6B00",
            text: "#ffffff"
          },
          {
            num: "05",
            tag: "INTELLIGENT DOCUMENT PROCESSING",
            titleSplit: "Document Understanding<br />to AI Builder & Copilot",
            desc: "Transition UiPath Document Understanding extractors into native Microsoft AI Builder IDP models, Azure AI Document Intelligence, and Copilot flows.",
            points: ["Invoice, PO & PDF data extraction", "Human-in-the-loop Teams approval flows"],
            bg: "#18181b",
            text: "#f5f5f5"
          },
          {
            num: "06",
            tag: "DUAL-RUN VALIDATION",
            titleSplit: "Parallel Parity &<br />Bot Cutover",
            desc: "Run legacy UiPath bots and new Power Automate flows in parallel against identical payloads to verify 100% output parity before license retirement.",
            points: ["Automated transaction & SLA reconciliation", "Zero-downtime Orchestrator decommissioning"],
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

export default UiPathMigrationStickyScroll;
