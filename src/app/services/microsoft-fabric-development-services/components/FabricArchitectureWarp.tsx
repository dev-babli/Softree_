"use client";

import * as React from "react";
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";

const FABRIC_ARCHITECTURE_CARDS: WarpCard[] = [
  {
    title: "01 — DATA\nSOURCES",
    value: "01",
    footer: "Enterprise & Cloud Sources",
    detail: "none",
    items: ["Dataverse", "Dynamics 365", "SharePoint", "SQL Server", "Azure", "APIs"],
    numeral: ["#fed7aa", "#ffffff"],
    accent: "#FF6B2C",
    glow: "#FF5812",
    mesh: [
      "#1c1917", "#292524", "#1c1917", "#292524", "#1c1917", "#0a0a1a",
      "#292524", "#44403c", "#3a2114", "#2e1a10", "#1c1917", "#0a0a1a",
      "#431407", "#7c2d12", "#9a3412", "#57534e", "#292524", "#111827",
      "#7c2d12", "#c2410c", "#ea580c", "#9a3412", "#431407", "#1c1917",
      "#431407", "#9a3412", "#c2410c", "#7c2d12", "#292524", "#0a0a1a",
      "#1c1917", "#431407", "#7c2d12", "#44403c", "#1c1917", "#09090b",
      "#09090b", "#1c1917", "#292524", "#1c1917", "#0a0a1a", "#09090b",
    ],
  },
  {
    title: "02 — INGESTION\n& INTEGRATION",
    value: "02",
    footer: "Automated Ingestion & ETL",
    detail: "none",
    items: ["Data Factory", "Data Pipelines", "Data Connectors"],
    numeral: ["#fdba74", "#ffffff"],
    accent: "#FF6B2C",
    glow: "#FF6B2C",
    mesh: [
      "#0f172a", "#1e293b", "#1e1b4b", "#0f172a", "#1c1917", "#09090b",
      "#1e293b", "#334155", "#431407", "#292524", "#1e293b", "#0f172a",
      "#431407", "#9a3412", "#c2410c", "#334155", "#1e293b", "#0f172a",
      "#7c2d12", "#ea580c", "#ff5812", "#7c2d12", "#334155", "#1e293b",
      "#431407", "#9a3412", "#c2410c", "#475569", "#1e293b", "#0f172a",
      "#1e293b", "#431407", "#7c2d12", "#334155", "#0f172a", "#09090b",
      "#09090b", "#0f172a", "#1e293b", "#0f172a", "#09090b", "#09090b",
    ],
  },
  {
    title: "03 — MICROSOFT\nFABRIC",
    value: "03",
    footer: "Unified Data & AI Platform",
    detail: "none",
    items: [
      "Lakehouse",
      "Data Warehouse",
      "Real-Time Intelligence",
      "Data Science",
      "OneLake",
    ],
    numeral: ["#fff7ed", "#ffedd5"],
    accent: "#ffffff",
    glow: "#FF5812",
    mesh: [
      "#7c2d12", "#9a3412", "#c2410c", "#ea580c", "#c94716", "#9a3412",
      "#9a3412", "#c2410c", "#ea580c", "#ff5812", "#ea580c", "#c2410c",
      "#c94716", "#ea580c", "#ff5812", "#ff6b2c", "#ff5812", "#ea580c",
      "#ea580c", "#ff5812", "#ff6b2c", "#fb923c", "#ff6b2c", "#c94716",
      "#c2410c", "#ea580c", "#ff5812", "#ff6b2c", "#ea580c", "#9a3412",
      "#9a3412", "#c2410c", "#ea580c", "#c94716", "#9a3412", "#7c2d12",
      "#431407", "#7c2d12", "#9a3412", "#7c2d12", "#431407", "#431407",
    ],
  },
  {
    title: "04 — ANALYTICS\n& INTELLIGENCE",
    value: "04",
    footer: "Actionable Insights & AI",
    detail: "none",
    items: ["Power BI", "AI & Machine Learning"],
    numeral: ["#ffffff", "#fb923c"],
    accent: "#FF5812",
    glow: "#FF6B2C",
    mesh: [
      "#0a0a1a", "#111827", "#1f2937", "#111827", "#0a0a1a", "#09090b",
      "#111827", "#374151", "#431407", "#1f2937", "#111827", "#0a0a1a",
      "#431407", "#9a3412", "#c94716", "#7c2d12", "#1f2937", "#111827",
      "#7c2d12", "#ea580c", "#ff5812", "#c94716", "#431407", "#111827",
      "#431407", "#9a3412", "#c2410c", "#7c2d12", "#1f2937", "#0a0a1a",
      "#111827", "#431407", "#7c2d12", "#374151", "#111827", "#09090b",
      "#09090b", "#0a0a1a", "#111827", "#0a0a1a", "#09090b", "#09090b",
    ],
  },
];

export default function FabricArchitectureWarp() {
  return (
    <section className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-12 lg:py-16 bg-white">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50 border border-orange-500/20 text-[#FF5812] typo-caption mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5812] animate-pulse" />
          MICROSOFT FABRIC ARCHITECTURE
        </div>

        <h2 className="typo-heading-2 text-slate-900 mb-3">
          How We Build Your{" "}
          <span className="text-[#FF6B2C]">Microsoft Fabric Data Platform</span>
        </h2>

        <p className="typo-description text-slate-600">
          See how Softree connects enterprise systems, integrates data, and builds a unified Microsoft Fabric platform for analytics and AI.
        </p>
      </div>

      {/* 3D Warp Carousel */}
      <div className="rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] overflow-hidden">
        <div className="h-[440px] sm:h-[480px] md:h-[520px] w-full">
          <WarpCarousel
            cards={FABRIC_ARCHITECTURE_CARDS}
            defaultIndex={2}
            step={1}
            interval={4.5}
            background="#ffffff"
            ariaLabel="Microsoft Fabric architecture flow"
          />
        </div>
      </div>
    </section>
  );
}
