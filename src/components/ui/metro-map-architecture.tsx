"use client";

import React, { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers3, ShieldCheck } from "lucide-react";
import { CyberTickBadge } from "@/components/ui/cyber-tick";
import { cn } from "@/lib/utils";

export interface MetroStation {
  id: string;
  lineId: string;
  title: string;
  cardTitle?: string;
  subtitle: string;
  description: string;
  tags: string[];
  checks?: string[];
  /** Coordinates within the 1080x236 SVG canvas */
  x: number;
  y: number;
  labelPosition?: "top" | "bottom" | "left" | "right";
  badge?: string;
  icon?: React.ReactNode;
}

export interface MetroLine {
  id: string;
  number: string;
  name: string;
  color: string;
  pathD: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export interface MetroMapArchitectureProps {
  lines: MetroLine[];
  stations: MetroStation[];
  initialActiveId?: string;
  checksHeading?: string;
  className?: string;
}

const CANVAS_W = 1080;
const CANVAS_H = 236;

function BigStationDetailCard({
  station,
  line,
  lineStations,
  stationNumber,
  totalInLine,
  onSelectStation,
  onPrev,
  onNext,
  checksHeading,
  prefersReducedMotion,
}: {
  station: MetroStation;
  line: MetroLine;
  lineStations: MetroStation[];
  stationNumber: number;
  totalInLine: number;
  onSelectStation: (stationId: string) => void;
  onPrev: () => void;
  onNext: () => void;
  checksHeading?: string;
  prefersReducedMotion: boolean | null;
}) {
  const checks =
    station.checks && station.checks.length > 0
      ? station.checks
      : station.tags.map((t) => `${t} control validation`);

  return (
    <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-[var(--softree-orange-red-border)] bg-gradient-to-br from-[var(--softree-orange-red-from)] via-[var(--softree-orange-red-via)] to-[var(--softree-orange-red-to)] text-white shadow-[0_22px_50px_-18px_rgba(217,53,16,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]">
      {/* Subtle Top-Right Warm Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-64 rounded-full bg-white/12 blur-3xl"
      />

      {/* Segmented Track Progress Bar */}
      <div className="relative z-10 flex h-1 w-full gap-0.5 bg-black/25">
        {lineStations.map((item, idx) => {
          const isReached = idx < stationNumber;
          return (
            <div
              key={item.id}
              className="h-full flex-1 bg-white transition-all duration-300"
              style={{
                opacity: idx === stationNumber - 1 ? 0.95 : isReached ? 0.45 : 0,
              }}
            />
          );
        })}
      </div>

      {/* Inspector Header Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-b border-white/15 bg-black/15 px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[#c82d0b] shadow-xs">
            {station.icon ?? (
              <span className="font-mono text-[10px] font-bold">
                {line.number}
              </span>
            )}
          </span>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white">
            {line.name}
          </span>
          <span className="hidden text-white/35 sm:inline" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-orange-100/80">
            Node 0{stationNumber} of 0{totalInLine}
          </span>

          {/* Interactive Station Stepper Dots */}
          <div
            className="ml-1 hidden items-center gap-1.5 sm:flex"
            role="tablist"
            aria-label={`Stations in ${line.name}`}
          >
            {lineStations.map((item) => {
              const isCurrent = item.id === station.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={item.title}
                  title={item.title}
                  onClick={() => onSelectStation(item.id)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                    isCurrent
                      ? "w-5 bg-white"
                      : "w-2 bg-white/35 hover:bg-white/65"
                  )}
                />
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {station.badge && (
            <span className="hidden rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:inline-block">
              {station.badge}
            </span>
          )}

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous security station"
              className="inline-flex h-7 items-center gap-1 rounded-full border border-white/25 bg-black/20 px-2.5 text-[11px] font-semibold text-white transition hover:bg-white hover:text-[#b82509] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next security station"
              className="inline-flex h-7 items-center gap-1 rounded-full border border-white/25 bg-black/20 px-2.5 text-[11px] font-semibold text-white transition hover:bg-white hover:text-[#b82509] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Inspector Body */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={station.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="relative z-10 grid grid-cols-1 gap-4 p-4 sm:px-6 sm:py-4 lg:grid-cols-12 lg:items-stretch lg:gap-6"
        >
          {/* Left: Station Narrative & Compliance Tags */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-6">
            <div>
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-orange-100/80">
                {station.subtitle}
              </p>
              <h3 className="mt-0.5 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                {station.cardTitle ?? station.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-orange-50/90">
                {station.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5">
              <div className="flex flex-wrap gap-1.5">
                {station.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-black/20 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-white"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-white"
                      aria-hidden="true"
                    />
                    {tag}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-100/85">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-white"
                  aria-hidden="true"
                />
                Verified Scope
              </span>
            </div>
          </div>

          {/* Right: Precision Hardening & Verification Matrix */}
          <div className="flex flex-col justify-between rounded-xl border border-white/20 bg-black/20 p-3.5 backdrop-blur-xs lg:col-span-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-orange-100/85">
                {checksHeading ?? "WHAT WE TEST & HARDEN HERE"}
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                Track {line.number} Controls
              </span>
            </div>

            <ul className="space-y-1.5">
              {checks.map((check, idx) => (
                <li
                  key={check}
                  className="flex items-start justify-between gap-2.5 rounded-lg border border-white/15 bg-black/20 px-3 py-1.5 text-[12.5px] font-medium leading-snug text-white"
                >
                  <span className="flex items-start gap-2.5">
                    <CyberTickBadge
                      variant="solid-white"
                      size="sm"
                      className="mt-0.5"
                    />
                    <span>{check}</span>
                  </span>
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] font-semibold text-white/45">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function MetroMapArchitecture({
  lines,
  stations,
  initialActiveId,
  checksHeading,
  className,
}: MetroMapArchitectureProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeStationId, setActiveStationId] = useState<string>(
    initialActiveId ?? stations[0]?.id ?? ""
  );
  const [focusedLineId, setFocusedLineId] = useState<string | null>(null);

  const activeStation = useMemo(
    () => stations.find((s) => s.id === activeStationId) ?? stations[0],
    [activeStationId, stations]
  );

  const activeLine = useMemo(
    () => lines.find((l) => l.id === activeStation?.lineId) ?? lines[0],
    [activeStation, lines]
  );

  const activeLineStations = useMemo(
    () => (activeLine ? stations.filter((s) => s.lineId === activeLine.id) : []),
    [activeLine, stations]
  );

  const activeIndexInLine = useMemo(
    () => activeLineStations.findIndex((s) => s.id === activeStation?.id),
    [activeLineStations, activeStation]
  );

  const effectiveLineId = focusedLineId ?? activeStation?.lineId ?? null;

  const activateLine = useCallback(
    (lineId: string, preferLast = false) => {
      setFocusedLineId(null);
      const lineStations = stations.filter((s) => s.lineId === lineId);
      const target = preferLast
        ? lineStations[lineStations.length - 1]
        : lineStations[0];
      if (target) setActiveStationId(target.id);
    },
    [stations]
  );

  const stepStation = useCallback(
    (delta: number) => {
      if (stations.length === 0) return;
      const idx = stations.findIndex((s) => s.id === activeStation?.id);
      const next = stations[(idx + delta + stations.length) % stations.length];
      if (next) {
        setFocusedLineId(null);
        setActiveStationId(next.id);
      }
    },
    [activeStation, stations]
  );

  const handleStationKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, station: MetroStation) => {
      const sameLine = stations.filter((s) => s.lineId === station.lineId);
      const lineIdx = sameLine.findIndex((s) => s.id === station.id);

      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = sameLine[(lineIdx + 1) % sameLine.length];
        if (next) setActiveStationId(next.id);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = sameLine[(lineIdx - 1 + sameLine.length) % sameLine.length];
        if (prev) setActiveStationId(prev.id);
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const curLineIndex = lines.findIndex((l) => l.id === station.lineId);
        const delta = e.key === "ArrowDown" ? 1 : -1;
        const nextLine = lines[(curLineIndex + delta + lines.length) % lines.length];
        if (nextLine) {
          const candidates = stations.filter((s) => s.lineId === nextLine.id);
          const closest = candidates.reduce((best, item) =>
            Math.abs(item.x - station.x) < Math.abs(best.x - station.x) ? item : best
          );
          if (closest) setActiveStationId(closest.id);
        }
      }
    },
    [lines, stations]
  );

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[28px] border border-neutral-200/90 bg-gradient-to-b from-[#FAF9F7] via-[#F7F5F0] to-[#F1EFEA] shadow-[0_24px_64px_-28px_rgba(15,23,42,0.14),0_0_0_1px_rgba(15,23,42,0.03)]",
        className
      )}
    >
      {/* Subtle Ambient Track Glow Behind Console */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[72%] -translate-x-1/2 rounded-full opacity-20 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: activeLine?.color ?? "#FF5812" }}
      />

      {/* ================================================================= */}
      {/* BAND 1: UNIFIED CONSOLE TOOLBAR + INTERACTIVE TRACK SWITCHER      */}
      {/* ================================================================= */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200/80 bg-white/85 px-4 py-3 backdrop-blur-xs sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-200/90 bg-white text-neutral-700 shadow-2xs">
            <Layers3 className="h-3.5 w-3.5" style={{ color: activeLine?.color }} aria-hidden="true" />
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-neutral-800">
              Security Control Topology
            </span>
            <span className="hidden text-neutral-300 sm:inline" aria-hidden="true">
              &middot;
            </span>
            <span className="hidden font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-400 sm:inline">
              {lines.length} Tracks / {stations.length} Nodes
            </span>
          </div>
        </div>

        {/* Track Selector Pills Integrated into Top Console Header */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {lines.map((line) => {
            const count = stations.filter((s) => s.lineId === line.id).length;
            const isSelected = focusedLineId === line.id;
            const isCurrent = activeStation?.lineId === line.id;
            const active = isSelected || isCurrent;
            return (
              <button
                key={line.id}
                type="button"
                onMouseEnter={() => activateLine(line.id, false)}
                onClick={() => {
                  if (isSelected) {
                    setFocusedLineId(null);
                  } else {
                    setFocusedLineId(line.id);
                    const first = stations.find((s) => s.lineId === line.id);
                    if (first) setActiveStationId(first.id);
                  }
                }}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11.5px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]",
                  active
                    ? "border-neutral-950 bg-neutral-950 text-white shadow-xs"
                    : "border-neutral-200/90 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-950"
                )}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: line.color }}
                  aria-hidden="true"
                />
                <span className="font-semibold">{line.name}</span>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    active ? "text-neutral-300" : "text-neutral-400"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* BAND 2A: SEAMLESS DESKTOP (lg+) ARCHITECTURAL METRO CANVAS        */}
      {/* ================================================================= */}
      <div className="relative z-10 hidden bg-gradient-to-b from-white/95 via-[#FCFBFA]/90 to-[#F6F4EF]/85 px-4 py-2 lg:block">
        <div
          className="relative w-full"
          style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
        >
          <svg
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            className="h-full w-full select-none overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="metro-dot-grid"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1" cy="1" r="1" fill="rgba(15,23,42,0.065)" />
              </pattern>
            </defs>
            <rect width={CANVAS_W} height={CANVAS_H} fill="url(#metro-dot-grid)" />

            {lines.map((line) => {
              const isDimmed =
                effectiveLineId !== null && effectiveLineId !== line.id;
              return (
                <g
                  key={line.id}
                  style={{
                    opacity: isDimmed ? 0.45 : 1,
                    transition: "opacity 220ms ease",
                  }}
                >
                  <path
                    d={line.pathD}
                    fill="none"
                    stroke={line.color}
                    strokeWidth={line.id === activeStation?.lineId ? 13 : 0}
                    strokeOpacity={0.14}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d={line.pathD}
                    fill="none"
                    stroke={line.color}
                    strokeWidth={6.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d={line.pathD}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={24}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="cursor-pointer"
                    onMouseEnter={() => {
                      if (activeStation?.lineId !== line.id) {
                        activateLine(line.id, false);
                      }
                    }}
                    onClick={() => activateLine(line.id, false)}
                  />

                  {!prefersReducedMotion && (
                    <circle r="4" fill="#ffffff" stroke={line.color} strokeWidth="2.5">
                      <animateMotion
                        dur={line.number === "1" ? "9s" : line.number === "2" ? "11s" : "12s"}
                        repeatCount="indefinite"
                        path={line.pathD}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Interactive Start & End Line Badges (1, 2, 3) */}
          {lines.map((line) => {
            const isDimmed =
              effectiveLineId !== null && effectiveLineId !== line.id;
            const isActiveLine = activeStation?.lineId === line.id;

            return (
              <React.Fragment key={`endpoints-${line.id}`}>
                <button
                  type="button"
                  onMouseEnter={() => activateLine(line.id, false)}
                  onFocus={() => activateLine(line.id, false)}
                  onClick={() => activateLine(line.id, false)}
                  aria-label={`Select ${line.name} line`}
                  style={{
                    left: `${(line.startX / CANVAS_W) * 100}%`,
                    top: `${(line.startY / CANVAS_H) * 100}%`,
                    borderColor: line.color,
                    color: isActiveLine ? "#ffffff" : line.color,
                    backgroundColor: isActiveLine ? line.color : "#ffffff",
                  }}
                  className={cn(
                    "absolute z-20 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-mono text-[11px] font-extrabold shadow-xs transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]",
                    isDimmed ? "opacity-55 hover:opacity-100" : "opacity-100"
                  )}
                >
                  {line.number}
                </button>

                <button
                  type="button"
                  onMouseEnter={() => activateLine(line.id, true)}
                  onFocus={() => activateLine(line.id, true)}
                  onClick={() => activateLine(line.id, true)}
                  aria-label={`Select end of ${line.name} line`}
                  style={{
                    left: `${(line.endX / CANVAS_W) * 100}%`,
                    top: `${(line.endY / CANVAS_H) * 100}%`,
                    borderColor: line.color,
                    color: isActiveLine ? "#ffffff" : line.color,
                    backgroundColor: isActiveLine ? line.color : "#ffffff",
                  }}
                  className={cn(
                    "absolute z-20 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-mono text-[11px] font-extrabold shadow-xs transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]",
                    isDimmed ? "opacity-55 hover:opacity-100" : "opacity-100"
                  )}
                >
                  {line.number}
                </button>
              </React.Fragment>
            );
          })}

          {/* Interactive HTML Station Nodes + Hoverable Labels */}
          {stations.map((station) => {
            const line = lines.find((l) => l.id === station.lineId);
            const lineColor = line?.color ?? "#FF5812";
            const isActive = activeStation?.id === station.id;
            const isDimmed =
              effectiveLineId !== null && effectiveLineId !== station.lineId;

            const leftPct = `${(station.x / CANVAS_W) * 100}%`;
            const topPct = `${(station.y / CANVAS_H) * 100}%`;

            const labelClasses =
              station.labelPosition === "top"
                ? "bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap"
                : station.labelPosition === "left"
                  ? "right-6 top-1/2 -translate-y-1/2 whitespace-nowrap text-right"
                  : station.labelPosition === "right"
                    ? "left-6 top-1/2 -translate-y-1/2 whitespace-nowrap text-left"
                    : "top-6 left-1/2 -translate-x-1/2 whitespace-nowrap";

            const selectStation = () => {
              setFocusedLineId(null);
              setActiveStationId(station.id);
            };

            return (
              <div
                key={station.id}
                style={{ left: leftPct, top: topPct }}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200",
                  isDimmed ? "opacity-55 hover:opacity-100" : "opacity-100",
                  isActive ? "z-20" : "z-10"
                )}
              >
                <button
                  type="button"
                  onMouseEnter={selectStation}
                  onFocus={selectStation}
                  onClick={selectStation}
                  onKeyDown={(e) => handleStationKeyDown(e, station)}
                  aria-label={`${station.title} — ${line?.name ?? ""}`}
                  aria-pressed={isActive}
                  className="group flex h-7 w-7 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]"
                >
                  <span
                    style={{
                      borderColor: lineColor,
                      boxShadow: isActive ? `0 0 0 5px ${lineColor}2e` : undefined,
                    }}
                    className={cn(
                      "flex h-3.5 w-3.5 items-center justify-center rounded-full border-[3px] bg-white transition-transform duration-200 group-hover:scale-125",
                      isActive && "scale-125"
                    )}
                  >
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: lineColor }}
                      />
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onMouseEnter={selectStation}
                  onClick={selectStation}
                  className={cn(
                    "absolute cursor-pointer rounded-md px-1.5 py-0.5 font-mono text-[10px] xl:text-[10.5px] transition-all",
                    isActive
                      ? "bg-neutral-950 font-bold text-white shadow-xs"
                      : "font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950",
                    labelClasses
                  )}
                >
                  {station.title}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* BAND 2B: MOBILE & TABLET HORIZONTAL STATION RAIL (< lg)           */}
      {/* ================================================================= */}
      <div className="relative z-10 bg-white/80 px-4 py-3 lg:hidden">
        <div className="flex flex-wrap gap-1.5">
          {activeLineStations.map((station, idx) => {
            const isSelected = station.id === activeStation?.id;
            const lineColor = activeLine?.color ?? "#FF5812";
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => setActiveStationId(station.id)}
                aria-pressed={isSelected}
                style={
                  isSelected
                    ? {
                        borderColor: lineColor,
                        backgroundColor: `${lineColor}14`,
                        color: "#0a0a0a",
                      }
                    : undefined
                }
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all",
                  isSelected
                    ? "font-semibold shadow-2xs"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-950"
                )}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: isSelected ? lineColor : "#a3a3a3",
                  }}
                />
                <span>
                  0{idx + 1}. {station.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* BAND 3: RECESSED ARCHITECTURAL DOCK + MAX-W-5XL INSPECTOR CARD    */}
      {/* ================================================================= */}
      {activeStation && activeLine && (
        <div className="relative z-10 border-t border-neutral-200/85 bg-[#EFECE6]/75 bg-[radial-gradient(rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:16px_16px] px-3 py-3.5 sm:px-5 sm:py-4">
          <BigStationDetailCard
            station={activeStation}
            line={activeLine}
            lineStations={activeLineStations}
            stationNumber={activeIndexInLine >= 0 ? activeIndexInLine + 1 : 1}
            totalInLine={activeLineStations.length}
            onSelectStation={(id) => {
              setFocusedLineId(null);
              setActiveStationId(id);
            }}
            onPrev={() => stepStation(-1)}
            onNext={() => stepStation(1)}
            checksHeading={checksHeading}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      )}
    </div>
  );
}
