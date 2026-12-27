"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "@/app/services/ai-development-services/components/ReverseStickyScroll/ReverseStickyScroll.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function NetezzaToDatabricksSlider() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop } = context.conditions ?? {
            isDesktop: true,
            isMobile: false,
          };
          let lenis: Lenis | null = null;
          let updateLenis: ((time: number) => void) | null = null;

          // Match ai-development-services: Lenis smooth scroll on desktop only; native touch scroll on mobile
          if (isDesktop) {
            lenis = new Lenis();
            lenis.on("scroll", ScrollTrigger.update);

            updateLenis = (time: number) => {
              lenis?.raf(time * 1000);
            };
            gsap.ticker.add(updateLenis);
          }

          const sections = Array.from(
            containerRef.current?.querySelectorAll<HTMLElement>(".rss_section") ?? []
          );

          sections.forEach((section, i) => {
            const innerContainer = section.querySelector<HTMLElement>(".rss_container");
            if (!innerContainer) return;

            if (i > 0) {
              const startRotation = isDesktop ? 20 : 8;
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
                  invalidateOnRefresh: true,
                },
              });

              const prevContainer = sections[i - 1]?.querySelector<HTMLElement>(".rss_container");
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
                    invalidateOnRefresh: true,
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
                anticipatePin: 1,
                invalidateOnRefresh: true,
              });
            }
          });

          const refreshTimer = window.setTimeout(() => {
            ScrollTrigger.refresh();
          }, 150);

          return () => {
            window.clearTimeout(refreshTimer);
            if (updateLenis) {
              gsap.ticker.remove(updateLenis);
            }
            lenis?.destroy();
          };
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section className="w-full bg-white pt-12 sm:pt-20 md:pt-24 pb-12 md:pb-20 overflow-x-clip font-sans">
      <style>{`
        @media (max-width: 767px) {
          .netezza-rss-wrap .rss_big {
            font-size: clamp(2.15rem, 8.5vw, 3rem);
            overflow-wrap: break-word;
          }
          .netezza-rss-wrap .rss_tag {
            overflow-wrap: break-word;
          }
        }
      `}</style>
      <div className="w-full max-w-[1340px] mx-auto px-4 mb-8 flex flex-col items-center text-center">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className="typo-caption text-[#FF6B2C] uppercase">
            SOFTREE&apos;S NETEZZA TO DATABRICKS MIGRATION APPROACH
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-slate-900 tracking-[-0.03em] leading-[1.12] mb-6">
          From Legacy IBM Netezza <br className="hidden sm:block" />
          to <span className="text-[#FF6B2C]">Unified Databricks Lakehouse</span>
        </h2>

        <div className="flex flex-col items-center space-y-4 max-w-3xl mx-auto">
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed pt-2">
            Softree executes a structured, automated methodology to migrate IBM Netezza schemas, NZPLSQL logic, and nzload pipelines into Databricks Delta Lake and Unity Catalog.
          </p>
        </div>
      </div>

      <div ref={containerRef} className="rss_wrap netezza-rss-wrap">
        {[
          {
            num: "01",
            title: "Appliance Assessment",
            titleSplit: "Appliance<br />Assessment",
            desc: "Audit IBM Netezza catalogs, nzsql scripts, NZPLSQL stored procedures, UDFs, and nzload dependencies. Map table sizes, skew, and downstream BI consumers.",
            points: [
              "Netezza catalog & NZPLSQL dependency scan",
              "Workload complexity & Databricks DBU sizing"
            ],
            bg: "#C94716",
            text: "#ffffff",
          },
          {
            num: "02",
            title: "Lakehouse Architecture",
            titleSplit: "Lakehouse<br />Architecture",
            desc: "Design scalable Bronze-Silver-Gold Delta Lake architectures with Unity Catalog governance. Replace Netezza DISTRIBUTE ON and Zone Maps with Liquid Clustering.",
            points: [
              "Delta Lake Medallion & Unity Catalog design",
              "Liquid Clustering & RBAC governance setup"
            ],
            bg: "#111111",
            text: "#f5f5f5",
          },
          {
            num: "03",
            title: "SQL & Pipeline Conversion",
            titleSplit: "SQL & Pipeline<br />Conversion",
            desc: "Convert nzsql queries, NZPLSQL procedures, and external tables into Spark SQL, PySpark notebooks, and Databricks Auto Loader or Lakeflow Jobs.",
            points: [
              "nzsql & NZPLSQL to Spark SQL / PySpark",
              "nzload & ETL jobs to Auto Loader & Workflows"
            ],
            bg: "#fcfbf9",
            text: "#111111",
          },
          {
            num: "04",
            title: "Photon & BI Optimization",
            titleSplit: "Photon & BI<br />Optimization",
            desc: "Tune Databricks SQL Serverless warehouses with Photon acceleration, optimize Delta Parquet file compaction, and repoint Power BI or Tableau reports.",
            points: [
              "Databricks SQL Photon query acceleration",
              "Power BI & Tableau semantic layer cutover"
            ],
            bg: "#FF6B00",
            text: "#ffffff",
          },
          {
            num: "05",
            title: "Dual-Run Cutover",
            titleSplit: "Dual-Run<br />Cutover",
            desc: "Run Netezza and Databricks in parallel, automate row-count and aggregate parity checks, and decommission your Netezza appliance with zero downtime.",
            points: [
              "Automated dual-run data parity validation",
              "Zero-downtime cutover & CI/CD deployment"
            ],
            bg: "#18181b",
            text: "#f5f5f5",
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

              <div className="mt-auto pt-6 sm:pt-10 w-full text-left relative z-30">
                <ul className="space-y-2 opacity-90 font-medium">
                  {card.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm sm:text-base">
                      <span className="mt-1 flex-shrink-0 text-[#FF6B2C]">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
