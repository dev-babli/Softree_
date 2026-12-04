"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, LayoutDashboard, Database, Rocket, LucideIcon } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import {
  EditorialColumnShowcase,
  type ShowcaseSection,
} from "@/components/ui/editorial-column-showcase";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";

interface FeatureItem {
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
  coreExpertise: string[];
  expandedCtaLabel: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: "experienced-power-apps-developers",
    indexLabel: "01",
    icon: Users,
    labelTop: "EXPERIENCED",
    labelBottom: "POWER APPS DEVELOPERS",
    title: "Experienced Power Apps Developers",
    description:
      "Work with developers skilled in Canvas Apps, Model-Driven Apps, Dataverse, Power Fx, and Microsoft Power Platform.",
    expandedCategory: "DEVELOPER EXPERTISE",
    expandedTitle: "Experienced Power Apps Developers",
    expandedParagraphs: [
      "Work with skilled Microsoft Power Apps developers who understand your business requirements and build applications that simplify everyday operations.",
      "Our developers bring hands-on expertise in Canvas Apps, Model-Driven Apps, Microsoft Dataverse, Power Fx, and the wider Power Platform ecosystem to deliver applications tailored to your workflows.",
    ],
    coreExpertise: [
      "Canvas Apps & Model-Driven Apps",
      "Dataverse & Power Fx Development",
      "Responsive Business Application Development",
    ],
    expandedCtaLabel: "Work with Power Apps Developers",
  },
  {
    id: "custom-application-development",
    indexLabel: "02",
    icon: LayoutDashboard,
    labelTop: "CUSTOM APPLICATION",
    labelBottom: "DEVELOPMENT",
    title: "Custom Application Development",
    description:
      "Build business applications tailored to your workflows, operational processes, data requirements, and user needs.",
    expandedCategory: "APPLICATION DEVELOPMENT",
    expandedTitle: "Custom Power Apps Development",
    expandedParagraphs: [
      "Turn your business requirements into custom applications that improve productivity, simplify processes, and support better decision-making.",
      "Build applications with intuitive interfaces, customized forms, business logic, and role-based experiences designed around your operational needs.",
    ],
    coreExpertise: [
      "Custom Canvas & Model-Driven Applications",
      "Business Forms & Application Interfaces",
      "Role-Based Access & Business Logic",
    ],
    expandedCtaLabel: "Discuss Your Application Requirements",
  },
  {
    id: "seamless-data-integration",
    indexLabel: "03",
    icon: Database,
    labelTop: "SEAMLESS DATA",
    labelBottom: "INTEGRATION",
    title: "Seamless Data Integration",
    description:
      "Connect Power Apps with SharePoint, Microsoft 365, Dynamics 365, SQL Server, Dataverse, and external APIs.",
    expandedCategory: "CONNECTED BUSINESS SYSTEMS",
    expandedTitle: "Power Apps Integration & Connectivity",
    expandedParagraphs: [
      "Connect your Power Apps solutions with existing business systems and data sources to create a more connected application environment.",
      "Our developers integrate Power Apps with Microsoft Dataverse, SharePoint, Microsoft 365, SQL Server, Dynamics 365, REST APIs, and external platforms.",
    ],
    coreExpertise: [
      "Microsoft Dataverse & SharePoint Integration",
      "SQL Server & REST API Connectivity",
      "Power Automate Workflow Integration",
    ],
    expandedCtaLabel: "Explore Integration Solutions",
  },
  {
    id: "flexible-developer-hiring",
    indexLabel: "04",
    icon: Rocket,
    labelTop: "FLEXIBLE",
    labelBottom: "DEVELOPER HIRING",
    title: "Flexible Developer Hiring",
    description:
      "Hire dedicated Power Apps developers for ongoing projects or engage skilled resources for specific development and integration needs.",
    expandedCategory: "FLEXIBLE ENGAGEMENT",
    expandedTitle: "Hire Dedicated Power Apps Developers",
    expandedParagraphs: [
      "Choose a hiring model that aligns with your project scope, development requirements, and team structure.",
      "Engage dedicated Power Apps developers, extend your existing development team, or get specialized resources for specific application development projects.",
    ],
    coreExpertise: [
      "Dedicated Power Apps Developers",
      "Project-Based Development Support",
      "Team Augmentation & Ongoing Assistance",
    ],
    expandedCtaLabel: "Hire Your Power Apps Team",
  },
];

export default function HirePowerAppsAIReadinessBanner() {
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  const showcaseSections: ShowcaseSection[] = FEATURES.map((item) => {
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
      bulletTitle: "Core Expertise",
      bullets: item.coreExpertise,
      expandedCtaLabel: item.expandedCtaLabel,
      expandedCtaHref: "/contact",
      icon: <Icon className="w-5 h-5" />,
    };
  });

  return (
    <section className="relative w-full py-12 sm:py-16 md:py-20 bg-white overflow-hidden font-sans">
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Top Header Section (Eyebrow, Heading, Description, CTA placed above the cards) */}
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
                THE RIGHT EXPERTISE FOR YOUR BUSINESS APPLICATION NEEDS
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              Build Smarter Business Applications with{" "}
              <span className="text-[#FF6B2C]">Experienced Power Apps Developers</span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Partner with experienced Power Apps developers to build custom business applications, streamline workflows, and improve operational efficiency. Softree helps you turn business requirements into scalable Power Platform solutions tailored to your organizational needs.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <FlowButton
              href="/services/offshore-power-platform-development"
              text="Discover Our Power Apps Services"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive 4-Column Architectural Showcase with WavyBrandBackground Gradient */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree Power Apps"
            sections={showcaseSections}
            stageBackground={
              <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={1} />
            }
            showTopChrome={false}
            showIdleDescriptions={false}
            showPreviewBubble={false}
            showCustomCursor={false}
            theme="dark"
            overviewLabel="All Capabilities"
            scrollHintLabel="Next capability"
            aspectClassName="h-[520px] lg:h-[560px]"
            className="rounded-[24px] border border-slate-200/80 shadow-xl"
          />
        </div>

        {/* Mobile Fallback Grid with Wavy Gradient Styling */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {FEATURES.map((item) => {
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
                    <div className="space-y-2.5 text-sm text-white/85 leading-relaxed">
                      {item.expandedParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                    <div className="rounded-xl border border-white/15 bg-black/40 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B2C] mb-2">
                        Core Expertise
                      </p>
                      <ul className="space-y-2">
                        {item.coreExpertise.map((bullet, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-white/90">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <FlowButton
                      href="/contact"
                      text={item.expandedCtaLabel}
                      variant="orange-filled"
                      className="px-6 py-2.5 text-xs"
                    />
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
