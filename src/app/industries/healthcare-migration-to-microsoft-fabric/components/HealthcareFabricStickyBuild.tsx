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

export const HealthcareFabricStickyBuild = () => {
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
              WHAT WE MIGRATE &amp; BUILD
            </span>
          </div>

          <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
            Healthcare Migration to Microsoft Fabric for <br />
            <span className="text-[#FF6B2C]">Unified Clinical &amp; Operational Data</span>
          </h2>

          <p className={`${typography.description.default} text-slate-500 max-w-2xl`}>
            Execute your healthcare migration through a structured 7-stage engineering methodology covering discovery, OneLake design, SSIS/ETL conversion, FHIR integration, Power BI Direct Lake, and HIPAA governance.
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
            tag: "MIGRATION ASSESSMENT & PHI MAPPING",
            title: "Healthcare Data Estate Discovery",
            titleSplit: "Healthcare Data<br />Estate Discovery",
            desc: "Audit legacy SQL Server, Synapse, SSIS packages, EHR exports, and Power BI reports to map dependencies, capacity sizing, and PHI boundaries.",
            points: [
              "Inventory tables, stored procedures, SSIS jobs, and reports.",
              "Define Fabric F-SKU sizing, workspace layout, and HIPAA scope.",
            ],
            bg: "#C94716",
            text: "#ffffff",
          },
          {
            num: "02",
            tag: "ONELAKE & MEDALLION ARCHITECTURE",
            title: "HIPAA-Ready OneLake & Lakehouse Setup",
            titleSplit: "HIPAA-Ready OneLake<br />& Lakehouse Setup",
            desc: "Architect bronze-silver-gold Delta Parquet layers inside OneLake with automated de-identification, schema enforcement, and shortcuts.",
            points: [
              "Design bronze raw, silver conformed, and gold clinical marts.",
              "Enable zero-copy OneLake shortcuts across Azure storage.",
            ],
            bg: "#111111",
            text: "#f5f5f5",
          },
          {
            num: "03",
            tag: "SSIS, ADF & ETL MODERNIZATION",
            title: "Pipeline & Stored Procedure Conversion",
            titleSplit: "Pipeline & Stored<br />Procedure Conversion",
            desc: "Refactor legacy SSIS packages, T-SQL transformations, and batch scripts into Fabric Data Factory pipelines, Dataflows Gen2, and PySpark.",
            points: [
              "Convert legacy ETL into modular PySpark notebooks and SQL.",
              "Implement incremental CDC loads with automated retries.",
            ],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "04",
            tag: "FHIR, HL7 & CLINICAL DATA SOLUTIONS",
            title: "Healthcare Data Foundations in Fabric",
            titleSplit: "Healthcare Data<br />Foundations in Fabric",
            desc: "Ingest and harmonize FHIR R4 bundles, HL7 v2 ADT/ORU feeds, claims, and DICOM metadata into analytics-ready clinical schemas.",
            points: [
              "Connect EHR exports and Azure Health Data Services to OneLake.",
              "Standardize patient, encounter, and diagnosis data models.",
            ],
            bg: "#FF6B00",
            text: "#ffffff",
          },
          {
            num: "05",
            tag: "POWER BI DIRECT LAKE & REPORTING",
            title: "Direct Lake Semantic Models & BI",
            titleSplit: "Direct Lake Semantic<br />Models & BI",
            desc: "Migrate legacy Power BI import datasets and SSRS reports to Direct Lake semantic models querying OneLake directly at high speed.",
            points: [
              "Eliminate scheduled dataset refresh bottlenecks.",
              "Apply row-level security for clinic, facility, and role views.",
            ],
            bg: "#18181b",
            text: "#f5f5f5",
          },
          {
            num: "06",
            tag: "PURVIEW, SECURITY & PARITY QA",
            title: "HIPAA Governance & Automated Parity Testing",
            titleSplit: "HIPAA Governance &<br />Automated Parity QA",
            desc: "Validate 100% row-count and financial/clinical metric parity while enforcing Microsoft Purview lineage, Private Link, and audit logging.",
            points: [
              "Run parallel dual-run reconciliation before legacy cutover.",
              "Enforce Entra ID RBAC, column masking, and DLP controls.",
            ],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "07",
            tag: "CUTOVER, AI READINESS & SUPPORT",
            title: "Zero-Downtime Cutover & AI Enablement",
            titleSplit: "Zero-Downtime Cutover<br />& AI Enablement",
            desc: "Decommission legacy appliances cleanly and enable ongoing Fabric FinOps tuning, predictive analytics, and clinical RAG readiness.",
            points: [
              "Monitor CU consumption, spark jobs, and pipeline SLAs.",
              "Prepare governed OneLake tables for healthcare AI workloads.",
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

export default HealthcareFabricStickyBuild;
