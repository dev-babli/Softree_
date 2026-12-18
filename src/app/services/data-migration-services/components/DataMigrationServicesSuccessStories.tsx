"use client";

import React, { useEffect, useRef, useState } from "react";
import { Gallery4, Gallery4Props, GalleryItem } from "@/components/blocks/gallery4";
import { FlowButton } from "@/components/ui/flow-button";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { typography } from "@/lib/typography";

export interface CaseStudyHighlight {
  value: string;
  label: string;
}

export interface SanityMigrationCaseStudy {
  slug: string;
  title: string;
  excerpt?: string | null;
  imageUrl?: string | null;
  imageAlt?: string | null;
  highlights?: CaseStudyHighlight[];
}

const CARD_GRADIENTS = [
  {
    preset: "custom" as const,
    color1: "#050505",
    color2: "#FF4500",
    color3: "#050505",
    rotation: 0,
    proportion: 33,
    scale: 0.48,
    speed: 39,
    distortion: 4,
    swirl: 65,
    swirlIterations: 5,
    softness: 100,
    offset: -235,
    shape: "Edge" as const,
    shapeSize: 48,
  },
  {
    preset: "custom" as const,
    color1: "#050505",
    color2: "#FF6B00",
    color3: "#1a0b04",
    rotation: -50,
    proportion: 1,
    scale: 0.01,
    speed: 30,
    distortion: 0,
    swirl: 50,
    swirlIterations: 16,
    softness: 47,
    offset: -299,
    shape: "Checks" as const,
    shapeSize: 45,
  },
  {
    preset: "custom" as const,
    color1: "#FF7300",
    color2: "#000000",
    color3: "#000000",
    rotation: 0,
    proportion: 63,
    scale: 0.75,
    speed: 30,
    distortion: 5,
    swirl: 61,
    swirlIterations: 5,
    softness: 100,
    offset: -168,
    shape: "Checks" as const,
    shapeSize: 28,
  },
  {
    preset: "custom" as const,
    color1: "#111111",
    color2: "#EA3C12",
    color3: "#0a0f1d",
    rotation: 45,
    proportion: 50,
    scale: 0.5,
    speed: 25,
    distortion: 3,
    swirl: 40,
    swirlIterations: 4,
    softness: 80,
    offset: -100,
    shape: "Checks" as const,
    shapeSize: 35,
  },
  {
    preset: "custom" as const,
    color1: "#050505",
    color2: "#FF5812",
    color3: "#140804",
    rotation: -25,
    proportion: 42,
    scale: 0.55,
    speed: 34,
    distortion: 4,
    swirl: 55,
    swirlIterations: 6,
    softness: 90,
    offset: -180,
    shape: "Edge" as const,
    shapeSize: 42,
  },
  {
    preset: "Lava" as const,
  },
];

const CASE_STUDY_HIGHLIGHTS: Record<string, CaseStudyHighlight[]> = {
  "sql-server-to-microsoft-fabric-data-warehouse-migration": [
    { value: "Fabric DW", label: "SQL Server Warehouse Modernization" },
    { value: "Validated", label: "Data Quality & Reporting Continuity" },
  ],
  "azure-synapse-to-microsoft-fabric-migration": [
    { value: "OneLake", label: "Synapse & Spark Workload Migration" },
    { value: "Unified", label: "Pipelines & Power BI Dependencies" },
  ],
  "enterprise-lakehouse-power-bi-modernization": [
    { value: "Lakehouse", label: "Azure Data Platform Modernization" },
    { value: "Governed", label: "Unified Analytics & Power BI" },
  ],
  "tableau-to-power-bi-migration": [
    { value: "Power BI", label: "BI & Reporting Modernization" },
    { value: "Verified", label: "Business Logic & Governance" },
  ],
  "tableau-server-to-tableau-cloud-migration": [
    { value: "Cloud BI", label: "Tableau Server to Cloud Migration" },
    { value: "Validated", label: "Connectivity & Governance" },
  ],
  "azure-data-platform-migration-microsoft-fabric": [
    { value: "Fabric", label: "OneLake & Medallion Architecture" },
    { value: "Scalable", label: "Enterprise Analytics Foundation" },
  ],
};

