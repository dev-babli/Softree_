"use client";

import React from "react";
import { typography } from "@/lib/typography";
import TiltStackCards, { type TiltStackCard } from "@/components/ui/tilt-stack-cards";
import AnimatedGradient from "@/components/ui/animated-gradient";

const GRADIENT_CONFIGS = [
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
    preset: "Lava" as const,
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
    color1: "#0a0a0a",
    color2: "#FF5500",
    color3: "#150800",
    rotation: 45,
    proportion: 40,
    scale: 0.5,
    speed: 35,
    distortion: 6,
    swirl: 70,
    swirlIterations: 8,
    softness: 90,
    offset: 120,
    shape: "Edge" as const,
    shapeSize: 35,
  },
  {
    preset: "Lava" as const,
    speed: 25,
    color1: "#FF8C00",
    color2: "#FF3B00",
    color3: "#050505",
  },
  {
    preset: "custom" as const,
    color1: "#050505",
    color2: "#FF5812",
    color3: "#1a0b04",
    rotation: 20,
    proportion: 45,
    scale: 0.55,
    speed: 32,
    distortion: 4,
    swirl: 58,
    swirlIterations: 6,
    softness: 92,
    offset: -150,
    shape: "Edge" as const,
    shapeSize: 40,
  },
  {
    preset: "custom" as const,
    color1: "#110803",
    color2: "#EA3C12",
    color3: "#050505",
    rotation: -35,
    proportion: 50,
    scale: 0.6,
    speed: 28,
    distortion: 3,
    swirl: 48,
    swirlIterations: 5,
    softness: 85,
    offset: -120,
    shape: "Checks" as const,
    shapeSize: 36,
  },
];

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #050505 0%, #5c1900 48%, #FF4500 80%, #050505 100%)",
  "linear-gradient(135deg, #0c0603 0%, #992200 45%, #FF6B2C 78%, #050505 100%)",
  "linear-gradient(135deg, #050505 0%, #4d1f00 50%, #FF6B00 82%, #1a0b04 100%)",
  "linear-gradient(135deg, #2b1200 0%, #8f3700 45%, #000000 85%)",
  "linear-gradient(135deg, #0a0a0a 0%, #662200 45%, #FF5500 75%, #150800 100%)",
  "linear-gradient(135deg, #050505 0%, #7a2900 48%, #FF8C00 80%, #050505 100%)",
  "linear-gradient(135deg, #050505 0%, #6e2400 48%, #FF5812 80%, #1a0b04 100%)",
  "linear-gradient(135deg, #110803 0%, #8a2500 48%, #EA3C12 78%, #050505 100%)",
];

