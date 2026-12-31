"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type RollingListColor = "orange" | "blue" | "red" | "green" | "amber";

export interface RollingListItem {
  id: number | string;
  step?: string;
  title: string;
  category: string;
  description?: string;
  /** Deliverable artifact details revealed on hover instead of an image. */
  outputLabel?: string;
  outputTitle?: string;
  outputSummary?: string;
  outputTags?: string[];
  icon?: React.ReactNode;
  color?: RollingListColor;
}

interface RollingTextItemProps {
  item: RollingListItem;
  compact?: boolean;
}

const colorClassMap: Record<RollingListColor, string> = {
  orange: "text-[#FF5812]",
  blue: "text-blue-500",
  red: "text-red-500",
  green: "text-green-500",
  amber: "text-amber-500",
};

export function RollingTextItem({ item, compact = false }: RollingTextItemProps) {
  const accent: RollingListColor = item.color ?? "orange";

  return (
    <div className="group relative w-full border-b border-neutral-200 py-6 transition-colors duration-300 hover:border-[#FF5812]/40 dark:border-neutral-800 sm:py-7">
      <div
        className={cn(
          "flex flex-col gap-2 pr-0",
          compact ? "md:pr-[23rem] lg:pr-[24.5rem]" : "md:pr-80"
        )}
      >
        {/* Step + Rolling Stage Title */}
        <div className="flex items-center gap-3 sm:gap-5">
          {item.step && (
            <span className="shrink-0 rounded-full border border-[#FF5812]/30 bg-[#FF5812]/10 px-3 py-1 font-mono text-xs font-bold tracking-widest text-[#FF5812]">
              {item.step}
            </span>
          )}

          {/* Rolling text window */}
          <div className="relative h-11 overflow-hidden sm:h-14 md:h-16">
            <div className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-1/2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
              {/* State 1: Normal */}
              <div className="flex h-11 items-center sm:h-14 md:h-16">
                <h3 className="whitespace-nowrap text-lg font-black tracking-tight text-neutral-900 dark:text-white sm:text-3xl md:text-4xl lg:text-[2.65rem]">
                  {item.title}
                </h3>
              </div>

              {/* State 2: Hover (Italic + Brand Color) */}
              <div className="flex h-11 items-center sm:h-14 md:h-16" aria-hidden="true">
                <span
                  className={cn(
                    "whitespace-nowrap text-lg font-black italic tracking-tight sm:text-3xl md:text-4xl lg:text-[2.65rem]",
                    colorClassMap[accent]
                  )}
                >
                  {item.title}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stage Description */}
        {item.description && (
          <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-base md:pl-[4.25rem]">
            {item.description}
          </p>
        )}

        {/* Mobile Stage Output Tag */}
        {item.outputTitle && (
          <div className="mt-1.5 flex flex-wrap items-center gap-2 md:hidden">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF5812]/25 bg-[#FF5812]/8 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FF5812]">
              {item.icon}
              <span>{item.outputTitle}</span>
            </span>
          </div>
        )}
      </div>

      {/* Default Category Label (fades out on hover) */}
      <span className="absolute right-0 top-8 hidden font-mono text-xs font-bold uppercase tracking-widest text-neutral-400 transition-opacity duration-300 group-hover:opacity-0 md:block">
        {item.category}
      </span>

      {/* Refined Stage Output Card Reveal on Hover (no arrows) */}
      <div
        className={cn(
          "pointer-events-none absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 overflow-hidden border border-[#FF5812]/30 bg-gradient-to-br from-white via-[#FFFBF8] to-[#FFF2E8] shadow-[0_18px_42px_-16px_rgba(255,88,18,0.28)] md:block",
          compact ? "w-[21.5rem] lg:w-[23rem] rounded-xl p-3" : "w-[19rem] rounded-2xl p-4",
          "transition-all duration-300 ease-out motion-reduce:transition-none",
          "translate-x-3 scale-95 opacity-0",
          "group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 font-mono font-bold uppercase text-[#FF5812]",
              compact ? "text-[9px] tracking-[0.16em]" : "text-[10px] tracking-[0.18em]"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            {item.outputLabel ?? "STAGE OUTPUT"}
          </span>
          <span
            className={cn(
              "font-mono font-semibold uppercase tracking-widest text-neutral-400",
              compact ? "text-[9px]" : "text-[10px]"
            )}
          >
            {item.category}
          </span>
        </div>

        <div className={cn("flex items-start", compact ? "mt-1.5 gap-2.5" : "mt-2.5 gap-3")}>
          {item.icon && (
            <span
              className={cn(
                "flex shrink-0 items-center justify-center bg-[#FF5812] text-white shadow-[0_6px_14px_-4px_rgba(255,88,18,0.5)]",
                compact ? "h-7 w-7 rounded-lg" : "h-9 w-9 rounded-xl"
              )}
            >
              {item.icon}
            </span>
          )}
          <div className="min-w-0">
            <p
              className={cn(
                "font-bold leading-snug text-neutral-950",
                compact ? "text-[13px]" : "text-sm"
              )}
            >
              {item.outputTitle ?? item.category}
            </p>
            {item.outputSummary && (
              <p
                className={cn(
                  "mt-0.5 leading-snug text-neutral-600",
                  compact ? "text-[11px]" : "text-xs"
                )}
              >
                {item.outputSummary}
              </p>
            )}
          </div>
        </div>

        {item.outputTags && item.outputTags.length > 0 && (
          <div
            className={cn(
              "flex flex-wrap border-t border-[#FF5812]/15",
              compact ? "mt-2 gap-1 pt-1.5" : "mt-3 gap-1.5 pt-2.5"
            )}
          >
            {item.outputTags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  "rounded-md border border-[#FF5812]/20 bg-white font-mono font-medium text-neutral-700",
                  compact ? "px-1.5 py-0.5 text-[9px] whitespace-nowrap" : "px-2 py-0.5 text-[10px]"
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const DEFAULT_ITEMS: RollingListItem[] = [
  {
    id: 1,
    step: "01",
    title: "Discovery & Planning",
    category: "Stage 01",
    description: "Understand the environment, scope and assessment objectives.",
    outputLabel: "KEY OUTPUT",
    outputTitle: "Scope & Threat Model",
    outputSummary: "Defined boundaries, target architecture, and rules of engagement.",
    outputTags: ["Asset Scope", "Threat Model"],
    color: "orange",
  },
  {
    id: 2,
    step: "02",
    title: "Reconnaissance & Analysis",
    category: "Stage 02",
    description: "Identify assets, entry points and potential security weaknesses.",
    outputLabel: "KEY OUTPUT",
    outputTitle: "Attack Surface Map",
    outputSummary: "Mapped endpoints, auth flows, and exposed cloud services.",
    outputTags: ["Entry Points", "Surface Audit"],
    color: "orange",
  },
  {
    id: 3,
    step: "03",
    title: "Security Testing",
    category: "Stage 03",
    description: "Perform controlled testing to validate identified vulnerabilities.",
    outputLabel: "KEY OUTPUT",
    outputTitle: "Exploit Validation Log",
    outputSummary: "Manual penetration tests proving real exploitability.",
    outputTags: ["PoC Traces", "OWASP Checks"],
    color: "orange",
  },
  {
    id: 4,
    step: "04",
    title: "Reporting & Prioritization",
    category: "Stage 04",
    description: "Document findings, assess risks and provide remediation guidance.",
    outputLabel: "KEY OUTPUT",
    outputTitle: "CVSS Risk & PoC Report",
    outputSummary: "Actionable remediation playbook ranked by severity.",
    outputTags: ["CVSS v3.1", "Fix Playbook"],
    color: "orange",
  },
  {
    id: 5,
    step: "05",
    title: "Remediation & Retesting",
    category: "Stage 05",
    description: "Validate implemented fixes and reassess security gaps.",
    outputLabel: "KEY OUTPUT",
    outputTitle: "Closure Sign-Off Report",
    outputSummary: "Independent verification confirming resolved risks.",
    outputTags: ["Fix Retest", "Posture Sign-off"],
    color: "orange",
  },
];

export interface RollingTextListProps {
  items?: RollingListItem[];
  label?: string;
  className?: string;
  compact?: boolean;
}

function RollingTextList({
  items = DEFAULT_ITEMS,
  label,
  className,
  compact = false,
}: RollingTextListProps) {
  return (
    <div className={cn("flex w-full flex-col", className)}>
      {label && (
        <span className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-neutral-500">
          {label}
        </span>
      )}
      <div className="flex w-full flex-col border-t border-neutral-200 dark:border-neutral-800">
        {items.map((item) => (
          <RollingTextItem key={item.id} item={item} compact={compact} />
        ))}
      </div>
    </div>
  );
}

export { RollingTextList };
export default RollingTextList;
