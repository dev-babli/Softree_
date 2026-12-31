/* eslint-disable softree-design/no-untokenized-design-literals */
"use client";

import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronLeft,
  ChevronRight,
  Rocket,
  Code2,
  ShieldCheck,
  Cloud,
  FileText,
  Network,
  LayoutDashboard,
  BrainCircuit,
  LineChart,
  Users,
  Sparkles,
  Workflow,
  Server,
  Layers,
  Database,
  Brain,
  Lightbulb,
  WandSparkles,
  HeartPulse,
  Truck,
  Building2,
  Globe2,
  Smartphone,
  Boxes,
  Cpu,
  CloudSnow,
  Factory,
  Link2,
  Lock,
  Grid2X2,
  Laptop,
  BookOpen,
  Zap,
  MessageSquare,
  FileSearch,
  Target,
  Volume2,
  Briefcase,
  Settings,
  UserCheck,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type MegaMenuLink = {
  label: string;
  url: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  description?: string;
  group?: string;
};

export type MegaMenuGroup = {
  title: string;
  url?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  description?: string;
  links: MegaMenuLink[];
};

/* -------------------------------------------------------------------------- */
/*  Editorial Headlines and Introductions for Service Categories               */
/* -------------------------------------------------------------------------- */

const CATEGORY_META: Record<
  string,
  {
    eyebrow: string;
    introHeading: string;
    introDescription: string;
    introCtaText: string;
    introCtaUrl: string;
    featuredEyebrow: string;
    featuredHeading: string;
    featuredDescription: string;
    featuredImage: string;
    featuredCtaText: string;
    featuredCtaUrl: string;
  }
> = {
  "AI & Automation": {
    eyebrow: "AI & AUTOMATION",
    introHeading: "Build AI Solutions for Real Business Impact",
    introDescription:
      "Build intelligent agents, automate workflows and unlock AI-powered business innovation.",
    introCtaText: "Explore AI & Automation",
    introCtaUrl: "/services/ai-development-services",
    featuredEyebrow: "AI & AUTOMATION",
    featuredHeading: "Turn Strategy into Real Results",
    featuredDescription:
      "Build, scale, and deliver digital products with dedicated engineering squads.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "Agentic Orchestration": {
    eyebrow: "AUTONOMOUS SYSTEMS",
    introHeading: "Autonomous Multi-Agent Systems at Scale & Intelligent Workflows.",
    introDescription:
      "Architect stateful multi-agent systems, collaborative agent pods, and LangChain/LangGraph pipelines to orchestrate complex operations.",
    introCtaText: "Explore Agentic Systems",
    introCtaUrl: "/services/ai-agents-development",
    featuredEyebrow: "AGENTIC ORCHESTRATION",
    featuredHeading: "Scale Autonomous Decision Workflows",
    featuredDescription:
      "Deploy multi-agent networks that coordinate, reason, and execute end-to-end tasks.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "Testing & Quality Engineering": {
    eyebrow: "QUALITY & ASSURANCE",
    introHeading: "Zero-Defect Quality, Security & Autonomous AI Testing.",
    introDescription:
      "Ensure software reliability, security validation, and agentic AI accuracy across web, mobile, and mission-critical enterprise systems.",
    introCtaText: "Explore Quality Engineering",
    introCtaUrl: "/quality-engineering/automation-testing-services",
    featuredEyebrow: "QUALITY ENGINEERING",
    featuredHeading: "Elevate Software Excellence & Trust",
    featuredDescription:
      "Modernize QA pipelines with autonomous test generation and continuous compliance.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "Document & Process Intelligence": {
    eyebrow: "INTELLIGENT PROCESSING",
    introHeading: "Automate Document Workflows & Extract Actionable Insights.",
    introDescription:
      "Extract structured data from unstructured contracts, invoices, and records with multimodal Document AI and Azure OpenAI systems.",
    introCtaText: "Explore Document Intelligence",
    introCtaUrl: "/services/document-ai-solutions",
    featuredEyebrow: "DOCUMENT & PROCESS INTELLIGENCE",
    featuredHeading: "Automate High-Volume Data Ingestion",
    featuredDescription:
      "Achieve straight-through document processing and remove manual data bottlenecks.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "Microsoft & Business Applications": {
    eyebrow: "MICROSOFT ECOSYSTEM",
    introHeading: "Enterprise Low-Code, Cloud Solutions & Power Platform.",
    introDescription:
      "Optimize business operations and accelerate productivity with bespoke Power Apps, automated Power Automate flows, and Dataverse architectures.",
    introCtaText: "Explore Microsoft Solutions",
    introCtaUrl: "/services/offshore-power-platform-development",
    featuredEyebrow: "MICROSOFT APPLICATIONS",
    featuredHeading: "Unify Workflows Across Microsoft 365",
    featuredDescription:
      "Scale enterprise workflows with custom Power Apps and automated Power Platform flows.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "Data & Analytics": {
    eyebrow: "DATA & ANALYTICS",
    introHeading: "Turn Enterprise Data into Actionable Insight & Strategic Value.",
    introDescription:
      "Transform raw data into real-time decision intelligence with modern analytics platforms like Power BI, Microsoft Fabric, Databricks, and Snowflake.",
    introCtaText: "Explore Data & Analytics",
    introCtaUrl: "/services/power-bi-development-services",
    featuredEyebrow: "DATA & ANALYTICS",
    featuredHeading: "Unified Lakehouse & Real-Time BI",
    featuredDescription:
      "Turn raw enterprise data into executive dashboards with Microsoft Fabric and Power BI.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "Digital Engineering": {
    eyebrow: "ENGINEERING EXCELLENCE",
    introHeading: "High-Performance Web, Mobile & Cloud Applications.",
    introDescription:
      "Build scalable digital products, cloud-native microservices, bespoke customer portals, and modernize legacy software systems.",
    introCtaText: "Explore Digital Engineering",
    introCtaUrl: "/services/offshore-web-app-development",
    featuredEyebrow: "DIGITAL ENGINEERING",
    featuredHeading: "Ship Resilient Products at Market Speed",
    featuredDescription:
      "Scale your engineering velocity with dedicated developers, architects, and DevOps specialists.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "Digital Workplace": {
    eyebrow: "DIGITAL WORKPLACE",
    introHeading: "Modern Collaboration Portals, Intranets & Digital Workspaces.",
    introDescription:
      "Empower your distributed workforce with secure SharePoint Online intranets, knowledge centers, and custom SPFx platform extensions.",
    introCtaText: "Explore Digital Workplace",
    introCtaUrl: "/services/offshore-sharepoint-development",
    featuredEyebrow: "DIGITAL WORKPLACE",
    featuredHeading: "Modern Collaboration & Intranet Portals",
    featuredDescription:
      "Connect and empower distributed teams across Microsoft 365 and SharePoint intranets.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "Migration & Modernization": {
    eyebrow: "MIGRATION & MODERNIZATION",
    introHeading: "Seamless Analytics, Lakehouse & Cloud Modernization.",
    introDescription:
      "Modernize legacy platforms with confidence: migrate Tableau, SQL Server, Azure Data Factory, and Synapse directly into Microsoft Fabric.",
    introCtaText: "Explore Modernization",
    introCtaUrl: "/services/tableau-migration-services",
    featuredEyebrow: "MIGRATION & MODERNIZATION",
    featuredHeading: "Seamless Analytics & Cloud Modernization",
    featuredDescription:
      "Migrate databases, BI reports, and ETL pipelines smoothly to Microsoft Fabric.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
  "AI for IT Services": {
    eyebrow: "AI FOR IT SERVICES",
    introHeading: "Next-Gen AI for IT Service Desks, AIOps & Incident Triage.",
    introDescription:
      "Accelerate IT service delivery, automated ticket triage, infrastructure anomaly detection, and autonomous Tier-1 support workflows.",
    introCtaText: "Explore AI for IT Services",
    introCtaUrl: "/industries/ai-for-it-services",
    featuredEyebrow: "IT OPERATIONS AI",
    featuredHeading: "Autonomous IT Services & Incident Deflection",
    featuredDescription:
      "Automate Tier-1/2 ticketing, runbook diagnostics, and multi-cloud observability with enterprise AI.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  },
};


const CASE_STUDY_CATEGORY_META: Record<
  string,
  {
    eyebrow: string;
    introHeading: string;
    introDescription: string;
    introCtaText: string;
    introCtaUrl: string;
    featuredEyebrow: string;
    featuredHeading: string;
    featuredDescription: string;
    featuredImage: string;
    featuredCtaText: string;
    featuredCtaUrl: string;
  }
> = {
  "AI & Automation": {
    eyebrow: "AI & AUTOMATION",
    introHeading: "Autonomous Multi-Agent Networks & Generative Copilots",
    introDescription:
      "Engineer production-grade AI agents, RAG architectures, and automated customer service copilots with verifiable business outcomes.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "AI & AUTOMATION",
    featuredHeading: "Customer Support Automation with AI Agent",
    featuredDescription:
      "Multi-agent reasoning system achieving 70%+ Tier-1 support deflection and autonomous resolution.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/intelligent-customer-support-automation-ai-agent",
  },
  "AI Automation": {
    eyebrow: "AI & AUTOMATION",
    introHeading: "Autonomous Multi-Agent Networks & Generative Copilots",
    introDescription:
      "Engineer production-grade AI agents, RAG architectures, and automated customer service copilots with verifiable business outcomes.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "AI & AUTOMATION",
    featuredHeading: "Customer Support Automation with AI Agent",
    featuredDescription:
      "Multi-agent reasoning system achieving 70%+ Tier-1 support deflection and autonomous resolution.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/intelligent-customer-support-automation-ai-agent",
  },
  "Power Apps & Platform": {
    eyebrow: "POWER APPS & PLATFORM",
    introHeading: "Enterprise Low-Code Apps & Dataverse Integrations",
    introDescription:
      "Modernize manual workflows, build canvas & model-driven apps, and connect business systems with Power Platform.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "POWER APPS & AUTOMATION",
    featuredHeading: "Employee Leave Management System",
    featuredDescription:
      "Automated multi-tier approvals, Outlook calendar sync, and Dataverse audit trails for enterprise workforce.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/enterprise-leave-management-system",
  },
  "Power Apps": {
    eyebrow: "POWER APPS & PLATFORM",
    introHeading: "Enterprise Low-Code Apps & Dataverse Integrations",
    introDescription:
      "Modernize manual workflows, build canvas & model-driven apps, and connect business systems with Power Platform.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "POWER APPS & AUTOMATION",
    featuredHeading: "Employee Leave Management System",
    featuredDescription:
      "Automated multi-tier approvals, Outlook calendar sync, and Dataverse audit trails for enterprise workforce.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/enterprise-leave-management-system",
  },
  "Data & Analytics": {
    eyebrow: "DATA & ANALYTICS",
    introHeading: "Executive BI, Microsoft Fabric Lakehouses & Telemetry",
    introDescription:
      "Turn fragmented databases into unified OneLake lakehouses, interactive Power BI executive dashboards, and real-time decision intelligence.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "DATA & ANALYTICS",
    featuredHeading: "Enterprise Fabric & Power BI Lakehouse",
    featuredDescription:
      "Modernized legacy data pipelines into Direct Lake mode for sub-second enterprise dashboard telemetry.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/enterprise-lakehouse-power-bi-modernization",
  },
  "SharePoint & SPFx": {
    eyebrow: "SHAREPOINT & SPFX",
    introHeading: "Modern Intranets, SPFx Solutions & M365 Portals",
    introDescription:
      "Transform corporate communications and document compliance with tailored SharePoint Online intranets and custom SPFx framework web parts.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "SHAREPOINT & SPFX",
    featuredHeading: "SharePoint Site Pages to PDF Export",
    featuredDescription:
      "High-fidelity document conversion and automated archival compliance for enterprise knowledge repositories.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/sharepoint-site-pages-to-pdf",
  },
  "Mobile Applications": {
    eyebrow: "MOBILE ENGINEERING",
    introHeading: "Enterprise iOS & Android Apps & Hardware Integrations",
    introDescription:
      "Deliver fluid cross-platform mobile apps with offline synchronization, device scanner controls, and native performance.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "MOBILE & IOT SOLUTIONS",
    featuredHeading: "Barcode Scanner App for Olympic Equipment",
    featuredDescription:
      "Streamlined audio equipment transfers and provided real-time inventory traceability for the 2026 Winter Olympics.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/barcode-scanner-app-audio-equipment-management",
  },
  "Mobile": {
    eyebrow: "MOBILE ENGINEERING",
    introHeading: "Enterprise iOS & Android Apps & Hardware Integrations",
    introDescription:
      "Deliver fluid cross-platform mobile apps with offline synchronization, device scanner controls, and native performance.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "MOBILE & IOT SOLUTIONS",
    featuredHeading: "Barcode Scanner App for Olympic Equipment",
    featuredDescription:
      "Streamlined audio equipment transfers and provided real-time inventory traceability for the 2026 Winter Olympics.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/barcode-scanner-app-audio-equipment-management",
  },
  "Web Applications": {
    eyebrow: "WEB & CLOUD PLATFORMS",
    introHeading: "Scalable Full-Stack Web Portals & Marketplace Systems",
    introDescription:
      "Engineer high-concurrency React/Next.js portals, multi-tenant SaaS backends, and digital commerce applications.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "DIGITAL PLATFORMS",
    featuredHeading: "Digital Learning & Student Management Platform",
    featuredDescription:
      "Modern education portal that boosted academic administrative efficiency by 60% with real-time analytics.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/digital-learning-management-platform",
  },
  "Web": {
    eyebrow: "WEB & CLOUD PLATFORMS",
    introHeading: "Scalable Full-Stack Web Portals & Marketplace Systems",
    introDescription:
      "Engineer high-concurrency React/Next.js portals, multi-tenant SaaS backends, and digital commerce applications.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "DIGITAL PLATFORMS",
    featuredHeading: "Digital Learning & Student Management Platform",
    featuredDescription:
      "Modern education portal that boosted academic administrative efficiency by 60% with real-time analytics.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/digital-learning-management-platform",
  },
  "Healthcare & Life Sciences": {
    eyebrow: "HEALTHCARE INTELLIGENCE",
    introHeading: "Clinical AI Copilots, Hospital Operations & EMR",
    introDescription:
      "Deploy HIPAA-compliant clinical copilots, hospital bed management agents, and automated EMR workflow integrations.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "HEALTHCARE INTELLIGENCE",
    featuredHeading: "Hospital Operations & Bed Management Agent",
    featuredDescription:
      "Autonomous triage routing, predictive bed occupancy forecasting, and clinical workflow coordination.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/hospital-operations-bed-management-agent",
  },
  "Healthcare": {
    eyebrow: "HEALTHCARE INTELLIGENCE",
    introHeading: "Clinical AI Copilots, Hospital Operations & EMR",
    introDescription:
      "Deploy HIPAA-compliant clinical copilots, hospital bed management agents, and automated EMR workflow integrations.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "HEALTHCARE INTELLIGENCE",
    featuredHeading: "Hospital Operations & Bed Management Agent",
    featuredDescription:
      "Autonomous triage routing, predictive bed occupancy forecasting, and clinical workflow coordination.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/hospital-operations-bed-management-agent",
  },
  "Logistics & Supply Chain": {
    eyebrow: "LOGISTICS & SUPPLY CHAIN",
    introHeading: "Autonomous Customs Compliance, Freight & Warehouse AI",
    introDescription:
      "Accelerate supply chain throughput with AI freight documentation agents, customs compliance verification, and predictive yard scheduling.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "LOGISTICS & SUPPLY CHAIN",
    featuredHeading: "AI Freight Documentation & Customs Agent",
    featuredDescription:
      "Automated commercial invoice parsing, HS code validation, and cross-border regulatory compliance checks.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/ai-freight-documentation-customs-compliance-agent",
  },
  "Logistics": {
    eyebrow: "LOGISTICS & SUPPLY CHAIN",
    introHeading: "Autonomous Customs Compliance, Freight & Warehouse AI",
    introDescription:
      "Accelerate supply chain throughput with AI freight documentation agents, customs compliance verification, and predictive yard scheduling.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "LOGISTICS & SUPPLY CHAIN",
    featuredHeading: "AI Freight Documentation & Customs Agent",
    featuredDescription:
      "Automated commercial invoice parsing, HS code validation, and cross-border regulatory compliance checks.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/ai-freight-documentation-customs-compliance-agent",
  },
};

// Compact, enterprise-grade descriptions tailored for sleek 2-column cards
const CATEGORY_SHORT_DESCS: Record<string, string> = {
  "AI & Automation": "Autonomous AI agents, LLM copilots & smart workflows",
  "AI Automation": "Autonomous AI agents, LLM copilots & smart workflows",
  "Power Apps & Platform": "Custom canvas apps, Power Automate RPA & Dataverse",
  "Power Apps": "Custom canvas apps, Power Automate RPA & Dataverse",
  "Data & Analytics": "Executive Power BI dashboards & Microsoft Fabric lakehouse",
  "SharePoint & SPFx": "Modern SharePoint Online intranets & custom SPFx web parts",
  "Mobile Applications": "High-performance iOS, Android & cross-platform apps",
  "Mobile": "High-performance iOS, Android & cross-platform apps",
  "Web Applications": "Modern Next.js platforms, SaaS portals & cloud apps",
  "Web": "Modern Next.js platforms, SaaS portals & cloud apps",
  "Healthcare & Life Sciences": "Clinical AI copilots, hospital bed management & HIPAA QA",
  "Healthcare": "Clinical AI copilots, hospital bed management & HIPAA QA",
  "Logistics & Supply Chain": "AI customs compliance, freight tracking & warehouse tools",
  "Logistics": "AI customs compliance, freight tracking & warehouse tools",
  "Agentic Orchestration":
    "Multi-agent systems, LangGraph pipelines & reasoning swarms",
  "Testing & Quality Engineering":
    "Continuous QA automation, cybersecurity VAPT & AI testing",
  "Document & Process Intelligence":
    "Multimodal Document AI, smart OCR & Azure OpenAI pipelines",
  "Microsoft & Business Applications":
    "Enterprise Power Apps, Power Automate & Dataverse solutions",
  "Microsoft & Data":
    "Enterprise Power Apps, Power Automate & Dataverse solutions",
  "Digital Engineering & Workspace":
    "Full-stack web apps, native mobile apps & cloud microservices",
  "Digital Engineering":
    "Full-stack web apps, native mobile apps & cloud microservices",
  "Digital Workplace":
    "Modern SharePoint Online intranets & custom SPFx portals",
  "Migration & Modernization":
    "Cloud migrations across Tableau, SQL Server, ADF & Fabric",
  "AI for IT Services":
    "Autonomous IT service desk, AIOps monitoring & incident triage",
};

/* -------------------------------------------------------------------------- */
/* -------------------------------------------------------------------------- */
/*  Services Mega Menu (Screenshot 2 Exact Design: Left Sidebar + Right Main) */
/* -------------------------------------------------------------------------- */

function SparklesOutlineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("w-5 h-5 shrink-0", className)}
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
    </svg>
  );
}

function AwsLogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 28" fill="none" className={cn("w-9 h-6 shrink-0", className)}>
      <text
        x="24"
        y="15"
        textAnchor="middle"
        fill="#111827"
        fontSize="13.5"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.4"
      >
        aws
      </text>
      <path
        d="M9 19.5C15.5 24 30.5 24 38 19"
        stroke="#FF9900"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M35.5 17.5L39.2 18.8L37.4 22.3"
        stroke="#FF9900"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AzureLogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("w-7 h-7 shrink-0", className)}>
      <path d="M13.2 3L6.2 19.5H10.7L14.7 9.6L17.9 17.2H11.8L10.3 20.5H21.5L13.2 3Z" fill="#0078D4" />
      <path d="M12.4 3L2.5 19.5H6.8L13.2 3H12.4Z" fill="#50E6FF" />
    </svg>
  );
}

function PowerAppsLogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("w-7 h-7 shrink-0", className)}>
      <path
        d="M11.6 3.2L3.4 11.4a1.2 1.2 0 0 0 0 1.7l8.2 8.2a1.2 1.2 0 0 0 1.7 0l3.2-3.2-6.5-6.5a.9.9 0 0 1 0-1.3l6.5-6.5-3.2-3.2a1.2 1.2 0 0 0-1.7.6Z"
        fill="#742774"
      />
      <path
        d="M13.6 5.2l-5.8 5.8a1.1 1.1 0 0 0 0 1.6l5.8 5.8a1.1 1.1 0 0 0 1.6 0l5.6-5.6a1.1 1.1 0 0 0 0-1.6l-5.6-5.6a1.1 1.1 0 0 0-1.6-.4Z"
        fill="#A437A4"
      />
      <path
        d="M14.4 8.2l-3.4 3.4a.8.8 0 0 0 0 1.1l3.4 3.4a.8.8 0 0 0 1.1 0l3.4-3.4a.8.8 0 0 0 0-1.1l-3.4-3.4a.8.8 0 0 0-1.1 0Z"
        fill="#E080E0"
      />
    </svg>
  );
}

function PowerBiLogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("w-7 h-7 shrink-0", className)}>
      <rect x="13.5" y="2.5" width="5.5" height="19" rx="1.4" fill="#C88A00" />
      <rect x="9.25" y="7" width="5.5" height="14.5" rx="1.4" fill="#E6AD10" />
      <rect x="5" y="11.5" width="5.5" height="10" rx="1.4" fill="#F2C811" />
    </svg>
  );
}

function MicrosoftFabricLogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("w-7 h-7 shrink-0", className)}>
      <defs>
        <linearGradient id="fabricTop" x1="5" y1="3" x2="21" y2="9" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0E6D5B" />
          <stop offset="100%" stopColor="#1CA58C" />
        </linearGradient>
        <linearGradient id="fabricMid" x1="4" y1="9" x2="19" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A9E84" />
          <stop offset="100%" stopColor="#3ED7B8" />
        </linearGradient>
        <linearGradient id="fabricBot" x1="3" y1="12" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4FE4C6" />
          <stop offset="100%" stopColor="#94F9E4" />
        </linearGradient>
      </defs>
      {/* Top ribbon wing */}
      <path
        d="M5.4 13.8L7.2 5.4C7.5 4 8.7 3 10.1 3H19.6C20.9 3 21.8 4.2 21.5 5.4L20.7 8.4C20.4 9.5 19.4 10.2 18.3 10.2H10.5L8.6 15.8L5.4 13.8Z"
        fill="url(#fabricTop)"
      />
      {/* Middle folded ribbon */}
      <path
        d="M4.3 17.6L6.4 9.2C6.7 8 7.8 7.2 9 7.2H17.6C18.8 7.2 19.7 8.4 19.3 9.5L18.5 12.2C18.2 13.2 17.2 13.9 16.2 13.9H9.3L7.5 19.4L4.3 17.6Z"
        fill="url(#fabricMid)"
      />
      {/* Bottom-left curved tail */}
      <path
        d="M3.2 19.1L5.2 12.4C5.5 11.4 6.4 10.8 7.4 10.8H14.2C15.1 10.8 15.7 11.7 15.4 12.5L14.8 14.3C14.5 15.1 13.7 15.6 12.9 15.6H8.8L7.8 19.3C7.5 20.3 6.6 21 5.5 21H4.6C3.5 21 2.9 20.1 3.2 19.1Z"
        fill="url(#fabricBot)"
      />
    </svg>
  );
}

function BrainOutlineIcon({ className }: { className?: string }) {
  return <Brain className={cn("w-5 h-5 shrink-0", className)} strokeWidth={2.2} />;
}

function MicrosoftQuadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("w-5 h-5 shrink-0", className)} fill="none">
      <rect x="0.8" y="0.8" width="8.6" height="8.6" rx="1.5" fill="#F25022" />
      <rect x="10.6" y="0.8" width="8.6" height="8.6" rx="1.5" fill="#7FBA00" />
      <rect x="0.8" y="10.6" width="8.6" height="8.6" rx="1.5" fill="#00A4EF" />
      <rect x="10.6" y="10.6" width="8.6" height="8.6" rx="1.5" fill="#FFB900" />
    </svg>
  );
}

function CodeBracketsIcon({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function CloudMigrationIcon({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <polyline points="9 12 11.5 14.5 15.5 9.5" strokeWidth="2.4" />
    </svg>
  );
}

function RocketFlameIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-7.5 h-7.5 xl:w-8 xl:h-8 shrink-0", className)}
    >
      {/* Outer Flame (Orange) */}
      <path
        d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"
        fill="#FF7A00"
      />
      {/* Core Flame (Yellow) */}
      <path
        d="M4.8 17.2c-.8.8-1.2 2.5-1.2 2.5s1.8-.4 2.5-1.2c.4-.4.4-1 0-1.4-.4-.4-1-.4-1.3.1z"
        fill="#FFD200"
      />
      {/* Upper Wing */}
      <path
        d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"
        fill="#FF5812"
      />
      {/* Lower Wing */}
      <path
        d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
        fill="#FF5812"
      />
      {/* Main Fuselage */}
      <path
        d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
        fill="#FF5812"
      />
      {/* Circular Porthole Window Outer */}
      <circle cx="15" cy="9" r="2.2" fill="#FFFFFF" />
      {/* Porthole Inner Ring/Reflection */}
      <circle cx="15" cy="9" r="1.3" fill="#FFEFE5" />
    </svg>
  );
}

function BotFaceIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Top Antenna with small ball */}
      <line x1="12" y1="1.5" x2="12" y2="5" strokeWidth="2.2" />
      <circle cx="12" cy="1.5" r="1.2" fill="currentColor" stroke="none" />
      {/* Head Frame */}
      <rect x="3.5" y="5" width="17" height="15" rx="4" />
      {/* Eyes */}
      <circle cx="8.5" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
      {/* Smiling Mouth */}
      <path d="M9 15.5c.8.9 1.8 1.4 3 1.4s2.2-.5 3-1.4" strokeWidth="2" strokeLinecap="round" />
      {/* Side Ears */}
      <line x1="1.5" y1="12.5" x2="3.5" y2="12.5" strokeWidth="2.2" />
      <line x1="20.5" y1="12.5" x2="22.5" y2="12.5" strokeWidth="2.2" />
    </svg>
  );
}

function InterlockingChainIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" />
      <rect x="8.25" y="8.25" width="7.5" height="7.5" rx="2" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="2" />
    </svg>
  );
}

function NeuralPlatformIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Left Brain Hemisphere with 3 curved lobes */}
      <path
        d="M12 3.5c-2.8 0-5.2 1.6-5.5 4.2-.3 2.2.8 3.6.8 4.3 0 1-1.3 2.2-1.3 4 0 2.5 2.5 4.5 6 4.5"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M8 12c1.2 0 2.2-.6 2.8-1.5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Center Spine */}
      <line x1="12" y1="3.5" x2="12" y2="20.5" strokeWidth="2.2" strokeLinecap="round" />
      {/* 3 Right Circuit Branches with Terminal Dots */}
      {/* Top Branch (goes right then UP with dot) */}
      <path d="M12 7.5h5v-3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17" cy="4.5" r="1.4" fill="currentColor" stroke="none" />
      {/* Middle Branch (straight right with dot) */}
      <path d="M12 12h7.5" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="19.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
      {/* Bottom Branch (goes right then DOWN with dot) */}
      <path d="M12 16.5h5v3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
function IsometricLayersIcon({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </svg>
  );
}

function SettingsGearIcon({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

function ClusterNodesIcon({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5.5" cy="17.5" r="2.5" />
      <circle cx="18.5" cy="17.5" r="2.5" />
      <line x1="10.2" y1="7.2" x2="7.3" y2="15.2" />
      <line x1="13.8" y1="7.2" x2="16.7" y2="15.2" />
      <line x1="8" y1="17.5" x2="16" y2="17.5" />
    </svg>
  );
}


function HeartPulseIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M3.22 12H9.5l1.5-3 2 6 1.5-3h6.28" />
    </svg>
  );
}

function TruckIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-5l-3-4h-5v10Z" />
      <circle cx="7" cy="18.5" r="2.5" />
      <circle cx="17" cy="18.5" r="2.5" />
    </svg>
  );
}

function ServerIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="3" width="20" height="8" rx="2" />
      <rect x="2" y="13" width="20" height="8" rx="2" />
      <line x1="6" y1="7" x2="6.01" y2="7" strokeWidth="2.5" />
      <line x1="6" y1="17" x2="6.01" y2="17" strokeWidth="2.5" />
    </svg>
  );
}

function LayoutDashboardIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </svg>
  );
}

function BarChartIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
    </svg>
  );
}

function SmartphoneIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
    </svg>
  );
}

