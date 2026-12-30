"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import { CyberTickBadge } from "@/components/ui/cyber-tick";
import { cn } from "@/lib/utils";

export interface SplitDeliverableItem {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  format: string;
  summary: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
  preview: React.ReactNode;
}

export interface SplitDeliverableSliderProps {
  items: SplitDeliverableItem[];
  watermarkLeft?: string;
  watermarkVertical?: string;
  className?: string;
}

export function SplitDeliverableSlider({
  items,
  watermarkLeft = "Security Assessment · Audit Output",
  watermarkVertical = "Cybersecurity Assurance · Audit Trail",
  className,
}: SplitDeliverableSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  const goTo = useCallback(
    (nextIdx: number) => {
      if (total === 0) return;
      const wrapped = (nextIdx + total) % total;
      setDirection(wrapped >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, total]
  );

  const step = useCallback(
    (delta: 1 | -1) => {
      if (total === 0) return;
      setDirection(delta);
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      }
    },
    [step]
  );

  if (!activeItem) return null;

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Security assessment reports showcase"
      className={cn(
        "relative w-full overflow-hidden rounded-[26px] border border-neutral-200/90 bg-white shadow-[0_24px_64px_-28px_rgba(15,23,42,0.16),0_0_0_1px_rgba(15,23,42,0.02)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]",
        className
      )}
    >
      {/* Main 50 / 50 Split Showcase (Compact single-viewport height) */}
      <div className="relative grid grid-cols-1 lg:grid-cols-2">
        {/* =============================================================== */}
        {/* LEFT PANE: MOODY REPORT PREVIEW CANVAS                          */}
        {/* =============================================================== */}
        <div
          className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#0e0a08] p-4 text-white sm:min-h-[370px] sm:p-6 lg:min-h-[395px] lg:pl-10 lg:pr-10"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at top right, rgba(255, 88, 18, 0.24), transparent 60%)",
          }}
        >
          {/* Top-Left Brand Watermark */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium tracking-[0.14em] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
              {watermarkLeft}
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-neutral-300">
              {activeItem.format}
            </span>
          </div>

          {/* Bottom-Left Vertical Watermark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-3 hidden select-none font-mono text-[9px] uppercase tracking-[0.22em] text-white/35 lg:block [writing-mode:vertical-rl] rotate-180"
          >
            {watermarkVertical}
          </span>

          {/* Animated Live Security Artifact Preview */}
          <div className="relative z-10 my-auto py-2.5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeItem.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: direction * 14, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: direction * -14, scale: 0.99 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeItem.preview}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Left Telemetry */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-neutral-400">
            <span>Report {activeItem.number}</span>
            <span className="text-[#FF8A3D]">Sample Output Preview</span>
          </div>
        </div>

        {/* =============================================================== */}
        {/* CENTER SEAM CIRCULAR SELECTOR RAIL (DESKTOP lg+)                */}
        {/* =============================================================== */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2.5 lg:flex"
          role="tablist"
          aria-label="Select assessment report"
        >
          {items.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${item.number} ${item.title}`}
                onClick={() => goTo(idx)}
                className={cn(
                  "pointer-events-auto group relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]",
                  isActive
                    ? "scale-110 border-[#FF5812] bg-[#FF5812] text-white ring-4 ring-white shadow-[0_8px_22px_rgba(255,88,18,0.42)]"
                    : "border-white/90 bg-[#F7F3ED] text-neutral-700 shadow-[0_5px_16px_rgba(15,23,42,0.16)] hover:scale-105 hover:border-[#FF5812]/60 hover:bg-white hover:text-[#FF5812]"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-lg border border-white/15 bg-neutral-950 px-2.5 py-1 font-mono text-[10px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                  {item.number} &middot; {item.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* =============================================================== */}
        {/* RIGHT PANE: WARM EDITORIAL DETAILS + STEPPER ARROWS (NO CTA)    */}
        {/* =============================================================== */}
        <div className="relative flex min-h-[290px] flex-col justify-between bg-[#F3EDE5] p-5 sm:p-8 lg:min-h-[395px] lg:pl-14 lg:pr-14 lg:py-8">
          <div className="my-auto max-w-md">
            {/* Editorial Fraction Indicator (01 / 06) + Format Tag */}
            <div className="mb-3 flex items-center gap-3 font-mono text-xs font-bold tracking-wider text-neutral-500">
              <div className="inline-flex items-baseline gap-1">
                <span className="text-neutral-950">{activeItem.number}</span>
                <span className="text-neutral-400">/</span>
                <span className="translate-y-0.5 text-neutral-400">
                  {String(total).padStart(2, "0")}
                </span>
              </div>
              <span className="h-3 w-px bg-neutral-300" aria-hidden="true" />
              <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#FF5812]">
                {activeItem.format}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeItem.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: direction * 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: direction * -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-xl font-extrabold tracking-tight text-neutral-950 sm:text-2xl lg:text-[30px] lg:leading-[1.14]">
                  {activeItem.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                  {activeItem.summary}
                </p>

                {/* Crisp Key Contents */}
                <ul className="mt-4 space-y-2.5 border-t border-neutral-900/10 pt-3.5">
                  {activeItem.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs font-medium text-neutral-800 sm:text-[13px]"
                    >
                      <CyberTickBadge
                        variant="solid-orange"
                        size="md"
                        className="mt-0.5"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Vertical Up / Down Stepper Arrows (Bottom-Right Corner) */}
          <div className="mt-4 flex items-center justify-between lg:mt-0 lg:justify-end">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 lg:hidden">
              Tap tabs below to switch
            </span>

            <div className="flex flex-col items-center gap-1 lg:absolute lg:bottom-6 lg:right-6">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous report"
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-900/5 hover:text-[#FF5812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next report"
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-900/5 hover:text-[#FF5812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* SLIM 6-DELIVERABLE INDEX BAR (COMPACT, FITS IN SINGLE VIEWPORT)   */}
      {/* ================================================================= */}
      <div className="grid grid-cols-2 border-t border-neutral-200/80 bg-[#FAF9F7] sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-pressed={isActive}
              className={cn(
                "relative flex flex-col gap-0.5 border-b border-r border-neutral-200/70 px-3 py-2 text-left transition-colors last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5812] lg:border-b-0",
                isActive
                  ? "bg-white text-neutral-950"
                  : "text-neutral-500 hover:bg-white/60 hover:text-neutral-900"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-[#FF5812]"
                />
              )}
              <span
                className={cn(
                  "font-mono text-[9.5px] font-bold uppercase tracking-wider",
                  isActive ? "text-[#FF5812]" : "text-neutral-400"
                )}
              >
                {item.number} &middot; {item.format}
              </span>
              <span className="truncate text-xs font-semibold">
                {item.shortTitle}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
