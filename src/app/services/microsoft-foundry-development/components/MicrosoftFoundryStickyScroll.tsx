"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { typography } from '@/lib/typography';
import '@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const MicrosoftFoundryStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Initialize Lenis scroll smoothing
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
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
      <div className="w-full max-w-[1340px] mx-auto px-4 pt-12 md:pt-16 pb-8 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            MICROSOFT FOUNDRY DEVELOPMENT PROCESS
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          From AI Agent Strategy to <br />
          <span className="text-[#FF6B2C]">Production Deployment</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
          Build and operationalize Microsoft Foundry solutions through a structured development approach covering platform architecture, agent engineering, enterprise integration, evaluation, security and ongoing optimization.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "STAGE 01",
            title: "Discovery and Platform Architecture",
            titleSplit: "Discovery and<br />Platform Architecture",
            desc: "Understand business objectives, identify suitable AI agent use cases, assess existing systems and define the Microsoft Foundry architecture.",
            points: [
              "Evaluate enterprise workflows, system boundaries, and agent readiness across target teams",
              "Define Microsoft Foundry environment structure, model selection, and integration architecture"
            ],
            bg: "#C94716",
            text: "#ffffff"
          },
          {
            num: "02",
            tag: "STAGE 02",
            title: "AI Agent Development and Orchestration",
            titleSplit: "AI Agent Development<br />and Orchestration",
            desc: "Build suitable agents and configure agent workflows, orchestration, tools and business logic according to the identified requirements.",
            points: [
              "Implement prompt and hosted agents using Foundry Agent Service and structured orchestration",
              "Configure multi-agent task coordination, state handling, and domain-specific tool definitions"
            ],
            bg: "#111111",
            text: "#f5f5f5"
          },
          {
            num: "03",
            tag: "STAGE 03",
            title: "System Integration and Evaluation",
            titleSplit: "System Integration<br />and Evaluation",
            desc: "Connect agents with enterprise data, APIs and MCP servers. Evaluate their responses, trace execution and validate workflow behavior.",
            points: [
              "Integrate Model Context Protocol (MCP) servers, REST APIs, SharePoint, and enterprise data sources",
              "Run structured agent evaluation, execution tracing, and workflow validation before release"
            ],
            bg: "#fcfbf9",
            text: "#111111"
          },
          {
            num: "04",
            tag: "STAGE 04",
            title: "Governance, Deployment and Operations",
            titleSplit: "Governance, Deployment<br />and Operations",
            desc: "Address security and access requirements, deploy validated solutions and establish monitoring and ongoing optimization practices.",
            points: [
              "Configure Microsoft Entra ID identity, role-based access controls, and enterprise governance",
              "Deploy into production with continuous monitoring, tracing, and iterative agent improvement"
            ],
            bg: "#FF6B00",
            text: "#ffffff"
          }
        ].map((card, idx) => (
          <section key={idx} className={`rss_section rss_s${idx + 1}`} style={{ zIndex: idx + 1 }}>
            <div className="rss_container flex flex-col items-start text-left" style={{ backgroundColor: card.bg, color: card.text }}>
              <p className="rss_tag">{card.num} — {card.tag}</p>
              <hr className="rss_hr w-full" />
              <div className="w-full text-left">
                <h3 className="rss_big text-left" dangerouslySetInnerHTML={{ __html: card.titleSplit }}></h3>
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
