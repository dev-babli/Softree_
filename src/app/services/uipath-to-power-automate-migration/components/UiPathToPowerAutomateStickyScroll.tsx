"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { typography } from "@/lib/typography";
// Import original CSS to preserve EXACT styling
import "@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const UiPathToPowerAutomateStickyScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      // Initialize Lenis scroll smoothing
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);

      let rafId: number;
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      // Grab all section elements inside our container
      const sections = gsap.utils.toArray<HTMLElement>(".rss_section");

      sections.forEach((section, i) => {
        const innerContainer = section.querySelector(".rss_container");
        if (!innerContainer) return;

        // 1. Entrance Rotation Animation (for sections after the first one)
        if (i > 0) {
          const startRotation =
            typeof window !== "undefined" && window.innerWidth < 768 ? 14 : 25;
          gsap.set(innerContainer, {
            rotation: startRotation,
            transformOrigin: "bottom left",
          });

          gsap.to(innerContainer, {
            rotation: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top 25%",
              scrub: true,
            },
          });

          // Keep previous card fully visible & interactive while the new card is entering.
          // Only subtly scale/dim as the new card actually takes over the upper viewport.
          const prevContainer = sections[i - 1]?.querySelector(".rss_container");
          if (prevContainer) {
            gsap.to(prevContainer, {
              scale: 0.96,
              opacity: 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 35%",
                end: "top top",
                scrub: true,
              },
            });
          }
        }

        // 2. Sticky Pinning Animation (for sections before the last one)
        if (i < sections.length - 1) {
          ScrollTrigger.create({
            trigger: section,
            start: "bottom bottom",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
          });
        }
      });

      // Cleanup function
      return () => {
        cancelAnimationFrame(rafId);
        lenis.destroy();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <>
      <div className="w-full max-w-[1340px] mx-auto px-4 mt-12 md:mt-16 mb-8 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            WHAT WE BUILD
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Power Automate Solutions Built <br />
          <span className="text-[#FF6B2C]">for Modern Business Automation</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
          Softree helps organizations transition from UiPath to Microsoft Power Automate by rebuilding automation workflows, modernizing business processes, and connecting applications across the Microsoft ecosystem.
        </p>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            title: "Power Automate Cloud Flow Development",
            titleSplit: "Cloud Flow<br/>Development",
            desc: "Rebuild UiPath process automations as Power Automate cloud flows using automated triggers, actions, and application connectors. Create streamlined workflows that connect business systems, reduce repetitive tasks, and improve process efficiency.",
            points: [
              "Automated Business Process Workflows",
              "Microsoft 365 & Application Integration",
            ],
            bg: "#C94716",
            text: "#ffffff",
          },
          {
            num: "02",
            title: "Power Automate Desktop Flow Development",
            titleSplit: "Desktop Flow<br/>Development",
            desc: "Modernize UiPath desktop automations with Power Automate Desktop. Recreate repetitive, rule-based tasks through desktop flows, UI interactions, and process automation while maintaining essential business logic.",
            points: [
              "UiPath RPA Workflow Conversion",
              "Desktop & Legacy Application Automation",
            ],
            bg: "#111111",
            text: "#f5f5f5",
          },
          {
            num: "03",
            title: "UiPath Workflow Assessment & Analysis",
            titleSplit: "Workflow<br/>Assessment",
            desc: "Evaluate existing UiPath robots, workflows, activities, dependencies, and business rules to identify migration requirements. Develop a structured migration plan based on workflow complexity and Power Automate compatibility.",
            points: ["RPA Workflow Analysis", "Migration Readiness Assessment"],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "04",
            title: "RPA Process Conversion & Redesign",
            titleSplit: "RPA Process<br/>Conversion",
            desc: "Transform existing UiPath automation logic into Power Automate workflows. Map activities, conditions, loops, variables, and business rules to suitable Power Automate actions and redesign processes where required.",
            points: ["UiPath Activity Mapping", "Business Logic Conversion"],
            bg: "#FF6B00",
            text: "#ffffff",
          },
          {
            num: "05",
            title: "Application & System Integration",
            titleSplit: "Application<br/>Integration",
            desc: "Connect migrated Power Automate workflows with Microsoft 365, SharePoint, Teams, Dynamics 365, databases, APIs, and other business applications to support connected business processes.",
            points: [
              "Microsoft Ecosystem Integration",
              "Custom Connectors & API Integration",
            ],
            bg: "#C94716",
            text: "#ffffff",
          },
          {
            num: "06",
            title: "Data & Credential Migration",
            titleSplit: "Data & Credential<br/>Migration",
            desc: "Configure workflow inputs, variables, connection references, and authentication requirements for the Power Automate environment. Establish appropriate access and connection settings for reliable automation execution.",
            points: [
              "Connection & Credential Configuration",
              "Workflow Data Mapping",
            ],
            bg: "#111111",
            text: "#f5f5f5",
          },
          {
            num: "07",
            title: "Automation Testing & Validation",
            titleSplit: "Migration Testing<br/>& Validation",
            desc: "Test migrated Power Automate workflows to verify business logic, execution results, application connectivity, and exception handling. Compare migrated processes against existing UiPath automation outcomes.",
            points: [
              "Workflow Functional Testing",
              "Execution & Output Validation",
            ],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "08",
            title: "Power Automate Optimization & Support",
            titleSplit: "Automation Optimization<br/>& Support",
            desc: "Improve migrated workflows through performance reviews, error handling, monitoring, and maintenance. Support ongoing enhancements as business processes and automation requirements evolve.",
            points: [
              "Workflow Performance Optimization",
              "Ongoing Automation Support",
            ],
            bg: "#FF6B00",
            text: "#ffffff",
          },
        ].map((card, idx) => (
          <section
            key={idx}
            className={`rss_section rss_s${idx + 1}`}
            style={{ zIndex: idx + 1 }}
          >
            <div
              className="rss_container flex flex-col items-start text-left"
              style={{ backgroundColor: card.bg, color: card.text }}
            >
              <p className="rss_tag">
                {card.num} — {card.title}
              </p>
              <hr className="rss_hr w-full" />
              <div className="w-full text-left">
                <h2
                  className="rss_big text-left"
                  dangerouslySetInnerHTML={{ __html: card.titleSplit }}
                ></h2>
              </div>
              <hr className="rss_hr w-full" />
              <p className="rss_sub text-left">{card.desc}</p>

              <div className="mt-8 flex flex-col gap-3">
                {card.points.map((point, pIdx) => (
                  <div
                    key={pIdx}
                    className="flex items-center gap-3 text-sm md:text-base font-medium opacity-90"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: card.text }}
                    />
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

export default UiPathToPowerAutomateStickyScroll;
export { UiPathToPowerAutomateStickyScroll as StickyScroll };
