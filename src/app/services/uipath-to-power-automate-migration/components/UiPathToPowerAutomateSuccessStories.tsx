"use client";

import React from "react";
import { Gallery4, Gallery4Props } from "@/components/blocks/gallery4";
import { FlowButton } from "@/components/ui/flow-button";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { typography } from "@/lib/typography";

export const caseStudiesData = [
  {
    id: "barcode-scanner-app-audio-equipment-management",
    title: "Barcode Scanner App for Audio Equipment Management",
    description:
      "Built a mobile barcode scanning solution to streamline audio equipment transfers and provide real-time inventory traceability for the 2026 Winter Olympics.",
    href: "/case-studies/barcode-scanner-app-audio-equipment-management",
    category: "mobile",
    industry: "Manufacturing",
    useCase: "Inventory Management, Asset Tracking, Barcode Scanning, Warehouse Operations",
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/74159fd485051e1956029cfd79bbb0507f25a848-1536x1024.png",
    technologies: [
      "Power Apps",
      "Power Automate",
      "Dataverse",
      "Dynamics 365 Finance & Operations (D365 F&O)",
      "HTTP Connectors",
      "Barcode Scanner Integration",
      "Microsoft Power Apps Canvas",
      "Barcode Scanner Control",
      "Microsoft Entra ID",
      "Microsoft 365",
      "Azure Active Directory",
    ],
    keyResults: [
      { value: "Real-Time", label: "Inventory Traceability" },
      { value: "Power Apps", label: "& Power Automate" },
    ],
  },
  {
    id: "configurable-report-automation-platform",
    title: "Configurable Report Generation & Automation Platform",
    description:
      "Streamline professional report creation with configurable templates, automated workflows, AI-assisted content generation, human review, and Word document automation.",
    href: "/case-studies/configurable-report-automation-platform",
    category: "ai",
    industry: "Professional Services / Consulting",
    useCase: "Process Automation, Report Automation, Document Generation, Workflow Automation",
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/c60b4a8ec4b0a9f09b5aebfffa64326186198623-1672x941.png",
    technologies: [
      "Microsoft Power Apps",
      "SharePoint",
      "Power Automate",
      "Microsoft AI/Copilot",
      "Microsoft Word",
      "Microsoft 365",
    ],
    keyResults: [
      { value: "Automated", label: "Report Generation" },
      { value: "AI-Assisted", label: "Document Workflows" },
    ],
  },
  {
    id: "field-operations-document-tracking",
    title: "Field Operations Document Submission & Tracking Automation",
    description:
      "Centralized document submission and tracking automation using Power Apps, Power Automate, SharePoint, and AI Builder to streamline field operations.",
    href: "/case-studies/field-operations-document-tracking",
    category: "power-platform",
    industry: "Logistics & Field Operations",
    useCase: "Process Automation, Document Processing, Workflow Automation, Operations",
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/96a58f4f40e6c9df3403907c2750a4b6a00947a4-1672x941.png",
    technologies: [
      "Power Apps",
      "Power Automate",
      "SharePoint Online",
      "Copilot AI Builder",
      "Microsoft Entra ID",
      "Microsoft 365",
    ],
    keyResults: [
      { value: "Centralized", label: "Document Tracking" },
      { value: "Automated", label: "Field Operations" },
    ],
  },
  {
    id: "employee-separation-process-automation",
    title: "Employee Separation Process Automation",
    description:
      "Migrated a critical employee separation workflow from SharePoint Designer to Power Automate, reducing manual intervention by 60% and eliminating legacy dependencies.",
    href: "/case-studies/employee-separation-process-automation",
    category: "power-platform",
    industry: "Government / Public Sector",
    useCase: "Process Automation, Workflow Automation, Employee Lifecycle Management",
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/d12520315946376c19da45d52d097fe9b48849b0-1672x941.png",
    technologies: [
      "Power Apps",
      "Power Automate",
      "Dataverse",
      "Workflow Automation & Business Process Management",
      "Office 365 Outlook Connector",
      "SharePoint Online",
    ],
    keyResults: [
      { value: "60%", label: "Less Manual Intervention" },
      { value: "Modernized", label: "Power Automate Flow" },
    ],
  },
  {
    id: "enterprise-connected-warehouses-shipments-decisions",
    title: "The Enterprise That Connected Warehouses, Shipments, and Decisions",
    description:
      "A leading logistics enterprise unified warehouses, shipments, and dispatch operations with AI automation, reducing manual coordination by 52%.",
    href: "/case-studies/enterprise-connected-warehouses-shipments-decisions",
    category: "ai",
    industry: "Logistics & Supply Chain",
    useCase: "AI Agents, Logistics Operations, Intelligent Automation",
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/3edf981a11e3daf70e020056ae80a9e2f2e91c6a-1672x941.png",
    technologies: [
      "Microsoft Copilot Studio",
      "Power Apps",
      "Power Automate",
      "Azure AI Services",
      "Microsoft Fabric, Dataverse",
      "Dynamics 365 Supply Chain Management",
      "Power BI",
      "Microsoft Entra ID",
    ],
    keyResults: [
      { value: "52%", label: "Reduction in Manual Coordination" },
      { value: "45%", label: "Faster Shipment Recovery" },
      { value: "42%", label: "Improvement in Warehouse Visibility" },
    ],
  },
];

