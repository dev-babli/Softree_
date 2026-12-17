"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Network, Users, Gauge, ShieldCheck, type LucideIcon } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { typography } from "@/lib/typography";
import {
  EditorialColumnShowcase,
  type ShowcaseSection,
} from "@/components/ui/editorial-column";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";

interface ChallengeItem {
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
  howSoftreeHelps: string[];
}

const CHALLENGES: ChallengeItem[] = [
  {
    id: "disconnected-healthcare-systems",
    indexLabel: "01",
    icon: Network,
    labelTop: "DISCONNECTED",
    labelBottom: "HEALTHCARE SYSTEMS",
    title: "Disconnected Healthcare Systems",
    description:
      "Healthcare organizations often work with multiple platforms and information systems. Develop web applications that connect relevant systems through supported integrations and APIs.",
    expandedCategory: "SYSTEM CONNECTIVITY",
    expandedTitle: "Disconnected Healthcare Systems",
    expandedParagraphs: [
      "Healthcare organizations often rely on separate scheduling tools, portals, document repositories, and administrative platforms that do not communicate seamlessly.",
      "Softree Technology develops web applications with REST APIs, Microsoft Graph API, and calendar integrations to connect relevant systems and streamline data exchange.",
    ],
    howSoftreeHelps: [
      "REST API & Middleware Integration",
      "Microsoft Graph API & SharePoint Connectivity",
      "Physician Calendar & Scheduling Sync",
    ],
  },
  {
    id: "complex-patient-and-staff-workflows",
    indexLabel: "02",
    icon: Users,
    labelTop: "COMPLEX PATIENT",
    labelBottom: "& STAFF WORKFLOWS",
    title: "Complex Patient & Staff Workflows",
    description:
      "Different users require different application experiences. Design role-specific web interfaces and workflows for patients, doctors, administrative teams and healthcare managers.",
    expandedCategory: "ROLE-BASED EXPERIENCES",
    expandedTitle: "Complex Patient & Staff Workflows",
    expandedParagraphs: [
      "Patients, clinicians, and administrative staff each interact with healthcare web platforms for distinct tasks, from self-service booking to report delivery and coordination.",
      "We design intuitive, role-specific web interfaces with React, Next.js, Material UI, and SharePoint SPFx so every user group has clear, efficient workflows.",
    ],
    howSoftreeHelps: [
      "Role-Specific Dashboards & Portals",
      "Patient Self-Service & Doctor Discovery",
      "Multilingual & Multi-Location Interfaces",
    ],
  },
  {
    id: "data-accessibility-and-performance",
    indexLabel: "03",
    icon: Gauge,
    labelTop: "DATA ACCESSIBILITY",
    labelBottom: "& PERFORMANCE",
    title: "Data Accessibility & Application Performance",
    description:
      "Provide accessible, responsive web experiences that help authorized users interact with relevant healthcare information and operational functionality.",
    expandedCategory: "RESPONSIVE WEB PERFORMANCE",
    expandedTitle: "Data Accessibility & Application Performance",
    expandedParagraphs: [
      "Slow interfaces or inconsistent browser layouts create friction for patients booking appointments and staff managing daily healthcare operations.",
      "Softree builds responsive, fast-loading web applications with structured backend services and automated regression testing to keep critical workflows reliable.",
    ],
    howSoftreeHelps: [
      "Responsive Browser-Based Web Interfaces",
      "Scalable Node.js, Express.js & .NET Core APIs",
      "Automated Testing & API Validation",
    ],
  },
  {
    id: "security-privacy-and-scalability",
    indexLabel: "04",
    icon: ShieldCheck,
    labelTop: "SECURITY, PRIVACY",
    labelBottom: "& SCALABILITY",
    title: "Security, Privacy & Scalability",
    description:
      "Consider authentication, authorization, user permissions, secure data handling and scalable application architecture throughout the development lifecycle.",
    expandedCategory: "ACCESS CONTROL & ARCHITECTURE",
    expandedTitle: "Security, Privacy & Scalability",
    expandedParagraphs: [
      "Healthcare web applications must protect sensitive operational and patient-facing workflows with clear authentication boundaries and permission controls.",
      "We implement Azure Active Directory, JWT authentication, role-based access control, and cloud-hosted architectures designed to scale with your organization.",
    ],
    howSoftreeHelps: [
      "Azure Active Directory & JWT Authentication",
      "Role-Based & Permission-Based Access Control",
      "Scalable Microsoft Azure Cloud Hosting",
    ],
  },
];

export default function HealthcareWebApplicationChallenges() {
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  const showcaseSections: ShowcaseSection[] = CHALLENGES.map((item) => {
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
      bulletTitle: "How Softree Helps",
      bullets: item.howSoftreeHelps,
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
                HEALTHCARE WEB APPLICATION CHALLENGES
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              Addressing the Challenges of{" "}
              <span className="text-[#FF6B2C]">
                Healthcare Web Application Development
              </span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Healthcare web applications must support different user roles, integrate with existing technology environments and provide reliable digital experiences. Organizations need scalable application architectures that address accessibility, operational workflows, system connectivity and appropriate data management practices.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <FlowButton
              href="/contact"
              text="Discuss Your Web Application"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive 4-Column Architectural Showcase */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree Healthcare"
            sections={showcaseSections}
            stageBackground={
              <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={1} />
            }
            showTopChrome={false}
            showIdleDescriptions={false}
            showPreviewBubble={false}
            showCustomCursor={false}
            theme="dark"
            overviewLabel="All Challenges"
            scrollHintLabel="Next challenge"
            aspectClassName="h-[380px] lg:h-[420px]"
            className="rounded-[24px] border border-slate-200/80 shadow-xl"
          />
        </div>

        {/* Mobile Fallback Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {CHALLENGES.map((item) => {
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
                        How Softree Helps
                      </p>
                      <ul className="space-y-2">
                        {item.howSoftreeHelps.map((bullet, idx) => (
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
