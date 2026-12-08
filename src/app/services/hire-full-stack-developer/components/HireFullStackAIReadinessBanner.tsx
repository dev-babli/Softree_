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
    id: "experienced-full-stack-developers",
    indexLabel: "01",
    icon: Users,
    labelTop: "EXPERIENCED",
    labelBottom: "FULL STACK DEVELOPERS",
    title: "Experienced Full Stack Developers",
    description:
      "Work with offshore developers skilled in React, Next.js, TypeScript, Node.js, Python, and cloud-native architecture.",
    expandedCategory: "DEVELOPER EXPERTISE",
    expandedTitle: "Experienced Offshore Full Stack Developers",
    expandedParagraphs: [
      "Work with skilled full stack developers who understand your product roadmap and ship reliable web applications from UI to database.",
      "Our engineers bring hands-on expertise across React, Next.js, TypeScript, Node.js, Python, PostgreSQL, and modern cloud infrastructure.",
    ],
    coreExpertise: [
      "React, Next.js & TypeScript Frontends",
      "Node.js, Python & .NET Backends",
      "End-to-End Product Engineering",
    ],
    expandedCtaLabel: "Work with Full Stack Developers",
  },
  {
    id: "end-to-end-application-development",
    indexLabel: "02",
    icon: LayoutDashboard,
    labelTop: "END-TO-END",
    labelBottom: "WEB & API DEVELOPMENT",
    title: "End-to-End Web & API Development",
    description:
      "Build responsive web platforms, SaaS dashboards, REST/GraphQL APIs, and microservices with clean, maintainable code.",
    expandedCategory: "APPLICATION ENGINEERING",
    expandedTitle: "End-to-End Web & API Development",
    expandedParagraphs: [
      "Turn complex product requirements into fast, accessible web applications backed by resilient APIs and clean relational or NoSQL schemas.",
      "Build modular component systems, authentication flows, real-time dashboards, and automated test suites ready for rapid iteration.",
    ],
    coreExpertise: [
      "Responsive UI & Design Systems",
      "REST, GraphQL & Microservice APIs",
      "Automated Testing & Code Quality",
    ],
    expandedCtaLabel: "Discuss Your Application",
  },
  {
    id: "seamless-integrations-cloud-modernization",
    indexLabel: "03",
    icon: Database,
    labelTop: "SEAMLESS",
    labelBottom: "CLOUD & API INTEGRATIONS",
    title: "Seamless Cloud & API Integrations",
    description:
      "Connect third-party APIs, payment gateways, CRMs, and legacy backends into unified cloud-native applications.",
    expandedCategory: "CONNECTED ARCHITECTURE",
    expandedTitle: "Cloud, Database & API Integration",
    expandedParagraphs: [
      "Connect, consolidate, and modernize legacy web apps, databases, and third-party SaaS integrations without disrupting active users.",
      "Our developers implement secure OAuth/SSO authentication, AWS or Azure deployments, CI/CD pipelines, and performance tuning.",
    ],
    coreExpertise: [
      "Legacy Web App Modernization",
      "Third-Party API, CRM & Payment Sync",
      "AWS, Azure & CI/CD Deployment",
    ],
    expandedCtaLabel: "Explore Integration Solutions",
  },
  {
    id: "flexible-developer-hiring",
    indexLabel: "04",
    icon: Rocket,
    labelTop: "FLEXIBLE",
    labelBottom: "OFFSHORE DEVELOPER HIRING",
    title: "Flexible Offshore Developer Hiring",
    description:
      "Hire dedicated full stack developers for long-term product roadmaps or engage specialized engineers for targeted releases.",
    expandedCategory: "FLEXIBLE ENGAGEMENT",
    expandedTitle: "Hire Dedicated Full Stack Developers",
    expandedParagraphs: [
      "Choose an offshore hiring model that aligns with your engineering sprint cadence, budget, and internal team structure.",
      "Engage dedicated full stack developers for ongoing product delivery, augment your engineering squad, or bring in specialists for key launches.",
    ],
    coreExpertise: [
      "Dedicated Offshore Full Stack Developers",
      "Sprint-Based Feature & MVP Delivery",
      "Team Augmentation & Ongoing Support",
    ],
    expandedCtaLabel: "Hire Your Full Stack Team",
  },
];

export default function HireFullStackAIReadinessBanner() {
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
        {/* Top Header Section */}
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
                THE RIGHT EXPERTISE FOR YOUR PRODUCT &amp; WEB NEEDS
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              Accelerate Your Product Roadmap with{" "}
              <span className="text-[#FF6B2C]">
                Experienced Full Stack Developers
              </span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Partner with experienced offshore full stack developers to build modern web applications, scalable APIs, and cloud platforms. Softree helps you turn product ideas into reliable, production-ready software with transparent delivery.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <FlowButton
              href="/services/offshore-web-app-development"
              text="Discover Our Web App Services"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive 4-Column Architectural Showcase */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree Full Stack"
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
            aspectClassName="h-[500px] lg:h-[540px]"
            className="rounded-[24px] border border-slate-200/80 shadow-xl"
          />
        </div>

        {/* Mobile Fallback Grid */}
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
