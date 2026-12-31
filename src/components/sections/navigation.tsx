/* eslint-disable softree-design/no-untokenized-design-literals */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  SanityNavCategory,
  SanityNavCaseStudyCategory,
} from "@/cms/lib/types";
import { MegaMenuPanel, MobileMegaMenu } from "./navigation-mega-menu";

import {
  LayoutDashboard,
  Workflow,
  Server,
  Rocket,
  LineChart,
  Boxes,
  Cpu,
  CloudSnow,
  BrainCircuit,
  ShieldCheck,
  Sparkles,
  Bot,
  WandSparkles,
  Building2,
  Code2,
  Globe2,
  Smartphone,
  Layers,
  FileText,
  Brain,
  Lightbulb,
  Database,
  Link2,
  Lock,
  Network,
  HeartPulse,
  Landmark,
  Factory,
  Truck,
  ShoppingBag,
  MapPin,
  RefreshCw,
  ScanText,
  Grid2X2,
  BarChart3,
  CloudUpload,
  Users,
  Laptop,
} from "lucide-react";

type MenuLink = {
  label: string;
  url: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  description?: string;
  group?: string;
};

type MenuGroup = {
  title: string;
  url?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  description?: string;
  links: MenuLink[];
};

type MenuItem = {
  label: string;
  url?: string;
  mega?: boolean;
  children?: MenuGroup[];
};

const CLOSE_DELAY_MS = 240;
const NAV_SWITCH_CLOSE_DELAY_MS = 140;

export const DEFAULT_CASE_STUDY_GROUPS: MenuGroup[] = [
  {
    title: "AI & Automation",
    url: "/case-studies/ai",
    icon: BrainCircuit,
    description: "Autonomous AI agents, LLM copilots & smart workflows.",
    links: [],
  },
  {
    title: "Power Apps & Platform",
    url: "/case-studies/power-platform",
    icon: LayoutDashboard,
    description: "Custom canvas apps, Power Automate RPA & Dataverse.",
    links: [],
  },
  {
    title: "Data & Analytics",
    url: "/case-studies/data-analytics",
    icon: BarChart3,
    description: "Executive Power BI dashboards & Microsoft Fabric lakehouse.",
    links: [],
  },
  {
    title: "SharePoint & SPFx",
    url: "/case-studies/sharepoint",
    icon: Building2,
    description: "Modern SharePoint Online intranets & custom SPFx web parts.",
    links: [],
  },
  {
    title: "Mobile Applications",
    url: "/case-studies/mobile",
    icon: Smartphone,
    description: "High-performance iOS, Android & cross-platform apps.",
    links: [],
  },
  {
    title: "Web Applications",
    url: "/case-studies/web",
    icon: Globe2,
    description: "Modern Next.js platforms, SaaS portals & cloud apps.",
    links: [],
  },
  {
    title: "Healthcare & Life Sciences",
    url: "/case-studies?industry=healthcare",
    icon: HeartPulse,
    description: "Clinical AI copilots, hospital bed management & HIPAA QA.",
    links: [],
  },
  {
    title: "Logistics & Supply Chain",
    url: "/case-studies?industry=logistics",
    icon: Truck,
    description: "AI customs compliance, freight tracking & warehouse tools.",
    links: [],
  },
];

const CASE_STUDY_ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "AI & Automation": BrainCircuit,
  "AI Automation": BrainCircuit,
  "ai": BrainCircuit,
  "Power Apps & Platform": LayoutDashboard,
  "Power Apps": LayoutDashboard,
  "power-platform": LayoutDashboard,
  "Data & Analytics": BarChart3,
  "data-analytics": BarChart3,
  "SharePoint & SPFx": Building2,
  "sharepoint": Building2,
  "Mobile Applications": Smartphone,
  "Mobile": Smartphone,
  "mobile": Smartphone,
  "Web Applications": Globe2,
  "Web": Globe2,
  "web": Globe2,
  "Healthcare & Life Sciences": HeartPulse,
  "Healthcare": HeartPulse,
  "healthcare": HeartPulse,
  "Logistics & Supply Chain": Truck,
  "Logistics": Truck,
  "logistics": Truck,
};

