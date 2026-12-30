"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { z } from "zod";
import { cn } from "@/lib/utils";

/**
 * Zod prop schema for the web-native Synthwave Perspective Grid Hero (`mg-event-hero-grid`).
 * Mirrors the customizable slot structure from 21st.dev's `mg-event-hero-grid` spec
 * while rendering natively in Next.js / React with CSS 3D perspective & Framer Motion.
 */
export const mgEventHeroGridSchema = z.object({
  eyebrow: z.string().max(64).default("PENETRATION TESTING & SECURITY ASSESSMENT"),
  title: z.string().max(80).default("Cybersecurity Services"),
  subtitle: z
    .string()
    .max(220)
    .default(
      "Specialized penetration testing, vulnerability assessment, and adversary-grade security engineering for enterprise apps, APIs, and cloud infrastructure."
    ),
  topLeftLabel: z.string().max(32).default("SFT-SEC / 26"),
  topRightLabel: z.string().max(40).default("PTES · OWASP · NIST"),
  bottomLeftLabel: z.string().max(48).default("CONTINUOUS THREAT VALIDATION"),
  bottomRightLabel: z.string().max(48).default("SPECIALIZED SECURITY PARTNER"),
  primaryCtaLabel: z.string().max(32).default("Request Security Audit"),
  secondaryCtaLabel: z.string().max(32).default("Explore Assessment Scope"),
  paintBackground: z.boolean().default(true),
});

export type MgEventHeroGridValues = z.infer<typeof mgEventHeroGridSchema>;

export interface MgEventHeroGridProps extends Partial<MgEventHeroGridValues> {
  /** Primary CTA link target (ignored when `onPrimaryClick` is provided). */
  primaryHref?: string;
  /** Optional click handler for primary CTA (e.g. opening Calendly or modal). */
  onPrimaryClick?: () => void;
  /** Secondary CTA link target. */
  secondaryHref?: string;
  /** Optional click handler for secondary CTA. */
  onSecondaryClick?: () => void;
  /** Optional custom emblem rendered above the eyebrow. */
  emblem?: React.ReactNode;
  /** Optional footer/trust strip anchored cleanly at the bottom of the hero. */
  bottomSlot?: React.ReactNode;
  /** Optional root className override. */
  className?: string;
}

const SYNTHWAVE_ORANGE_CSS = `
@keyframes sft-grid-scroll {
  0% {
    background-position: 0 0, 0 0;
  }
  100% {
    background-position: 0 64px, 0 0;
  }
}

@keyframes sft-orbit-dot-a {
  0% {
    offset-distance: 0%;
  }
  100% {
    offset-distance: 100%;
  }
}

@keyframes sft-horizon-breathe {
  0%, 100% {
    opacity: 0.78;
    transform: scaleX(1);
  }
  50% {
    opacity: 1;
    transform: scaleX(1.04);
  }
}

.sft-synthwave-floor {
  transform: perspective(540px) rotateX(68deg);
  transform-origin: center top;
  background-image:
    linear-gradient(to bottom, rgba(255, 138, 61, 0.42) 1.25px, transparent 1.25px),
    linear-gradient(to right, rgba(255, 107, 0, 0.36) 1.25px, transparent 1.25px);
  background-size: 64px 64px;
  animation: sft-grid-scroll 3.6s linear infinite;
  will-change: background-position;
}

.sft-horizon-beam {
  animation: sft-horizon-breathe 6s ease-in-out infinite;
}

.sft-photon-a {
  offset-path: path("M 80 260 A 560 155 -8 1 1 1199 260 A 560 155 -8 1 1 80 260");
  animation: sft-orbit-dot-a 14s linear infinite;
}

.sft-photon-b {
  offset-path: path("M 130 270 A 510 140 9 1 0 1150 270 A 510 140 9 1 0 130 270");
  animation: sft-orbit-dot-a 18s linear infinite;
  animation-delay: -6s;
}

@media (prefers-reduced-motion: reduce) {
  .sft-synthwave-floor,
  .sft-horizon-beam,
  .sft-photon-a,
  .sft-photon-b {
    animation: none !important;
  }
}
`;

