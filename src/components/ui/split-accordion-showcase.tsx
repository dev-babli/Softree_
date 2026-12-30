"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { CyberTickBadge } from "@/components/ui/cyber-tick";
import { cn } from "@/lib/utils";

export interface SplitAccordionItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  bestFor: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
}

export interface SplitAccordionShowcaseProps {
  items: SplitAccordionItem[];
  className?: string;
}

export function SplitAccordionShowcase({
  items,
  className,
}: SplitAccordionShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];
  if (!activeItem) return null;

  const ActiveIcon = activeItem.icon;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border border-neutral-200/90 bg-white shadow-[0_20px_54px_-26px_rgba(15,23,42,0.12)]",
        className
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* =============================================================== */}
        {/* LEFT PANE: RED-ORANGE ADVANCED DUAL-GRID ENGAGEMENT STAGE       */}
        {/* =============================================================== */}
        <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden border-b border-[var(--softree-orange-red-border)] bg-gradient-to-br from-[var(--softree-orange-red-from)] via-[var(--softree-orange-red-via)] to-[var(--softree-orange-red-to)] p-6 text-white sm:p-8 lg:col-span-5 lg:min-h-[400px] lg:border-b-0 lg:border-r lg:p-10">
          {/* Layer 1: Dual-Scale Blueprint Grid + Vertex Crosshairs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage:
                "radial-gradient(ellipse 90% 85% at 50% 46%, black 42%, transparent 98%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 85% at 50% 46%, black 42%, transparent 98%)",
            }}
          >
            <svg className="h-full w-full" aria-hidden="true">
              <defs>
                <pattern
                  id="eng-minor-grid"
                  width="28"
                  height="28"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />
                </pattern>
                <pattern
                  id="eng-major-grid"
                  width="112"
                  height="112"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="112" height="112" fill="url(#eng-minor-grid)" />
                  <path
                    d="M 112 0 L 0 0 0 112"
                    fill="none"
                    stroke="rgba(255,255,255,0.24)"
                    strokeWidth="1.25"
                  />
                  {/* Precision Plus Crosshairs & Dots at Major Intersections */}
                  <path
                    d="M 108 0 H 116 M 0 -4 V 4"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="1.2"
                  />
                  <circle cx="0" cy="0" r="1.8" fill="rgba(255,255,255,0.65)" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#eng-major-grid)" />
            </svg>
          </div>

          {/* Layer 2: Ambient Spotlight & Concentric Reticle Rings Behind Emblem */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
          />

          {/* Subtle Corner Architectural Reticle Brackets */}
          <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-3.5 h-3 w-3 rounded-tl border-l border-t border-white/35" />
          <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-3.5 h-3 w-3 rounded-tr border-r border-t border-white/35" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3.5 h-3 w-3 rounded-bl border-b border-l border-white/35" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 right-3.5 h-3 w-3 rounded-br border-b border-r border-white/35" />

          {/* Top Metadata Strip */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-orange-100">
              MODEL {activeItem.number}
            </span>
            <span className="rounded-full border border-white/25 bg-black/20 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
              {activeItem.tag}
            </span>
          </div>

          {/* Center Minimal Emblem + Animated Context */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative z-10 my-auto flex flex-col items-center py-6 text-center"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-[#D93510] ring-4 ring-white/20 shadow-[0_20px_44px_-12px_rgba(0,0,0,0.42)] sm:h-28 sm:w-28">
                <ActiveIcon className="h-12 w-12 stroke-[1.75] text-[#D93510] sm:h-14 sm:w-14" aria-hidden="true" />
              </div>

              <p className="mt-5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-orange-100/80">
                IDEAL FOR
              </p>
              <p className="mt-1 max-w-xs text-sm font-semibold leading-snug text-white">
                {activeItem.bestFor}
              </p>

              <ul className="mt-5 flex flex-wrap justify-center gap-1.5">
                {activeItem.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/20 py-1 pl-1.5 pr-3 text-[11px] font-medium text-white"
                  >
                    <CyberTickBadge variant="solid-white" size="sm" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Subtle Progress Dots */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-4 font-mono text-[10px] uppercase tracking-wider text-orange-100/85">
            <span>Engagement Structure</span>
            <div className="flex items-center gap-1.5">
              {items.map((item) => {
                const isCurrent = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Select ${item.title}`}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                      isCurrent ? "w-5 bg-white" : "w-1.5 bg-white/35 hover:bg-white/65"
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* =============================================================== */}
        {/* RIGHT PANE: CLEAN VERTICAL ACCORDION LIST (ALQEMIST STYLE)      */}
        {/* =============================================================== */}
        <div className="flex flex-col divide-y divide-neutral-200/85 bg-white lg:col-span-7">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeItem.id;

            return (
              <div
                key={item.id}
                className={cn(
                  "transition-colors duration-200",
                  isActive ? "bg-[#FFFBF8]" : "bg-white hover:bg-neutral-50/70"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveId(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5812] sm:px-7 sm:py-5.5"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors",
                        isActive
                          ? "border-[#FF5812]/40 bg-[#FF5812] text-white shadow-xs"
                          : "border-neutral-200/80 bg-[#FAF9F7] text-neutral-600"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div>
                      <h3
                        className={cn(
                          "text-base font-bold tracking-tight transition-colors sm:text-[17px]",
                          isActive ? "text-neutral-950" : "text-neutral-800"
                        )}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-200",
                      isActive ? "rotate-90 text-[#FF5812]" : "text-neutral-400"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isActive && (
                  <div className="px-5 pb-5 pl-[4.25rem] sm:px-7 sm:pb-6 sm:pl-[4.75rem]">
                    <p className="text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
