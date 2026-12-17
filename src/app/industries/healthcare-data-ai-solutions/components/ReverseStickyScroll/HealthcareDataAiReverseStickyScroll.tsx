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
import './HealthcareDataAiReverseStickyScroll.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const HealthcareDataAiReverseStickyScroll = () => {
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
              HEALTHCARE DATA &amp; AI SERVICES
            </span>
          </div>

          <h2 className={cn(typography.heading.h2, "text-slate-900 mb-4 text-left")}>
            Our Healthcare{" "}
            <span className="text-[#FF6B2C]">Data &amp; AI Capabilities</span>
          </h2>

          <p className={cn(typography.description.default, "text-slate-500 max-w-2xl text-left")}>
            We combine data engineering, business intelligence, and AI technologies to help healthcare organizations manage complex data environments and turn information into actionable insights.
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
            title: "HEALTHCARE DATA ENGINEERING",
            titleSplit: "Healthcare Data<br />Engineering",
            desc: "Build reliable data pipelines to collect, transform, and integrate information from multiple healthcare systems into centralized data environments.",
            bullets: [
              "Integrate healthcare data from EHR/EMR systems, applications, and databases.",
              "Develop scalable data pipelines, transformation workflows, and centralized data warehouses."
            ],
            bg: "#C94716",
            text: "#ffffff",
            link: "/services/microsoft-fabric-development-services"
          },
          {
            num: "02",
            title: "HEALTHCARE BUSINESS INTELLIGENCE & ANALYTICS",
            titleSplit: "Healthcare Business<br />Intelligence & Analytics",
            desc: "Transform healthcare data into meaningful insights through interactive dashboards, reporting solutions, and business intelligence platforms.",
            bullets: [
              "Develop Power BI dashboards for healthcare performance monitoring and KPI tracking.",
              "Analyze operational trends and generate reports to support informed decisions."
            ],
            bg: "#111111",
            text: "#f5f5f5",
            link: "/services/power-bi-development-services"
          },
          {
            num: "03",
            title: "HEALTHCARE DATA MODERNIZATION",
            titleSplit: "Healthcare Data<br />Modernization",
            desc: "Modernize existing healthcare data infrastructure with scalable cloud-based platforms and modern data architecture.",
            bullets: [
              "Implement Microsoft Fabric, Lakehouse architecture, and Azure data services.",
              "Modernize legacy data environments for improved integration, scalability, and analytics."
            ],
            bg: "#fcfbf9",
            text: "#111111",
            link: "/services/azure-synapse-to-microsoft-fabric-migration"
          },
          {
            num: "04",
            title: "AI & MACHINE LEARNING",
            titleSplit: "AI & Machine<br />Learning",
            desc: "Apply artificial intelligence and machine learning to healthcare data to identify patterns, support forecasting, and generate actionable insights.",
            bullets: [
              "Develop predictive analytics and machine learning solutions for healthcare data.",
              "Identify trends and patterns to support operational planning and decision-making."
            ],
            bg: "#FF6B00",
            text: "#ffffff",
            link: "/services/ai-development-services"
          },
          {
            num: "05",
            title: "GENERATIVE AI & RAG DEVELOPMENT",
            titleSplit: "Generative AI &<br />RAG Development",
            desc: "Build intelligent knowledge retrieval solutions that help healthcare teams access relevant information from organizational documents and approved data sources.",
            bullets: [
              "Develop RAG-based healthcare knowledge assistants and AI applications.",
              "Enable intelligent document processing and context-aware information retrieval."
            ],
            bg: "#18181b",
            text: "#f5f5f5",
            link: "/services/generative-ai"
          },
          {
            num: "06",
            title: "AI-POWERED WORKFLOW AUTOMATION",
            titleSplit: "AI-Powered Workflow<br />Automation",
            desc: "Streamline healthcare operations by integrating intelligent automation into existing applications, processes, and information workflows.",
            bullets: [
              "Automate repetitive administrative tasks and document processing workflows.",
              "Connect healthcare applications and systems to improve information accessibility and process efficiency."
            ],
            bg: "#fcfbf9",
            text: "#111111",
            link: "/services/document-ai-solutions"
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

export const HealthcareDataAiStickyScroll = HealthcareDataAiReverseStickyScroll;
export default HealthcareDataAiReverseStickyScroll;