const menu: MenuItem[] = [
  { label: "About", url: "/about-us" },
  { label: "Who Do We Serve", url: "/who-do-we-serve" },
  { label: "Global Partners", url: "/global-partners" },
  {
    label: "Services",
    mega: true,
    children: [
      {
        title: "AI & Automation",
        icon: Brain,
        description: "Build intelligent agents, automate workflows and unlock AI-powered business innovation.",
        links: [
          { label: "AI Development Services", url: "/services/ai-development-services", icon: Brain, description: "Custom GenAI models, predictive algorithms & enterprise AI solutions" },
          { label: "AI Consulting Services", url: "/services/ai-consulting-services", icon: Lightbulb, description: "Strategic AI roadmaps, technical feasibility & deployment advisory" },
          { label: "AI Agents Development", url: "/services/ai-agents-development", icon: Bot, description: "Autonomous reasoning agents executing complex multi-step workflows" },
          { label: "AI Chatbot Development", url: "/services/ai-chatbot-development", icon: Bot, description: "Contextual conversational assistants with omni-channel integration" },
          { label: "Generative AI Development", url: "/services/generative-ai", icon: Sparkles, description: "Production LLM applications with fine-tuning & safety guardrails" },
          { label: "AI Copilot Development", url: "/services/ai-copilot-development", icon: WandSparkles, description: "Context-aware AI copilots embedded directly into employee workflows" },
          { label: "Document AI Solutions", url: "/services/document-ai-solutions", icon: FileText, description: "Automated OCR extraction from unstructured PDFs, invoices & contracts" },
          { label: "Azure OpenAI Solutions", url: "/services/azure-openai-development", icon: Sparkles, description: "Private, enterprise-grade GPT-4 integrations on dedicated Azure cloud" },
          { label: "Microsoft Foundry Development", url: "/services/microsoft-foundry-development", icon: Sparkles, description: "Build, integrate, evaluate, and operate AI agents with Microsoft Foundry" },
          { label: "Multi-Agent Systems", url: "/services/multi-agent-systems-development", icon: BrainCircuit, description: "Collaborative multi-agent networks coordinating across business domains" },
          { label: "Enterprise RAG Development", url: "/services/enterprise-rag-development", icon: Database, description: "Secure Retrieval-Augmented Generation with hybrid vector search" },
          { label: "Amazon Bedrock AgentCore Development", url: "/services/amazon-bedrock-agentcore-development", icon: Bot, description: "Scalable generative AI agents deployed on enterprise AWS Bedrock" },
          { label: "Amazon Nova 2 Sonic Solutions", url: "/services/amazon-nova-2-sonic-solutions", icon: BrainCircuit, description: "Ultra-low latency voice intelligence & conversational speech AI" },
          { label: "LangChain Development", url: "/services/lang-chain-development", icon: Link2, description: "Production LLM pipelines with structured outputs, tools & memory" },
          { label: "LangGraph Development", url: "/services/lang-graph-development", icon: Network, description: "Stateful agent graphs, cyclical workflows & human-in-the-loop logic" },
          { label: "UiPath to Power Automate", url: "/services/uipath-to-power-automate-migration", icon: Workflow, description: "Modernize robotic process automation workflows by transitioning suitable UiPath processes to Microsoft Power Automate." },
        ],
      },
      {
        title: "Data, Analytics & Microsoft Cloud",
        icon: Grid2X2,
        description:
          "Build smarter business applications, modern data platforms, and intelligent analytics experiences powered by Microsoft and leading cloud data technologies.",

        links: [
          {
            label: "Power Platform Development",
            url: "/services/offshore-power-platform-development",
            icon: LayoutDashboard,
            description:
              "Develop custom business applications, automate workflows, and streamline enterprise processes with Power Apps and Power Automate."
          },
          {
            label: "Power BI & Business Intelligence",
            url: "/services/power-bi-development-services",
            icon: LineChart,
            description:
              "Transform complex business data into interactive dashboards, actionable insights, and data-driven decisions."
          },
          {
            label: "Microsoft Fabric & Data Analytics",
            url: "/services/microsoft-fabric-development-services",
            icon: Boxes,
            description:
              "Unify data engineering, data warehousing, real-time analytics, and business intelligence on one integrated platform."
          },
        ],
      },
      {
        title: "Cybersecurity & Penetration Testing",
        icon: Lock,
        description: "Protect applications, APIs, cloud environments & IT infrastructure with manual security testing.",
        links: [
          {
            label: "Cybersecurity Services",
            url: "/services/cybersecurity-services",
            icon: Lock,
            description: "End-to-end security assessments, posture audits & remediation guidance",
          },
          {
            label: "Penetration Testing Services",
            url: "/services/penetration-testing-services",
            icon: ShieldCheck,
            description: "Authorized testing across applications, networks, APIs & cloud",
          },
          {
            label: "Web Application Penetration Testing",
            url: "/services/web-application-penetration-testing",
            icon: Globe2,
            description: "Deep audits of authentication, access controls, APIs & app logic",
          },
          {
            label: "Cloud Penetration Testing",
            url: "/services/cloud-penetration-testing",
            icon: CloudUpload,
            description: "Identify vulnerabilities & misconfigurations across Azure, AWS & GCP",
          },
          {
            label: "Microsoft 365 Security Assessment",
            url: "/services/microsoft-365-security-assessment",
            icon: Layers,
            description: "Assess Entra ID, Exchange, SharePoint, Teams & tenant controls",
          },
        ],
      },
      {
        title: "Digital Engineering",
        icon: Laptop,
        description: "Full-stack web apps, mobile apps, legacy modernization and SharePoint SPFx platforms.",
        links: [
          { label: "Web Applications", url: "/services/offshore-web-app-development", icon: Globe2, description: "High-concurrency React/Next.js portals with cloud-native backends" },
          { label: "Mobile Applications", url: "/services/offshore-mobile-app-development", icon: Smartphone, description: "Feature-rich native iOS & Android applications with fluid interactions" },
          { label: "Legacy Modernization", url: "/services/legacy-application-modernization", icon: Sparkles, description: "Monolith to microservices refactoring & cloud-native modernizations" },
          { label: "SharePoint Online", url: "/services/offshore-sharepoint-development", icon: Building2, description: "Corporate intranet portals, document management & knowledge repositories" },
          { label: "SPFx Development", url: "/services/offshore-spfx-development", icon: Code2, description: "Custom SharePoint Framework extensions & Microsoft 365 web parts" },
        ],
      },
      {
        title: "Migration & Modernization",
        icon: CloudUpload,
        description: "Modernize legacy platforms, migrate analytics workloads, and build scalable data environments.",
        links: [
          { label: "Tableau Migration Services", url: "/services/tableau-migration-services", icon: LineChart, description: "Frictionless migration from legacy Tableau to modern cloud analytics" },
          { label: "Tableau to Power BI Migration", url: "/services/tableau-to-power-bi-migration", icon: LineChart, description: "Modernize Tableau reports & dashboards into Microsoft Power BI" },
          {
            label: "Tableau Server to Tableau Cloud Migration",
            url: "/services/tableau-server-to-tableau-cloud-migration",
            icon: LineChart,
            description: "Zero-downtime migration of workbooks, security & permissions to cloud",
          },
          { label: "Cognos to Microsoft Power BI", url: "/services/cognos-to-power-bi", icon: LineChart, description: "Modernize IBM Cognos reports and dashboards with Microsoft Power BI." },
          { label: "SSRS to Power BI", url: "/services/ssrs-to-power-bi", icon: LineChart, description: "Modernize SQL Server Reporting Services reports and paginated reporting with Power BI." },
          { label: "SAP BOBJ Migration to Power BI & Microsoft Fabric", url: "/services/sap-bobj-migration-to-power-bi-and-microsoft-fabric", icon: LineChart, description: "Transition SAP BusinessObjects reporting and analytics to modern Microsoft platforms." },
          { label: "Crystal Reports to Microsoft Power BI", url: "/services/crystal-reports-to-microsoft-power-bi", icon: LineChart, description: "Modernize legacy Crystal Reports into interactive Power BI reporting." },
          { label: "SAP Crystal Reports to DevExpress", url: "/services/sap-crystal-reports-to-devexpress", icon: LineChart, description: "Modernize Crystal Reports applications using DevExpress reporting solutions." },
          { label: "Azure Synapse to Fabric Migration", url: "/services/azure-synapse-to-microsoft-fabric-migration", icon: Server, description: "Modernize dedicated SQL pools and ETL pipelines into Microsoft Fabric" },
          { label: "Databricks to Microsoft Fabric", url: "/services/databricks-to-microsoft-fabrics", icon: Server, description: "Modernize Databricks workloads and data pipelines with Microsoft Fabric." },
          { label: "Teradata to Databricks", url: "/services/teradata-to-databricks", icon: Server, description: "Modernize Teradata data warehouse environments with Databricks." },
          {
            label: "Azure Data Factory to Microsoft Fabric",
            url: "/services/azure-data-factory-to-microsoft-fabric-migration",
            icon: Factory,
            description: "Automate transition of legacy ADF pipelines into Fabric Data Factory",
          },
          {
            label: "Power BI to Microsoft Fabric Migration",
            url: "/services/power-bi-to-microsoft-fabric-migration",
            icon: LineChart,
            description: "Direct Lake mode integration for high-speed enterprise Power BI models",
          },
          { label: "Alteryx to Microsoft Fabric", url: "/services/alteryx-to-microsoft-fabric", icon: Factory, description: "Modernize Alteryx workflows and data transformations with Microsoft Fabric." },
          { label: "Alteryx to Databricks", url: "/services/alteryx-to-databricks-migration", icon: Factory, description: "Transition Alteryx workflows and analytics pipelines to Databricks." },
          { label: "IBM DataStage Modernization", url: "/services/ibm-datastage-modernization", icon: Factory, description: "Modernize legacy IBM DataStage ETL jobs and enterprise data integration." },
          { label: "SSIS to Databricks", url: "/services/ssis-to-databricks-migration", icon: Factory, description: "Modernize SQL Server Integration Services packages and ETL workloads with Databricks." },
          { label: "Informatica to Microsoft Fabric", url: "/services/information-to-microsoft-fabric", icon: Factory, description: "Modernize Informatica data integration workflows with Microsoft Fabric." },
        ],
      },
      {
        title: "Testing & Quality Engineering",
        icon: ShieldCheck,
        description: "Ensure software quality, security, reliability, and AI performance with end-to-end testing and quality engineering services.",
        links: [
          {
            label: "Automation Testing Services",
            url: "/quality-engineering/automation-testing-services",
            icon: Workflow,
            description: "Continuous automated test suites across web, mobile, API & enterprise apps",
          },
          {
            label: "Security Testing Services",
            url: "/quality-engineering/security-testing-services",
            icon: ShieldCheck,
            description: "OWASP Top 10 vulnerability assessments & DevSecOps security QA",
          },
          {
            label: "Agentic AI Testing Services",
            url: "/quality-engineering/agentic-ai-testing-services",
            icon: BrainCircuit,
            description: "Testing AI agent hallucinations, drift, prompt injections & guardrails",
          },
          {
            label: "Healthcare Software Testing Services",
            url: "/industries/healthcare-software-testing-services",
            icon: HeartPulse,
            description: "HIPAA/FDA verification, EHR interoperability & digital health compliance QA",
          },
          {
            label: "Logistics Testing Services",
            url: "/quality-engineering/logistics-testing-services",
            icon: Truck,
            description: "Comprehensive testing across TMS, WMS, EDI protocols & fleet logistics",
          },
        ],
      },
    ],
  },
  {
    label: "Industries",
    mega: true,
    children: [
      {
        title: "Healthcare",
        icon: HeartPulse,
        description: "Intelligent clinical copilots, medical document AI, and next-generation healthcare digital platforms.",
        links: [
          {
            label: "Healthcare Technology Partner",
            url: "/industries/healthcare-technology-partner",
            icon: HeartPulse,
            description: "End-to-end digital health engineering, EHR integrations & HIPAA compliance",
          },
          {
            label: "Healthcare Mobile App Development",
            url: "/industries/healthcare-mobile-app-development",
            icon: Smartphone,
            description: "HIPAA-compliant iOS, Android & telehealth apps for patients and clinicians",
          },
          {
            label: "Healthcare Web Application Development",
            url: "/industries/healthcare-web-application-development",
            icon: Globe2,
            description: "HIPAA-compliant patient portals, EHR web platforms & clinical dashboards",
          },
          {
            label: "Healthcare Data & AI Solutions",
            url: "/industries/healthcare-data-ai-solutions",
            icon: HeartPulse,
            description: "Clinical copilots, medical document AI & patient engagement platforms",
          },
          {
            label: "Healthcare Software Testing Services",
            url: "/industries/healthcare-software-testing-services",
            icon: HeartPulse,
            description: "HIPAA-compliant software validation, EHR integration testing & security",
          },
          {
            label: "Healthcare Agentic AI Development",
            url: "/industries/healthcare-agentic-ai-development",
            icon: HeartPulse,
            description: "Intelligent healthcare AI agents, multi-agent systems & workflow automation",
          },
          {
            label: "Healthcare Migration to Microsoft Fabric",
            url: "/industries/healthcare-migration-to-microsoft-fabric",
            icon: Database,
            description: "Migrate healthcare warehouses, SSIS & EHR pipelines to HIPAA-ready OneLake",
          },
          {
            label: "Healthcare Power Platform Solutions",
            url: "/industries/healthcare-power-platform-solutions",
            icon: LayoutDashboard,
            description: "HIPAA-ready Power Apps, Power Automate clinical workflows & FHIR apps",
          },
        ],
      },
      {
        title: "Logistics & Supply Chain",
        icon: Truck,
        description: "AI-driven route optimization, warehouse automation, document processing, and supply chain intelligence.",
        links: [
          {
            label: "Logistics Engineering Excellence",
            url: "/industries/offshore-logistics-supply-chain-engineering",
            icon: Truck,
            description: "AI route optimization, real-time tracking & warehouse software solutions",
          },
        ],
      },
      {
        title: "AI for IT Services",
        icon: Landmark,
        description: "AI-powered IT service desk automation, proactive AIOps, incident triage, and enterprise infrastructure intelligence.",
        links: [
          {
            label: "AI for IT Services & Solutions",
            url: "/industries/ai-for-it-services",
            icon: Landmark,
            description: "Autonomous IT service desk, AIOps monitoring & Tier-1 ticket deflection",
          },
        ],
      },
    ],
  },

  { label: "Case Studies", url: "/case-studies", mega: true, children: DEFAULT_CASE_STUDY_GROUPS },
  { label: "Blog", url: "/blog" },
  { label: "Careers", url: "/careers" },
];

