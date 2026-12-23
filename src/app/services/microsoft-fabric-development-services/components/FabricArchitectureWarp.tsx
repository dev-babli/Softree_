"use client";

import * as React from "react";
import ScrollExpandGallery, {
  type ScrollExpandSlide,
} from "@/components/ui/scroll-expand-gallery";

const FABRIC_ARCHITECTURE_SLIDES: ScrollExpandSlide[] = [
  {
    badge: "01 — DATA SOURCES",
    title: "Enterprise &\nCloud Sources",
    subtitle:
      "Connect operational ERP, CRM, databases, and cloud APIs seamlessly without disrupting live production workloads.",
    items: ["Dataverse", "Dynamics 365", "SharePoint", "SQL Server", "Azure", "APIs"],
    panelTitle: "Source Connectivity Layer",
    highlights: [
      {
        label: "Zero-Copy Virtualization",
        detail: "Bridge Azure, AWS, GCP, and Dataverse via OneLake Shortcuts without duplicating data.",
      },
      {
        label: "Enterprise App Connectors",
        detail: "Native ingestion from Dynamics 365, SharePoint, SAP, Salesforce, and REST APIs.",
      },
      {
        label: "Legacy SQL & On-Prem Gateways",
        detail: "Secure encrypted synchronization from on-premises SQL Server and ERP systems.",
      },
    ],
    stats: [
      { value: "150+", label: "Native Connectors" },
      { value: "Zero", label: "Source Disruption" },
    ],
    bg: "radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.14), transparent 52%), linear-gradient(135deg, #ff461e 0%, #d93510 52%, #8d1904 100%)",
    titleColor: "#FFFFFF",
    alt: "Enterprise and cloud data sources feeding into Microsoft Fabric",
  },
  {
    badge: "02 — INGESTION & INTEGRATION",
    title: "Automated\nData Pipelines",
    subtitle:
      "Orchestrate scalable batch and incremental ingestion using Data Factory pipelines, Dataflows Gen2, and event streams.",
    items: ["Data Factory", "Dataflows Gen2", "Data Pipelines", "Event Streams"],
    panelTitle: "Orchestration & ETL Layer",
    highlights: [
      {
        label: "Fabric Data Factory Pipelines",
        detail: "Parameter-driven orchestrations with automated retries, lineage tracking, and alerts.",
      },
      {
        label: "Incremental CDC Ingestion",
        detail: "Capture only changed records to slash pipeline runtime and compute consumption.",
      },
      {
        label: "Streaming Event Ingestion",
        detail: "Process telemetry, IoT feeds, and business events with millisecond latency.",
      },
    ],
    stats: [
      { value: "Batch + Live", label: "Hybrid Pipelines" },
      { value: "Automated", label: "Schema Validation" },
    ],
    bg: "radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.14), transparent 52%), linear-gradient(135deg, #ff461e 0%, #d93510 52%, #8d1904 100%)",
    titleColor: "#FFFFFF",
    alt: "Automated Microsoft Fabric ingestion and ETL pipeline orchestration",
  },
  {
    badge: "03 — MICROSOFT FABRIC",
    title: "Unified OneLake\nCore",
    subtitle:
      "Centralize Lakehouse, Warehouse, Real-Time Intelligence, and Data Science on top of one governed Delta Parquet estate.",
    items: [
      "OneLake",
      "Lakehouse",
      "Data Warehouse",
      "Real-Time Intelligence",
      "Data Science",
    ],
    panelTitle: "Medallion & Lakehouse Engine",
    highlights: [
      {
        label: "Single Open Delta Parquet Lake",
        detail: "Every workload reads the same curated OneLake tables with zero ETL sprawl.",
      },
      {
        label: "Bronze · Silver · Gold Layers",
        detail: "Structured cleansing, deduplication, and enterprise business modeling at scale.",
      },
      {
        label: "Purview Governance & RBAC",
        detail: "End-to-end lineage, sensitivity labels, and workspace access policies built in.",
      },
    ],
    stats: [
      { value: "1 Copy", label: "Across Workloads" },
      { value: "Purview", label: "Governed Lineage" },
    ],
    bg: "radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.14), transparent 52%), linear-gradient(135deg, #ff461e 0%, #d93510 52%, #8d1904 100%)",
    titleColor: "#FFFFFF",
    alt: "Microsoft Fabric unified OneLake lakehouse and data warehouse core",
  },
  {
    badge: "04 — ANALYTICS & INTELLIGENCE",
    title: "DirectLake BI\n& AI Impact",
    subtitle:
      "Power sub-second Power BI dashboards, reusable semantic models, and Copilot-ready enterprise intelligence.",
    items: ["Power BI DirectLake", "Semantic Models", "AI & Machine Learning"],
    panelTitle: "Decision & AI Delivery Layer",
    highlights: [
      {
        label: "DirectLake Power BI Speed",
        detail: "Instant BI performance querying OneLake directly without slow import refreshes.",
      },
      {
        label: "Row & Column-Level Security",
        detail: "Role-scoped executive KPIs enforced consistently across every report and workspace.",
      },
      {
        label: "Copilot & Predictive ML Ready",
        detail: "Curated feature stores enabling trustworthy AI assistants and forecasting models.",
      },
    ],
    stats: [
      { value: "Sub-Sec", label: "DirectLake Queries" },
      { value: "AI-Ready", label: "Copilot & ML Estate" },
    ],
    bg: "radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.14), transparent 52%), linear-gradient(135deg, #ff461e 0%, #d93510 52%, #8d1904 100%)",
    titleColor: "#FFFFFF",
    alt: "Power BI DirectLake analytics and enterprise AI intelligence",
  },
];

export default function FabricArchitectureWarp() {
  return (
    <section
      aria-label="Microsoft Fabric architecture flow"
      className="w-full bg-white py-7 lg:py-9"
    >
      {/* Header */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50 border border-orange-500/20 text-[#FF5812] typo-caption mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5812]" />
          MICROSOFT FABRIC ARCHITECTURE
        </div>

        <h2 className="typo-heading-2 text-slate-900 mb-3 max-w-3xl mx-auto">
          How We Build Your{" "}
          <span className="text-[#FF6B2C]">Microsoft Fabric Data Platform</span>
        </h2>

        <p className="typo-description text-slate-600 max-w-3xl mx-auto">
          See how Softree connects enterprise systems, integrates data, and builds a unified Microsoft Fabric platform for analytics and AI.
        </p>
      </div>

      {/* Scroll-Expand Architecture Gallery with Compact Framed Height & 3-Band Layout */}
      <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-4 md:px-6">
        <ScrollExpandGallery
          slides={FABRIC_ARCHITECTURE_SLIDES}
          mode="scroll"
          startSize={0}
          cardRadius={24}
          zoom={0}
          scrollPerSlide={72}
          hold={22}
          smoothing={78}
          darken={0}
          padding={6}
          topOffset={6}
          frameHeight="min(590px, calc(100svh - 104px))"
          stickyTop={92}
          radius={24}
          titleSize={54}
          phoneTitle={54}
          titleColor="#FFFFFF"
          titleWeight={700}
          letterSpacing="-0.03em"
          background="#ffffff"
          showProgress={false}
        />
      </div>
    </section>
  );
}
