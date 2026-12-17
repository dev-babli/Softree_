"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { typography } from '@/lib/typography';
import { FlowButton } from '@/components/ui/flow-button';
import './HealthcareAgenticAiReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const HealthcareAgenticAiReverseStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Use GSAP ScrollTrigger safely without duplicating full page RAF
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    let lenis: Lenis | null = null;

    if (!isMobile) {
      lenis = new Lenis();
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time: number) => {
        lenis?.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }

    // Grab all section elements inside our container
    const sections = gsap.utils.toArray<HTMLElement>('.rss_section');

    sections.forEach((section, i) => {
      const innerContainer = section.querySelector('.rss_container');
      if (!innerContainer) return;

      // 1. Entrance Rotation Animation (for sections after the first one)
      if (i > 0) {
        const startRotation = isMobile ? 8 : 20;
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
      lenis?.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, { scope: containerRef });

  return (
    <section className="w-full bg-white pt-10 md:pt-14 pb-8 md:pb-12">
      {/* Reverse Sticky Scroll Overall Header */}
      <div className="w-full max-w-[1340px] mx-auto px-4 mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
        <div className="flex flex-col items-start">
          <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
            <span className={cn(typography.caption.default, "text-[#FF6B2C]")}>
              HEALTHCARE AGENTIC AI SERVICES
            </span>
          </div>

          <h2 className={cn(typography.heading.h2, "text-slate-900 mb-4 text-left")}>
            Our Healthcare{" "}
            <span className="text-[#FF6B2C]">Agentic AI Capabilities</span>
          </h2>

          <p className={cn(typography.description.default, "text-slate-500 max-w-2xl text-left")}>
            Build intelligent AI agents that help healthcare organizations automate workflows, coordinate tasks, retrieve information, and connect existing applications through agentic AI solutions.
          </p>
        </div>

        <div className="shrink-0">
          <FlowButton
            href="/industries/healthcare-technology-partner"
            text="Hire Healthcare Technology Partner"
            variant="orange-filled"
          />
        </div>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            title: "HEALTHCARE AI AGENT DEVELOPMENT",
            titleSplit: "Healthcare AI Agent<br />Development",
            desc: "Develop intelligent healthcare AI agents that perform defined tasks, interact with connected tools, and support administrative and operational workflows.",
            bullets: [
              "Build task-oriented AI agents for healthcare business processes.",
              "Integrate AI agents with approved data sources, APIs, and applications."
            ],
            bg: "#C94716",
            text: "#ffffff",
            link: "/services/ai-agents-development"
          },
          {
            num: "02",
            title: "MULTI-AGENT AI SYSTEMS",
            titleSplit: "Multi-Agent<br />AI Systems",
            desc: "Design coordinated AI agents that collaborate across specialized tasks to manage complex healthcare workflows and information processes.",
            bullets: [
              "Develop specialized agents for information retrieval, document processing, and task coordination.",
              "Implement agent orchestration to manage multi-step workflows."
            ],
            bg: "#111111",
            text: "#f5f5f5",
            link: "/services/multi-agent-systems-development"
          },
          {
            num: "03",
            title: "HEALTHCARE WORKFLOW AUTOMATION",
            titleSplit: "Healthcare Workflow<br />Automation",
            desc: "Streamline repetitive healthcare administrative processes using intelligent AI agents and connected workflow automation solutions.",
            bullets: [
              "Automate selected administrative tasks and information workflows.",
              "Connect AI agents with supported healthcare applications and business systems."
            ],
            bg: "#fcfbf9",
            text: "#111111",
            link: "/services/ai-development-services"
          },
          {
            num: "04",
            title: "HEALTHCARE RAG & KNOWLEDGE ASSISTANTS",
            titleSplit: "Healthcare RAG &amp;<br />Knowledge Assistants",
            desc: "Build AI-powered assistants that retrieve relevant information from approved healthcare documents and organizational knowledge sources.",
            bullets: [
              "Develop RAG-based assistants using embeddings and vector search.",
              "Enable context-aware information retrieval from approved knowledge repositories."
            ],
            bg: "#FF6B00",
            text: "#ffffff",
            link: "/services/enterprise-rag-development"
          },
          {
            num: "05",
            title: "HEALTHCARE DOCUMENT INTELLIGENCE",
            titleSplit: "Healthcare Document<br />Intelligence",
            desc: "Apply AI technologies to extract, classify, summarize, and organize information from healthcare documents and approved information sources.",
            bullets: [
              "Automate document classification and information extraction.",
              "Develop AI-powered document summarization and processing workflows."
            ],
            bg: "#18181b",
            text: "#f5f5f5",
            link: "/services/document-ai-solutions"
          },
          {
            num: "06",
            title: "AI INTEGRATION & ORCHESTRATION",
            titleSplit: "AI Integration &amp;<br />Orchestration",
            desc: "Connect healthcare AI agents with existing applications, enterprise systems, APIs, and data platforms to support coordinated operations.",
            bullets: [
              "Integrate AI agents with supported healthcare applications and APIs.",
              "Coordinate agent interactions, tools, and connected business workflows."
            ],
            bg: "#fcfbf9",
            text: "#111111",
            link: "/services/ai-consulting-services"
          }
        ].map((card, idx) => (
          <section key={idx} className={`rss_section rss_s${idx + 1}`} style={{ zIndex: idx + 1 }}>
            <div className="rss_container flex flex-col items-start text-left" style={{ backgroundColor: card.bg, color: card.text }}>
              <p className={cn(typography.caption.default, "text-left")}>{card.num} — {card.title}</p>
              <hr className="rss_hr w-full" />
              <div className="w-full text-left">
                <h2 className={cn(typography.title, "rss_big text-left")} dangerouslySetInnerHTML={{ __html: card.titleSplit }}></h2>
              </div>
              <hr className="rss_hr w-full" />
              <div className="flex flex-col gap-4 max-w-2xl text-left">
                <p className={cn(typography.description.default, "text-left")}>{card.desc}</p>
                <ul className="flex flex-col gap-2.5 pl-0 list-none">
                  {card.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className={cn(typography.body.default, "flex items-start gap-2.5 opacity-90")}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: card.text }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rss_btn_wrap mt-auto pt-8 flex justify-start w-full relative z-30 pointer-events-auto">
                <Link
                  href={card.link}
                  prefetch={true}
                  className={cn(
                    typography.button.lg,
                    "inline-flex items-center gap-2 px-8 py-3.5 border rounded-full transition-all duration-300 hover:opacity-75 hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto select-auto"
                  )}
                  style={{ borderColor: card.text, color: card.text }}
                >
                  Learn More <span className="text-lg leading-none">→</span>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export const HealthcareAgenticAiStickyScroll = HealthcareAgenticAiReverseStickyScroll;
export default HealthcareAgenticAiReverseStickyScroll;