function buildBlogChildren(blogCategories: SanityNavCategory[]): MenuGroup[] {
  return blogCategories
    .filter((c) => c.posts?.length)
    .slice(0, 4)
    .map((cat) => ({
      title: cat.title,
      url: `/blog?category=${encodeURIComponent(cat.title.toLowerCase().trim().replace(/\s+/g, '-'))}`,
      description: `Latest in ${cat.title.toLowerCase()}`,
      links: cat.posts.map((post) => {
        const cleanedTitle = post.title.replace(/^\d+\s+Best\s+/i, "").replace(/^Best\s+/i, "");
        return {
          label: cleanedTitle,
          url: `/blog/${post.slug.current}`,
          icon: FileText,
          description: post.excerpt || "",
        };
      }),
    }));
}

const CASE_STUDY_TECH_MAP: Record<string, string> = {
  "Power Platform": "power-platform",
  "SharePoint": "sharepoint",
  "Data & Analytics": "data-analytics",
  "Web": "web",
  "Mobile": "mobile",
  "AI": "ai",
};

function buildCaseStudyChildren(
  caseStudyCategories: SanityNavCaseStudyCategory[],
): MenuGroup[] {
  if (!caseStudyCategories || caseStudyCategories.length === 0) {
    return DEFAULT_CASE_STUDY_GROUPS;
  }

  return caseStudyCategories.map((cat) => {
    const groupIcon =
      CASE_STUDY_ICON_MAP[cat.title] ||
      CASE_STUDY_ICON_MAP[cat.key] ||
      Layers;

    const groupUrl =
      cat.key === "healthcare"
        ? "/case-studies?industry=healthcare"
        : cat.key === "logistics"
          ? "/case-studies?industry=logistics"
          : `/case-studies/${cat.key}`;

    return {
      title: cat.title,
      url: groupUrl,
      icon: groupIcon,
      description: cat.description,
      links: [], // Direct navigation: no sublinks
    };
  });
}

