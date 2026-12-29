"use client";

import React, { useState, useEffect } from "react";
import { SqueezeCarousel, type SqueezeSlide } from "@/components/ui/carousel-squeeze";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";
import { typography } from "@/lib/typography";

export const settings = {
  height: 520,
  radius: 18,
  duration: 700,
  hoverGrow: true,
  openOnHover: true,
  autoplay: false,
  interval: 6000,
  controls: false,
};

type EngagementModelsProps = Partial<typeof settings>;

const slides: SqueezeSlide[] = [
  {
    id: "dedicated-etl-engineers",
    category: "Model 01 · Dedicated Resource",
    title: "Dedicated ETL Engineers",
    shortTitle: "Dedicated Engineers",
    description:
      "Engage dedicated ETL and data engineers who integrate with your internal team to optimize pipelines, refactor transformations, and support ongoing Microsoft Fabric, Azure, or AWS data workflows. Best for: Long-term data engineering, continuous optimization, and team augmentation.",
    bullets: [
      "Dedicated ETL engineers",
      "Direct team collaboration",
      "Flexible duration",
      "Ongoing pipeline support",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={0}
        totalParts={5}
      />
    ),
  },
  {
    id: "part-time-etl-engineers",
    category: "Model 02 · Flexible Hours",
    title: "Part-Time ETL Engineers",
    shortTitle: "Part-Time Engineers",
    description:
      "Access experienced ETL specialists for a defined number of hours without a full-time commitment. Best for: Businesses needing periodic query tuning, incremental loading updates, orchestration adjustments, or ongoing pipeline enhancements.",
    bullets: [
      "Flexible hours",
      "SQL, Spark & Fabric",
      "Ongoing pipeline tuning",
      "Agreed sprint priorities",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={1}
        totalParts={5}
      />
    ),
  },
  {
    id: "project-based-etl-optimization",
    category: "Model 03 · Defined Scope",
    title: "Project-Based ETL Optimization",
    shortTitle: "Project-Based Delivery",
    description:
      "Partner with Softree Technology for milestone-driven ETL Process Optimization tailored to clearly defined requirements—from pipeline assessments and bottleneck remediation to legacy ETL-to-ELT modernization. Best for: Assessments, migrations, and scoped performance optimization projects.",
    bullets: [
      "Clear project scope",
      "Milestone-based delivery",
      "Focused execution",
      "Defined deliverables",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={2}
        totalParts={5}
      />
    ),
  },
  {
    id: "dedicated-data-engineering-team",
    category: "Model 04 · Full Engineering Team",
    title: "Dedicated Data Engineering Team",
    shortTitle: "Dedicated Team",
    description:
      "Engage a cross-functional team combining data architects, ETL/ELT engineers, SQL and Spark specialists, and QA engineers for enterprise-scale data platform initiatives. Best for: Organizations modernizing multi-source data warehouses, lakehouses, or complex integration ecosystems.",
    bullets: [
      "Data & cloud expertise",
      "Multi-stream delivery",
      "Lakehouse support",
      "Easy team scaling",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={3}
        totalParts={5}
      />
    ),
  },
  {
    id: "on-demand-etl-support",
    category: "Model 05 · Targeted Assistance",
    title: "On-Demand ETL Support",
    shortTitle: "On-Demand Support",
    description:
      "Get targeted ETL engineering assistance for failing jobs, transformation bottlenecks, schema drift, data quality validation, and cloud cost spikes. Best for: Teams needing rapid troubleshooting or specialized data integration support.",
    bullets: [
      "Rapid troubleshooting",
      "Query & job tuning",
      "Immediate-need scope",
      "ETL integration experts",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={4}
        totalParts={5}
      />
    ),
  },
];

export function ETLProcessOptimizationEngagementModels(
  props: EngagementModelsProps
) {
  const [carouselHeight, setCarouselHeight] = useState<number | string>(520);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCarouselHeight(680);
        setIsTouchDevice(true);
      } else if (width < 1024) {
        setCarouselHeight(600);
        setIsTouchDevice(true);
      } else {
        setCarouselHeight(520);
        setIsTouchDevice(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const options = {
    ...settings,
    height: carouselHeight,
    openOnHover: !isTouchDevice,
    ...props,
  };

  return (
    <section className="w-full bg-transparent py-12 lg:py-16 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-8 sm:mb-10 md:mb-12 max-w-4xl">
          {/* Eyebrow Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
            <span
              className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
            >
              FLEXIBLE ETL ENGAGEMENT MODELS
            </span>
          </div>

          {/* Big Heading */}
          <h2
            className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}
          >
            <span>Choose the Right ETL</span> <br />
            <span className="text-[#FF6B2C]">Optimization Engagement Model</span>
          </h2>

          {/* Description */}
          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Every data integration environment has different performance and resource requirements. Whether you need dedicated ETL engineers for ongoing optimization or specialized talent for a defined modernization project, Softree Technology offers flexible engagement models aligned with your goals.
          </p>
        </div>

        {/* Squeeze Carousel with 5 engagement models */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="ETL Process Optimization Engagement Models"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default ETLProcessOptimizationEngagementModels;