const STAR_SPECKS = [
  { x: 11, y: 17, size: 2.5, opacity: 0.75 },
  { x: 22, y: 27, size: 2, opacity: 0.55 },
  { x: 28, y: 11, size: 2, opacity: 0.4 },
  { x: 38, y: 23, size: 2, opacity: 0.65 },
  { x: 56, y: 18, size: 2.5, opacity: 0.7 },
  { x: 69, y: 25, size: 2, opacity: 0.5 },
  { x: 75, y: 14, size: 2, opacity: 0.4 },
  { x: 82, y: 18, size: 2.5, opacity: 0.8 },
  { x: 93, y: 24, size: 2, opacity: 0.6 },
  { x: 16, y: 42, size: 2, opacity: 0.45 },
  { x: 34, y: 46, size: 2, opacity: 0.5 },
  { x: 64, y: 47, size: 2, opacity: 0.55 },
  { x: 87, y: 38, size: 2.5, opacity: 0.65 },
  { x: 7, y: 34, size: 2, opacity: 0.45 },
  { x: 42, y: 57, size: 2, opacity: 0.4 },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function MgEventHeroGrid({
  eyebrow = "PENETRATION TESTING & SECURITY ASSESSMENT",
  title = "Cybersecurity Services",
  subtitle = "Specialized penetration testing, vulnerability assessment, and adversary-grade security engineering for enterprise apps, APIs, and cloud infrastructure.",
  topLeftLabel = "",
  topRightLabel = "",
  bottomLeftLabel = "CONTINUOUS THREAT VALIDATION",
  bottomRightLabel = "SPECIALIZED SECURITY PARTNER",
  primaryCtaLabel = "",
  secondaryCtaLabel = "",
  primaryHref = "#contact",
  secondaryHref = "#contact",
  onPrimaryClick,
  onSecondaryClick,
  paintBackground = true,
  emblem,
  bottomSlot,
  className,
}: MgEventHeroGridProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasTopTelemetry = Boolean(topLeftLabel || topRightLabel);
  const hasCtas = Boolean(primaryCtaLabel || secondaryCtaLabel);

  return (
    <section
      aria-labelledby="mg-event-hero-heading"
      className={cn(
        "relative isolate flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden text-white",
        paintBackground
          ? "bg-[#130602]"
          : "bg-transparent",
        className
      )}
    >
      <style>{SYNTHWAVE_ORANGE_CSS}</style>

      {/* =================================================================== */}
      {/* SYNTHWAVE ORANGE ATMOSPHERE, ORBITS, HORIZON & PERSPECTIVE GRID     */}
      {/* =================================================================== */}
      {paintBackground && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          {/* Deep Burnt-Orange & Ember Sky Gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 85% 58% at 50% 60%, rgba(255, 88, 18, 0.46) 0%, rgba(217, 53, 16, 0.30) 36%, rgba(92, 22, 4, 0.72) 68%, #0d0401 100%), linear-gradient(180deg, #1b0802 0%, #3a1204 42%, #591c05 63%, #120501 70%, #090301 100%)",
            }}
          />

          {/* Warm Central Horizon Sun-Core Glow */}
          <div
            className="sft-horizon-beam absolute left-1/2 top-[62%] h-[210px] w-[min(1100px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255, 163, 77, 0.45) 0%, rgba(255, 88, 18, 0.32) 45%, transparent 75%)",
            }}
          />

          {/* Subtle Atmospheric Star Specks */}
          <div className="absolute inset-x-0 top-0 h-[65%]">
            {STAR_SPECKS.map((star, index) => (
              <span
                key={index}
                className="absolute rounded-full bg-[#FFE6D1]"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  boxShadow: "0 0 8px rgba(255, 138, 61, 0.65)",
                }}
              />
            ))}
          </div>

          {/* Elliptical Orbital Rings & Glowing Traveling Photons */}
          <svg
            viewBox="0 0 1280 520"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-x-0 top-[6%] h-[64%] w-full opacity-90"
          >
            <defs>
              <radialGradient id="sft-photon-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#FF9442" />
                <stop offset="100%" stopColor="#FF5812" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Primary tilted orbit */}
            <path
              d="M 80 260 A 560 155 -8 1 1 1199 260 A 560 155 -8 1 1 80 260"
              fill="none"
              stroke="rgba(255, 163, 77, 0.24)"
              strokeWidth="1.25"
            />

            {/* Counter-tilted secondary orbit */}
            <path
              d="M 130 270 A 510 140 9 1 0 1150 270 A 510 140 9 1 0 130 270"
              fill="none"
              stroke="rgba(255, 118, 72, 0.20)"
              strokeWidth="1.15"
            />

            {/* Traveling glowing nodes along orbits */}
            {!prefersReducedMotion ? (
              <>
                <ellipse
                  cx="0"
                  cy="0"
                  rx="13"
                  ry="5"
                  fill="url(#sft-photon-glow)"
                  className="sft-photon-a"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="11"
                  ry="4.5"
                  fill="url(#sft-photon-glow)"
                  className="sft-photon-b"
                />
              </>
            ) : (
              <>
                <ellipse cx="290" cy="145" rx="12" ry="5" fill="url(#sft-photon-glow)" />
                <ellipse cx="940" cy="365" rx="11" ry="4.5" fill="url(#sft-photon-glow)" />
              </>
            )}
          </svg>

          {/* 3D Perspective Synthwave Grid Floor */}
          <div
            className="absolute inset-x-0 bottom-0 top-[63%] overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,0.12) 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,0.12) 100%)",
            }}
          >
            {/* Dark Ember Ground Backing */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(61, 20, 4, 0.85) 0%, rgba(19, 6, 2, 0.96) 45%, #090301 100%)",
              }}
            />
            <div className="sft-synthwave-floor absolute -left-[35%] -right-[35%] top-0 h-[260%]" />
          </div>

          {/* Razor-Sharp Glowing Horizon Seam */}
          <div className="absolute inset-x-0 top-[63%] z-[1] -translate-y-1/2">
            <div
              className="mx-auto h-[2px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,107,0,0.08) 0%, rgba(255,138,61,0.7) 25%, #FFE7D1 50%, rgba(255,138,61,0.7) 75%, rgba(255,107,0,0.08) 100%)",
                boxShadow:
                  "0 0 24px 3px rgba(255, 107, 0, 0.65), 0 0 60px 8px rgba(255, 70, 30, 0.35)",
              }}
            />
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TOP CORNER TELEMETRY HUD                                           */}
      {/* =================================================================== */}
      {hasTopTelemetry && (
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-20 text-[11px] font-mono uppercase tracking-[0.22em] text-orange-100/75 sm:px-8 lg:px-10 lg:pt-24">
          <span>{topLeftLabel}</span>
          <span className="hidden sm:inline">{topRightLabel}</span>
        </div>
      )}

      {/* =================================================================== */}
      {/* CENTERPIECE HERO CONTENT                                            */}
      {/* =================================================================== */}
      <div
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pb-8 text-center sm:px-8",
          hasTopTelemetry ? "pt-8" : "pt-24 lg:pt-28"
        )}
      >
        {/* Top Emblem + Eyebrow */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-orange-200/35 bg-gradient-to-br from-white via-[#FFE3CC] to-[#FF8A3D] text-[#1a0802] shadow-[0_0_28px_rgba(255,107,0,0.55)]">
            {emblem ?? <ShieldCheck className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />}
          </div>

          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FFD1AA] sm:text-xs">
            {eyebrow}
          </span>
        </motion.div>

        {/* Primary Keyword H1 */}
        <motion.h1
          id="mg-event-hero-heading"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_6px_30px_rgba(12,4,1,0.75)] sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
        >
          {title}
        </motion.h1>

        {/* Positioning Subtext */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-orange-50/90 drop-shadow-[0_2px_14px_rgba(10,3,1,0.85)] sm:text-base md:text-lg"
        >
          {subtitle}
        </motion.p>

        {/* Optional Dual Pill CTAs */}
        {hasCtas && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            {primaryCtaLabel &&
              (onPrimaryClick ? (
                <button
                  type="button"
                  onClick={onPrimaryClick}
                  className="group inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-3 text-sm font-bold text-[#140501] shadow-[0_12px_32px_-8px_rgba(255,107,0,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#FFF2E6] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <Link
                  href={primaryHref}
                  className="group inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-3 text-sm font-bold text-[#140501] shadow-[0_12px_32px_-8px_rgba(255,107,0,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#FFF2E6] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </Link>
              ))}

            {secondaryCtaLabel &&
              (onSecondaryClick ? (
                <button
                  type="button"
                  onClick={onSecondaryClick}
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full border border-white/30 bg-black/35 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#FF8A3D] hover:bg-[#FF5812]/25 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D]"
                >
                  <span>{secondaryCtaLabel}</span>
                </button>
              ) : (
                <Link
                  href={secondaryHref}
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full border border-white/30 bg-black/35 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#FF8A3D] hover:bg-[#FF5812]/25 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D]"
                >
                  <span>{secondaryCtaLabel}</span>
                </Link>
              ))}
          </motion.div>
        )}
      </div>

      {/* =================================================================== */}
      {/* BOTTOM HUD & OPTIONAL TRUST STRIP                                   */}
      {/* =================================================================== */}
      <div className="relative z-10 w-full pb-6 sm:pb-8">
        <div className="mx-auto mb-3 flex w-full max-w-7xl items-center justify-between px-5 text-[10.5px] font-mono uppercase tracking-[0.2em] text-orange-100/75 sm:px-8 sm:text-[11px] lg:px-10">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{bottomLeftLabel}</span>
          </span>
          <span className="hidden sm:inline">{bottomRightLabel}</span>
        </div>

        {bottomSlot && <div className="relative z-20 w-full">{bottomSlot}</div>}
      </div>

      {/* Subtle Orange Accent Bottom Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF6B00]/55 to-transparent"
      />
    </section>
  );
}

export const SynthwaveEventHero = MgEventHeroGrid;
export default MgEventHeroGrid;
