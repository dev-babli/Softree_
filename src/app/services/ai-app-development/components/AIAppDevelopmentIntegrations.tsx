"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Layers,
  Database,
  Plug,
  Cloud,
  type LucideIcon,
} from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import {
  EditorialColumnShowcase,
  type ShowcaseSection,
} from "@/components/ui/editorial-column";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";

interface IntegrationItem {
  id: string;
  indexLabel: string;
  icon: LucideIcon;
  labelTop: string;
  labelBottom: string;
  title: string;
  description: string;
  expandedCategory: string;
  expandedTitle: string;
  expandedParagraphs: string[];
  supportingPoints: string[];
}

const INTEGRATIONS: IntegrationItem[] = [
  {
    id: "microsoft-365-sharepoint-integration",
    indexLabel: "01",
    icon: FileText,
    labelTop: "MICROSOFT 365 &",
    labelBottom: "SHAREPOINT INTEGRATION",
    title: "Microsoft 365 & SharePoint Integration",
    description:
      "Build AI applications that interact with enterprise documents, SharePoint content, and Microsoft 365 workflows to support knowledge access, document intelligence, and business productivity.",
    expandedCategory: "CONTENT & WORKFLOW INTEGRATION",
    expandedTitle: "Microsoft 365 & SharePoint Integration",
    expandedParagraphs: [
      "Build AI applications that interact with enterprise documents, SharePoint content, and Microsoft 365 workflows to support knowledge access, document intelligence, and business productivity.",
      "Softree connects AI interfaces with document libraries and workspace workflows so teams can retrieve relevant context where they already work.",
    ],
    supportingPoints: [
      "SharePoint Content Integration",
      "Microsoft 365 Workflows",
      "Enterprise Document Search",
      "Knowledge-Based AI Applications",
    ],
  },
  {
    id: "dynamics-365-dataverse-integration",
    indexLabel: "02",
    icon: Layers,
    labelTop: "DYNAMICS 365 &",
    labelBottom: "DATAVERSE INTEGRATION",
    title: "Dynamics 365 & Dataverse Integration",
    description:
      "Connect AI capabilities with business applications, customer information, and operational processes to support intelligent enterprise workflows.",
    expandedCategory: "BUSINESS APPLICATION INTEGRATION",
    expandedTitle: "Dynamics 365 & Dataverse Integration",
    expandedParagraphs: [
      "Connect AI capabilities with business applications, customer information, and operational processes to support intelligent enterprise workflows.",
      "Application and workflow integrations are tailored to your Dataverse tables, business rules, and Dynamics 365 modules.",
    ],
    supportingPoints: [
      "Dynamics 365 Integration",
      "Dataverse Connectivity",
      "Customer Data Integration",
      "AI-Enabled Business Processes",
    ],
  },
  {
    id: "enterprise-database-integration",
    indexLabel: "03",
    icon: Database,
    labelTop: "ENTERPRISE DATABASE",
    labelBottom: "INTEGRATION",
    title: "Enterprise Database Integration",
    description:
      "Connect AI applications with structured and unstructured enterprise data sources to support contextual information retrieval and application functionality.",
    expandedCategory: "DATA CONNECTIVITY",
    expandedTitle: "Enterprise Database Integration",
    expandedParagraphs: [
      "Connect AI applications with structured and unstructured enterprise data sources to support contextual information retrieval and application functionality.",
      "We design reliable data access layers that connect AI models and retrieval pipelines to your supported database environments.",
    ],
    supportingPoints: [
      "Microsoft SQL Server",
      "Azure SQL",
      "MongoDB",
      "Supported Enterprise Data Platforms",
    ],
  },
  {
    id: "api-business-application-integration",
    indexLabel: "04",
    icon: Plug,
    labelTop: "API & BUSINESS",
    labelBottom: "APPLICATION INTEGRATION",
    title: "API & Business Application Integration",
    description:
      "Connect AI-powered applications with existing software, third-party services, and enterprise APIs to enable connected business operations.",
    expandedCategory: "APPLICATION & API CONNECTIVITY",
    expandedTitle: "API & Business Application Integration",
    expandedParagraphs: [
      "Connect AI-powered applications with existing software, third-party services, and enterprise APIs to enable connected business operations.",
      "Custom API integrations bridge AI services with existing internal applications and external platforms as your architecture requires.",
    ],
    supportingPoints: [
      "REST API Integration",
      "Enterprise Application Connectivity",
      "Third-Party Service Integration",
      "Business Workflow Integration",
    ],
  },
  {
    id: "cloud-data-platform-integration",
    indexLabel: "05",
    icon: Cloud,
    labelTop: "CLOUD & DATA",
    labelBottom: "PLATFORM INTEGRATION",
    title: "Cloud & Data Platform Integration",
    description:
      "Integrate AI applications with cloud services and enterprise data architectures to support scalable application development and reliable access to business data.",
    expandedCategory: "CLOUD & PLATFORM CONNECTIVITY",
    expandedTitle: "Cloud & Data Platform Integration",
    expandedParagraphs: [
      "Integrate AI applications with cloud services and enterprise data architectures to support scalable application development and reliable access to business data.",
      "We align cloud services, data platforms, and AI infrastructure to support maintainable, scalable deployments.",
    ],
    supportingPoints: [
      "Microsoft Azure Services",
      "Microsoft Fabric",
      "Cloud Data Platforms",
      "Enterprise AI Infrastructure",
    ],
  },
];