interface ServiceSubLink {
  label: string;
  url: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface ServiceSubGroup {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeBg?: string;
  badgeText?: string;
  customBrandIcon?: boolean;
  links: ServiceSubLink[];
}

interface ServiceSubColumn {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeBg: string;
  badgeText: string;
  customBrandIcon?: boolean;
  links: ServiceSubLink[];
  subGroups?: ServiceSubGroup[];
}

interface ServiceFeatureCard {
  title: string;
  description: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface ServiceCategoryData {
  id: string;
  title: string;
  description?: string;
  icon: React.ComponentType<{ className?: string }>;
  isCustomIcon?: boolean;
  isBrandIcon?: boolean;
  pillarTitle?: string;
  pillarDescription?: string;
  pillarCtaLabel?: string;
  pillarCtaUrl?: string;
  rocketSubtitle: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerExploreLabel: string;
  bannerExploreUrl: string;
  featureCards: ServiceFeatureCard[];
  columns: ServiceSubColumn[];
}

export const SERVICES_NAV_DATA: ServiceCategoryData[] = [
  {
    id: "ai-automation",
    title: "AI & Intelligent Automation",
    description: "Autonomous AI agents, LLM copilots & smart workflows",
    icon: SparklesOutlineIcon,
    isCustomIcon: true,
    pillarTitle: "AI Development Services",
    pillarDescription:
      "Build custom AI solutions, intelligent agents, enterprise copilots and automated workflows.",
    pillarCtaLabel: "Explore AI Development Services",
    pillarCtaUrl: "/services/ai-development-services",
    rocketSubtitle: "Talk to our AI experts for a custom roadmap.",
    bannerTitle: "Core AI Services",
    bannerSubtitle: "Our three key AI offerings for enterprise transformation",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. AI Development Services",
        description: "Build custom copilots, agentic workflows, and production RAG pipelines.",
        url: "/services/ai-development-services",
        icon: BotFaceIcon,
      },
      {
        title: "02. Amazon Bedrock AgentCore",
        description: "Autonomous cloud agents, Claude integrations, and enterprise knowledge bases.",
        url: "/services/amazon-bedrock-agentcore-development",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Amazon Nova 2 Sonic Solutions",
        description: "Real-time conversational voice agents, audio intelligence & automated workflows.",
        url: "/services/amazon-nova-2-sonic-solutions",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Core AI Services",
        subtitle: "End-to-end AI agents, copilots & GenAI solutions.",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "AI App Development",
            url: "/services/ai-app-development",
            description: "Custom AI apps, LLMs, RAG & agents",
            icon: Cpu,
          },
          {
            label: "AI Agents Development",
            url: "/services/ai-agents-development",
            description: "Autonomous multi-step AI workflow agents",
            icon: UserCheck,
          },
          {
            label: "AI Chatbot Development",
            url: "/services/ai-chatbot-development",
            description: "Conversational AI across all channels",
            icon: MessageSquare,
          },
          {
            label: "Multi-Agent Systems",
            url: "/services/multi-agent-systems-development",
            description: "Collaborative multi-agent orchestration networks",
            icon: Layers,
          },
          {
            label: "Generative AI Development",
            url: "/services/generative-ai",
            description: "Custom LLM apps with guardrails",
            icon: Cpu,
          },
          {
            label: "AI Copilot Development",
            url: "/services/ai-copilot-development",
            description: "Embedded copilots for employee workflows",
            icon: Sparkles,
          },
        ],
      },
      {
        title: "Frameworks, RAG & RPA",
        subtitle: "LLM orchestration, document AI & automation.",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "LangChain Development",
            url: "/services/lang-chain-development",
            description: "Structured LLM pipelines and tools",
            icon: Link2,
          },
          {
            label: "LangGraph Development",
            url: "/services/lang-graph-development",
            description: "Stateful cyclical agent workflow graphs",
            icon: Network,
          },
          {
            label: "Enterprise RAG Development",
            url: "/services/enterprise-rag-development",
            description: "Secure hybrid vector knowledge retrieval",
            icon: FileSearch,
          },
          {
            label: "Document AI Solutions",
            url: "/services/document-ai-solutions",
            description: "Automated OCR extraction from documents",
            icon: FileText,
          },
          {
            label: "UiPath to Power Automate",
            url: "/services/uipath-to-power-automate-migration",
            description: "Transition UiPath bots to Power Automate",
            icon: Workflow,
          },
        ],
      },
      {
        title: "Cloud AI Platforms",
        subtitle: "AWS & Microsoft Azure AI",
        icon: CloudMigrationIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [],
        subGroups: [
          {
            title: "Amazon AI Services",
            subtitle: "Build with Amazon Bedrock & Nova.",
            icon: AwsLogoIcon,
            customBrandIcon: true,
            links: [
              {
                label: "Amazon Bedrock AgentCore",
                url: "/services/amazon-bedrock-agentcore-development",
                description: "Autonomous cloud agents & knowledge bases",
                icon: Settings,
              },
              {
                label: "Amazon Nova 2 Sonic Solutions",
                url: "/services/amazon-nova-2-sonic-solutions",
                description: "Real-time conversational voice AI agents",
                icon: Volume2,
              },
            ],
          },
          {
            title: "Microsoft Azure AI Services",
            subtitle: "Azure OpenAI & Azure AI Foundry.",
            icon: AzureLogoIcon,
            customBrandIcon: true,
            links: [
              {
                label: "Azure OpenAI Solutions",
                url: "/services/azure-openai-development",
                description: "Private enterprise GPT integrations on Azure",
                icon: Cpu,
              },
              {
                label: "Azure AI Foundry Solutions",
                url: "/services/microsoft-foundry-development",
                description: "Build and operationalize generative AI",
                icon: Boxes,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "microsoft-data",
    title: "Microsoft Ecosystem & Data Engineering",
    description:
      "Build smarter business applications, modern data platforms, and intelligent analytics experiences powered by Microsoft.",
    icon: MicrosoftQuadIcon,
    isCustomIcon: true,
    isBrandIcon: true,
    pillarTitle: "Power Platform & Data",
    pillarDescription:
      "Enterprise Power Apps, Power Automate, interactive Power BI & unified Microsoft Fabric analytics.",
    pillarCtaLabel: "Explore Power Platform",
    pillarCtaUrl: "/services/offshore-power-platform-development",
    rocketSubtitle: "Talk to our certified Microsoft & Fabric architects.",
    bannerTitle: "Microsoft & Data Platform",
    bannerSubtitle: "Certified enterprise Power Platform, Fabric & cloud lakehouse solutions",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. Power Platform",
        description: "Enterprise low-code apps, automated business workflows & Dataverse.",
        url: "/services/offshore-power-platform-development",
        icon: BotFaceIcon,
      },
      {
        title: "02. Microsoft Fabric",
        description: "Next-gen unified analytics lakehouse, OneLake architecture & Synapse.",
        url: "/services/microsoft-fabric-development-services",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Power BI Analytics",
        description: "Interactive Power BI dashboards and data visualization for smarter business decisions.",
        url: "/services/power-bi-development-services",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Power Platform",
        subtitle: "Low-code apps, RPA workflows & Dataverse",
        icon: PowerAppsLogoIcon,
        badgeBg: "bg-transparent",
        badgeText: "text-[#742774]",
        customBrandIcon: true,
        links: [
          {
            label: "Power Platform Development",
            url: "/services/offshore-power-platform-development",
            description:
              "Develop custom business applications, automate workflows, and streamline enterprise processes with Power Apps and Power Automate.",
            icon: LayoutDashboard,
          },
        ],
      },
      {
        title: "Power BI & Analytics",
        subtitle: "Executive dashboards & semantic models",
        icon: PowerBiLogoIcon,
        badgeBg: "bg-transparent",
        badgeText: "text-[#E6AD10]",
        customBrandIcon: true,
        links: [
          {
            label: "Power BI & Business Intelligence",
            url: "/services/power-bi-development-services",
            description:
              "Transform complex business data into interactive dashboards, actionable insights, and data-driven decisions.",
            icon: LineChart,
          },
        ],
      },
      {
        title: "Microsoft Fabric",
        subtitle: "Unified OneLake & data engineering",
        icon: MicrosoftFabricLogoIcon,
        badgeBg: "bg-transparent",
        badgeText: "text-[#117865]",
        customBrandIcon: true,
        links: [
          {
            label: "Microsoft Fabric & Data Analytics",
            url: "/services/microsoft-fabric-development-services",
            description:
              "Unify data engineering, data warehousing, real-time analytics, and business intelligence on one integrated platform.",
            icon: Database,
          },
        ],
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Penetration Testing",
    description: "Protect applications, APIs, cloud environments & IT infrastructure",
    icon: Lock,
    pillarTitle: "Cybersecurity Services",
    pillarDescription:
      "Comprehensive cybersecurity assessments, manual penetration testing, and web application security services.",
    pillarCtaLabel: "Explore Cybersecurity",
    pillarCtaUrl: "/services/cybersecurity-services",
    rocketSubtitle: "Talk to our security experts for a vulnerability & penetration testing audit.",
    bannerTitle: "Cybersecurity & Penetration Testing",
    bannerSubtitle: "Penetration testing, application audits, cloud & Microsoft 365 security",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. Cybersecurity Services",
        description: "End-to-end security assessments across applications, cloud & IT systems.",
        url: "/services/cybersecurity-services",
        icon: InterlockingChainIcon,
      },
      {
        title: "02. Penetration Testing",
        description: "Authorized VAPT across networks, APIs, infrastructure & cloud workloads.",
        url: "/services/penetration-testing-services",
        icon: NeuralPlatformIcon,
      },
      {
        title: "03. Web App Pentesting",
        description: "Assess authentication, access controls, APIs & application logic.",
        url: "/services/web-application-penetration-testing",
        icon: BotFaceIcon,
      },
    ],
    columns: [
      {
        title: "Security Assessments & Advisory",
        subtitle: "Vulnerability discovery & DevSecOps",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Cybersecurity Services",
            url: "/services/cybersecurity-services",
            description: "End-to-end security assessments, posture audits & remediation guidance",
            icon: Lock,
          },
          {
            label: "Security Testing & VAPT",
            url: "/quality-engineering/security-testing-services",
            description: "OWASP Top 10 vulnerability assessments & DevSecOps security",
            icon: ShieldCheck,
          },
        ],
      },
      {
        title: "Penetration Testing Services",
        subtitle: "Networks, web apps, APIs & cloud",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Penetration Testing Services",
            url: "/services/penetration-testing-services",
            description: "Authorized testing across applications, networks, APIs & cloud",
            icon: Target,
          },
          {
            label: "Web Application Penetration Testing",
            url: "/services/web-application-penetration-testing",
            description: "Deep audits of authentication, access controls, APIs & app logic",
            icon: Globe2,
          },
          {
            label: "Cloud Penetration Testing",
            url: "/services/cloud-penetration-testing",
            description: "Identify vulnerabilities & misconfigurations across Azure, AWS & GCP",
            icon: Cloud,
          },
          {
            label: "Microsoft 365 Security Assessment",
            url: "/services/microsoft-365-security-assessment",
            description: "Assess Entra ID, Exchange, SharePoint, Teams & tenant controls",
            icon: Layers,
          },
        ],
      },
    ],
  },
  {
    id: "digital-engineering",
    title: "Application & Digital Engineering",
    description: "Full-stack web apps, native mobile apps & cloud microservices",
    icon: CodeBracketsIcon,
    isCustomIcon: true,
    pillarTitle: "Digital Product Engineering",
    pillarDescription:
      "Build scalable web platforms, native mobile apps, SharePoint intranets & cloud-native architectures.",
    pillarCtaLabel: "Explore Web Engineering",
    pillarCtaUrl: "/services/offshore-web-app-development",
    rocketSubtitle: "Talk to our engineering leads for full-stack squads.",
    bannerTitle: "Core Digital Engineering",
    bannerSubtitle: "Web applications, native mobile apps & enterprise digital workplaces",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. Web Applications",
        description: "High-scale cloud-native web apps, SaaS products & APIs.",
        url: "/services/offshore-web-app-development",
        icon: BotFaceIcon,
      },
      {
        title: "02. Mobile Applications",
        description: "Native iOS & Android apps with modern cross-platform tech.",
        url: "/services/offshore-mobile-app-development",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Modern Workplace",
        description: "SharePoint Online intranets, custom SPFx & employee hubs.",
        url: "/services/offshore-sharepoint-development",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Custom Engineering",
        subtitle: "Full-stack web & native mobile apps",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Web Applications",
            url: "/services/offshore-web-app-development",
            description: "High-concurrency React/Next.js portals with cloud-native backends",
            icon: Globe2,
          },
          {
            label: "Mobile Applications",
            url: "/services/offshore-mobile-app-development",
            description: "Feature-rich native iOS & Android applications with fluid interactions",
            icon: Smartphone,
          },
        ],
      },
      {
        title: "Modern Workplace",
        subtitle: "Enterprise collaboration & intranets",
        icon: Building2,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "SharePoint Online",
            url: "/services/offshore-sharepoint-development",
            description: "Corporate intranet portals, document management & knowledge repositories",
            icon: Building2,
          },
          {
            label: "SPFx Development",
            url: "/services/offshore-spfx-development",
            description: "Custom SharePoint Framework extensions & Microsoft 365 web parts",
            icon: Code2,
          },
        ],
      },
      {
        title: "Legacy Modernization",
        subtitle: "Refactoring, cloud-native & microservices",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Legacy Modernization",
            url: "/services/legacy-application-modernization",
            description: "Monolith to microservices refactoring & cloud-native modernizations",
            icon: RefreshCw,
          },
        ],
      },
    ],
  },
  {
    id: "migration-modernization",
    title: "Cloud & Data Migration",
    description: "Cloud migrations across Tableau, SQL Server, ADF & Fabric",
    icon: CloudMigrationIcon,
    isCustomIcon: true,
    pillarTitle: "Cloud & Data Migration",
    pillarDescription:
      "Risk-free migrations across Tableau, SQL Server, Cognos, Alteryx, SSIS & Microsoft Fabric.",
    pillarCtaLabel: "Explore Migration Services",
    pillarCtaUrl: "/services/data-migration-services",
    rocketSubtitle: "Talk to our migration specialists for a seamless data transition.",
    bannerTitle: "Cloud Migration & Modernization",
    bannerSubtitle: "Risk-free migrations across Tableau, SQL Server, ADF & Microsoft Fabric",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. Tableau Migrations",
        description: "Full migration from Tableau Server to Tableau Cloud or Power BI.",
        url: "/services/tableau-migration-services",
        icon: BotFaceIcon,
      },
      {
        title: "02. Cloud Modernization",
        description: "Azure Synapse & ADF pipelines to Fabric with zero business downtime.",
        url: "/services/azure-synapse-to-microsoft-fabric-migration",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Tableau Migrations",
        subtitle: "Cloud & Power BI migrations",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Tableau Migration Services",
            url: "/services/tableau-migration-services",
            description: "Migrate legacy Tableau to cloud",
            icon: LineChart,
          },
          {
            label: "Tableau to Power BI Migration",
            url: "/services/tableau-to-power-bi-migration",
            description: "Convert Tableau dashboards to Power BI",
            icon: LineChart,
          },
          {
            label: "Tableau Server to Cloud",
            url: "/services/tableau-server-to-tableau-cloud-migration",
            description: "Move Tableau Server to Cloud",
            icon: Cloud,
          },
          {
            label: "SSRS to Power BI",
            url: "/services/ssrs-to-power-bi",
            description: "Modernize SSRS reports to Power BI",
            icon: FileText,
          },
          {
            label: "Crystal Reports to Power BI",
            url: "/services/crystal-reports-to-microsoft-power-bi",
            description: "Upgrade Crystal Reports to Power BI",
            icon: LineChart,
          },
          {
            label: "Crystal Reports to DevExpress",
            url: "/services/sap-crystal-reports-to-devexpress",
            description: "Modernize Crystal Reports with DevExpress",
            icon: FileText,
          },
          {
            label: "Qlik Sense to Power BI",
            url: "/services/qlik-sense-to-power-bi",
            description: "Convert Qlik Sense apps to Power BI",
            icon: LineChart,
          },
          {
            label: "SSIS to Databricks",
            url: "/services/ssis-to-databricks-migration",
            description: "Migrate SSIS packages to Databricks",
            icon: Database,
          },
          {
            label: "SAP BOBJ to Power BI & Fabric",
            url: "/services/sap-bobj-migration-to-power-bi-and-microsoft-fabric",
            description: "Transition SAP BOBJ to Microsoft",
            icon: Layers,
          },
        ],
      },
      {
        title: "Data Platform Migrations",
        subtitle: "Warehouse & SQL to Fabric",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Azure Synapse to Fabric",
            url: "/services/azure-synapse-to-microsoft-fabric-migration",
            description: "Modernize Synapse pools to Fabric",
            icon: Server,
          },
          {
            label: "Power BI to Microsoft Fabric",
            url: "/services/power-bi-to-microsoft-fabric-migration",
            description: "Enable Direct Lake in Fabric",
            icon: LineChart,
          },
          {
            label: "Databricks to Microsoft Fabric",
            url: "/services/databricks-to-microsoft-fabrics",
            description: "Migrate Databricks pipelines to Fabric",
            icon: Boxes,
          },
          {
            label: "Teradata to Databricks",
            url: "/services/teradata-to-databricks",
            description: "Modernize Teradata warehouse to Databricks",
            icon: Database,
          },
          {
            label: "Cognos to Microsoft Power BI",
            url: "/services/cognos-to-power-bi",
            description: "Migrate IBM Cognos to Power BI",
            icon: LineChart,
          },
          {
            label: "SQL Server to Microsoft Fabric",
            url: "/services/sql-server-to-microsoft-fabric-migration",
            description: "Migrate SQL Server warehouses to Fabric",
            icon: Database,
          },
          {
            label: "Synapse to Databricks",
            url: "/services/synapse-to-databricks",
            description: "Modernize Azure Synapse to Databricks",
            icon: Server,
          },
          {
            label: "IBM Netezza to Databricks",
            url: "/services/ibm-netezza-to-databricks",
            description: "Migrate Netezza appliances to Databricks",
            icon: Database,
          },
          {
            label: "IBM DataStage Modernization",
            url: "/services/ibm-datastage-modernization",
            description: "Modernize legacy IBM DataStage ETL",
            icon: Server,
          },
        ],
      },
      {
        title: "Pipeline & Model Migrations",
        subtitle: "Data pipeline & Direct Lake mode",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "ETL Process Optimization",
            url: "/services/etl-process-optimization",
            description: "Optimize ETL pipelines & data workflows",
            icon: Workflow,
          },
          {
            label: "Azure Data Factory to Fabric",
            url: "/services/azure-data-factory-to-microsoft-fabric-migration",
            description: "Move ADF pipelines to Fabric",
            icon: Factory,
          },
          {
            label: "Alteryx to Microsoft Fabric",
            url: "/services/alteryx-to-microsoft-fabric",
            description: "Modernize Alteryx workflows to Fabric",
            icon: Workflow,
          },
          {
            label: "Alteryx to Databricks",
            url: "/services/alteryx-to-databricks-migration",
            description: "Transition Alteryx pipelines to Databricks",
            icon: Workflow,
          },
          {
            label: "Informatica to Microsoft Fabric",
            url: "/services/information-to-microsoft-fabric",
            description: "Modernize Informatica workflows to Fabric",
            icon: Factory,
          },
          {
            label: "IBM DataStage to Databricks",
            url: "/services/ibm-datastage-to-databricks",
            description: "Convert DataStage .dsx jobs to Databricks",
            icon: Server,
          },
          {
            label: "Informatica to Databricks",
            url: "/services/informatica-to-databricks",
            description: "Migrate Informatica ETL to Databricks",
            icon: Factory,
          },
          {
            label: "Informatica to Alteryx",
            url: "/services/informatica-to-alteryx",
            description: "Transition Informatica workflows to Alteryx",
            icon: Workflow,
          },
          {
            label: "Informatica to Talend",
            url: "/services/informatica-to-talend",
            description: "Migrate Informatica pipelines to Talend",
            icon: Workflow,
          },
        ],
      },
    ],
  },
  {
    id: "testing-quality",
    title: "Quality Engineering & Assurance",
    description: "Continuous QA automation, security QA & AI testing",
    icon: ShieldCheckIcon,
    isCustomIcon: true,
    pillarTitle: "Quality Engineering & QA",
    pillarDescription:
      "Continuous test automation, security QA & autonomous agentic AI validation.",
    pillarCtaLabel: "Explore QA Services",
    pillarCtaUrl: "/quality-engineering/automation-testing-services",
    rocketSubtitle: "Talk to our QA architects for an automated testing audit.",
    bannerTitle: "Core Quality Engineering",
    bannerSubtitle: "Continuous automated testing, security QA & AI validation",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. Automation Testing",
        description: "Continuous automated test suites across web, mobile, API & enterprise apps.",
        url: "/quality-engineering/automation-testing-services",
        icon: BotFaceIcon,
      },
      {
        title: "02. Security Testing & VAPT",
        description: "Penetration testing, OWASP Top 10 vulnerability assessments & DevSecOps.",
        url: "/quality-engineering/security-testing-services",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Agentic AI Testing",
        description: "Testing AI agent hallucinations, drift, prompt injections & guardrails.",
        url: "/quality-engineering/agentic-ai-testing-services",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Automated QA & Security",
        subtitle: "Full-spectrum software & DevSecOps QA",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Automation Testing Services",
            url: "/quality-engineering/automation-testing-services",
            description: "Continuous automated test suites across web, mobile, API & enterprise apps",
            icon: Workflow,
          },
          {
            label: "Security Testing Services",
            url: "/quality-engineering/security-testing-services",
            description: "Penetration testing, OWASP Top 10 vulnerability assessments & DevSecOps",
            icon: ShieldCheck,
          },

        ],
      },
      {
        title: "AI Quality Assurance",
        subtitle: "Agent validation & guardrails",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Agentic AI Testing Services",
            url: "/quality-engineering/agentic-ai-testing-services",
            description: "Testing AI agent hallucinations, drift, prompt injections & guardrails",
            icon: BrainCircuit,
          },
        ],
      },
      {
        title: "Industry Software Testing",
        subtitle: "Domain compliance & logistics QA",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#FFEFE5]",
        badgeText: "text-[#FF5812]",
        links: [
          {
            label: "Healthcare Software Testing Services",
            url: "/industries/healthcare-software-testing-services",
            description: "HIPAA/FDA verification, EHR interoperability & digital health compliance QA",
            icon: HeartPulse,
          },
          {
            label: "Logistics Testing Services",
            url: "/quality-engineering/logistics-testing-services",
            description: "Comprehensive testing across TMS, WMS, EDI protocols & fleet logistics",
            icon: Truck,
          },
        ],
      },
    ],
  },
];