const CARD_BACKGROUNDS: React.ReactNode[] = [
  <AnimatedGradient
    key="bg-1"
    config={{
      preset: "custom",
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
      shape: "Checks",
      shapeSize: 45,
    }}
  />,
  <AnimatedGradient key="bg-2" config={{ preset: "Lava" }} />,
  <AnimatedGradient
    key="bg-3"
    config={{
      preset: "custom",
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
      shape: "Checks",
      shapeSize: 28,
    }}
  />,
  <AnimatedGradient
    key="bg-4"
    config={{
      preset: "custom",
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
      shape: "Edge",
      shapeSize: 48,
    }}
  />,
  <AnimatedGradient
    key="bg-5"
    config={{
      preset: "custom",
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
      shape: "Checks",
      shapeSize: 35,
    }}
  />,
];

const galleryData: Gallery4Props = {
  title: (
    <div className="flex flex-col items-start">
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-200 bg-orange-50 ${typography.caption.default} text-[#FF6B00] uppercase mb-4 w-fit`}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></div>
        UIPATH TO POWER AUTOMATE MIGRATION SUCCESS STORIES
      </div>
      <span className={`${typography.heading.h2} text-slate-900 leading-tight text-left`}>
        Successful RPA Modernization Projects Built for{" "}
        <span className="text-orange-600">Smarter Automation</span>
      </span>
    </div>
  ) as any,

  description:
    "Explore how organizations can transition from UiPath to Microsoft Power Automate, modernize existing RPA workflows, and streamline business processes through scalable automation solutions.",

  items: caseStudiesData.map((study, idx) => ({
    id: study.id,
    title: study.title,
    href: study.href,
    bgComponent: CARD_BACKGROUNDS[idx % CARD_BACKGROUNDS.length],
    description: (
      <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
        <p
          className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}
        >
          {study.description}
        </p>
        <div className="flex flex-col gap-2.5">
          {study.keyResults.slice(0, 2).map((result, rIdx) => (
            <div key={rIdx} className="flex items-center gap-2.5 text-xs">
              <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[65px]">
                {result.value}
              </span>
              <span
                className={`text-white/80 ${typography.caption.meta} uppercase tracking-wider`}
              >
                {result.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  })),
};

export function UiPathToPowerAutomateSuccessStories() {
  return (
    <div className="relative bg-white flex flex-col items-center pt-8 md:pt-14 -mb-8 md:-mb-12">
      <div className="w-full">
        <Gallery4
          {...galleryData}
          action={
            <FlowButton
              href="/case-studies"
              text="View All Automation Case Studies"
              variant="orange-filled"
              className="py-3 px-6 text-xs sm:text-sm font-bold shadow-md"
            />
          }
        />
      </div>
    </div>
  );
}

export default UiPathToPowerAutomateSuccessStories;
