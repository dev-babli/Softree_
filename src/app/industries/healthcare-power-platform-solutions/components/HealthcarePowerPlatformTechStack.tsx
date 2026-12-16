"use client";

import React, { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { typography } from "@/lib/typography";
import {
  Database,
  ArrowRightLeft,
  Layers,
  Brain,
  BarChart,
  Shield,
  Workflow,
  Cloud,
} from "lucide-react";

export const healthcarePowerPlatformCategories = [
  {
    label: "POWER PLATFORM CORE",
    icon: Layers,
    items: [
      { name: "Power Apps" },
      { name: "Power Automate" },
      { name: "Power Pages" },
      { name: "Power Fx" },
    ],
  },
  {
    label: "CLINICAL DATA & STORAGE",
    icon: Database,
    items: [
      { name: "Microsoft Dataverse" },
      { name: "Microsoft Fabric" },
      { name: "Azure SQL" },
      { name: "SharePoint" },
    ],
  },
  {
    label: "INTEROPERABILITY",
    icon: ArrowRightLeft,
    items: [
      { name: "FHIR R4" },
      { name: "HL7 v2" },
      { name: "Azure Health Data" },
      { name: "Custom Connectors" },
    ],
  },
  {
    label: "COPILOT & AI",
    icon: Brain,
    items: [
      { name: "Copilot Studio" },
      { name: "AI Builder" },
      { name: "Azure OpenAI" },
      { name: "Document OCR" },
    ],
  },
  {
    label: "HEALTHCARE BI",
    icon: BarChart,
    items: [
      { name: "Power BI" },
      { name: "Power Query" },
      { name: "DAX Modeling" },
      { name: "Clinical Dashboards" },
    ],
  },
  {
    label: "AUTOMATION & RPA",
    icon: Workflow,
    items: [
      { name: "Power Automate Desktop" },
      { name: "Logic Apps" },
      { name: "Microsoft Teams" },
      { name: "Adaptive Cards" },
    ],
  },
  {
    label: "CLOUD & ALM",
    icon: Cloud,
    items: [
      { name: "Microsoft Azure" },
      { name: "Azure DevOps" },
      { name: "GitHub Actions" },
      { name: "Power Platform CLI" },
    ],
  },
  {
    label: "HIPAA & GOVERNANCE",
    icon: Shield,
    items: [
      { name: "Microsoft Entra ID" },
      { name: "Microsoft Purview" },
      { name: "DLP Policies" },
      { name: "Managed Environments" },
    ],
  },
];

const techToImgUrl: Record<string, string> = {
  "Power Apps": "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
  "Power Automate": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "Power Pages": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "Power Fx": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "Microsoft Dataverse": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
  "Microsoft Fabric": "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
  "Azure SQL": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
  "SharePoint": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "FHIR R4": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  "HL7 v2": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg",
  "Azure Health Data": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "Custom Connectors": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/openapi/openapi-original.svg",
  "Copilot Studio": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "AI Builder": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "Azure OpenAI": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "Document OCR": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg",
  "Power BI": "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
  "Power Query": "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
  "DAX Modeling": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
  "Clinical Dashboards": "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
  "Power Automate Desktop": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg",
  "Logic Apps": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "Microsoft Teams": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "Adaptive Cards": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/json/json-original.svg",
  "Microsoft Azure": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "Azure DevOps": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuredevops/azuredevops-original.svg",
  "GitHub Actions": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
  "Power Platform CLI": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/powershell/powershell-original.svg",
  "Microsoft Entra ID": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "Microsoft Purview": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  "DLP Policies": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/terraform/terraform-original.svg",
  "Managed Environments": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
};

type Tech = {
  name: string;
  category: string;
  categoryIcon?: LucideIcon | React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
  imgUrl: string | null;
};

function TechTile({ tech }: { tech: Tech }) {
  const [failed, setFailed] = useState(false);
  const Icon = tech.categoryIcon;
  const showImg = Boolean(tech.imgUrl && !failed);

  return (
    <div className="tech-tile group flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white/80 py-2.5 pl-2.5 pr-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF5812]/60 hover:bg-white hover:shadow-[0_10px_30px_-10px_rgba(255,88,18,0.35)]">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-50 ring-1 ring-inset ring-zinc-200 transition-colors duration-300 group-hover:bg-orange-50 group-hover:ring-[#FF5812]/30">
        {showImg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={tech.imgUrl || ""}
            alt={`${tech.name} logo`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-6 w-6 object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : Icon ? (
          <Icon className="h-5 w-5 text-[#FF5812]" strokeWidth={1.5} />
        ) : (
          <span className={`${typography.body.sm} font-semibold text-[#FF5812]`}>
            {tech.name.charAt(0)}
          </span>
        )}
      </span>

      <span className="flex flex-col leading-tight">
        <span className={`whitespace-nowrap ${typography.body.sm} font-semibold text-zinc-900`}>
          {tech.name}
        </span>
        <span className={`whitespace-nowrap ${typography.caption.meta} text-zinc-500`}>
          {tech.category}
        </span>
      </span>
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  duration,
}: {
  items: Tech[];
  reverse?: boolean;
  duration: number;
}) {
  const strip = useMemo<Tech[]>(() => {
    if (items.length === 0) return [];
    const reps = Math.max(1, Math.ceil(14 / items.length));
    return Array.from({ length: reps }).flatMap(() => items);
  }, [items]);

  return (
    <div className="marquee-mask group/row relative overflow-hidden py-1.5">
      <div
        className="marquee-track flex w-max gap-3"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: (reverse ? "reverse" : "normal") as React.CSSProperties["animationDirection"],
        }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 gap-3"
            aria-hidden={copy === 1}
          >
            {strip.map((tech, i) => (
              <TechTile key={`${copy}-${tech.name}-${i}`} tech={tech} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HealthcarePowerPlatformTechStack() {
  const [active, setActive] = useState<string>("All");

  const categories = useMemo(
    () =>
      healthcarePowerPlatformCategories.map((c) => ({
        label: c.label,
        icon: c.icon,
        items: c.items,
      })),
    []
  );

  const allTechs = useMemo<Tech[]>(
    () =>
      categories.flatMap((cat) =>
        cat.items.map((item) => ({
          name: item.name,
          category: cat.label,
          categoryIcon: cat.icon,
          imgUrl: techToImgUrl[item.name] || null,
        }))
      ),
    [categories]
  );

  const visible = useMemo<Tech[]>(
    () =>
      active === "All" ? allTechs : allTechs.filter((t) => t.category === active),
    [active, allTechs]
  );

  const rowA = useMemo<Tech[]>(() => visible.filter((_, i) => i % 2 === 0), [visible]);
  const rowB = useMemo<Tech[]>(() => visible.filter((_, i) => i % 2 === 1), [visible]);
  const rows = [rowA, rowB.length ? rowB : rowA];

  const tabs = useMemo<string[]>(
    () => ["All", ...categories.map((c) => c.label)],
    [categories]
  );

  return (
    <section className="relative scroll-mt-24 overflow-hidden bg-white pt-8 md:pt-12 pb-12 md:pb-20 text-slate-900">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-orange-500/[0.06] blur-[140px]" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #e4e4e7 1px, transparent 0)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-12">
        <div className="mb-10 grid grid-cols-1 items-end gap-x-24 gap-y-6 lg:grid-cols-2">
          <div>
            <span className={`mb-4 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 ${typography.caption.default} text-[#FF5812] uppercase`}>
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5812] opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF5812]" />
              </span>
              HEALTHCARE POWER PLATFORM TECH STACK
            </span>

            <h2 className="typo-heading-2 text-slate-900 lg:pr-12">
              Technology Stack for{" "}
              <span className="bg-gradient-to-r from-[#FF5812] to-amber-500 bg-clip-text text-transparent">
                Healthcare Power Platform
              </span>
            </h2>
          </div>

          <div className="lg:justify-self-end">
            <p className="typo-description w-full text-slate-500 lg:max-w-xl">
              Proven Microsoft Power Platform, Dataverse, FHIR/HL7, Copilot Studio, and Power BI technologies for HIPAA-ready healthcare apps and workflow automation.
            </p>
            <p className={`mt-4 ${typography.body.sm} text-zinc-500`}>
              <span className="font-semibold text-zinc-900">
                {allTechs.length}
              </span>{" "}
              technologies across{" "}
              <span className="font-semibold text-zinc-900">
                {categories.length}
              </span>{" "}
              layers of the stack
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="tech-tabs-scroll -mx-1 mb-8 flex gap-2 overflow-x-auto px-1 pb-2"
        >
          {tabs.map((tab) => {
            const isActive = tab === active;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab)}
                className={`shrink-0 rounded-full border px-4 py-1.5 ${typography.button.sm} transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812] focus-visible:ring-offset-2 ${
                  isActive
                    ? "border-[#FF5812] bg-[#FF5812] text-white shadow-[0_8px_20px_-8px_rgba(255,88,18,0.7)]"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-[#FF5812]/50 hover:text-[#FF5812]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div key={active} className="marquee-fade-in flex flex-col gap-2.5 overflow-hidden">
          {rows.map((row, i) => (
            <MarqueeRow
              key={i}
              items={row}
              reverse={i === 1}
              duration={Math.max(30, row.length * 4.5)}
            />
          ))}
        </div>
      </div>

      <style>{`
        .tech-tabs-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .tech-tabs-scroll::-webkit-scrollbar {
          display: none;
        }
        .marquee-track {
          animation-name: marquee-scroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .group\\/row:hover .marquee-track,
        .group\\/row:focus-within .marquee-track {
          animation-play-state: paused;
        }
        .marquee-mask {
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
                  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }
        .marquee-fade-in {
          animation: marquee-in 0.45s ease-out both;
        }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-in {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
          .marquee-mask { overflow-x: auto; }
          .marquee-fade-in { animation: none; }
        }
      `}</style>
    </section>
  );
}

export default HealthcarePowerPlatformTechStack;