export const INDUSTRIES_NAV_DATA: ServiceCategoryData[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    icon: HeartPulseIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our healthcare tech architects for HIPAA-compliant solutions.",
    bannerTitle: "Healthcare Data & AI Solutions",
    bannerSubtitle: "Clinical AI copilots, hospital bed management & HIPAA QA",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. Healthcare Data & AI",
        description: "Custom AI diagnostic workflows, patient intake copilots & clinical documentation.",
        url: "/industries/healthcare-data-ai-solutions",
        icon: BotFaceIcon,
      },
      {
        title: "02. Healthcare QA & Testing",
        description: "HIPAA-compliant validation, EHR interoperability testing & clinical accuracy QA.",
        url: "/industries/healthcare-software-testing-services",
        icon: InterlockingChainIcon,
      },

    ],
    columns: [
      {
        title: "Healthcare Technology & Apps",
        subtitle: "Digital health platforms & mobile apps",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          {
            label: "Healthcare Technology Partner",
            url: "/industries/healthcare-technology-partner",
            description: "End-to-end digital health engineering, EHR integrations & HIPAA compliance",
          },
          {
            label: "Healthcare Data & AI Solutions",
            url: "/industries/healthcare-data-ai-solutions",
            description: "Clinical copilots, medical document AI & patient engagement platforms",
          },
          {
            label: "Healthcare Mobile App Development",
            url: "/industries/healthcare-mobile-app-development",
            description: "HIPAA-compliant iOS, Android & telehealth apps for patients and clinicians",
          },
          {
            label: "Healthcare Power Platform Solutions",
            url: "/industries/healthcare-power-platform-solutions",
            description: "HIPAA-ready Power Apps, Power Automate clinical workflows & FHIR apps",
          },
        ],
      },
      {
        title: "Healthcare QA & AI",
        subtitle: "HIPAA validation & agentic AI",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          {
            label: "Healthcare Software Testing Services",
            url: "/industries/healthcare-software-testing-services",
            description: "HIPAA-compliant software validation, EHR integration testing & security",
          },
          {
            label: "Healthcare Web Application Development",
            url: "/industries/healthcare-web-application-development",
            description: "HIPAA-compliant patient portals, EHR web platforms & clinical dashboards",
          },
          {
            label: "Healthcare Agentic AI Development",
            url: "/industries/healthcare-agentic-ai-development",
            description: "Intelligent healthcare AI agents, multi-agent systems & workflow automation",
          },
          {
            label: "Healthcare Migration to Microsoft Fabric",
            url: "/industries/healthcare-migration-to-microsoft-fabric",
            description: "Migrate healthcare warehouses, SSIS & EHR pipelines to HIPAA-ready OneLake",
          },
        ],
      },
    ],
  },
  {
    id: "logistics",
    title: "Logistics & Supply Chain",
    icon: TruckIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our supply chain engineers for route & WMS automation.",
    bannerTitle: "Logistics & Supply Chain",
    bannerSubtitle: "AI customs compliance, freight tracking & warehouse tools",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. Logistics Engineering",
        description: "AI-driven route optimization, automated document processing & carrier APIs.",
        url: "/industries/offshore-logistics-supply-chain-engineering",
        icon: BotFaceIcon,
      },
      {
        title: "02. Logistics Testing Services",
        description: "WMS/TMS load testing, customs compliance verification & EDI testing.",
        url: "/quality-engineering/logistics-testing-services",
        icon: InterlockingChainIcon,
      },
    ],
    columns: [
      {
        title: "Logistics Engineering",
        subtitle: "Route optimization & tracking",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          {
            label: "Logistics Engineering Excellence",
            url: "/industries/offshore-logistics-supply-chain-engineering",
            description: "AI route optimization, real-time tracking & warehouse software solutions",
          },
        ],
      },
      {
        title: "Logistics QA & Testing",
        subtitle: "WMS & customs QA testing",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          {
            label: "Logistics Testing Services",
            url: "/quality-engineering/logistics-testing-services",
            description: "Comprehensive testing across TMS, WMS, EDI protocols & fleet logistics",
          },
        ],
      },
    ],
  },
  {
    id: "ai-it-services",
    title: "AI for IT Services",
    icon: ServerIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our AIOps leads for autonomous service desk solutions.",
    bannerTitle: "AI for IT Services",
    bannerSubtitle: "Autonomous IT service desk, AIOps monitoring & Tier-1 ticket deflection",
    bannerExploreLabel: "",
    bannerExploreUrl: "",
    featureCards: [
      {
        title: "01. AI for IT Services & Solutions",
        description: "Intelligent Tier-1 ticket deflection and automated incident resolution pipelines.",
        url: "/industries/ai-for-it-services",
        icon: BotFaceIcon,
      },
    ],
    columns: [
      {
        title: "AI for IT Services",
        subtitle: "Tier-1 deflection & triage",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          {
            label: "AI for IT Services & Solutions",
            url: "/industries/ai-for-it-services",
            description: "Autonomous IT service desk, AIOps monitoring & Tier-1 ticket deflection",
          },
        ],
      },
    ],
  },
];

export const CASE_STUDIES_NAV_DATA: ServiceCategoryData[] = [
  {
    id: "cs-ai-automation",
    title: "AI & Automation",
    icon: BrainOutlineIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our AI leads for proven enterprise deployment case studies.",
    bannerTitle: "AI & Automation Case Studies",
    bannerSubtitle: "Autonomous agent networks, enterprise RAG copilots & LLM workflows",
    bannerExploreLabel: "Explore AI Case Studies",
    bannerExploreUrl: "/case-studies/ai",
    featureCards: [
      {
        title: "01. Multi-Agent Reasoning Swarms",
        description: "Deployed collaborative agent networks automating complex operations.",
        url: "/case-studies/ai",
        icon: BotFaceIcon,
      },
      {
        title: "02. Enterprise Knowledge RAG",
        description: "Hybrid vector search across 500k+ documents with zero hallucination.",
        url: "/case-studies/ai",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Document AI Pipeline",
        description: "Automated OCR extraction from invoices, contracts and claims at scale.",
        url: "/case-studies/ai",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Autonomous Systems",
        subtitle: "Agent networks & LangGraph",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          { label: "Multi-Agent Systems", url: "/case-studies/ai" },
          { label: "LangGraph Pipelines", url: "/case-studies/ai" },
        ],
      },
      {
        title: "Copilots & GenAI",
        subtitle: "Enterprise LLM applications",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          { label: "Enterprise Copilots", url: "/case-studies/ai" },
          { label: "Azure OpenAI Hub", url: "/case-studies/ai" },
        ],
      },
      {
        title: "Cognitive Automation",
        subtitle: "Document & speech intelligence",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#E6F9F0]",
        badgeText: "text-[#00A854]",
        links: [
          { label: "Document AI Workflows", url: "/case-studies/ai" },
          { label: "Voice AI & Speech", url: "/case-studies/ai" },
        ],
      },
    ],
  },
  {
    id: "cs-power-platform",
    title: "Power Apps & Platform",
    icon: LayoutDashboardIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our Microsoft architects for low-code transformation impact.",
    bannerTitle: "Power Platform Case Studies",
    bannerSubtitle: "Enterprise canvas apps, Dataverse architecture & Power Automate RPA",
    bannerExploreLabel: "Explore Platform Studies",
    bannerExploreUrl: "/case-studies/power-platform",
    featureCards: [
      {
        title: "01. Enterprise Canvas Apps",
        description: "Modernized legacy spreadsheet workflows into scalable canvas apps.",
        url: "/case-studies/power-platform",
        icon: BotFaceIcon,
      },
      {
        title: "02. Multi-Stage RPA Flows",
        description: "Power Automate bots synchronizing ERP, CRM & email approval chains.",
        url: "/case-studies/power-platform",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Model-Driven Architecture",
        description: "Scalable Dataverse database design with enterprise role-based security.",
        url: "/case-studies/power-platform",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Low-Code Apps",
        subtitle: "Canvas & model-driven solutions",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          { label: "Canvas & Model-Driven Apps", url: "/case-studies/power-platform" },
        ],
      },
      {
        title: "RPA & Workflows",
        subtitle: "Power Automate bots",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          { label: "Power Automate Solutions", url: "/case-studies/power-platform" },
        ],
      },
      {
        title: "Dataverse Integration",
        subtitle: "Enterprise data model",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#E6F9F0]",
        badgeText: "text-[#00A854]",
        links: [
          { label: "Dataverse Architecture", url: "/case-studies/power-platform" },
        ],
      },
    ],
  },
  {
    id: "cs-data-analytics",
    title: "Data & Analytics",
    icon: BarChartIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our data leads for BI telemetry & lakehouse modernization.",
    bannerTitle: "Data & Analytics Case Studies",
    bannerSubtitle: "Executive Power BI dashboards, Microsoft Fabric lakehouse & Databricks",
    bannerExploreLabel: "Explore Data Studies",
    bannerExploreUrl: "/case-studies/data-analytics",
    featureCards: [
      {
        title: "01. Executive Power BI",
        description: "High-performance telemetry dashboards tracking real-time enterprise KPIs.",
        url: "/case-studies/data-analytics",
        icon: BotFaceIcon,
      },
      {
        title: "02. Fabric Lakehouse",
        description: "Unified OneLake storage with Direct Lake semantic models for zero-copy queries.",
        url: "/case-studies/data-analytics",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Cloud Data Engineering",
        description: "Databricks and Snowflake scalable data pipelines processing billions of rows.",
        url: "/case-studies/data-analytics",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Power BI Analytics",
        subtitle: "Executive KPI portals",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          { label: "Power BI Executive Portals", url: "/case-studies/data-analytics" },
        ],
      },
      {
        title: "Fabric Lakehouse",
        subtitle: "OneLake migrations",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          { label: "OneLake Migrations", url: "/case-studies/data-analytics" },
        ],
      },
      {
        title: "Cloud Warehouses",
        subtitle: "Databricks & Snowflake",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#E6F9F0]",
        badgeText: "text-[#00A854]",
        links: [
          { label: "Databricks & Snowflake", url: "/case-studies/data-analytics" },
        ],
      },
    ],
  },
  {
    id: "cs-sharepoint-spfx",
    title: "SharePoint & SPFx",
    icon: BuildingIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our M365 architects for digital workplace transformations.",
    bannerTitle: "SharePoint & SPFx Case Studies",
    bannerSubtitle: "Corporate intranets, custom SPFx web parts & Microsoft 365 hubs",
    bannerExploreLabel: "Explore SharePoint Studies",
    bannerExploreUrl: "/case-studies/sharepoint",
    featureCards: [
      {
        title: "01. Enterprise Intranets",
        description: "Modern SharePoint Online portals uniting distributed global workforces.",
        url: "/case-studies/sharepoint",
        icon: BotFaceIcon,
      },
      {
        title: "02. Custom SPFx Extensions",
        description: "React-powered SPFx web parts integrated with Microsoft Teams & Graph.",
        url: "/case-studies/sharepoint",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Document Management",
        description: "Automated retention policies, metadata tagging & search optimization.",
        url: "/case-studies/sharepoint",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Intranet Portals",
        subtitle: "SharePoint Online modern hubs",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          { label: "SharePoint Online Modern Hubs", url: "/case-studies/sharepoint" },
        ],
      },
      {
        title: "SPFx Engineering",
        subtitle: "Custom SPFx solutions",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          { label: "Custom SPFx Solutions", url: "/case-studies/sharepoint" },
        ],
      },
      {
        title: "M365 Collaboration",
        subtitle: "Teams & Viva integrations",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#E6F9F0]",
        badgeText: "text-[#00A854]",
        links: [
          { label: "Teams & Viva Integrations", url: "/case-studies/sharepoint" },
        ],
      },
    ],
  },
  {
    id: "cs-mobile-apps",
    title: "Mobile Applications",
    icon: SmartphoneIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our mobile leads for iOS, Android & cross-platform apps.",
    bannerTitle: "Mobile Engineering Case Studies",
    bannerSubtitle: "Native iOS, Android & cross-platform Flutter/React Native solutions",
    bannerExploreLabel: "Explore Mobile Studies",
    bannerExploreUrl: "/case-studies/mobile",
    featureCards: [
      {
        title: "01. Native iOS & Android",
        description: "High-fidelity mobile apps with offline synchronization & biometric auth.",
        url: "/case-studies/mobile",
        icon: BotFaceIcon,
      },
      {
        title: "02. Cross-Platform Speed",
        description: "Unified codebase apps delivering 60fps performance across devices.",
        url: "/case-studies/mobile",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Mobile Cloud Sync",
        description: "Real-time WebSocket event streaming and low-latency API backends.",
        url: "/case-studies/mobile",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Native Apps",
        subtitle: "iOS & Android engineering",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          { label: "iOS & Android Engineering", url: "/case-studies/mobile" },
        ],
      },
      {
        title: "Cross-Platform",
        subtitle: "Flutter & React Native",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          { label: "Flutter & React Native", url: "/case-studies/mobile" },
        ],
      },
      {
        title: "Mobile Backends",
        subtitle: "Cloud API integration",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#E6F9F0]",
        badgeText: "text-[#00A854]",
        links: [
          { label: "Cloud API Integration", url: "/case-studies/mobile" },
        ],
      },
    ],
  },
  {
    id: "cs-web-apps",
    title: "Web Applications",
    icon: CodeBracketsIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our full-stack leads for cloud-native web SaaS applications.",
    bannerTitle: "Web Engineering Case Studies",
    bannerSubtitle: "Next.js SaaS platforms, scalable web portals & microservices",
    bannerExploreLabel: "Explore Web Studies",
    bannerExploreUrl: "/case-studies/web",
    featureCards: [
      {
        title: "01. SaaS Platforms",
        description: "Multi-tenant cloud applications serving millions of active users.",
        url: "/case-studies/web",
        icon: BotFaceIcon,
      },
      {
        title: "02. High-Traffic Portals",
        description: "Sub-second response times with edge caching and serverless compute.",
        url: "/case-studies/web",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. Cloud Microservices",
        description: "Resilient event-driven architectures deployed on AWS and Azure Kubernetes.",
        url: "/case-studies/web",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "SaaS Engineering",
        subtitle: "Full-stack SaaS platforms",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          { label: "Full-Stack SaaS Platforms", url: "/case-studies/web" },
        ],
      },
      {
        title: "Next.js Portals",
        subtitle: "Modern Next.js solutions",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          { label: "Modern Next.js Solutions", url: "/case-studies/web" },
        ],
      },
      {
        title: "Microservices",
        subtitle: "Cloud microservices",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#E6F9F0]",
        badgeText: "text-[#00A854]",
        links: [
          { label: "Cloud Microservices", url: "/case-studies/web" },
        ],
      },
    ],
  },
  {
    id: "cs-healthcare",
    title: "Healthcare & Life Sciences",
    icon: HeartPulseIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our healthcare engineers for HIPAA compliance case studies.",
    bannerTitle: "Healthcare Case Studies",
    bannerSubtitle: "Clinical AI copilots, hospital bed management & HIPAA compliance",
    bannerExploreLabel: "Explore Healthcare Studies",
    bannerExploreUrl: "/case-studies?industry=healthcare",
    featureCards: [
      {
        title: "01. Clinical Intake AI",
        description: "Reduced patient onboarding wait times by 75% with automated intake copilots.",
        url: "/case-studies?industry=healthcare",
        icon: BotFaceIcon,
      },
      {
        title: "02. Bed Management Portal",
        description: "Real-time bed availability tracking integrated with hospital EHR systems.",
        url: "/case-studies?industry=healthcare",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. HIPAA Audit QA",
        description: "Zero compliance violations across comprehensive third-party VAPT audits.",
        url: "/case-studies?industry=healthcare",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Clinical Copilots",
        subtitle: "Patient intake AI systems",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          { label: "Patient Intake AI Systems", url: "/case-studies?industry=healthcare" },
        ],
      },
      {
        title: "Hospital Operations",
        subtitle: "EHR bed management portals",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          { label: "EHR Bed Management Portals", url: "/case-studies?industry=healthcare" },
        ],
      },
      {
        title: "Security & Compliance",
        subtitle: "HIPAA QA & security audits",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#E6F9F0]",
        badgeText: "text-[#00A854]",
        links: [
          { label: "HIPAA QA & Security Audits", url: "/case-studies?industry=healthcare" },
        ],
      },
    ],
  },
  {
    id: "cs-logistics",
    title: "Logistics & Supply Chain",
    icon: TruckIcon,
    isCustomIcon: true,
    rocketSubtitle: "Talk to our supply chain architects for warehouse & fleet case studies.",
    bannerTitle: "Logistics Case Studies",
    bannerSubtitle: "AI customs compliance, freight tracking & warehouse intelligence",
    bannerExploreLabel: "Explore Logistics Studies",
    bannerExploreUrl: "/case-studies?industry=logistics",
    featureCards: [
      {
        title: "01. Customs AI Compliance",
        description: "Automated bill-of-lading classification accelerating clearance times.",
        url: "/case-studies?industry=logistics",
        icon: BotFaceIcon,
      },
      {
        title: "02. Freight Telemetry",
        description: "End-to-end container tracking with predictive ETA machine learning models.",
        url: "/case-studies?industry=logistics",
        icon: InterlockingChainIcon,
      },
      {
        title: "03. WMS Load Testing",
        description: "Stress-tested enterprise warehouse management system handling peak loads.",
        url: "/case-studies?industry=logistics",
        icon: NeuralPlatformIcon,
      },
    ],
    columns: [
      {
        title: "Customs AI",
        subtitle: "Automated document clearance",
        icon: IsometricLayersIcon,
        badgeBg: "bg-[#EEF0FF]",
        badgeText: "text-[#5551FF]",
        links: [
          { label: "Automated Document Clearance", url: "/case-studies?industry=logistics" },
        ],
      },
      {
        title: "Freight Intelligence",
        subtitle: "Container telemetry portals",
        icon: SettingsGearIcon,
        badgeBg: "bg-[#E6F7FF]",
        badgeText: "text-[#0091FF]",
        links: [
          { label: "Container Telemetry Portals", url: "/case-studies?industry=logistics" },
        ],
      },
      {
        title: "Warehouse Performance",
        subtitle: "WMS performance testing",
        icon: ClusterNodesIcon,
        badgeBg: "bg-[#E6F9F0]",
        badgeText: "text-[#00A854]",
        links: [
          { label: "WMS Performance Testing", url: "/case-studies?industry=logistics" },
        ],
      },
    ],
  },
];