const DEFAULT_MIGRATION_CASE_STUDIES: SanityMigrationCaseStudy[] = [
  {
    slug: "sql-server-to-microsoft-fabric-data-warehouse-migration",
    title: "SQL Server to Microsoft Fabric Data Warehouse Migration",
    excerpt:
      "Modernizing an enterprise SQL Server data warehouse with Microsoft Fabric while maintaining data quality, performance, security, and reporting continuity.",
    highlights: CASE_STUDY_HIGHLIGHTS["sql-server-to-microsoft-fabric-data-warehouse-migration"],
  },
  {
    slug: "azure-synapse-to-microsoft-fabric-migration",
    title: "Azure Synapse to Microsoft Fabric Migration",
    excerpt:
      "Softree modernized an Azure Synapse environment by migrating data workloads, pipelines, Spark notebooks, OneLake, and Power BI dependencies to Microsoft Fabric.",
    highlights: CASE_STUDY_HIGHLIGHTS["azure-synapse-to-microsoft-fabric-migration"],
  },
  {
    slug: "enterprise-lakehouse-power-bi-modernization",
    title: "Enterprise Lakehouse Power BI Migration Modernization Services",
    excerpt:
      "A U.S. retail and e-commerce company modernized its Azure data platform with Microsoft Fabric, unifying analytics workloads and improving data governance.",
    highlights: CASE_STUDY_HIGHLIGHTS["enterprise-lakehouse-power-bi-modernization"],
  },
  {
    slug: "tableau-to-power-bi-migration",
    title: "Tableau to Power BI Migration for Enterprise Analytics Modernization",
    excerpt:
      "An enterprise organization planned its Tableau-to-Power BI migration to standardize reporting, validate business calculations, and strengthen analytics governance.",
    highlights: CASE_STUDY_HIGHLIGHTS["tableau-to-power-bi-migration"],
  },
  {
    slug: "tableau-server-to-tableau-cloud-migration",
    title: "Tableau Server to Tableau Cloud Migration",
    excerpt:
      "An enterprise organization modernized its Tableau environment by migrating from Tableau Server to Tableau Cloud with improved governance, connectivity, and validation.",
    highlights: CASE_STUDY_HIGHLIGHTS["tableau-server-to-tableau-cloud-migration"],
  },
  {
    slug: "azure-data-platform-migration-microsoft-fabric",
    title: "Azure Data Platform Migration to Microsoft Fabric",
    excerpt:
      "Modernize Azure data platforms with Microsoft Fabric, OneLake, and Power BI to create a unified, governed, and scalable analytics foundation.",
    highlights: CASE_STUDY_HIGHLIGHTS["azure-data-platform-migration-microsoft-fabric"],
  },
];

function LazyAnimatedGradient({
  config,
}: {
  config: (typeof CARD_GRADIENTS)[number];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  const fallbackBg =
    "color1" in config
      ? `linear-gradient(135deg, ${config.color1} 0%, ${config.color2} 55%, ${config.color3} 100%)`
      : "linear-gradient(135deg, #050505 0%, #992200 55%, #050505 100%)";

  return (
    <div
      ref={ref}
      className="w-full h-full"
      style={{
        background: fallbackBg,
      }}
    >
      {visible ? <AnimatedGradient config={config} /> : null}
    </div>
  );
}

interface DataMigrationServicesSuccessStoriesProps {
  caseStudies?: SanityMigrationCaseStudy[];
}

export function DataMigrationServicesSuccessStories({
  caseStudies,
}: DataMigrationServicesSuccessStoriesProps) {
  const studies =
    caseStudies && caseStudies.length > 0
      ? caseStudies
      : DEFAULT_MIGRATION_CASE_STUDIES;

  const items: GalleryItem[] = studies.map((study, idx) => {
    const highlights =
      study.highlights && study.highlights.length > 0
        ? study.highlights
        : CASE_STUDY_HIGHLIGHTS[study.slug] || [];

    return {
      id: study.slug,
      title: <span className="line-clamp-2 min-h-[2.5em] block">{study.title}</span>,
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            {study.excerpt || ""}
          </p>
          {highlights.length > 0 && (
            <div className="flex flex-col gap-2.5">
              {highlights.map((result, rIdx) => (
                <div key={rIdx} className="flex items-center gap-2.5 text-xs">
                  <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[92px]">
                    {result.value}
                  </span>
                  <span className={`text-white/80 ${typography.caption.meta} uppercase tracking-wider`}>
                    {result.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ),
      href: `/case-studies/${study.slug}`,
      bgComponent: (
        <LazyAnimatedGradient config={CARD_GRADIENTS[idx % CARD_GRADIENTS.length]} />
      ),
      ctaText: "Explore Case Study",
    };
  });

  const galleryProps: Gallery4Props = {
    title: (
      <div className="flex flex-col items-start">
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-200 bg-orange-50 ${typography.caption.default} text-[#FF6B00] uppercase mb-4 w-fit`}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></div>
          MIGRATION CASE STUDIES
        </div>
        <span className={`${typography.heading.h2} text-slate-900 leading-tight text-left`}>
          Data Migration and Modernization <br />
          <span className="text-orange-600">Success Stories</span>
        </span>
      </div>
    ) as unknown as string,
    description:
      "Explore how Softree Technology helps organizations modernize data platforms, improve integration, and build scalable analytics environments.",
    items,
  };

  return (
    <div className="relative bg-white flex flex-col items-center py-0">
      <div className="w-full">
        <Gallery4
          {...galleryProps}
          action={
            <FlowButton
              href="/case-studies/data-analytics"
              text="Explore Data & Analytics Case Studies"
              variant="orange-filled"
              className="py-3 px-6 text-xs sm:text-sm font-bold shadow-md"
            />
          }
        />
      </div>
    </div>
  );
}

export default DataMigrationServicesSuccessStories;