const MIGRATION_SERVICE_ITEMS = [
  {
    kicker: "01 — BI & Reporting",
    title: "BI and Analytics Migration",
    description:
      "Migrate legacy business intelligence and reporting environments to modern analytics platforms. Improve reporting capabilities, preserve important business logic, and establish a scalable analytics foundation.",
    tags: [
      "Tableau to Power BI",
      "Cognos to Power BI",
      "SSRS to Power BI",
      "SAP BusinessObjects migration",
    ],
    cta: "Explore Migration Services",
    href: "/services/tableau-to-power-bi-migration",
  },
  {
    kicker: "02 — Data Warehousing",
    title: "Data Warehouse Migration",
    description:
      "Modernize traditional enterprise data warehouses by moving legacy warehouse environments to scalable cloud-based data platforms.",
    tags: [
      "Teradata to Databricks",
      "SQL Server Data Warehouse migration",
      "Legacy data warehouse to Microsoft Fabric",
      "Enterprise warehouse modernization",
    ],
    cta: "Explore Migration Services",
    href: "/services/teradata-to-databricks",
  },
  {
    kicker: "03 — Databases",
    title: "Database Migration",
    description:
      "Move databases from legacy or on-premises environments to modern cloud database platforms while considering data integrity, application dependencies, and business continuity.",
    tags: [
      "SQL Server database migration",
      "Oracle database migration",
      "On-premises to cloud database migration",
      "Cross-platform database modernization",
    ],
    cta: "Explore Migration Services",
    href: "/services/sql-server-to-microsoft-fabric-migration",
  },
  {
    kicker: "04 — ETL & Pipelines",
    title: "ETL and Data Pipeline Migration",
    description:
      "Modernize legacy ETL workflows and data integration processes to improve maintainability, orchestration, and data processing efficiency.",
    tags: [
      "IBM DataStage migration",
      "Informatica migration",
      "SSIS & Alteryx migration",
      "Azure Data Factory pipeline migration",
    ],
    cta: "Explore Migration Services",
    href: "/services/azure-data-factory-to-microsoft-fabric-migration",
  },
  {
    kicker: "05 — Cloud Data Platforms",
    title: "Cloud Data Platform Migration",
    description:
      "Move enterprise data environments from traditional infrastructure or existing platforms to modern cloud data ecosystems.",
    tags: [
      "On-premises to Azure data platform",
      "AWS data platform migration",
      "Azure Synapse migration",
      "Enterprise cloud data modernization",
    ],
    cta: "Explore Migration Services",
    href: "/services/azure-synapse-to-microsoft-fabric-migration",
  },
  {
    kicker: "06 — Lakes & Lakehouses",
    title: "Data Lake and Lakehouse Migration",
    description:
      "Modernize legacy data lakes and analytical storage architectures by moving to scalable lakehouse environments that support analytics, engineering, and AI workloads.",
    tags: [
      "Legacy data lake to Microsoft Fabric",
      "Data lake to Databricks",
      "Lakehouse modernization",
      "OneLake and cloud data architecture migration",
    ],
    cta: "Explore Migration Services",
    href: "/services/synapse-to-databricks",
  },
  {
    kicker: "07 — Microsoft Fabric",
    title: "Microsoft Fabric Migration",
    description:
      "Help organizations transition from legacy data and analytics environments to Microsoft Fabric, bringing data engineering, warehousing, integration, and analytics into a unified platform.",
    tags: [
      "Power BI to Microsoft Fabric",
      "SQL Server to Microsoft Fabric",
      "Azure Data Factory to Microsoft Fabric",
      "Alteryx to Microsoft Fabric",
    ],
    cta: "Explore Migration Services",
    href: "/services/power-bi-to-microsoft-fabric-migration",
  },
  {
    kicker: "08 — Databricks",
    title: "Databricks Migration",
    description:
      "Modernize enterprise data engineering and analytics environments using Databricks and its lakehouse architecture.",
    tags: [
      "Teradata to Databricks",
      "Informatica to Databricks",
      "SSIS to Databricks",
      "Legacy data platforms to Databricks",
    ],
    cta: "Explore Migration Services",
    href: "/services/ssis-to-databricks-migration",
  },
];

export const DataMigrationServices = () => {
  const cards: TiltStackCard[] = MIGRATION_SERVICE_ITEMS.map((item, idx) => ({
    title: item.title,
    kicker: item.kicker,
    description: item.description,
    tags: item.tags,
    cta: item.cta,
    href: item.href,
    accent: "#FF6B2C",
    fallbackBackground: FALLBACK_GRADIENTS[idx % FALLBACK_GRADIENTS.length],
    bgComponent: (
      <AnimatedGradient config={GRADIENT_CONFIGS[idx % GRADIENT_CONFIGS.length]} />
    ),
  }));

  return (
    <section id="migration-services" className="relative w-full bg-transparent">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-12 lg:pt-16 pb-0 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            ENTERPRISE DATA MIGRATION SOLUTIONS
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Cloud and Enterprise <br />
          <span className="text-[#FF6B2C]">Data Migration Services</span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Softree Technology helps businesses modernize their data environments through structured migration strategies. From legacy analytics and databases to modern cloud data platforms, our migration services help organizations move, integrate, and optimize their data infrastructure.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackCards
        cards={cards}
        heading="Cloud and Enterprise Data Migration Services"
        hideHeader={true}
        showProgress={false}
        height="clamp(470px, 64vh, 560px)"
        stepHeight="52svh"
        snap={false}
        virtualizeBackgrounds={true}
        useFlowButton={true}
      />
    </section>
  );
};

export default DataMigrationServices;