// Fallback stub for HMR cache safety
const TubelightGlow = () => null;

export default function Navigation({
  blogCategories = [],
  caseStudyCategories = [],
}: {
  blogCategories?: SanityNavCategory[];
  caseStudyCategories?: SanityNavCaseStudyCategory[];
}) {
  const pathname = usePathname();
  const [openState, setOpenState] = useState<{ label: string; pathname: string } | null>(null);
  const [hoveredState, setHoveredState] = useState<{ label: string; pathname: string } | null>(null);
  const [mobileOpenPathname, setMobileOpenPathname] = useState<string | null>(null);
  const [hiddenAtPath, setHiddenAtPath] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [lastMegaLabel, setLastMegaLabel] = useState<string | null>(null);

  const open = openState && openState.pathname === pathname ? openState.label : null;
  const hoveredItem =
    hoveredState && hoveredState.pathname === pathname ? hoveredState.label : null;
  const mobileOpen = mobileOpenPathname === pathname;
  const showNav = hiddenAtPath !== pathname;

  const setOpen = useCallback(
    (label: string | null) => {
      setOpenState(label ? { label, pathname } : null);
    },
    [pathname],
  );

  const setHoveredItem = useCallback(
    (label: string | null) => {
      setHoveredState(label ? { label, pathname } : null);
    },
    [pathname],
  );

  const setMobileOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobileOpenPathname((prev) => {
        const isCurrentlyOpen = prev === pathname;
        const resolved = typeof next === "function" ? next(isCurrentlyOpen) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname],
  );

  const setShowNav = useCallback(
    (visible: boolean) => {
      setHiddenAtPath(visible ? null : pathname);
    },
    [pathname],
  );

  const lastScrollY = useRef(0);
  const showNavRef = useRef(true);
  const openRef = useRef<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const pointerInHeaderRef = useRef(false);
  const navListRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const navItemRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    showNavRef.current = showNav;
  }, [showNav]);

  const isItemActive = useCallback(
    (url?: string) => {
      if (!url || !pathname) return false;
      if (url === "/") return pathname === "/";
      return pathname.startsWith(url);
    },
    [pathname]
  );

  const dynamicMenu = useMemo(() => {
    const caseStudyChildren =
      caseStudyCategories.length > 0
        ? buildCaseStudyChildren(caseStudyCategories)
        : DEFAULT_CASE_STUDY_GROUPS;

    return menu.map((item) => {
      if (item.label === "Case Studies") {
        return {
          ...item,
          children:
            caseStudyChildren.length > 0
              ? caseStudyChildren
              : DEFAULT_CASE_STUDY_GROUPS,
        };
      }
      return item;
    });
  }, [caseStudyCategories]);

  const activeItem = useMemo(() => {
    if (open) return open;
    const match = dynamicMenu.find((item) => isItemActive(item.url));
    return match?.label || null;
  }, [open, dynamicMenu, isItemActive]);

  const highlightedItem = hoveredItem ?? activeItem;

  const activeMegaItem = useMemo(
    () => dynamicMenu.find((i) => i.label === open && i.mega) ?? null,
    [dynamicMenu, open],
  );

  const hasMegaContent = (activeMegaItem?.children?.length ?? 0) > 0;

  const renderedMegaItem = useMemo(
    () =>
      activeMegaItem ??
      (lastMegaLabel
        ? dynamicMenu.find((i) => i.label === lastMegaLabel && i.mega) ?? null
        : null),
    [activeMegaItem, lastMegaLabel, dynamicMenu],
  );

  const navCentersRef = useRef<Record<string, number>>({});

  const measureNavCenters = useCallback(() => {
    const next: Record<string, number> = {};
    for (const [label, el] of Object.entries(navItemRefs.current)) {
      if (el) {
        next[label] = el.offsetLeft + el.offsetWidth / 2;
      }
    }
    navCentersRef.current = next;
  }, []);

  const updateIndicator = useCallback((label: string | null) => {
    const indicator = indicatorRef.current;
    if (!indicator) return;
    if (!label) {
      indicator.style.opacity = "0";
      return;
    }
    let centerX = navCentersRef.current[label];
    if (centerX === undefined) {
      const el = navItemRefs.current[label];
      if (!el) {
        indicator.style.opacity = "0";
        return;
      }
      centerX = el.offsetLeft + el.offsetWidth / 2;
      navCentersRef.current[label] = centerX;
    }
    indicator.style.transform = `translate3d(${centerX - 20}px, 0, 0)`;
    indicator.style.opacity = "1";
  }, []);

  useEffect(() => {
    measureNavCenters();
    updateIndicator(highlightedItem);
  }, [highlightedItem, measureNavCenters, updateIndicator]);

  useEffect(() => {
    const onResize = () => {
      measureNavCenters();
      updateIndicator(highlightedItem);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [highlightedItem, measureNavCenters, updateIndicator]);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (label: string) => {
      clearCloseTimer();
      setOpen(label);
      setLastMegaLabel(label);
    },
    [clearCloseTimer, setOpen],
  );

  const closeMenu = useCallback(() => {
    clearCloseTimer();
    setOpen(null);
  }, [clearCloseTimer, setOpen]);

  const scheduleCloseMenu = useCallback(
    (delayMs: number = CLOSE_DELAY_MS) => {
      clearCloseTimer();
      closeTimer.current = setTimeout(() => {
        setOpen(null);
        setHoveredItem(null);
      }, delayMs);
    },
    [clearCloseTimer, setOpen, setHoveredItem],
  );

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  // Reset pending close timer & header pointer state when route changes
  useEffect(() => {
    clearCloseTimer();
    pointerInHeaderRef.current = false;
  }, [pathname, clearCloseTimer]);

  // Close open desktop dropdown when clicking/tapping outside the header
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, closeMenu]);

  useEffect(() => {
    let ticking = false;
    const SCROLL_THRESHOLD = 10; // Ignore micro-jitters (< 10px)

    const onScroll = () => {
      if (mobileOpen) return;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          const diff = y - lastScrollY.current;

          if (y < 40 || (openRef.current !== null && pointerInHeaderRef.current)) {
            if (!showNavRef.current) {
              showNavRef.current = true;
              setShowNav(true);
            }
            lastScrollY.current = y;
          } else if (Math.abs(diff) >= SCROLL_THRESHOLD) {
            if (diff < 0) {
              if (!showNavRef.current) {
                showNavRef.current = true;
                setShowNav(true);
              }
            } else {
              if (showNavRef.current) {
                showNavRef.current = false;
                setShowNav(false);
              }
              // Only close an open mega menu on deliberate downward scroll outside it
              if (openRef.current !== null && diff > 24 && !pointerInHeaderRef.current) {
                setOpen(null);
                setHoveredItem(null);
              }
            }
            lastScrollY.current = y;
          }
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, setOpen, setHoveredItem, setShowNav]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen, setMobileOpen]);

  // Auto-close mobile drawer if viewport resizes to desktop (>= 1024px) so body scroll lock never sticks
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileOpen(false);
      }
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [setMobileOpen]);

  // Lock scrolling when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isHeaderVisible = showNav || open !== null || mobileOpen;

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transform-gpu transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform ${isHeaderVisible ? "translate-y-0" : "-translate-y-full"
          }`}
        aria-hidden={!isHeaderVisible}
        inert={!isHeaderVisible ? true : undefined}
        onMouseEnter={() => {
          pointerInHeaderRef.current = true;
          clearCloseTimer();
        }}
        onMouseLeave={() => {
          pointerInHeaderRef.current = false;
          setHoveredItem(null);
          scheduleCloseMenu(CLOSE_DELAY_MS);
        }}
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-5 pt-2.5 lg:px-4 xl:px-8">
          <nav className="relative z-20 flex h-[60px] sm:h-[64px] items-center justify-between rounded-2xl border border-black/[0.06] bg-white/[0.98] px-3 sm:px-4 lg:px-4 xl:px-6 shadow-[0_8px_32px_-10px_rgba(10,10,26,0.12)]">
            <Link
              href="/"
              prefetch={true}
              onMouseEnter={() => {
                setHoveredItem(null);
                if (openRef.current !== null) {
                  scheduleCloseMenu(NAV_SWITCH_CLOSE_DELAY_MS);
                }
              }}
              onClick={closeMenu}
              className="inline-flex min-h-11 shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45"
            >
              <img
                src="/logo/Softree-Technology-Final-Logo.png"
                alt="Softree"
                decoding="async"
                className="h-7 lg:h-8 xl:h-[34px] w-auto shrink-0"
              />
            </Link>

            <div
              ref={navListRef}
              className="relative hidden items-center justify-center flex-1 min-w-0 gap-0 xl:gap-0.5 lg:ml-3 xl:ml-8 2xl:ml-12 lg:mr-2 xl:mr-6 2xl:mr-10 lg:flex"
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Single GPU-composited sliding active indicator (no layoutId thrashing) */}
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 left-0 h-1 w-10 rounded-full bg-[#FF5812] opacity-0 transform-gpu transition-[transform,opacity] duration-110 ease-out motion-reduce:transition-none"
              />

              {dynamicMenu.map((item) => {
                const isSelected = highlightedItem === item.label;

                if (!item.mega) {
                  return (
                    <Link
                      key={item.label}
                      ref={(el) => {
                        navItemRefs.current[item.label] = el;
                      }}
                      href={item.url || "#"}
                      prefetch={true}
                      onMouseEnter={() => {
                        setHoveredItem(item.label);
                        if (openRef.current !== null) {
                          scheduleCloseMenu(NAV_SWITCH_CLOSE_DELAY_MS);
                        }
                      }}
                      onClick={closeMenu}
                      className={cn(
                        "group relative cursor-pointer inline-flex min-h-11 items-center rounded-full px-1.5 xl:px-3 2xl:px-3.5 py-2 text-[12px] xl:text-[13.5px] 2xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45",
                        isSelected
                          ? "text-[#FF5812]"
                          : "text-[#0a0a1a]/70 hover:text-[#0a0a1a]"
                      )}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                    </Link>
                  );
                }

                const isOpen = open === item.label;
                const canOpen = (item.children?.length ?? 0) > 0;

                return (
                  <div
                    key={item.label}
                    ref={(el) => {
                      navItemRefs.current[item.label] = el;
                    }}
                    onMouseEnter={() => {
                      setHoveredItem(item.label);
                      if (canOpen) openMenu(item.label);
                    }}
                  >
                    {item.url ? (
                      <Link
                        href={item.url}
                        prefetch={true}
                        aria-expanded={isOpen}
                        aria-haspopup={canOpen ? "true" : undefined}
                        onClick={closeMenu}
                        onFocus={() => {
                          setHoveredItem(item.label);
                          if (canOpen) openMenu(item.label);
                        }}
                        className={cn(
                          "group relative cursor-pointer inline-flex min-h-11 items-center gap-1 rounded-full px-1.5 xl:px-3 2xl:px-3.5 py-2 text-[12px] xl:text-[13.5px] 2xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45",
                          isSelected
                            ? "text-[#FF5812]"
                            : "text-[#0a0a1a]/70 hover:text-[#0a0a1a]"
                        )}
                      >
                        <span className="whitespace-nowrap">{item.label}</span>
                        {canOpen && (
                          <ChevronDown
                            size={14}
                            className={cn(
                              "transition-transform duration-150 shrink-0",
                              isOpen
                                ? "rotate-180 text-[#FF5812]"
                                : isSelected
                                  ? "text-[#FF5812]"
                                  : "text-[#0a0a1a]/30 group-hover:text-[#0a0a1a]"
                            )}
                          />
                        )}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup={canOpen ? "true" : undefined}
                        onClick={() => (isOpen ? closeMenu() : openMenu(item.label))}
                        onFocus={() => {
                          setHoveredItem(item.label);
                          if (canOpen) openMenu(item.label);
                        }}
                        className={cn(
                          "group relative cursor-pointer inline-flex min-h-11 items-center gap-1 rounded-full px-1.5 xl:px-3 2xl:px-3.5 py-2 text-[12px] xl:text-[13.5px] 2xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45",
                          isSelected
                            ? "text-[#FF5812]"
                            : "text-[#0a0a1a]/70 hover:text-[#0a0a1a]"
                        )}
                      >
                        <span className="whitespace-nowrap">{item.label}</span>
                        {canOpen && (
                          <ChevronDown
                            size={14}
                            className={cn(
                              "transition-transform duration-150 shrink-0",
                              isOpen
                                ? "rotate-180 text-[#FF5812]"
                                : isSelected
                                  ? "text-[#FF5812]"
                                  : "text-[#0a0a1a]/30 group-hover:text-[#0a0a1a]"
                            )}
                          />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div
              className="hidden items-center gap-2 lg:flex shrink-0"
              onMouseEnter={() => {
                setHoveredItem(null);
                if (openRef.current !== null) {
                  scheduleCloseMenu(NAV_SWITCH_CLOSE_DELAY_MS);
                }
              }}
            >
              <Link
                href="/contact"
                prefetch={true}
                onClick={closeMenu}
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#FF5812] px-4 lg:px-4 xl:px-5 py-2.5 typo-button-sm text-xs lg:text-[13px] xl:text-sm text-white whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(255,88,18,0.3)] transition-[transform,box-shadow] duration-150 hover:shadow-[0_6px_18px_rgba(255,88,18,0.36)] active:scale-[0.97]"
              >
                <span>Schedule a Call</span>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
                >
                  <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-[#0a0a1a] hover:bg-[#F3F0EE] transition-colors duration-150 lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>

          {/* Mega menu — left-rail layout via MegaMenuPanel */}
          <div
            className={`relative z-10 hidden lg:block ${hasMegaContent ? "before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-3" : ""}`}
            onMouseEnter={() => {
              clearCloseTimer();
              if (openRef.current) {
                setHoveredItem(openRef.current);
              }
            }}
            aria-hidden={!hasMegaContent}
            inert={!hasMegaContent ? true : undefined}
          >
            <div
              className={`absolute left-0 right-0 top-0 z-40 pt-2 xl:pt-2.5 transform-gpu transition-[opacity,transform] duration-120 ease-out motion-reduce:transition-none ${hasMegaContent
                ? "pointer-events-auto opacity-100 translate-y-0"
                : "pointer-events-none opacity-0 -translate-y-1.5"
                }`}
            >
              {renderedMegaItem?.children && (
                <div key={renderedMegaItem.label} className="nav-tab-enter">
                  <MegaMenuPanel
                    label={renderedMegaItem.label}
                    groups={renderedMegaItem.children}
                    onClose={closeMenu}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div
        data-lenis-prevent
        aria-hidden={!mobileOpen}
        inert={!mobileOpen ? true : undefined}
        className={`fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-[#FAFAF9] text-[#0a0a1a] px-4 sm:px-6 pb-24 pt-22 sm:pt-24 lg:hidden transform-gpu transition-[opacity,transform,visibility] duration-180 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${mobileOpen
          ? "visible opacity-100 translate-y-0 pointer-events-auto"
          : "invisible opacity-0 -translate-y-2 pointer-events-none"
          }`}
      >
        <div className="mx-auto max-w-2xl">
          {dynamicMenu.map((item) => (
            <div key={item.label} className="border-b border-black/[0.06]">
              {item.mega && item.children && item.children.length > 0 ? (
                item.url ? (
                  <div className="flex w-full items-center justify-between">
                    <Link
                      href={item.url}
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-lg py-4 typo-body font-semibold text-[#0a0a1a] hover:text-[#FF5812] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileDropdown((d) =>
                          d === item.label ? null : item.label,
                        )
                      }
                      className="p-4 -mr-4 flex items-center justify-center text-[#0a0a1a]/40 hover:text-[#FF5812] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45"
                      aria-label={`Toggle ${item.label} dropdown`}
                      aria-expanded={mobileDropdown === item.label}
                      aria-controls={`mobile-nav-${item.label.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-150 ${mobileDropdown === item.label ? "rotate-180 text-[#FF5812]" : ""
                          }`}
                      />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setMobileDropdown((d) =>
                        d === item.label ? null : item.label,
                      )
                    }
                    aria-expanded={mobileDropdown === item.label}
                    aria-controls={`mobile-nav-${item.label.replace(/\s+/g, "-").toLowerCase()}`}
                    className="flex w-full items-center justify-between rounded-lg py-4 text-left typo-body font-semibold text-[#0a0a1a] hover:text-[#FF5812] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45 cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-150 ${mobileDropdown === item.label ? "rotate-180 text-[#FF5812]" : "text-[#0a0a1a]/40"
                        }`}
                    />
                  </button>
                )
              ) : (
                <Link
                  href={item.url || "#"}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg py-4 typo-body font-semibold text-[#0a0a1a] hover:text-[#FF5812] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45"
                >
                  {item.label}
                </Link>
              )}

              {item.mega && mobileDropdown === item.label && (
                <div id={`mobile-nav-${item.label.replace(/\s+/g, "-").toLowerCase()}`}>
                  {item.label === "Services" || item.label === "Industries" || item.label === "Case Studies" ? (
                    <MobileMegaMenu
                      label={item.label}
                      onClose={() => setMobileOpen(false)}
                    />
                  ) : item.children ? (
                    <div className="flex flex-col gap-5 pl-4 pr-2 pb-6 pt-2">
                      {item.children.map((group, groupIdx) => {
                        const GroupIcon = group.icon;
                        const hasLinks = (group.links?.length ?? 0) > 0;

                        if (group.url && !hasLinks) {
                          return (
                            <div key={groupIdx}>
                              <Link
                                href={group.url}
                                onClick={() => setMobileOpen(false)}
                                className="group flex min-h-11 items-start gap-3 rounded-xl p-2.5 transition-colors duration-100 hover:bg-black/[0.03] active:bg-black/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45"
                              >
                                {GroupIcon ? (
                                  <GroupIcon
                                    size={18}
                                    className="mt-0.5 shrink-0 text-[#0a0a1a]/30 group-hover:text-[#FF5812]"
                                  />
                                ) : (
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5812]" />
                                )}
                                <div className="flex flex-col min-w-0">
                                  <span className="typo-button-sm font-semibold text-[#0a0a1a] leading-tight group-hover:text-[#FF5812]">
                                    {group.title}
                                  </span>
                                  {group.description && (
                                    <span className="mt-0.5 typo-caption-meta text-[#0a0a1a]/40 leading-snug line-clamp-2">
                                      {group.description}
                                    </span>
                                  )}
                                </div>
                              </Link>
                            </div>
                          );
                        }

                        return (
                          <div key={groupIdx} className="flex flex-col gap-2.5">
                            <div className="flex items-center gap-2">
                              {GroupIcon ? (
                                <GroupIcon
                                  size={14}
                                  className="shrink-0 text-[#0a0a1a]/30"
                                />
                              ) : (
                                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" />
                              )}
                              <h4 className="typo-caption-meta font-bold uppercase tracking-[0.15em] text-[#0a0a1a]/45">
                                {group.title}
                              </h4>
                            </div>

                            <ul className="flex flex-col gap-1.5">
                              {group.links.map((link, linkIdx) => {
                                const LinkIcon = link.icon;
                                return (
                                  <li key={linkIdx}>
                                    <Link
                                      href={link.url}
                                      onClick={() => setMobileOpen(false)}
                                      className="group flex min-h-11 items-start gap-3 rounded-xl p-2.5 transition-colors duration-100 hover:bg-black/[0.03] active:bg-black/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45"
                                    >
                                      {LinkIcon && (
                                        <LinkIcon
                                          size={18}
                                          className="mt-0.5 shrink-0 text-[#0a0a1a]/30 group-hover:text-[#FF5812]"
                                        />
                                      )}
                                      <div className="flex flex-col min-w-0">
                                        <span className="typo-button-sm font-semibold text-[#0a0a1a] leading-tight group-hover:text-[#FF5812]">
                                          {link.label}
                                        </span>
                                        {link.description && (
                                          <span className="mt-0.5 typo-caption-meta text-[#0a0a1a]/40 leading-snug line-clamp-2">
                                            {link.description}
                                          </span>
                                        )}
                                      </div>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          ))}

          <div className="mt-6 flex flex-col gap-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF5812] py-3.5 text-center typo-button text-white shadow-[0_4px_14px_rgba(255,88,18,0.3)] transition-[transform,box-shadow] duration-150 hover:shadow-[0_6px_18px_rgba(255,88,18,0.36)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/45"
            >
              <span>Schedule a Call</span>
              <svg
                width="11"
                height="11"
                viewBox="0 0 10 10"
                fill="none"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
              >
                <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>            </div>
      </div>
    </>
  );
}
