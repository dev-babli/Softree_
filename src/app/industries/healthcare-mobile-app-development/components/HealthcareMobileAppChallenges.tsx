"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, Network, Workflow, ShieldCheck, type LucideIcon } from "lucide-react";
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
    id: "patient-accessibility-engagement",
    indexLabel: "01",
    icon: Users,
    labelTop: "PATIENT ACCESSIBILITY",
    labelBottom: "& ENGAGEMENT",
    title: "Patient Accessibility & Engagement",
    description:
      "Design mobile experiences that make healthcare information, appointment management and communication easier to access and navigate.",
    expandedCategory: "PATIENT-CENTERED MOBILE UX",
    expandedTitle: "Patient Accessibility & Engagement",
    expandedParagraphs: [
      "Patients expect intuitive, responsive mobile experiences when booking appointments, reviewing visit details, or communicating with care teams.",
      "Softree Technology designs user-friendly mobile interfaces using React Native and Flutter that simplify navigation, notifications, and self-service workflows across iOS and Android devices.",
    ],
    howSoftreeHelps: [
      "Intuitive Appointment & Notification Experiences",
      "Cross-Platform Mobile UI (Flutter & React Native)",
      "Accessible Patient Self-Service Workflows",
    ],
  },
  {
    id: "disconnected-healthcare-systems",
    indexLabel: "02",
    icon: Network,
    labelTop: "DISCONNECTED",
    labelBottom: "HEALTHCARE SYSTEMS",
    title: "Disconnected Healthcare Systems",
    description:
      "Connect mobile applications with relevant healthcare platforms and business systems through supported integration methods and APIs.",
    expandedCategory: "API & SYSTEM INTEGRATION",
    expandedTitle: "Disconnected Healthcare Systems",
    expandedParagraphs: [
      "Standalone mobile apps create data silos when they cannot exchange scheduling, operational, or administrative updates with existing enterprise systems.",
      "We build secure REST APIs, backend services with .NET Core and Node.js, and Microsoft Azure integration layers to connect mobile apps with approved business platforms.",
    ],
    howSoftreeHelps: [
      "REST API & Middleware Development (.NET Core, Node.js)",
      "Approved Enterprise Platform Integrations",
      "Reliable Cloud Data Sync on Microsoft Azure",
    ],
  },
  {
    id: "complex-healthcare-workflows",
    indexLabel: "03",
    icon: Workflow,
    labelTop: "COMPLEX HEALTHCARE",
    labelBottom: "WORKFLOWS",
    title: "Complex Healthcare Workflows",
    description:
      "Simplify appointment coordination, patient communication, administrative requests and other repetitive operational activities through custom mobile application functionality.",
    expandedCategory: "OPERATIONAL WORKFLOW MOBILITY",
    expandedTitle: "Complex Healthcare Workflows",
    expandedParagraphs: [
      "Manual coordination across patient requests, appointment updates, and internal staff tasks slows down day-to-day healthcare operations.",
      "Softree develops custom healthcare mobile applications tailored to specific user roles, streamlining scheduling, task routing, and operational communication.",
    ],
    howSoftreeHelps: [
      "Role-Based Clinician & Staff Mobile Workflows",
      "Automated Notifications & Request Routing",
      "Custom Healthcare Application Engineering",
    ],
  },
  {
    id: "data-privacy-application-security",
    indexLabel: "04",
    icon: ShieldCheck,
    labelTop: "DATA PRIVACY",
    labelBottom: "& APP SECURITY",
    title: "Data Privacy & Application Security",
    description:
      "Consider identity management, access permissions, secure data transmission and appropriate data-handling practices throughout the application development lifecycle.",
    expandedCategory: "APPLICATION SECURITY & ACCESS",
    expandedTitle: "Data Privacy & Application Security",
    expandedParagraphs: [
      "Healthcare mobile applications handle sensitive operational and user interactions that require disciplined authentication, authorization, and transport security.",
      "We incorporate OAuth 2.0, Microsoft Entra ID, role-based access controls, and encrypted API communication into our mobile and backend architecture.",
    ],
    howSoftreeHelps: [
      "OAuth 2.0 & Microsoft Entra ID Authentication",
      "Role-Based Access Control & Permissions",
      "Encrypted API Communication & Secure Storage Practices",
    ],
  },
];

export default function HealthcareMobileAppChallenges() {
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
    <section className="relative w-full py-12 md:py-16 bg-transparent overflow-hidden font-sans">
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
                HEALTHCARE MOBILE APPLICATION CHALLENGES
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
              Addressing the Challenges of <br />
              <span className="text-[#FF6B2C]">Healthcare Mobile App Development</span>
            </h2>

            {/* Description Paragraph */}
            <p className={`${typography.description.default} text-slate-600 max-w-3xl`}>
              Healthcare mobile applications must support different user needs, connect with existing systems and provide practical digital experiences for patients and healthcare professionals. Understanding these challenges helps organizations build applications that align with operational requirements and user expectations.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0">
            <FlowButton
              href="/contact"
              text="Discuss Your Healthcare App Project"
              variant="orange-filled"
            />
          </div>
        </motion.div>

        {/* Desktop & Tablet: Interactive 4-Column Architectural Showcase */}
        <div className="hidden md:block w-full">
          <EditorialColumnShowcase
            brandName="Softree Mobile"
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
                    <span className={`inline-flex items-center rounded-full border border-white/25 bg-black/40 px-2.5 py-0.5 ${typography.caption.meta} font-bold text-white/90`}>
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
                    <span className={`inline-block ${typography.caption.meta} font-medium text-white/80 mt-1`}>
                      Tap to expand ↘
                    </span>
                  )}
                </button>

                {isMobileOpen && (
                  <div className="mt-3 space-y-4">
                    <div className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 ${typography.caption.meta} font-bold tracking-wider text-[#FF6B2C] uppercase`}>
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
