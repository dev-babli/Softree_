"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import "@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const HealthcarePowerPlatformStickyBuild = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);

      const updateLenis = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(updateLenis);

      const sections = gsap.utils.toArray<HTMLElement>(".rss_section");

      sections.forEach((section, i) => {
        const innerContainer = section.querySelector(".rss_container");
        if (!innerContainer) return;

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

      return () => {
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <>
      <div className="w-full max-w-[1340px] mx-auto px-4 mt-12 md:mt-16 mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
        <div className="flex flex-col items-start">
          <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
            <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
              WHAT WE BUILD
            </span>
          </div>

          <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
            Healthcare Power Platform Solutions for <br />
            <span className="text-[#FF6B2C]">Clinical &amp; Operational Automation</span>
          </h2>

          <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
            Build secure healthcare applications and workflows through a structured delivery process covering Power Apps UX, Dataverse modeling, Power Automate, FHIR integration, Power BI, and HIPAA governance.
          </p>
        </div>

        <div className="shrink-0">
          <FlowButton
            href="/services/offshore-power-platform-development"
            text="Hire Healthcare Technology Partner"
            variant="orange-filled"
          />
        </div>
      </div>

      <div ref={containerRef} className="rss_wrap">
        {[
          {
            num: "01",
            tag: "POWER PLATFORM STRATEGY & GOVERNANCE",
            title: "Healthcare Power Platform Architecture",
            titleSplit: "Healthcare Power Platform<br />Architecture",
            desc: "Assess clinical and administrative workflows, map PHI boundaries, and define your Dataverse, DLP, and environment strategy.",
            points: [
              "Identify high-ROI clinical and RCM automation use cases.",
              "Define Managed Environments, DLP policies, and RBAC.",
            ],
            bg: "#C94716",
            text: "#ffffff",
          },
          {
            num: "02",
            tag: "POWER APPS DEVELOPMENT",
            title: "Clinical & Patient Power Apps",
            titleSplit: "Clinical & Patient<br />Power Apps",
            desc: "Build intuitive canvas and model-driven apps for patient intake, bed turnover tracking, rounding, and clinic operations.",
            points: [
              "Design responsive mobile and tablet interfaces for care staff.",
              "Connect securely to Dataverse, SharePoint, and EHR APIs.",
            ],
            bg: "#111111",
            text: "#f5f5f5",
          },
          {
            num: "03",
            tag: "POWER AUTOMATE & AI BUILDER",
            title: "Automated Clinical & Claims Workflows",
            titleSplit: "Automated Clinical &<br />Claims Workflows",
            desc: "Automate prior authorizations, referral packet routing, lab notifications, and medical document extraction with Power Automate and AI Builder.",
            points: [
              "Replace manual fax and PDF processing with OCR flows.",
              "Route approvals and exceptions with full audit trails.",
            ],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "04",
            tag: "FHIR, HL7 & CUSTOM CONNECTORS",
            title: "EHR & Healthcare System Integration",
            titleSplit: "EHR & Healthcare<br />System Integration",
            desc: "Build custom Power Platform connectors for FHIR R4, HL7 v2, Azure Health Data Services, and billing APIs.",
            points: [
              "Enable bi-directional data sync across EHR and Dataverse.",
              "Enforce OAuth 2.0, Entra ID, and API throttling controls.",
            ],
            bg: "#FF6B00",
            text: "#ffffff",
          },
          {
            num: "05",
            tag: "COPILOT STUDIO & CARE AGENTS",
            title: "Healthcare Copilot Studio Agents",
            titleSplit: "Healthcare Copilot<br />Studio Agents",
            desc: "Deploy conversational assistants in Teams, patient portals, and clinics for scheduling, policy lookup, and triage support.",
            points: [
              "Ground responses in approved clinical protocols and KB.",
              "Trigger Power Automate actions with human-in-the-loop review.",
            ],
            bg: "#18181b",
            text: "#f5f5f5",
          },
          {
            num: "06",
            tag: "POWER BI & MICROSOFT FABRIC",
            title: "Healthcare Analytics & BI Dashboards",
            titleSplit: "Healthcare Analytics<br />& BI Dashboards",
            desc: "Deliver real-time Power BI dashboards tracking bed occupancy, emergency department throughput, and financial KPIs.",
            points: [
              "Model Dataverse and lakehouse data for fast semantic queries.",
              "Apply row-level security for department and clinic views.",
            ],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "07",
            tag: "ALM, DEPLOYMENT & SUPPORT",
            title: "CI/CD Pipelines & Ongoing Optimization",
            titleSplit: "CI/CD Pipelines &<br />Ongoing Optimization",
            desc: "Automate solution packaging across dev, test, and production environments with ongoing monitoring and engineering support.",
            points: [
              "Validate solution health, connector usage, and flow latency.",
              "Scale new apps and workflows rapidly across care sites.",
            ],
            bg: "#C94716",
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
                {card.num} — {card.tag}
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
                    className={`flex items-center gap-3 ${typography.body.sm} font-medium opacity-90`}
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

export default HealthcarePowerPlatformStickyBuild;