function getMegaItemIcon(label: string, url: string) {
  const key = `${label} ${url}`.toLowerCase();
  if (key.includes("chatbot") || key.includes("voice") || key.includes("sonic")) return MessageSquare;
  if (key.includes("rag") || key.includes("document")) return FileSearch;
  if (key.includes("multi-agent") || key.includes("langgraph") || key.includes("orchestrat")) return Layers;
  if (key.includes("agent") || key.includes("copilot") || key.includes("bedrock")) return Users;
  if (key.includes("automation") || key.includes("workflow") || key.includes("consulting")) return Workflow;
  if (key.includes("power bi") || key.includes("analytics") || key.includes("tableau")) return LineChart;
  if (key.includes("fabric") || key.includes("databricks") || key.includes("snowflake") || key.includes("sql") || key.includes("synapse") || key.includes("data factory")) return Database;
  if (key.includes("power platform") || key.includes("power apps")) return LayoutDashboard;
  if (key.includes("mobile")) return Smartphone;
  if (key.includes("web") || key.includes("sharepoint") || key.includes("spfx") || key.includes("modernization")) return Code2;
  if (key.includes("healthcare")) return HeartPulse;
  if (key.includes("logistics")) return Truck;
  if (key.includes("it services")) return Server;
  if (key.includes("security") || key.includes("testing") || key.includes("qa")) return ShieldCheck;
  return Cpu;
}

function useHoverIntent<T>(initialValue: T, delayMs = 85) {
  const [value, setValue] = useState<T>(initialValue);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const setImmediate = useCallback(
    (next: T) => {
      cancel();
      setValue(next);
    },
    [cancel],
  );

  const schedule = useCallback(
    (next: T) => {
      cancel();
      if (delayMs <= 0) {
        setValue(next);
        return;
      }
      timerRef.current = setTimeout(() => {
        setValue(next);
      }, delayMs);
    },
    [cancel, delayMs],
  );

  useEffect(() => cancel, [cancel]);

  return { value, setImmediate, schedule, cancel };
}

const prefetchedMegaRoutes = new Set<string>();

/**
 * Mega-menu Link wrapper that keeps viewport prefetching disabled (`prefetch={false}`)
 * across offscreen/idle menu items and triggers `router.prefetch` on hover, focus, or touch start.
 */
function MegaMenuLink({
  href,
  prefetch = false,
  onMouseEnter,
  onFocus,
  onTouchStart,
  ...props
}: React.ComponentProps<typeof Link>) {
  const router = useRouter();

  const prefetchTarget = useCallback(() => {
    if (typeof href !== "string" || !href.startsWith("/")) return;
    if (
      typeof window !== "undefined" &&
      `${window.location.pathname}${window.location.search}` === href
    ) {
      return;
    }
    if (prefetchedMegaRoutes.has(href)) return;
    prefetchedMegaRoutes.add(href);
    try {
      router.prefetch(href);
    } catch {
      prefetchedMegaRoutes.delete(href);
    }
  }, [href, router]);

  return (
    <Link
      href={href}
      prefetch={prefetch}
      onMouseEnter={(e) => {
        prefetchTarget();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        prefetchTarget();
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        prefetchTarget();
        onTouchStart?.(e);
      }}
      {...props}
    />
  );
}