export default function AIAppDevelopmentIntegrations() {
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  const showcaseSections: ShowcaseSection[] = INTEGRATIONS.map((item) => {
    const Icon = item.icon;
    return {
      id: item.id,
      indexLabel: item.indexLabel,
      labelTop: item.labelTop,
      labelBottom: item.labelBottom,
      description: item.description,
      expandedCategory: item.expandedCategory,
      expandedTitle: item.expandedTitle,
      expandedParagraphs: item.expandedParagraphs,
      bulletTitle: "Key Capabilities",
      bullets: item.supportingPoints,
      icon: <Icon className="w-5 h-5" />,
    };
  });

  return (
    <section className="relative w-full py-12 lg:py-16 bg-transparent overflow-hidden font-sans">
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-8 sm:mb-10 md:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-4xl">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm mb-4">
              <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
              <span
                className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
              >
                ENTERPRISE CONNECTIVITY
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              Enterprise AI Integration
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Enterprise AI applications need to work with existing business systems, data sources, and operational workflows. Softree helps organizations integrate AI capabilities into their technology environments to support connected, intelligent business applications.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <FlowButton
              href="/contact"
              text="Discuss AI Integration Needs"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive Architectural Showcase */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree AI Engineering"
            sections={showcaseSections}
            stageBackground={
              <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={1} />
            }
            showTopChrome={false}
            showIdleDescriptions={false}
            showPreviewBubble={false}
            showCustomCursor={false}
            theme="dark"
            overviewLabel="All Integrations"
            scrollHintLabel="Next integration"
            aspectClassName="h-[380px] lg:h-[420px]"
            className="rounded-[24px] border border-slate-200/80 shadow-xl"
          />
        </div>

        {/* Mobile Fallback Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {INTEGRATIONS.map((item) => {
            const Icon = item.icon;
            const isMobileOpen = expandedMobileId === item.id;
            return (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#140804] via-[#4c1c02] to-black p-6 text-white shadow-md transition-all"
              >
                <button
                  type="button"
                  onClick={() => setExpandedMobileId(isMobileOpen ? null : item.id)}
                  aria-expanded={isMobileOpen}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-black/40 px-2.5 py-0.5 text-xs font-bold text-white/90">
                      {item.indexLabel}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-[#FF6B2C]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className={`${typography.heading.h4} text-white mb-2`}>
                    {isMobileOpen ? item.expandedTitle : item.title}
                  </h3>
                  {!isMobileOpen && (
                    <span className="inline-block text-xs font-medium text-white/80 mt-1">
                      Tap to expand ↘
                    </span>
                  )}
                </button>

                {isMobileOpen && (
                  <div className="mt-3 space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-bold tracking-wider text-[#FF6B2C] uppercase">
                      {item.expandedCategory}
                    </div>
                    <div className={`space-y-2.5 ${typography.body.sm} text-white/85 leading-relaxed`}>
                      {item.expandedParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                    <div className="rounded-xl border border-white/15 bg-black/40 p-4">
                      <p className={`${typography.caption.meta} font-bold uppercase tracking-wider text-[#FF6B2C] mb-2`}>
                        Key Capabilities
                      </p>
                      <ul className="space-y-2">
                        {item.supportingPoints.map((bullet, idx) => (
                          <li key={idx} className={`flex items-center gap-2 ${typography.body.sm} text-white/90`}>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