export const UnifiedMegaMenu = memo(function UnifiedMegaMenu({
  categories,
  onClose,
  menuKind = "services",
}: {
  categories: ServiceCategoryData[];
  onClose: () => void;
  menuKind?: "services" | "industries";
}) {
  const {
    value: activeCategoryIdx,
    setImmediate: setActiveIdxImmediate,
    schedule: scheduleActiveIdx,
    cancel: cancelActiveIdx,
  } = useHoverIntent<number>(0, 0);

  const preparedCategories = useMemo(
    () =>
      categories.map((cat) => {
        const primaryPillar = cat.featureCards[0];
        const columnUrlSet = new Set(
          cat.columns.flatMap((col) => col.links.map((link) => link.url))
        );

        const extraPillars = cat.featureCards
          .slice(1)
          .filter((card) => card.url !== primaryPillar?.url && !columnUrlSet.has(card.url))
          .map((card) => {
            const title = card.title.replace(/^\d+\.\s*/, "");
            return {
              title,
              description: card.description,
              url: card.url,
              Icon: getMegaItemIcon(title, card.url),
            };
          });

        const links = [
          ...extraPillars,
          ...cat.columns.flatMap((col) =>
            col.links.map((link) => ({
              title: link.label,
              description: link.description,
              url: link.url,
              Icon: getMegaItemIcon(link.label, link.url),
            }))
          ),
        ];

        return {
          category: cat,
          primaryPillar,
          links,
          useThreeCols: links.length > 8,
        };
      }),
    [categories]
  );

  const safeActiveIdx =
    activeCategoryIdx < preparedCategories.length ? activeCategoryIdx : 0;
  const activeEntry = preparedCategories[safeActiveIdx];
  const currentCategory = activeEntry.category;
  const primaryPillar = activeEntry.primaryPillar;

  const tabColsClass =
    categories.length === 6
      ? "grid-cols-6"
      : categories.length === 5
        ? "grid-cols-5"
        : categories.length === 3
          ? "grid-cols-3"
          : "grid-cols-4";

  return (
    <div
      data-lenis-prevent
      tabIndex={-1}
      className="mx-auto w-full max-w-[1440px] max-h-[calc(100dvh-92px)] flex flex-col overflow-y-auto overscroll-contain rounded-[20px] xl:rounded-[22px] border border-black/[0.08] bg-white shadow-[0_24px_70px_-15px_rgba(10,10,26,0.14),0_4px_16px_rgba(0,0,0,0.04)] focus:outline-none"
    >
      <div className="flex flex-col lg:flex-row items-stretch flex-1 min-h-0">
        {/* Left Advanced Crimson-Orange Architectural Sidebar */}
        <div className="relative w-full lg:w-[228px] xl:w-[256px] shrink-0 overflow-hidden bg-gradient-to-br from-[#FF7A2F] via-[#F24212] to-[#991B1B] p-3.5 xl:p-4 flex flex-col justify-between text-white border-b lg:border-b-0 lg:border-r border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
          {/* Layered Red-Orange Mesh Lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: [
                "radial-gradient(100% 75% at 10% 4%, rgba(255, 145, 68, 0.85) 0%, rgba(255, 88, 18, 0.25) 45%, transparent 72%)",
                "radial-gradient(90% 80% at 92% 45%, rgba(220, 38, 38, 0.78) 0%, rgba(185, 28, 28, 0.3) 50%, transparent 76%)",
                "radial-gradient(110% 75% at 22% 100%, rgba(110, 14, 18, 0.9) 0%, rgba(153, 27, 27, 0.42) 48%, transparent 78%)",
              ].join(", "),
            }}
          />

          {/* Subtle Precision Micro-Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.065) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage:
                "radial-gradient(ellipse 95% 85% at 75% 25%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.25) 65%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 95% 85% at 75% 25%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.25) 65%, transparent 100%)",
            }}
          />

          {/* Architectural Orbital Arcs */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 360"
            className="pointer-events-none absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Concentric precision orbital rings */}
            <circle cx="235" cy="40" r="108" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <circle cx="235" cy="40" r="148" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
          </svg>

          <div className="relative z-20 flex flex-col justify-between h-full gap-2.5 xl:gap-3">
            <div>
              <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFE4D6]" />
                <span>{menuKind === "industries" ? "Industry AI & Data" : "AI & Data Studio"}</span>
              </div>

              <h2 className="text-[17px] xl:text-[21px] font-black text-white tracking-tight leading-tight drop-shadow-[0_1px_2px_rgba(127,29,29,0.35)]">
                {menuKind === "industries"
                  ? "Industries We Serve"
                  : "AI, Data & Cloud Engineering"}
              </h2>

              <p className="mt-1.5 text-[11px] xl:text-[12px] text-white/90 leading-snug">
                {menuKind === "industries"
                  ? "Domain-tuned AI agents, modern data platforms, and compliant cloud engineering built for high-scale industries."
                  : "Deploy autonomous AI agents, Microsoft Fabric lakehouses, Power BI analytics, and scalable cloud-native platforms."}
              </p>

              {/* AI & Data Capability Highlights */}
              <div className="mt-2.5 xl:mt-3 space-y-1.5 xl:space-y-2">
                {(menuKind === "industries"
                  ? [
                    {
                      icon: <Sparkles className="h-3.5 w-3.5 xl:h-4 xl:w-4" />,
                      text: "Clinical AI Copilots & HIPAA QA",
                    },
                    {
                      icon: <Database className="h-3.5 w-3.5 xl:h-4 xl:w-4" />,
                      text: "Supply Chain & Freight Telemetry",
                    },
                    {
                      icon: <Cloud className="h-3.5 w-3.5 xl:h-4 xl:w-4" />,
                      text: "Autonomous IT Service Desk & AIOps",
                    },
                    {
                      icon: <ShieldCheck className="h-3.5 w-3.5 xl:h-4 xl:w-4" />,
                      text: "Enterprise Compliance & Security",
                    },
                  ]
                  : [
                    {
                      icon: <Sparkles className="h-3.5 w-3.5 xl:h-4 xl:w-4" />,
                      text: "Agentic AI, Copilots & Enterprise RAG",
                    },
                    {
                      icon: <Database className="h-3.5 w-3.5 xl:h-4 xl:w-4" />,
                      text: "Microsoft Fabric, Power BI & Databricks",
                    },
                    {
                      icon: <Cloud className="h-3.5 w-3.5 xl:h-4 xl:w-4" />,
                      text: "Power Platform & Cloud Modernization",
                    },
                    {
                      icon: <ShieldCheck className="h-3.5 w-3.5 xl:h-4 xl:w-4" />,
                      text: "Automated QA & AI Security Testing",
                    },
                  ]
                ).map((item, index) => (
                  <div key={index} className="flex items-center gap-2 xl:gap-2.5">
                    <span className="flex h-6 w-6 xl:h-6.5 xl:w-6.5 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                      {item.icon}
                    </span>
                    <span className="text-[11px] xl:text-[12px] font-semibold text-white/95 leading-snug">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Sidebar Footer */}
            <div className="relative z-20 shrink-0 pt-2.5 flex flex-col gap-2">

              {/* Primary CTA */}
              <MegaMenuLink
                href="/contact"
                onClick={onClose}
                className="group/cta relative z-20 w-full flex items-center justify-between gap-2 rounded-xl bg-white hover:bg-[#FFF4EE] px-3.5 py-2.5 xl:py-3 text-[#C81E1E] shadow-[0_8px_24px_rgba(68,8,10,0.22)] transition-colors duration-150 active:scale-[0.98]"
              >
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[11px] xl:text-[12px] font-extrabold tracking-tight">
                    Let&apos;s Discuss Your Project
                  </span>
                  <span className="text-[9px] xl:text-[10px] font-medium text-[#8F4540]">
                    Tell us what you need. We&apos;ll help you get started.
                  </span>
                </span>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF5812] text-white transition-all duration-200 group-hover/cta:bg-[#C81E1E] group-hover/cta:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </MegaMenuLink>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-2.5 text-[8px] xl:text-[9px] font-semibold tracking-wide text-white/80">
                <span>ISO 27001</span>
                <span className="h-1 w-1 rounded-full bg-white/40" />
                <span>NDA Protected</span>
                <span className="h-1 w-1 rounded-full bg-white/40" />
                <span>13+ Years Experience</span>
              </div>

            </div>
          </div>
        </div>

        {/* Right Main Content Area */}
        <div className="flex-1 p-2.5 xl:p-3.5 flex flex-col justify-between min-w-0 min-h-0 bg-white">
          {/* Top Horizontal Category Tabs Strip */}
          <div
            className="relative rounded-2xl border border-slate-200/80 bg-white p-1 shadow-[0_2px_10px_rgba(15,23,42,0.03)] shrink-0"
            onMouseLeave={cancelActiveIdx}
          >
            <div className={cn("relative grid", tabColsClass)}>
              {/* GPU-composited sliding active tab pill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 p-0.5 transform-gpu transition-transform duration-120 ease-out motion-reduce:transition-none"
                style={{
                  width: `${100 / categories.length}%`,
                  transform: `translate3d(${safeActiveIdx * 100}%, 0, 0)`,
                }}
              >
                <div className="h-full w-full rounded-xl bg-[#FF5812] shadow-[0_6px_16px_rgba(255,88,18,0.26)]" />
              </div>

              {categories.map((cat, idx) => {
                const isActive = idx === safeActiveIdx;
                const Icon = cat.id === "ai-automation" ? Sparkles : cat.icon;
                const preserveMultiColorIcon = cat.id === "microsoft-data";

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => scheduleActiveIdx(idx)}
                    onFocus={() => setActiveIdxImmediate(idx)}
                    onClick={() => setActiveIdxImmediate(idx)}
                    className={cn(
                      "relative z-10 flex flex-col items-center justify-center gap-1 px-2 py-1.5 xl:py-2 rounded-xl text-center transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45",
                      isActive
                        ? "text-white"
                        : "text-[#0F172A] hover:bg-[#FFF6F1]/70"
                    )}
                  >
                    <div
                      className={cn(
                        "flex items-center justify-center",
                        isActive && preserveMultiColorIcon && "rounded-md bg-white p-0.5 shadow-2xs"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-4 h-4 xl:w-5 xl:h-5 shrink-0",
                          preserveMultiColorIcon
                            ? ""
                            : isActive
                              ? "text-white"
                              : "text-[#0F172A]"
                        )}
                      />
                    </div>
                    <span
                      className={cn(
                        "text-[11px] xl:text-[13px] font-bold leading-snug select-none",
                        isActive ? "text-white" : "text-[#0F172A]"
                      )}
                    >
                      {cat.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Middle Section: Static Shell + Pre-rendered Stacked Tab Panels (Zero DOM remounts) */}
          <div className="flex items-stretch gap-3 xl:gap-4 flex-1 min-h-0 overflow-hidden pt-2 xl:pt-2.5">
            {/* Center Column: Pre-rendered Stacked Service Grids + Static Case Studies Footer */}
            <div className="flex-1 min-w-0 min-h-0 flex flex-col justify-between">
              <div className="grid grid-cols-1 grid-rows-1 flex-1 min-h-0 relative">
                {preparedCategories.map(({ category, links, useThreeCols }, idx) => {
                  const isTabActive = idx === safeActiveIdx;
                  return (
                    <div
                      key={category.id}
                      aria-hidden={!isTabActive}
                      inert={!isTabActive ? true : undefined}
                      className={cn(
                        "col-start-1 row-start-1 flex flex-col min-h-0 overflow-hidden transform-gpu transition-opacity duration-120 ease-out motion-reduce:transition-none",
                        isTabActive
                          ? "opacity-100 pointer-events-auto z-10"
                          : "opacity-0 pointer-events-none z-0"
                      )}
                    >
                      <div className={cn("shrink-0", useThreeCols ? "mb-1.5" : "mb-2.5")}>
                        <h3 className="text-[17px] xl:text-[21px] font-black text-[#0F172A] tracking-tight leading-tight">
                          {category.title}
                        </h3>
                        <p className="mt-0.5 text-[11.5px] xl:text-[13px] text-slate-600 leading-snug">
                          {category.description || category.bannerSubtitle}
                        </p>
                      </div>

                      <div
                        data-lenis-prevent
                        className={cn(
                          "grid content-start min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1",
                          useThreeCols
                            ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-2.5 xl:gap-x-3 gap-y-1"
                            : "grid-cols-1 md:grid-cols-2 gap-x-3.5 xl:gap-x-4 gap-y-2"
                        )}
                      >
                        {links.map((item, linkIdx) => {
                          const ItemIcon = item.Icon;
                          return (
                            <MegaMenuLink
                              key={`${item.url}-${item.title}-${linkIdx}`}
                              href={item.url}
                              onClick={onClose}
                              className={cn(
                                "group/item flex items-center rounded-xl transition-colors duration-150 hover:bg-[#FFF4EE]",
                                useThreeCols ? "gap-2 px-1.5 py-0.5" : "gap-2.5 px-2 py-1.5"
                              )}
                            >
                              <div
                                className={cn(
                                  "flex shrink-0 items-center justify-center rounded-lg border border-[#FFD4BD] bg-[#FFF8F4] text-[#FF5812] transition-[transform,background-color,color,border-color] duration-150 group-hover/item:scale-105 group-hover/item:bg-[#FF5812] group-hover/item:text-white group-hover/item:border-[#FF5812]",
                                  useThreeCols ? "h-7 w-7" : "h-8 w-8 xl:h-9 xl:w-9"
                                )}
                              >
                                <ItemIcon
                                  className={cn(useThreeCols ? "h-3.5 w-3.5" : "h-4 w-4", "shrink-0")}
                                  strokeWidth={1.85}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div
                                  className={cn(
                                    "font-bold text-[#0F172A] group-hover/item:text-[#FF5812] transition-colors duration-150 leading-tight",
                                    useThreeCols ? "text-[11.5px] xl:text-[12.5px]" : "text-[12.5px] xl:text-[13.5px]"
                                  )}
                                >
                                  {item.title}
                                </div>
                                {item.description && (
                                  <p
                                    className={cn(
                                      "mt-0.5 text-slate-500",
                                      useThreeCols
                                        ? "text-[10px] xl:text-[11px] leading-[1.26]"
                                        : "text-[11px] xl:text-[12px] leading-snug"
                                    )}
                                  >
                                    {item.description}
                                  </p>
                                )}
                              </div>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FF5812] transition-transform duration-150 group-hover/item:translate-x-0.5" />
                            </MegaMenuLink>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Case Studies Footer (Static — never remounts on tab switch) */}
              {/* <div className="border-t border-slate-100 shrink-0 mt-1.5 pt-1.5 xl:mt-2 xl:pt-2">
                <div className="relative overflow-hidden rounded-xl border border-[#FFE1D2] bg-gradient-to-br from-[#FFF8F4] via-white to-[#FFF0E8] px-3 xl:px-3.5 py-1.5 xl:py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 xl:gap-3">
                  <div className="flex items-center gap-2.5 xl:gap-3 min-w-0">
                    <div className="flex h-8 w-8 xl:h-9 xl:w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF5812] shadow-sm">
                      <BookOpen className="h-4 w-4 xl:h-4.5 xl:w-4.5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[12.5px] xl:text-[14px] font-extrabold tracking-tight text-[#0F172A] leading-tight">
                        Real Results. Proven Expertise.
                      </h4>
                      <p className="mt-0.5 text-[10.5px] xl:text-[12px] leading-snug text-slate-600">
                        Discover how we turn complex business challenges into meaningful outcomes through technology and innovation.
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/case-studies"
                    prefetch={false}
                    onClick={onClose}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFF2EB] border border-[#FFCEB5] hover:bg-[#FF5812] hover:text-white hover:border-[#FF5812] px-3 xl:px-3.5 py-1 xl:py-1.5 text-[11px] xl:text-[12px] font-extrabold text-[#EA580C] transition-colors duration-150"
                  >
                    <span>Explore Our Case Studies</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
const ServicesCategoryPanel = memo(function ServicesCategoryPanel({
  cat,
  isTabActive,
  onClose,
}: {
  cat: ServiceCategoryData;
  isTabActive: boolean;
  onClose: () => void;
}) {
  return (
    <div
      aria-hidden={!isTabActive}
      inert={!isTabActive ? true : undefined}
      className={cn(
        "col-start-1 row-start-1 flex flex-col justify-between gap-2 min-w-0 transform-gpu transition-opacity duration-120 ease-out motion-reduce:transition-none",
        isTabActive
          ? "opacity-100 pointer-events-auto z-10"
          : "opacity-0 pointer-events-none z-0"
      )}
    >
      {/* Category Title & Subtitle */}
      <div className="px-0.5">
        <h3 className="text-[18px] xl:text-[21px] font-black text-[#111827] tracking-tight leading-tight">
          {cat.title}
        </h3>
        {cat.description && (
          <p className="text-[12px] xl:text-[13px] text-slate-500 mt-0.5 leading-snug">
            {cat.description}
          </p>
        )}
      </div>

      {/* Responsive Columns Grid (adapts cleanly for 2-col Cybersecurity and 3-col categories) */}
      <div
        className={cn(
          "grid gap-2.5 items-stretch flex-1",
          cat.columns.length === 1
            ? "grid-cols-1"
            : cat.columns.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
        )}
      >
        {cat.columns.map((col) => {
          const ColIcon = col.icon;
          const isCompact = col.links.length > 4;

          return (
            <div
              key={col.title}
              className="rounded-2xl border border-[#ECE8E4] bg-white p-3 flex flex-col min-w-0"
            >
              {col.subGroups && col.subGroups.length > 0 ? (
                <div className="flex flex-col divide-y divide-slate-100 gap-2">
                  {col.subGroups.map((group, gIdx) => {
                    const GroupIcon = group.icon;
                    return (
                      <div key={group.title} className={cn("flex flex-col", gIdx > 0 && "pt-2")}>
                        <div className="flex items-start gap-2.5 mb-2">
                          {group.customBrandIcon ? (
                            <div className="w-10 h-10 flex items-center justify-center shrink-0">
                              <GroupIcon className="w-9 h-9 shrink-0" />
                            </div>
                          ) : (
                            <div
                              className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                                group.badgeBg || "bg-[#FFEFE5]",
                                group.badgeText || "text-[#FF5812]"
                              )}
                            >
                              <GroupIcon className="w-5 h-5 shrink-0" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <h4 className="text-[14.5px] xl:text-[15px] font-bold text-[#111827] leading-tight">
                              {group.title}
                            </h4>
                            <p className="text-[12px] xl:text-[12.5px] text-slate-500 font-normal leading-snug mt-0.5">
                              {group.subtitle}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col divide-y divide-slate-100/90">
                          {group.links.map((link) => {
                            const LinkIcon = link.icon || ArrowRight;
                            return (
                              <MegaMenuLink
                                key={link.label}
                                href={link.url}
                                onClick={onClose}
                                className="group/item flex items-center justify-between gap-2 py-1.5 text-left transition-colors"
                              >
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <span className="w-7.5 h-7.5 rounded-lg bg-[#FFF5F0] text-[#FF5812] flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-[#FFE5D6] transition-colors">
                                    <LinkIcon className="w-4.5 h-4.5 shrink-0" />
                                  </span>
                                  <div className="min-w-0">
                                    <span className="text-[13px] xl:text-[13.5px] font-bold text-[#111827] group-hover/item:text-[#FF5812] transition-colors block leading-tight">
                                      {link.label}
                                    </span>
                                    {link.description && (
                                      <span className="text-[11.5px] xl:text-[12px] text-slate-500 group-hover/item:text-slate-600 font-normal leading-snug mt-0.5 block">
                                        {link.description}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#FF5812] shrink-0 transition-transform duration-150 group-hover/item:translate-x-0.5" />
                              </MegaMenuLink>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <>
                  {/* Card Header */}
                  <div className="flex items-start gap-2.5 mb-1.5">
                    {col.customBrandIcon ? (
                      <div className="w-11 h-11 flex items-center justify-center shrink-0">
                        <ColIcon className="w-9.5 h-9.5 shrink-0" />
                      </div>
                    ) : (
                      <div
                        className={cn(
                          "w-10.5 h-10.5 rounded-full flex items-center justify-center shrink-0",
                          col.badgeBg || "bg-[#FFEFE5]",
                          col.badgeText || "text-[#FF5812]"
                        )}
                      >
                        <ColIcon className="w-5.5 h-5.5 shrink-0" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="text-[14.5px] xl:text-[15px] font-bold text-[#111827] leading-tight">
                        {col.title}
                      </h4>
                      <p className="text-[12px] xl:text-[12.5px] text-slate-500 font-normal leading-snug mt-0.5">
                        {col.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Links List */}
                  {isCompact ? (
                    <div className="flex flex-col divide-y divide-slate-100/90">
                      {col.links.map((link) => {
                        const LinkIcon = link.icon || ArrowRight;
                        return (
                          <MegaMenuLink
                            key={link.label}
                            href={link.url}
                            onClick={onClose}
                            className="group/item flex items-center justify-between gap-2 py-1 text-left transition-colors"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span className="w-7.5 h-7.5 rounded-lg bg-[#FFF5F0] text-[#FF5812] flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-[#FFE5D6] transition-colors">
                                <LinkIcon className="w-4.5 h-4.5 shrink-0" />
                              </span>
                              <div className="min-w-0">
                                <span className="text-[13px] xl:text-[13.5px] font-bold text-[#111827] group-hover/item:text-[#FF5812] transition-colors block leading-tight">
                                  {link.label}
                                </span>
                                {link.description && (
                                  <span className="text-[11.5px] xl:text-[12px] text-slate-500 group-hover/item:text-slate-600 font-normal leading-snug mt-0.5 block">
                                    {link.description}
                                  </span>
                                )}
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#FF5812] shrink-0 transition-transform duration-150 group-hover/item:translate-x-0.5" />
                          </MegaMenuLink>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 pt-1">
                      {col.links.map((link) => {
                        const LinkIcon = link.icon || ArrowRight;
                        return (
                          <MegaMenuLink
                            key={link.label}
                            href={link.url}
                            onClick={onClose}
                            className="group/item flex items-center justify-between gap-2.5 p-2 -mx-2 rounded-xl hover:bg-[#FAF8F5] transition-colors"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span className="w-9.5 h-9.5 rounded-lg bg-[#FFF5F0] border border-[#FFE4D6] text-[#FF5812] flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-[#FFE5D6] transition-colors">
                                <LinkIcon className="w-5 h-5 shrink-0" />
                              </span>
                              <div className="min-w-0">
                                <span className="text-[13.5px] xl:text-[14px] font-bold text-[#111827] group-hover/item:text-[#FF5812] transition-colors block leading-tight">
                                  {link.label}
                                </span>
                                {link.description && (
                                  <span className="text-[12px] xl:text-[12.5px] text-slate-500 group-hover/item:text-slate-600 font-normal leading-snug mt-0.5 block">
                                    {link.description}
                                  </span>
                                )}
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#FF5812] shrink-0 transition-transform duration-150 group-hover/item:translate-x-0.5" />
                          </MegaMenuLink>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});

const ServicesTopBarMegaMenu = memo(function ServicesTopBarMegaMenu({
  onClose,
}: {
  onClose: () => void;
}) {
  const {
    value: activeCategoryIdx,
    setImmediate: setActiveCategoryImmediate,
    schedule: scheduleActiveCategory,
    cancel: cancelActiveCategory,
  } = useHoverIntent<number>(0, 0);
  const currentCategory = SERVICES_NAV_DATA[activeCategoryIdx] ?? SERVICES_NAV_DATA[0];

  return (
    <div
      tabIndex={0}
      className="mx-auto w-full max-w-[1320px] xl:max-w-[1380px] max-h-[calc(100dvh-92px)] flex flex-col overflow-hidden rounded-[20px] xl:rounded-[24px] border border-black/[0.08] bg-white shadow-[0_18px_48px_-12px_rgba(10,10,26,0.14)] focus:outline-none"
    >
      {/* Top 6-Category Tab Bar with GPU-composited sliding pill */}
      <div
        className="shrink-0 relative z-20 p-1.5 border-b border-[#F0ECE8] bg-white"
        onMouseLeave={cancelActiveCategory}
      >
        <div className="relative grid grid-cols-6">
          {/* GPU sliding active tab background pill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 p-0.5 transform-gpu transition-transform duration-120 ease-out motion-reduce:transition-none"
            style={{
              width: `${100 / SERVICES_NAV_DATA.length}%`,
              transform: `translate3d(${activeCategoryIdx * 100}%, 0, 0)`,
            }}
          >
            <div className="h-full w-full rounded-xl bg-[#FF5812] shadow-[0_4px_12px_rgba(255,88,18,0.22)]" />
          </div>

          {SERVICES_NAV_DATA.map((cat, idx) => {
            const isActive = idx === activeCategoryIdx;
            const TabIcon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onMouseEnter={() => scheduleActiveCategory(idx)}
                onFocus={() => setActiveCategoryImmediate(idx)}
                onClick={() => setActiveCategoryImmediate(idx)}
                className={cn(
                  "relative z-10 flex flex-col items-center justify-center text-center gap-1 py-2 px-1.5 lg:px-2.5 rounded-xl transition-colors duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45",
                  isActive
                    ? "text-white"
                    : "text-[#111827] hover:bg-[#FAF8F5]/80"
                )}
              >
                <span
                  className={cn(
                    "flex items-center justify-center shrink-0",
                    cat.isBrandIcon && isActive && "bg-white/95 p-0.5 rounded-[5px]",
                    !cat.isBrandIcon && (isActive ? "text-white" : "text-[#111827]")
                  )}
                >
                  <TabIcon className="w-5 h-5 xl:w-6 xl:h-6 shrink-0" />
                </span>
                <span
                  className={cn(
                    "text-[11px] lg:text-[12px] xl:text-[13px] font-bold leading-tight select-none transition-colors duration-100",
                    isActive ? "text-white" : "text-[#111827]"
                  )}
                >
                  {cat.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area: Left Pillar Card + Memoized GPU-Crossfaded Panels */}
      <div
        data-lenis-prevent
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col lg:flex-row items-stretch gap-3.5 p-3 xl:p-3.5 bg-white"
      >
        {/* Left Dark Pillar Page Card */}
        <div className="w-full lg:w-[224px] xl:w-[244px] min-h-[260px] lg:min-h-[340px] self-stretch shrink-0 rounded-2xl overflow-hidden relative flex flex-col justify-between p-4 xl:p-5 bg-[#0B0B10] border border-black/10 shadow-sm">
          <img
            src="/images/nav/ai-featured.jpg"
            alt={currentCategory.pillarTitle || currentCategory.title}
            decoding="async"
            loading="eager"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[center_18%] opacity-90"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 via-55% to-black/15" />

          <div className="relative z-20 flex items-start">
            <span className="inline-block px-2.5 py-1 rounded-full bg-[#FFEFE5] text-[#FF5812] text-[10.5px] font-extrabold tracking-[0.08em] uppercase shadow-xs">
              PILLAR PAGE
            </span>
          </div>

          <div className="relative z-20 mt-auto pt-4 flex flex-col items-start">
            <h3 className="text-[18px] xl:text-[21px] font-black text-white leading-[1.15] tracking-tight mb-1.5">
              {currentCategory.pillarTitle || currentCategory.title}
            </h3>
            <p className="text-[12px] xl:text-[12.5px] text-white/90 font-normal leading-snug mb-3.5">
              {currentCategory.pillarDescription || currentCategory.description}
            </p>
            <MegaMenuLink
              href={currentCategory.pillarCtaUrl || "/services/ai-development-services"}
              onClick={onClose}
              className="relative z-20 w-full py-2.5 px-3 rounded-full bg-white hover:bg-slate-50 text-[#FF5812] text-[11.5px] xl:text-[12px] font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer active:scale-[0.98]"
            >
              <span className="text-center leading-tight">{currentCategory.pillarCtaLabel || "Explore Services"}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </MegaMenuLink>
          </div>
        </div>

        {/* Right Panel: Memoized category panels skip inner JSX diffing on tab switch */}
        <div className="grid grid-cols-1 grid-rows-1 flex-1 min-w-0">
          {SERVICES_NAV_DATA.map((cat, idx) => (
            <ServicesCategoryPanel
              key={cat.id}
              cat={cat}
              isTabActive={idx === activeCategoryIdx}
              onClose={onClose}
            />
          ))}
        </div>
      </div>
    </div>
  );
});

export const ServicesMegaMenu = memo(function ServicesMegaMenu({ onClose }: { onClose: () => void }) {
  return <ServicesTopBarMegaMenu onClose={onClose} />;
});

export const IndustriesMegaMenu = memo(function IndustriesMegaMenu({ onClose }: { onClose: () => void }) {
  return <UnifiedMegaMenu key="industries" categories={INDUSTRIES_NAV_DATA} onClose={onClose} menuKind="industries" />;
});

function SharePointLogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M17.5 17.5a4.5 4.5 0 0 0 0-9 5.5 5.5 0 0 0-10.3-1.8A4 4 0 0 0 4 10.5a4 4 0 0 0 1 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="2.5" y="7" width="9.5" height="10.5" rx="2" fill="currentColor" />
      <text x="7.25" y="15" fill="white" fontSize="8" fontWeight="900" textAnchor="middle" fontFamily="system-ui, sans-serif">S</text>
    </svg>
  );
}

const CASE_STUDY_CARDS_DATA = [
  {
    title: "AI & Automation",
    description: "Scaling enterprise workflows with AI agents and automation.",
    url: "/case-studies/ai",
    icon: BotFaceIcon,
  },
  {
    title: "Power Apps & Platform",
    description: "Low-code solutions to modernize and automate business operations.",
    url: "/case-studies/power-platform",
    icon: IsometricLayersIcon,
  },
  {
    title: "Data & Analytics",
    description: "Turning data into actionable insights with modern analytics.",
    url: "/case-studies/data-analytics",
    icon: BarChartIcon,
  },
  {
    title: "SharePoint & SPFx",
    description: "Custom SharePoint solutions and SPFx development at scale.",
    url: "/case-studies/sharepoint",
    icon: SharePointLogoIcon,
  },
  {
    title: "Mobile Applications",
    description: "User-centric, scalable mobile apps for enterprise needs.",
    url: "/case-studies/mobile",
    icon: SmartphoneIcon,
  },
  {
    title: "Web Applications",
    description: "Robust, secure and scalable web applications.",
    url: "/case-studies/web",
    icon: CodeBracketsIcon,
  },
  {
    title: "Healthcare & Life Sciences",
    description: "Compliant, AI-driven solutions for better patient and operational outcomes.",
    url: "/case-studies?industry=healthcare",
    icon: HeartPulse,
  },
  {
    title: "Logistics & Supply Chain",
    description: "Digital solutions to optimize supply chain operations and visibility.",
    url: "/case-studies?industry=logistics",
    icon: TruckIcon,
  },
];

export const CaseStudiesMegaMenu = memo(function CaseStudiesMegaMenu({ onClose }: { onClose: () => void }) {
  const {
    value: hoveredCardTitle,
    setImmediate: setCardTitleImmediate,
    schedule: scheduleCardTitle,
    cancel: cancelCardTitle,
  } = useHoverIntent<string>("SharePoint & SPFx", 0);

  const currentMeta = CASE_STUDY_CATEGORY_META[hoveredCardTitle] || {
    eyebrow: "SHAREPOINT & SPFX",
    introHeading: "Modern Intranets, SPFx Solutions & M365 Portals",
    introDescription:
      "Transform corporate communications and document compliance with tailored SharePoint Online intranets and custom SPFx framework web parts.",
    introCtaText: "Contact Us",
    introCtaUrl: "/contact",
    featuredEyebrow: "SHAREPOINT & SPFX",
    featuredHeading: "SharePoint Site Pages to PDF Export",
    featuredDescription:
      "High-fidelity document conversion and automated archival compliance for enterprise knowledge repositories.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Read Case Study",
    featuredCtaUrl: "/case-studies/sharepoint-site-pages-to-pdf",
  };

  return (
    <div
      data-lenis-prevent
      tabIndex={0}
      className="mx-auto w-full max-w-[1380px] xl:max-w-[1440px] max-h-[calc(100dvh-92px)] overflow-y-auto overscroll-contain rounded-[20px] xl:rounded-[24px] border border-black/[0.08] bg-white p-2.5 xl:p-3 2xl:p-3.5 shadow-[0_24px_70px_-15px_rgba(10,10,26,0.14),0_4px_16px_rgba(0,0,0,0.04)] focus:outline-none"
    >
      <div className="flex flex-col lg:flex-row items-stretch gap-2.5 xl:gap-3.5 2xl:gap-4 min-h-0">
        {/* Left Column: Featured Card */}
        <div className="w-full lg:w-[236px] xl:w-[260px] 2xl:w-[275px] shrink-0 flex flex-col">
          <span className="text-[10px] xl:text-[10.5px] font-bold text-slate-400 tracking-[0.14em] uppercase block mb-1 px-0.5 select-none">
            FEATURED
          </span>
          <div className="relative flex-1 rounded-xl xl:rounded-2xl overflow-hidden flex flex-col justify-end p-3.5 xl:p-4 shadow-sm border border-black/[0.06] group min-h-[240px] lg:min-h-[290px] xl:min-h-[320px] bg-slate-900">
            {/* Background Image - only /images/nav/ai-featured.jpg */}
            <img
              src="/images/nav/ai-featured.jpg"
              alt="Featured Case Study"
              decoding="async"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/10 z-10" />

            {/* Content Overlay (static container — instant text update, zero flicker) */}
            <div className="relative z-20 flex flex-col items-start w-full">
              <span className="text-[9.5px] xl:text-[10px] font-bold text-[#FF5812] tracking-wider uppercase mb-0.5">
                {currentMeta.featuredEyebrow}
              </span>
              <h3 className="text-[14px] xl:text-[15.5px] 2xl:text-[16.5px] font-extrabold text-white leading-snug mb-1 line-clamp-2">
                {currentMeta.featuredHeading}
              </h3>
              <p className="text-[10px] xl:text-[10.5px] text-white/80 font-normal leading-relaxed mb-2.5 line-clamp-2">
                {currentMeta.featuredDescription}
              </p>
              <MegaMenuLink
                href={currentMeta.featuredCtaUrl}
                onClick={onClose}
                className="relative z-20 w-full py-2 px-3.5 rounded-full bg-white hover:bg-slate-50 text-[#111827] text-[11px] xl:text-[11.5px] font-bold flex items-center justify-center gap-1.5 shadow-sm transition-[transform,background-color] duration-150 cursor-pointer active:scale-[0.98]"
              >
                <span>{currentMeta.featuredCtaText || "Read Case Study"}</span>
                <span className="font-bold text-xs leading-none">→</span>
              </MegaMenuLink>
            </div>
          </div>
        </div>

        {/* Right Column: Header + 8 Cards Grid + Bottom Banner */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          {/* Header Row */}
          <div className="flex items-center justify-between mb-1 xl:mb-1.5 gap-2 flex-wrap">
            <div className="flex items-center gap-2 xl:gap-2.5 flex-wrap">
              <h2 className="text-[17px] xl:text-[19px] 2xl:text-[21px] font-black text-[#111827] tracking-tight">
                Case Studies
              </h2>
              <span className="inline-flex items-center bg-[#FFF2EB] border border-[#FFDEC9] text-[#4A1D0E] text-[10px] xl:text-[10.5px] 2xl:text-[11px] font-medium px-2 xl:px-2.5 py-0.5 rounded-full shadow-2xs">
                Real outcomes from our AI, cloud and digital engineering solutions
              </span>
            </div>
            <MegaMenuLink
              href="/case-studies"
              onClick={onClose}
              className="text-[11px] xl:text-[11.5px] 2xl:text-[12px] font-bold text-[#FF5812] hover:text-[#E04400] inline-flex items-center gap-1 shrink-0 transition-colors"
            >
              <span>View All Case Studies</span>
              <span className="font-bold text-xs leading-none">→</span>
            </MegaMenuLink>
          </div>

          {/* 8 Case Study Cards Grid (responsive: 3 cols at lg 1024px, 4 cols at xl 1280px+) */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1.5 xl:gap-2 2xl:gap-2.5 my-0.5 xl:my-1"
            onMouseLeave={cancelCardTitle}
          >
            {CASE_STUDY_CARDS_DATA.map((card) => {
              const CardIcon = card.icon;
              const isSelected = hoveredCardTitle === card.title;
              return (
                <MegaMenuLink
                  key={card.title}
                  href={card.url}
                  onClick={onClose}
                  onMouseEnter={() => scheduleCardTitle(card.title)}
                  onFocus={() => setCardTitleImmediate(card.title)}
                  className={cn(
                    "rounded-lg xl:rounded-xl p-2 xl:p-2.5 border flex flex-col justify-between transition-[background-color,border-color,box-shadow] duration-150 group min-h-[96px] xl:min-h-[105px]",
                    isSelected
                      ? "border-[#FFBFA0] bg-[#FFF9F5] shadow-[0_4px_16px_rgba(255,88,18,0.12)]"
                      : "border-[#F0ECE8] bg-white hover:border-[#FFD5BE] hover:shadow-[0_4px_16px_rgba(255,88,18,0.07)]"
                  )}
                >
                  <div>
                    <div
                      className={cn(
                        "w-6.5 h-6.5 xl:w-7 xl:h-7 rounded-md flex items-center justify-center mb-1 transition-[transform,background-color,color,border-color] duration-150 shadow-2xs",
                        isSelected
                          ? "bg-[#FF5812] text-white border border-[#FF5812] scale-105"
                          : "bg-[#FFEFE5] border border-[#FFD5BE] text-[#FF5812] group-hover:scale-105"
                      )}
                    >
                      <CardIcon className="w-3.5 h-3.5 shrink-0" />
                    </div>
                    <h3
                      className={cn(
                        "text-[11.5px] xl:text-[12px] 2xl:text-[12.5px] font-bold leading-snug line-clamp-1 transition-colors duration-150",
                        isSelected ? "text-[#FF5812]" : "text-[#111827] group-hover:text-[#FF5812]"
                      )}
                    >
                      {card.title}
                    </h3>
                    <p className="text-[10px] xl:text-[10.5px] text-slate-500 font-medium leading-relaxed mt-0.5 mb-1 line-clamp-2">
                      {card.description}
                    </p>
                  </div>
                  <div className="text-[10px] xl:text-[10.5px] font-bold text-[#FF5812] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform duration-150">
                    <span>View Case Study</span>
                    <span className="font-bold text-xs leading-none">→</span>
                  </div>
                </MegaMenuLink>
              );
            })}
          </div>
          {/* Bottom Banner */}
          <div className="bg-[#FFF6F0] border border-[#FFEADA] rounded-lg xl:rounded-xl p-2 xl:p-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 shadow-2xs shrink-0 mt-0.5">
            <div className="flex items-center gap-2 xl:gap-2.5 min-w-0">
              <RocketFlameIcon className="w-6 h-6 xl:w-6.5 xl:h-6.5 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-[12px] xl:text-[12.5px] 2xl:text-[13px] font-extrabold text-[#111827] leading-tight truncate">
                  Let&apos;s Solve Your Next Challenge.
                </h3>
                <p className="text-[9.5px] xl:text-[10px] 2xl:text-[10.5px] text-slate-500 font-normal leading-tight truncate mt-0.5">
                  Connect with our team to explore a solution tailored to your business.
                </p>
              </div>
            </div>
            <MegaMenuLink
              href="/contact"
              onClick={onClose}
              className="px-3.5 xl:px-4 py-1.5 rounded-full bg-[#FF5812] hover:bg-[#E04400] text-white text-[10.5px] xl:text-[11px] font-bold inline-flex items-center gap-1 shadow-sm active:scale-[0.98] transition-[transform,background-color] duration-150 shrink-0"
            >
              <span>Talk To Our Team</span>
              <span className="font-bold text-xs leading-none">↗</span>
            </MegaMenuLink>
          </div>
        </div>
      </div>
    </div>
  );
});
/* -------------------------------------------------------------------------- */
/*  Main Component: MegaMenuPanel                                             */
/* -------------------------------------------------------------------------- */

export const MegaMenuPanel = memo(function MegaMenuPanel({
  label: _label,
  groups,
  onClose,
}: {
  label: string;
  groups?: MegaMenuGroup[];
  onClose: () => void;
}) {
  // Navigation view level: "categories" (overview of all 9 categories) or "services" (inside a selected category)
  const [viewLevel, setViewLevel] = useState<"categories" | "services">("categories");
  const [activeIdx, setActiveIdx] = useState(0);

  if (_label === "Services") {
    return <ServicesMegaMenu onClose={onClose} />;
  }
  if (_label === "Industries") {
    return <IndustriesMegaMenu onClose={onClose} />;
  }
  if (_label === "Case Studies") {
    return <CaseStudiesMegaMenu onClose={onClose} />;
  }

  const availableGroups = groups && groups.length > 0 ? groups : [];
  if (availableGroups.length === 0) return null;

  const safeIdx = activeIdx < availableGroups.length ? activeIdx : 0;
  const currentGroup = availableGroups[safeIdx];
  const isCaseStudies = _label === "Case Studies";
  const metaSource = isCaseStudies ? CASE_STUDY_CATEGORY_META : CATEGORY_META;
  const meta = metaSource[currentGroup.title] || CATEGORY_META[currentGroup.title] || {
    eyebrow: _label ? _label.toUpperCase() : "SERVICES & SOLUTIONS",
    introHeading: currentGroup.description || `${currentGroup.title} Solutions`,
    introDescription:
      _label === "Case Studies"
        ? "Explore real-world client success stories, enterprise architecture deployments, and business transformation outcomes."
        : "Comprehensive digital solutions, specialized engineering squads, and modern enterprise services.",
    introCtaText: _label === "Case Studies" ? "Contact Us" : `Explore ${currentGroup.title}`,
    introCtaUrl: _label === "Case Studies" ? "/contact" : (currentGroup.url || currentGroup.links[0]?.url || "/services/ai-development-services"),
    featuredEyebrow: currentGroup.title.toUpperCase(),
    featuredHeading: _label === "Case Studies" ? "Client Success & Proven Impact" : "Turn Strategy into Real Results",
    featuredDescription:
      _label === "Case Studies"
        ? "Discover how Softree partners with enterprise leaders to deliver measurable business outcomes."
        : "Work with our specialized engineering teams to build, scale, and deliver digital products.",
    featuredImage: "/images/nav/ai-featured.jpg",
    featuredCtaText: "Talk to Our Team",
    featuredCtaUrl: "/contact",
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev - 1 + availableGroups.length) % availableGroups.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % availableGroups.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((prev) => (prev - 1 + availableGroups.length) % availableGroups.length);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % availableGroups.length);
    } else if (e.key === "Escape" && viewLevel === "services") {
      e.preventDefault();
      setViewLevel("categories");
    }
  };

  const handleSelectCategory = (idx: number) => {
    setActiveIdx(idx);
    setViewLevel("services");
  };

  const handleBackToCategories = () => {
    setViewLevel("categories");
  };

  const serviceLinks = currentGroup.links || [];

  return (
    <div
      data-lenis-prevent
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="mx-auto w-full max-w-[1340px] max-h-[calc(100dvh-92px)] overflow-y-auto overscroll-contain rounded-[22px] border border-black/[0.08] bg-white p-3 sm:p-3.5 lg:p-4 shadow-[0_24px_70px_-15px_rgba(10,10,26,0.16),0_4px_16px_rgba(0,0,0,0.04)] focus:outline-none"
    >
      {/* =================================================================== */}
      {/* 3-Column Layout: Left Intro | Center Services | Right Featured      */}
      {/* =================================================================== */}
      <div className="flex flex-col lg:flex-row gap-3.5 xl:gap-4 items-stretch w-full">
        {/* ================================================================= */}
        {/* LEFT PANEL: Selected Category Intro with Solid Orange-Red Gradient */}
        {/* ================================================================= */}
        <div className="relative w-full lg:w-[280px] xl:w-[300px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#FF6B2C] via-[#FF5812] to-[#D92C00] p-4.5 xl:p-5 flex flex-col justify-between shadow-[0_6px_24px_rgba(255,88,18,0.22)] border border-white/20">
          {/* Luminous inner depth highlight */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/15" />
          <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 bg-[radial-gradient(circle,rgba(255,255,255,0.24)_0%,transparent_70%)] rounded-full" />

          {/* Banner content */}
          <div className="relative z-10 flex flex-col justify-between h-full pointer-events-auto">
            <div>
              {/* Header with Eyebrow */}
              <div className="mb-2.5">
                <span className="text-[10px] font-extrabold tracking-[0.14em] text-white uppercase drop-shadow-sm bg-white/20 px-2.5 py-0.5 rounded-full inline-block">
                  {meta.eyebrow}
                </span>
              </div>

              {/* Dynamic Content Based on Selected Category */}
              <div>
                <h3 className="text-[18px] xl:text-[20px] font-extrabold leading-[1.2] tracking-tight text-white mb-2 drop-shadow-sm">
                  {meta.introHeading}
                </h3>
                <p className="text-[12.5px] xl:text-[13px] leading-relaxed text-white/90 font-medium">
                  {meta.introDescription}
                </p>
              </div>
            </div>
            <div className="pt-4 mt-auto">
              <MegaMenuLink
                href={isCaseStudies ? "/contact" : meta.introCtaUrl}
                onClick={onClose}
                className="group inline-flex items-center gap-1.5 rounded-full bg-white text-slate-900 hover:bg-slate-100 px-4 py-2 text-[12px] font-bold shadow-[0_4px_14px_rgba(0,0,0,0.15)] transition-colors duration-150"
              >
                <span>{isCaseStudies ? "Contact Us" : meta.introCtaText}</span>
                <ArrowRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-1 text-[#FF5812]" />
              </MegaMenuLink>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* CENTER PANEL: Two-Level Interactive Category & Services View      */}
        {/* ================================================================= */}
        <div className="flex-1 min-w-0 flex flex-col justify-start">
          {viewLevel === "categories" ? (
            /* ─────────────────────────────────────────────────────────────── */
            /* LEVEL 1: ALL 9 SERVICE CATEGORIES                               */
            /* ─────────────────────────────────────────────────────────────── */
            <div>
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-[10.5px] font-bold tracking-[0.14em] text-slate-400 uppercase">
                  {_label === "Case Studies" ? "CASE STUDY DOMAINS" : _label === "Industries" ? "OUR INDUSTRIES" : "OUR SERVICES"}
                </span>
                <span className="text-[10.5px] font-medium text-slate-400">
                  {_label === "Case Studies" ? "Click any domain to explore all related case studies" : _label === "Industries" ? "Select an industry to explore solutions" : "Select a category to view services"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 xl:gap-2">
                {availableGroups.map((group, idx) => {
                  const isSelected = activeIdx === idx;
                  const GroupIcon = group.icon || Bot;

                  const shortDesc =
                    CATEGORY_SHORT_DESCS[group.title] ||
                    group.description ||
                    "Specialized enterprise solutions";

                  const isDirect =
                    _label === "Case Studies" ||
                    (Boolean(group.url) && (!group.links || group.links.length === 0));

                  const cardInner = (
                    <>
                      <div className="flex items-center gap-2.5 xl:gap-3 min-w-0 pr-1.5 flex-1">
                        {/* Solid Orange-Red Gradient Icon Badge */}
                        <div
                          className={`relative w-8 h-8 xl:w-8.5 xl:h-8.5 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-150 ${isSelected
                            ? "bg-gradient-to-br from-[#FF6B2C] via-[#FF5812] to-[#D92C00] text-white shadow-[0_3px_10px_rgba(255,88,18,0.35)] scale-[1.03]"
                            : "bg-gradient-to-br from-[#FF6B2C] via-[#FF5812] to-[#D92C00] text-white shadow-[0_2px_6px_rgba(255,88,18,0.22)] group-hover:scale-105"
                            }`}
                        >
                          <GroupIcon size={17} className="stroke-[2.2]" />
                        </div>

                        {/* Title & Description */}
                        <div className="min-w-0 flex-1">
                          <span
                            className={`text-[12.5px] xl:text-[13px] font-bold block leading-tight transition-colors duration-150 ${isSelected
                              ? "text-[#FF5812]"
                              : "text-[#0f172a] group-hover:text-[#FF5812]"
                              }`}
                          >
                            {group.title}
                          </span>
                          <span className="text-[12px] xl:text-[12.5px] text-slate-500 group-hover:text-slate-600 block leading-[1.3] mt-0.5 font-normal line-clamp-1">
                            {shortDesc}
                          </span>
                        </div>
                      </div>

                      {/* Premium Diagonal Arrow Badge with Glide Animation */}
                      <div
                        className={`relative w-6 h-6 xl:w-6.5 xl:h-6.5 rounded-full flex items-center justify-center shrink-0 border overflow-hidden transition-colors duration-150 ml-1.5 ${isSelected
                          ? "bg-[#FF5812] border-[#FF5812] text-white shadow-[0_2px_8px_rgba(255,88,18,0.35)]"
                          : "bg-[#FF5812]/[0.06] border-[#FF5812]/15 text-[#FF5812]/75 group-hover:bg-[#FF5812] group-hover:border-[#FF5812] group-hover:text-white group-hover:shadow-[0_2px_8px_rgba(255,88,18,0.35)]"
                          }`}
                      >
                        <ArrowUpRight
                          size={13}
                          className={`stroke-[2.3] transition-transform duration-150 ease-out absolute ${isSelected
                            ? "translate-x-[0.5px] -translate-y-[0.5px] text-white"
                            : "group-hover:translate-x-4 group-hover:-translate-y-4"
                            }`}
                        />
                        {!isSelected && (
                          <ArrowUpRight
                            size={13}
                            className="stroke-[2.3] transition-transform duration-150 ease-out absolute -translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 text-white"
                          />
                        )}
                      </div>
                    </>
                  );

                  const cardClass = `group w-full text-left relative flex items-center justify-between py-2 px-2.5 xl:py-2.5 xl:px-3 rounded-lg border transition-[background-color,border-color,box-shadow] duration-150 cursor-pointer ${isSelected
                    ? "bg-gradient-to-r from-[#FFF7F2] to-[#FFF1E8] border-[#FF5812]/40 shadow-[0_2px_10px_rgba(255,88,18,0.1)]"
                    : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/70"
                    }`;

                  if (isDirect) {
                    return (
                      <MegaMenuLink
                        key={group.title}
                        href={group.url || "/case-studies"}
                        onClick={onClose}
                        onMouseEnter={() => setActiveIdx(idx)}
                        className={cardClass}
                      >
                        {cardInner}
                      </MegaMenuLink>
                    );
                  }

                  return (
                    <button
                      key={group.title}
                      type="button"
                      onClick={() => handleSelectCategory(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={cardClass}
                    >
                      {cardInner}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ─────────────────────────────────────────────────────────────── */
            /* LEVEL 2: SELECTED CATEGORY'S SERVICES + BACK BUTTON            */
            /* ─────────────────────────────────────────────────────────────── */
            <div>
              <div className="flex items-center justify-between mb-3 px-1 pb-2.5 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleBackToCategories}
                    aria-label="Back to all categories"
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-white bg-gradient-to-r from-[#FF6B2C] via-[#FF5812] to-[#E64A09] hover:from-[#FF5812] hover:to-[#D92C00] py-1.5 px-3.5 rounded-full shadow-[0_2px_8px_rgba(255,88,18,0.25)] hover:shadow-[0_4px_14px_rgba(255,88,18,0.35)] transition-[transform,box-shadow] duration-150 cursor-pointer active:scale-95"
                  >
                    <ChevronLeft size={15} className="stroke-[2.5] transition-transform duration-150 group-hover:-translate-x-0.5" />
                    <span>Back to All {_label === "Case Studies" ? "Domains" : "Categories"}</span>
                  </button>
                  <span className="h-4 w-px bg-slate-200" />
                  <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.1em] text-slate-700 uppercase bg-slate-100/90 px-2.5 py-0.5 rounded-md border border-slate-200/60">
                    {currentGroup.title}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200/70 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5812]" />
                    <span>{safeIdx + 1} of {availableGroups.length} {_label === "Case Studies" ? "domains" : "categories"}</span>
                  </span>
                  <div className="hidden sm:flex items-center gap-0.5 border border-slate-200/80 rounded-full p-0.5 bg-white shadow-2xs">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous category"
                      className="w-5.5 h-5.5 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-[#FF5812] transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={12} className="stroke-[2.5]" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next category"
                      className="w-5.5 h-5.5 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-[#FF5812] transition-colors cursor-pointer"
                    >
                      <ChevronRight size={12} className="stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>

              <div
                key={currentGroup.title}
                className="nav-tab-enter grid grid-cols-1 md:grid-cols-2 gap-1.5 xl:gap-2"
              >
                {serviceLinks.map((link) => {
                  const LinkIcon = link.icon || Bot;
                  return (
                    <MegaMenuLink
                      key={link.label}
                      href={link.url}
                      onClick={onClose}
                      className="group relative flex items-center justify-between py-2 px-2.5 xl:py-2.5 xl:px-3 rounded-lg border border-slate-100 bg-white hover:border-[#FF5812]/30 hover:bg-slate-50/70 hover:shadow-[0_2px_8px_rgba(255,88,18,0.06)] transition-[background-color,border-color,box-shadow] duration-150"
                    >
                      <div className="flex items-center gap-2.5 xl:gap-3 min-w-0 pr-1.5 flex-1">
                        {/* Solid Orange-Red Gradient Icon Badge */}
                        <div className="relative w-8 h-8 xl:w-8.5 xl:h-8.5 rounded-lg bg-gradient-to-br from-[#FF6B2C] via-[#FF5812] to-[#D92C00] text-white shadow-[0_2px_6px_rgba(255,88,18,0.22)] group-hover:scale-105 flex items-center justify-center shrink-0 transition-transform duration-150">
                          <LinkIcon size={17} className="stroke-[2.2]" />
                        </div>

                        {/* Title & Description */}
                        <div className="min-w-0 flex-1">
                          <span className="text-[12.5px] xl:text-[13px] font-bold text-[#0f172a] group-hover:text-[#FF5812] transition-colors block leading-tight">
                            {link.label}
                          </span>
                          {link.description && (
                            <span className="text-[12px] xl:text-[12.5px] text-slate-500 group-hover:text-slate-600 block leading-[1.3] mt-0.5 font-normal line-clamp-1">
                              {link.description}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Premium Diagonal Arrow Badge with Glide Animation */}
                      <div className="relative w-6 h-6 xl:w-6.5 xl:h-6.5 rounded-full flex items-center justify-center shrink-0 border border-[#FF5812]/15 bg-[#FF5812]/[0.06] text-[#FF5812]/75 group-hover:bg-[#FF5812] group-hover:border-[#FF5812] group-hover:text-white group-hover:shadow-[0_2px_8px_rgba(255,88,18,0.35)] overflow-hidden transition-colors duration-150 ml-1.5">
                        <ArrowUpRight
                          size={13}
                          className="stroke-[2.3] transition-transform duration-150 ease-out absolute group-hover:translate-x-4 group-hover:-translate-y-4"
                        />
                        <ArrowUpRight
                          size={13}
                          className="stroke-[2.3] transition-transform duration-150 ease-out absolute -translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 text-white"
                        />
                      </div>
                    </MegaMenuLink>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* RIGHT PANEL: FEATURED Promotional Card                            */}
        {/* ================================================================= */}
        <div className="w-full lg:w-[250px] xl:w-[270px] shrink-0 flex flex-col">
          <div className="text-[10.5px] font-bold tracking-[0.14em] text-slate-400 uppercase mb-2 px-1">
            FEATURED
          </div>

          <div className="relative flex-1 min-h-[260px] rounded-xl overflow-hidden group shadow-sm flex flex-col justify-end p-3.5 xl:p-4 text-white">
            {/* Background Image */}
            <img
              src={meta.featuredImage}
              alt={meta.featuredHeading}
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-[center_15%] transition-transform duration-300 ease-out group-hover:scale-105"
            />

            {/* Dark gradient overlay anchored to lower portion */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 via-42% to-transparent pointer-events-none" />

            {/* Featured inner content - dynamically updated without remounting CTA button */}
            <div className="relative z-10 flex flex-col">
              <span className="text-[10px] font-extrabold tracking-widest text-[#FF5812] uppercase mb-0.5 drop-shadow">
                {meta.featuredEyebrow}
              </span>
              <h4 className="text-[14.5px] xl:text-[15.5px] font-extrabold leading-snug text-white mb-1">
                {meta.featuredHeading}
              </h4>
              <p className="text-[11.5px] xl:text-[12px] text-slate-200 leading-normal mb-2.5 font-normal line-clamp-2">
                {meta.featuredDescription}
              </p>
              <MegaMenuLink
                href={meta.featuredCtaUrl}
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-slate-100 text-slate-900 font-bold text-[11.5px] py-2 px-3 shadow-md transition-colors duration-150 group/btn"
              >
                <span>{meta.featuredCtaText}</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover/btn:translate-x-1 text-[#FF5812]" />
              </MegaMenuLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/*  Mobile Mega Menu (1:1 parity with desktop Services, Industries & Case Studies) */
/* -------------------------------------------------------------------------- */

type MobileColumnItem = {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeBg?: string;
  badgeText?: string;
  customBrandIcon?: boolean;
  links: {
    label: string;
    url: string;
    description?: string;
    icon?: React.ComponentType<{ className?: string }>;
  }[];
};

function MobileGroupSection({
  group,
  onClose,
}: {
  group: MobileColumnItem;
  onClose: () => void;
}) {
  const GroupIcon = group.icon;
  return (
    <div className="flex flex-col">
      <div className="flex items-start gap-2.5 mb-1.5">
        {group.customBrandIcon ? (
          <div className="w-7.5 h-7.5 flex items-center justify-center shrink-0">
            <GroupIcon className="w-6.5 h-6.5 shrink-0" />
          </div>
        ) : (
          <div
            className={cn(
              "w-7.5 h-7.5 rounded-full flex items-center justify-center shrink-0",
              group.badgeBg || "bg-[#FFEFE5]",
              group.badgeText || "text-[#FF5812]"
            )}
          >
            <GroupIcon className="w-4 h-4 shrink-0" />
          </div>
        )}
        <div className="min-w-0">
          <h5 className="text-[13px] font-bold text-[#111827] leading-tight">
            {group.title}
          </h5>
          <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
            {group.subtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-col divide-y divide-slate-100">
        {group.links.map((link) => {
          const LinkIcon = link.icon || ArrowRight;
          return (
            <MegaMenuLink
              key={link.label}
              href={link.url}
              onClick={onClose}
              className="flex min-h-11 items-center justify-between gap-2 py-2 text-left active:bg-[#FFF8F4]"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#FFF5F0] text-[#FF5812] flex items-center justify-center shrink-0 mt-0.5">
                  <LinkIcon className="w-4 h-4 shrink-0" />
                </span>
                <div className="min-w-0">
                  <span className="text-[12.5px] font-bold text-[#111827] block leading-tight">
                    {link.label}
                  </span>
                  {link.description && (
                    <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                      {link.description}
                    </span>
                  )}
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#FF5812] shrink-0" />
            </MegaMenuLink>
          );
        })}
      </div>
    </div>
  );
}

export const MobileMegaMenu = memo(function MobileMegaMenu({
  label,
  onClose,
}: {
  label: string;
  onClose: () => void;
}) {
  const [openCatId, setOpenCatId] = useState<string | null>(null);

  if (label === "Case Studies") {
    return (
      <div className="nav-tab-enter flex flex-col gap-2.5 pb-4 pt-1">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
            Case Study Domains
          </span>
          <MegaMenuLink
            href="/case-studies"
            onClick={onClose}
            className="text-xs font-bold text-[#FF5812] inline-flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </MegaMenuLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CASE_STUDY_CARDS_DATA.map((card) => {
            const CardIcon = card.icon;
            return (
              <MegaMenuLink
                key={card.title}
                href={card.url}
                onClick={onClose}
                className="flex items-start gap-3 rounded-xl border border-[#ECE8E4] bg-white p-3 active:bg-[#FFF8F4] transition-colors"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFEFE5] border border-[#FFD5BE] text-[#FF5812]">
                  <CardIcon className="h-4 w-4 shrink-0" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#111827] leading-tight">
                    {card.title}
                  </div>
                  <p className="mt-0.5 text-[11.5px] text-slate-500 leading-snug line-clamp-2">
                    {card.description}
                  </p>
                </div>
                <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#FF5812]" />
              </MegaMenuLink>
            );
          })}
        </div>
      </div>
    );
  }

  const categories = label === "Industries" ? INDUSTRIES_NAV_DATA : SERVICES_NAV_DATA;

  return (
    <div className="nav-tab-enter flex flex-col gap-2 pb-4 pt-1">
      {categories.map((cat) => {
        const isOpen = openCatId === cat.id;
        const TabIcon = cat.icon;
        const fallbackPillar = cat.featureCards?.[0];
        const pillarTitle = cat.pillarTitle || fallbackPillar?.title || cat.title;
        const pillarDescription =
          cat.pillarDescription || fallbackPillar?.description || cat.description;
        const pillarUrl =
          cat.pillarCtaUrl || fallbackPillar?.url || "/services/ai-development-services";
        const pillarCtaLabel = cat.pillarCtaLabel || "Explore Services";

        return (
          <div
            key={cat.id}
            className={cn(
              "rounded-2xl border overflow-hidden transition-colors duration-150 bg-white",
              isOpen ? "border-[#FF5812]/35 shadow-2xs" : "border-[#ECE8E4]"
            )}
          >
            {/* Vertical Category Accordion Header */}
            <button
              type="button"
              onClick={() => setOpenCatId((prev) => (prev === cat.id ? null : cat.id))}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-3 p-3 text-left active:bg-[#FAF8F5] cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                    cat.isBrandIcon
                      ? "bg-[#FAF8F5] border border-[#ECE8E4]"
                      : isOpen
                        ? "bg-[#FF5812] text-white"
                        : "bg-[#FFF5F0] text-[#FF5812]"
                  )}
                >
                  <TabIcon className="h-5 w-5 shrink-0" />
                </span>
                <div className="min-w-0">
                  <div
                    className={cn(
                      "text-[13.5px] font-bold leading-tight",
                      isOpen ? "text-[#FF5812]" : "text-[#111827]"
                    )}
                  >
                    {cat.title}
                  </div>
                  {(cat.description || cat.bannerSubtitle) && (
                    <p className="mt-0.5 text-[11px] text-slate-500 leading-snug line-clamp-1">
                      {cat.description || cat.bannerSubtitle}
                    </p>
                  )}
                </div>
              </div>
              <ChevronRight
                size={16}
                className={cn(
                  "shrink-0 transition-transform duration-150",
                  isOpen ? "rotate-90 text-[#FF5812]" : "text-slate-400"
                )}
              />
            </button>

            {/* Expanded Vertical Panel */}
            {isOpen && (
              <div className="nav-tab-enter border-t border-slate-100 bg-[#FAFAF9] p-3 flex flex-col gap-3">
                {/* Compact Pillar Card */}
                <div className="relative overflow-hidden rounded-xl border border-black/10 bg-[#0B0B10] min-h-[152px] p-3.5 flex flex-col justify-between">
                  <img
                    src="/images/nav/ai-featured.jpg"
                    alt={pillarTitle}
                    decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_18%] opacity-90"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 via-55% to-black/15" />

                  <div className="relative z-20 flex items-start">
                    <span className="inline-block rounded-full bg-[#FFEFE5] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#FF5812]">
                      PILLAR PAGE
                    </span>
                  </div>

                  <div className="relative z-20 mt-5 flex flex-col items-start">
                    <h4 className="text-[15px] font-black text-white leading-tight">
                      {pillarTitle}
                    </h4>
                    {pillarDescription && (
                      <p className="mt-1 text-[11.5px] text-white/90 leading-snug line-clamp-2">
                        {pillarDescription}
                      </p>
                    )}
                    <MegaMenuLink
                      href={pillarUrl}
                      onClick={onClose}
                      className="relative z-20 mt-2.5 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#FF5812] shadow-sm active:scale-[0.98]"
                    >
                      <span>{pillarCtaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </MegaMenuLink>
                  </div>
                </div>

                {/* Vertical Sub-Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cat.columns.map((col) => (
                    <div
                      key={col.title}
                      className="rounded-xl border border-[#ECE8E4] bg-white p-3 flex flex-col divide-y divide-slate-100 gap-2.5"
                    >
                      {col.subGroups && col.subGroups.length > 0 ? (
                        col.subGroups.map((group, gIdx) => (
                          <div key={group.title} className={cn(gIdx > 0 && "pt-2.5")}>
                            <MobileGroupSection group={group} onClose={onClose} />
                          </div>
                        ))
                      ) : (
                        <MobileGroupSection group={col} onClose={onClose} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
});


