"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Cloud,
  Layers,
  MonitorCheck,
  Radar,
  Settings,
  Shield,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import TrustStrip from "@/components/sections/TrustStrip";
import { cn } from "@/lib/utils";

interface OrbitNode {
  id: string;
  code: string;
  label: string;
  sublabel: string;
  detail: string;
  metric: string;
  positionClass: string;
  /** Target endpoint in the 520x520 SVG coordinate space for the active beam */
  tx: number;
  ty: number;
  icon: React.ComponentType<{ className?: string }>;
  delay: number;
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: "risk-assessment",
    code: "01",
    label: "Risk Assessment",
    sublabel: "CVSS Scoring",
    detail: "CVSS v3.1 scoring & blast-radius mapping",
    metric: "STAGE 01 · RISK MATRIX",
    positionClass: "left-0 top-[40%]",
    tx: 134,
    ty: 236,
    icon: ShieldCheck,
    delay: 0,
  },
  {
    id: "security-testing",
    code: "02",
    label: "Security Testing",
    sublabel: "Manual VAPT",
    detail: "Manual VAPT across apps, APIs & auth flows",
    metric: "STAGE 02 · MANUAL VAPT",
    positionClass: "left-[4%] top-[13%]",
    tx: 158,
    ty: 146,
    icon: MonitorCheck,
    delay: 0.35,
  },
  {
    id: "threat-detection",
    code: "03",
    label: "Threat Detection",
    sublabel: "Attack Paths",
    detail: "Adversary simulation & attack-path discovery",
    metric: "STAGE 03 · EXPLOIT CHECK",
    positionClass: "left-1/2 top-0 -translate-x-1/2",
    tx: 260,
    ty: 88,
    icon: Radar,
    delay: 0.7,
  },
  {
    id: "access-control",
    code: "04",
    label: "Access Control",
    sublabel: "IAM & Entra ID",
    detail: "Entra ID, RBAC, OAuth2 & tenant boundaries",
    metric: "STAGE 04 · IDENTITY MESH",
    positionClass: "right-[4%] top-[13%]",
    tx: 362,
    ty: 146,
    icon: UserCheck,
    delay: 1.05,
  },
  {
    id: "compliance-gov",
    code: "05",
    label: "Compliance",
    sublabel: "ISO · SOC 2",
    detail: "OWASP, PTES, NIST, SOC 2 & ISO 27001 ready",
    metric: "STAGE 05 · AUDIT SIGN-OFF",
    positionClass: "right-0 top-[40%]",
    tx: 386,
    ty: 236,
    icon: Settings,
    delay: 1.4,
  },
];

const HERO_PILLARS = [
  {
    icon: ShieldCheck,
    line1: "Penetration",
    line2: "Testing",
  },
  {
    icon: Layers,
    line1: "Vulnerability",
    line2: "Assessment",
  },
  {
    icon: Activity,
    line1: "Cloud & Application",
    line2: "Security",
  },
];

function DottedCyberWave({ reducedMotion }: { reducedMotion: boolean | null }) {
  const dots = useMemo(() => {
    const items: Array<{ cx: number; cy: number; r: number; opacity: number }> = [];
    const cols = 64;
    const rows = 9;
    for (let row = 0; row < rows; row++) {
      const rowNorm = row / (rows - 1);
      for (let col = 0; col < cols; col++) {
        const x = (col / (cols - 1)) * 1440;
        const t = col / (cols - 1);
        const baseWave =
          Math.sin(t * Math.PI * 2.2 + row * 0.28) * 30 +
          Math.cos(t * Math.PI * 3.4 - row * 0.18) * 14;
        const y = 66 + row * 12 + baseWave;
        const edgeFade = Math.sin(t * Math.PI);
        const opacity = Math.max(
          0.08,
          Math.min(0.88, (0.25 + rowNorm * 0.65) * (0.35 + edgeFade * 0.65))
        );
        const r = 1.1 + rowNorm * 1.45;
        items.push({
          cx: Math.round(x * 10) / 10,
          cy: Math.round(y * 10) / 10,
          r: Math.round(r * 10) / 10,
          opacity: Math.round(opacity * 100) / 100,
        });
      }
    }
    return items;
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-36 transform-gpu overflow-hidden opacity-90 will-change-transform sm:h-44"
    >
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="cy-wave-fade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF7A2F" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#FF5812" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#991B04" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {dots.map((dot, idx) => (
          <circle
            key={idx}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill="url(#cy-wave-fade)"
            fillOpacity={dot.opacity}
          />
        ))}
      </svg>
    </motion.div>
  );
}

export default function CybersecurityServicesHero() {
  const prefersReducedMotion = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<string>("threat-detection");
  const [isPaused, setIsPaused] = useState(false);

  // Subtle auto-cycle across the 5 security domains unless paused by interaction or reduced-motion
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveNodeId((current) => {
        const idx = ORBIT_NODES.findIndex((n) => n.id === current);
        const next = ORBIT_NODES[(idx + 1) % ORBIT_NODES.length];
        return next ? next.id : "threat-detection";
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const activeNode =
    ORBIT_NODES.find((node) => node.id === activeNodeId) ?? ORBIT_NODES[2];

  return (
    <section
      aria-labelledby="cybersecurity-hero-heading"
      className="relative isolate flex flex-col justify-between overflow-hidden bg-[#090302] text-white"
    >
      {/* Atmospheric Radial Ember Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-28 top-10 h-[420px] w-[420px] rounded-full opacity-35 blur-[130px]"
          style={{ background: "radial-gradient(circle, #8d1904 0%, transparent 70%)" }}
        />
        <div
          className="absolute right-[-6%] top-[6%] h-[540px] w-[540px] rounded-full opacity-55 blur-[120px]"
          style={{
            background: "radial-gradient(circle, #FF5812 0%, #9b2205 45%, transparent 75%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Bottom Dotted Cyber Wave Surface */}
      <DottedCyberWave reducedMotion={prefersReducedMotion} />

      {/* Main 2-Column Equal-Height Hero (All Text Left | Defense Console Right) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-4 sm:px-8 sm:pt-28 lg:px-10 lg:pt-28 lg:pb-6">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch lg:gap-8 xl:gap-10">
          {/* =============================================================== */}
          {/* LEFT COLUMN: EYEBROW, H1, DESCRIPTION, PILLARS & SCOPE GRID    */}
          {/* =============================================================== */}
          <div className="flex flex-col justify-center gap-5 lg:col-span-6">
            <div>
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/45 bg-[#FF5812]/12 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-orange-100 shadow-[0_0_24px_rgba(255,88,18,0.2)]">
                  <Shield className="h-3.5 w-3.5 shrink-0 text-[#FF6B2C]" aria-hidden="true" />
                  <span>COMPREHENSIVE CYBERSECURITY SERVICES</span>
                </span>
              </motion.div>

              <motion.h1
                id="cybersecurity-hero-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.55rem] xl:text-[2.95rem] lg:leading-[1.09]"
              >
                Cybersecurity Services to Protect Your Business{" "}
                <span className="bg-gradient-to-r from-[#FF5812] via-[#FF7A2F] to-[#FFA366] bg-clip-text text-transparent">
                  from Evolving Threats
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-[15.5px]"
              >
                Protect your applications, cloud environments, and IT infrastructure through manual
                penetration testing, application audits, and Microsoft 365 security assessments.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="mt-4 flex flex-wrap items-center gap-2"
              >
                {HERO_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <span
                      key={pillar.line1}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5812]/35 bg-[#FF5812]/10 px-3 py-1.5 text-[11.5px] font-medium text-orange-100"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#FF7A2F]" aria-hidden="true" />
                      <span>
                        {pillar.line1} {pillar.line2}
                      </span>
                    </span>
                  );
                })}
              </motion.div>
            </div>

            {/* 2x2 Uniform Security Scope Cards */}
            <motion.ul
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 text-xs font-medium text-neutral-200 sm:grid-cols-2 sm:text-[13px]"
            >
              {[
                {
                  label: "Web Application & API Security",
                  sublabel: "OWASP · Business Logic",
                  icon: MonitorCheck,
                },
                {
                  label: "Cloud, Azure & Kubernetes Audits",
                  sublabel: "IAM · Workload Hardening",
                  icon: Cloud,
                },
                {
                  label: "Microsoft 365 & Entra ID",
                  sublabel: "SharePoint · Teams · RBAC",
                  icon: UserCheck,
                },
                {
                  label: "Verified Findings & Remediation",
                  sublabel: "Manual PoC · Audit Sign-Off",
                  icon: CheckCircle2,
                },
              ].map((bullet) => {
                const BulletIcon = bullet.icon;
                return (
                  <li
                    key={bullet.label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FF5812]/35 bg-[#FF5812]/12 text-[#FF8A3D]">
                      <BulletIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-semibold leading-tight text-white sm:text-[13px]">
                        {bullet.label}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9.5px] uppercase tracking-wider text-neutral-400">
                        {bullet.sublabel}
                      </p>
                    </div>
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {/* =============================================================== */}
          {/* RIGHT COLUMN: GLASSMORPHIC DEFENSE POSTURE CONSOLE              */}
          {/* =============================================================== */}
          <div
            className="relative flex flex-col justify-center lg:col-span-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Outer Glassmorphic Console Wrapper */}
            <div className="relative mx-auto flex h-full w-full max-w-[500px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#FF5812]/30 bg-gradient-to-b from-[#180804]/90 via-[#0d0402]/95 to-[#080201]/98 p-3.5 shadow-[0_28px_72px_-20px_rgba(255,88,18,0.26),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:p-4 lg:ml-auto lg:mr-0">
              {/* Subtle Corner Target Brackets */}
              <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 rounded-tl border-l border-t border-[#FF7A2F]/45" />
              <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-tr border-r border-t border-[#FF7A2F]/45" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 rounded-bl border-b border-l border-[#FF7A2F]/45" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 rounded-br border-b border-r border-[#FF7A2F]/45" />

              {/* Subtle Architectural Micro-Grid Inside Console */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,138,61,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,138,61,0.4) 1px, transparent 1px)",
                  backgroundSize: "34px 34px",
                }}
              />

              {/* Top Console Status Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-1.5 pb-2">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    {!prefersReducedMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5812] opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5812]" />
                  </span>
                  <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-neutral-300">
                    Defense Posture Monitor
                  </span>
                </div>
                <span className="rounded-full border border-[#FF5812]/35 bg-[#FF5812]/12 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FF9442]">
                  {activeNode.code} / 05 Active
                </span>
              </div>

              {/* Inner Vector Orbital Matrix Stage */}
              <div className="relative mx-auto mt-1 aspect-[1.06/1] w-full max-w-[450px]">
              {/* Pure Vector Animated Telemetry Engine */}
              <svg
                viewBox="0 0 520 520"
                className="pointer-events-none absolute inset-0 h-full w-full select-none"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="cy-core-halo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.45" />
                    <stop offset="52%" stopColor="#D93510" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#090302" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="cy-arc-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF5812" stopOpacity="0" />
                    <stop offset="22%" stopColor="#FF7A2F" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#FFD0A6" stopOpacity="0.95" />
                    <stop offset="78%" stopColor="#FF7A2F" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#FF5812" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="cy-shield-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF7A2F" stopOpacity="0.96" />
                    <stop offset="55%" stopColor="#D93510" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#6D1002" stopOpacity="0.98" />
                  </linearGradient>
                  <linearGradient id="cy-shield-inner" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFF0E3" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#FF9442" stopOpacity="0.92" />
                  </linearGradient>
                  <linearGradient id="cy-hand-fill" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8d1904" stopOpacity="0.08" />
                    <stop offset="55%" stopColor="#d93510" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0.26" />
                  </linearGradient>
                  <linearGradient id="cy-hand-stroke" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#b82e06" stopOpacity="0.2" />
                    <stop offset="40%" stopColor="#FF5812" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#FFD8B8" stopOpacity="0.98" />
                  </linearGradient>
                  <linearGradient id="cy-wrist-mask-grad" x1="0%" y1="100%" x2="36%" y2="70%">
                    <stop offset="0%" stopColor="black" stopOpacity="0" />
                    <stop offset="42%" stopColor="white" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="white" stopOpacity="1" />
                  </linearGradient>
                  <mask id="cy-wrist-fade">
                    <rect x="0" y="250" width="520" height="270" fill="url(#cy-wrist-mask-grad)" />
                  </mask>
                  <radialGradient id="cy-hand-palm-glow" cx="52%" cy="34%" r="54%">
                    <stop offset="0%" stopColor="#FF8A3D" stopOpacity="0.45" />
                    <stop offset="48%" stopColor="#d93510" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#090302" stopOpacity="0" />
                  </radialGradient>
                  <filter id="cy-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Soft Ambient Plasma Halo */}
                <circle cx="260" cy="232" r="175" fill="url(#cy-core-halo)" opacity="0.82" />

                {/* Floating Ambient Security Embers */}
                <motion.g
                  fill="#FFB87D"
                  animate={prefersReducedMotion ? undefined : { opacity: [0.35, 0.85, 0.35] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <circle cx="98" cy="148" r="1.6" />
                  <circle cx="176" cy="74" r="1.8" />
                  <circle cx="348" cy="78" r="1.5" />
                  <circle cx="424" cy="154" r="1.7" />
                  <circle cx="132" cy="316" r="1.5" />
                  <circle cx="394" cy="318" r="1.6" />
                </motion.g>

                {/* Outer Tapered Orbital Arch Behind the 5 Security Cards (Fades Smoothly at Both Ends) */}
                <path
                  d="M 56 244 A 204 202 0 0 1 464 244"
                  fill="none"
                  stroke="url(#cy-arc-grad)"
                  strokeWidth="1.8"
                />
                {!prefersReducedMotion && (
                  <circle r="3.5" fill="#FFF0E3">
                    <animateMotion
                      dur="6s"
                      repeatCount="indefinite"
                      path="M 56 244 A 204 202 0 0 1 464 244"
                    />
                  </circle>
                )}

                {/* Clean Inner Precision Ring Strictly Framing the Levitating Shield (True SVG Center Rotation) */}
                <circle
                  cx="260"
                  cy="232"
                  r="118"
                  fill="none"
                  stroke="rgba(255, 148, 66, 0.36)"
                  strokeWidth="1.35"
                />
                <g>
                  {!prefersReducedMotion && (
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 260 232"
                      to="360 260 232"
                      dur="36s"
                      repeatCount="indefinite"
                    />
                  )}
                  <circle
                    cx="260"
                    cy="232"
                    r="108"
                    fill="none"
                    stroke="rgba(255, 178, 120, 0.52)"
                    strokeWidth="1.25"
                    strokeDasharray="16 14"
                  />
                  {/* Cardinal Compass Ticks on Inner Ring */}
                  <line x1="260" y1="110" x2="260" y2="118" stroke="#FFB87D" strokeWidth="1.5" />
                  <line x1="260" y1="346" x2="260" y2="354" stroke="#FFB87D" strokeWidth="1.5" />
                  <line x1="138" y1="232" x2="146" y2="232" stroke="#FFB87D" strokeWidth="1.5" />
                  <line x1="374" y1="232" x2="382" y2="232" stroke="#FFB87D" strokeWidth="1.5" />
                </g>

                {/* Two Counter-Orbiting Photons on Clean Inner Circle (Zero Confusing Extra Rings) */}
                {!prefersReducedMotion && (
                  <>
                    <circle r="3.5" fill="#FFF3E8">
                      <animateMotion
                        dur="7s"
                        repeatCount="indefinite"
                        path="M 260 114 A 118 118 0 1 1 259.9 114"
                      />
                    </circle>
                    <circle r="2.8" fill="#FF8A3D">
                      <animateMotion
                        dur="9.5s"
                        repeatCount="indefinite"
                        path="M 260 350 A 118 118 0 1 0 260.1 350"
                      />
                    </circle>
                  </>
                )}

                {/* Subtle Dashed Connector Arc Pulse to Active Node (Ends Cleanly Outside Card Edge) */}
                <motion.line
                  key={`beam-${activeNode.id}`}
                  x1="260"
                  y1="232"
                  x2={activeNode.tx}
                  y2={activeNode.ty}
                  stroke="#FFA366"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={
                    prefersReducedMotion
                      ? { opacity: 0.72 }
                      : { opacity: 0.8, strokeDashoffset: [0, -16] }
                  }
                  transition={{
                    opacity: { duration: 0.2 },
                    strokeDashoffset: { duration: 1.1, repeat: Infinity, ease: "linear" },
                  }}
                />

                {ORBIT_NODES.map((node) => {
                  const isActive = node.id === activeNode.id;
                  return (
                    <circle
                      key={`anchor-${node.id}`}
                      cx={node.tx}
                      cy={node.ty}
                      r={isActive ? 4 : 2.2}
                      fill={isActive ? "#FFFFFF" : "rgba(255, 148, 66, 0.55)"}
                      stroke={isActive ? "#FF5812" : "none"}
                      strokeWidth={isActive ? 1.8 : 0}
                    />
                  );
                })}

                {/* Central Faceted Holographic Cyber Shield + Single Centerpiece Lock */}
                <motion.g
                  animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <g transform="translate(260, 228) scale(0.84)" filter="url(#cy-neon-glow)">
                    <path
                      d="M 0 -92 L 76 -62 V -4 C 76 48 40 84 0 104 C -40 84 -76 48 -76 -4 V -62 Z"
                      fill="url(#cy-shield-fill)"
                      stroke="#FFB87D"
                      strokeWidth="2.6"
                    />
                    <path
                      d="M 0 -80 L 65 -54 V -5 C 65 40 34 72 0 90 C -34 72 -65 40 -65 -5 V -54 Z"
                      fill="none"
                      stroke="rgba(255, 224, 194, 0.48)"
                      strokeWidth="1.1"
                    />

                    {/* Specular 3D Highlight Facet on Left Edge */}
                    <path
                      d="M 0 -92 L -76 -62 L -76 -4 L 0 -4 Z"
                      fill="rgba(255, 255, 255, 0.08)"
                    />

                    {/* Faceted Polygonal Mesh Lines Inside Shield */}
                    <g stroke="rgba(255, 232, 214, 0.4)" strokeWidth="1" fill="none">
                      <path d="M 0 -92 L 0 104" />
                      <path d="M -76 -4 L 76 -4" />
                      <path d="M -76 -62 L 0 -4 L 76 -62" />
                      <path d="M -76 -4 L 0 54 L 76 -4" />
                      <path d="M -46 -73 L -36 42 L 0 104" />
                      <path d="M 46 -73 L 36 42 L 0 104" />
                    </g>

                    {/* Shield Constellation Vertices */}
                    <g fill="#FFE7D1">
                      <circle cx="0" cy="-92" r="2.8" />
                      <circle cx="-76" cy="-62" r="2.2" />
                      <circle cx="76" cy="-62" r="2.2" />
                      <circle cx="-36" cy="42" r="2.2" />
                      <circle cx="36" cy="42" r="2.2" />
                      <circle cx="0" cy="104" r="2.8" />
                    </g>

                    {/* Single Crisp Luminous Padlock Centered in Shield */}
                    <path
                      d="M -20 -10 V -26 A 20 20 0 0 1 20 -26 V -10"
                      fill="none"
                      stroke="#FFE8D6"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                    />
                    <rect
                      x="-32"
                      y="-10"
                      width="64"
                      height="54"
                      rx="12"
                      fill="url(#cy-shield-inner)"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <circle cx="0" cy="12" r="6.5" fill="#B82E06" />
                    <path d="M -3.5 16 L 3.5 16 L 5 30 H -5 Z" fill="#B82E06" />
                  </g>
                </motion.g>

                {/* Anatomical Glowing Orange Polygonal Wireframe Hand Cradling the Shield */}
                <g mask="url(#cy-wrist-fade)">
                  {/* Radiant Light Rising Naturally From Open Palm Toward Levitating Shield (No Saucer Ellipses) */}
                  <ellipse cx="268" cy="364" rx="140" ry="64" fill="url(#cy-hand-palm-glow)" />

                  {/* Forearm + Cupped Palm + Natural Thumb Base Silhouette */}
                  <path
                    d="M 12 448
                       Q 78 424 142 396
                       Q 176 372 210 374
                       Q 234 375 248 383
                       Q 244 394 214 399
                       Q 266 402 324 388
                       Q 352 406 364 432
                       Q 308 462 232 458
                       Q 192 454 166 456
                       Q 94 476 24 496 Z"
                    fill="url(#cy-hand-fill)"
                    stroke="url(#cy-hand-stroke)"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />

                  {/* Thumb Inner Fold Contour */}
                  <path
                    d="M 142 396 Q 178 393 214 399"
                    fill="none"
                    stroke="url(#cy-hand-stroke)"
                    strokeWidth="1.1"
                  />

                  {/* Four Distinct Tapered Curled Fingers Extending Cleanly Up-Right */}
                  {/* Index finger (topmost) */}
                  <path
                    d="M 318 388 Q 350 356 376 326 Q 385 318 392 325 Q 372 358 342 394"
                    fill="url(#cy-hand-fill)"
                    stroke="url(#cy-hand-stroke)"
                    strokeWidth="1.45"
                    strokeLinejoin="round"
                  />
                  {/* Middle finger (longest) */}
                  <path
                    d="M 334 394 Q 374 348 408 308 Q 418 300 424 309 Q 396 352 356 404"
                    fill="url(#cy-hand-fill)"
                    stroke="url(#cy-hand-stroke)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  {/* Ring finger */}
                  <path
                    d="M 348 406 Q 390 364 426 328 Q 436 322 440 332 Q 408 370 366 418"
                    fill="url(#cy-hand-fill)"
                    stroke="url(#cy-hand-stroke)"
                    strokeWidth="1.45"
                    strokeLinejoin="round"
                  />
                  {/* Pinky finger (foreground bottom) */}
                  <path
                    d="M 358 422 Q 396 392 426 364 Q 435 358 437 368 Q 408 402 364 432"
                    fill="url(#cy-hand-fill)"
                    stroke="url(#cy-hand-stroke)"
                    strokeWidth="1.45"
                    strokeLinejoin="round"
                  />

                  {/* Crisp Polygonal Wireframe Mesh Inside Forearm, Palm & Finger Joints */}
                  <g
                    fill="none"
                    stroke="url(#cy-hand-stroke)"
                    strokeWidth="1"
                    opacity="0.78"
                  >
                    {/* Forearm & palm triangulation */}
                    <path d="M 34 456 L 78 422 L 106 472 L 142 396 L 166 456 L 198 386 L 232 458 L 266 402 L 306 452 L 332 396 L 358 428" />
                    <path d="M 52 484 L 94 434 L 142 460 L 176 412 L 214 456 L 246 412 L 284 454 L 314 404 L 346 438" />
                    <path d="M 78 422 L 142 460 M 106 472 L 176 412 M 142 396 L 214 456 M 198 386 L 266 402 M 232 458 L 314 404" />
                    <path d="M 60 448 Q 140 434 218 436 Q 292 438 354 416" />
                    {/* Clean finger centerlines & knuckle rings */}
                    <path d="M 328 390 L 384 324 M 344 398 L 414 308 M 356 412 L 432 330 M 362 426 L 430 364" />
                    <path d="M 348 362 L 372 372 L 392 384 L 398 398" />
                    <path d="M 366 342 L 394 346 L 414 358 L 416 376" />
                  </g>

                  {/* Glowing Burnt-Orange & Warm-Ivory Constellation Vertices */}
                  <motion.g
                    fill="#FFE3CC"
                    animate={prefersReducedMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <circle cx="78" cy="422" r="2.1" />
                    <circle cx="142" cy="396" r="2.3" />
                    <circle cx="198" cy="386" r="2.1" />
                    <circle cx="246" cy="383" r="2.2" />
                    <circle cx="166" cy="456" r="2.2" />
                    <circle cx="232" cy="458" r="2.2" />
                    <circle cx="306" cy="452" r="2.2" />
                    <circle cx="324" cy="388" r="2.1" />
                    <circle cx="358" cy="428" r="2.1" />
                    <circle cx="384" cy="324" r="2.3" />
                    <circle cx="415" cy="307" r="2.4" />
                    <circle cx="432" cy="330" r="2.3" />
                    <circle cx="431" cy="364" r="2.3" />
                  </motion.g>
                </g>
              </svg>

              {/* 5 Designed Architectural Glassmorphic Domain Cards */}
              <div className="hidden sm:block">
                {ORBIT_NODES.map((node) => {
                  const Icon = node.icon;
                  const isActive = node.id === activeNodeId;
                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => {
                        setIsPaused(true);
                        setActiveNodeId(node.id);
                      }}
                      onFocus={() => {
                        setIsPaused(true);
                        setActiveNodeId(node.id);
                      }}
                      onClick={() => {
                        setIsPaused(true);
                        setActiveNodeId(node.id);
                      }}
                      aria-pressed={isActive}
                      animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                      transition={{
                        duration: 4.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: node.delay,
                      }}
                      className={cn(
                        "group absolute z-20 flex w-[94px] flex-col items-start gap-1 overflow-hidden rounded-xl border px-2 py-1.5 text-left backdrop-blur-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] sm:w-[104px] lg:w-[98px] xl:w-[106px]",
                        node.positionClass,
                        isActive
                          ? "scale-105 border-[#FF7A2F] bg-gradient-to-b from-[#2e0e04]/95 to-[#140502]/95 shadow-[0_14px_34px_-8px_rgba(255,88,18,0.58),inset_0_1px_0_rgba(255,255,255,0.18)]"
                          : "border-white/15 bg-gradient-to-b from-[#1a0904]/90 to-[#0e0402]/90 shadow-[0_10px_24px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-[#FF6B2C]/70 hover:from-[#240b03]/95"
                      )}
                    >
                      {/* Top Glowing Active Edge Accent */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 top-0 h-[2px] transition-opacity duration-200",
                          isActive
                            ? "bg-gradient-to-r from-[#FF5812] via-[#FFB076] to-[#FF5812] opacity-100"
                            : "bg-[#FF5812]/50 opacity-0 group-hover:opacity-100"
                        )}
                      />

                      {/* Card Top Row: Icon Badge + Step Index */}
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={cn(
                            "flex h-6 w-6 items-center justify-center rounded-md border transition-colors",
                            isActive
                              ? "border-[#FF8A3D]/60 bg-[#FF5812] text-white shadow-[0_0_14px_rgba(255,88,18,0.65)]"
                              : "border-white/15 bg-white/[0.06] text-[#FF8A3D] group-hover:text-white"
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span
                          className={cn(
                            "font-mono text-[9.5px] font-bold tracking-widest",
                            isActive ? "text-[#FFB076]" : "text-white/35 group-hover:text-white/60"
                          )}
                        >
                          {node.code}
                        </span>
                      </div>

                      {/* Card Title & Sub-Scope Label */}
                      <div className="min-w-0 w-full">
                        <p className="truncate text-[10px] font-bold leading-tight text-white xl:text-[10.5px]">
                          {node.label}
                        </p>
                        <p
                          className={cn(
                            "mt-0.5 truncate font-mono text-[8px] uppercase tracking-wider xl:text-[8.5px]",
                            isActive ? "text-orange-200" : "text-neutral-400"
                          )}
                        >
                          {node.sublabel}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

              {/* Mobile Orbital Node Selector (< sm) */}
              <div className="relative z-10 mt-2 flex flex-wrap justify-center gap-1.5 sm:hidden">
                {ORBIT_NODES.map((node) => {
                  const Icon = node.icon;
                  const isActive = node.id === activeNodeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setIsPaused(true);
                        setActiveNodeId(node.id);
                      }}
                      aria-pressed={isActive}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                        isActive
                          ? "border-[#FF6B2C] bg-[#FF5812] text-white"
                          : "border-white/15 bg-black/50 text-neutral-300"
                      )}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      <span>{node.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Docked Console Telemetry Footer Bar */}
              <div className="relative z-10 mt-1 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/60 px-3.5 py-2 backdrop-blur-md">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5812]" aria-hidden="true" />
                  <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF8A3D]">
                    {activeNode.label}
                  </span>
                  <span className="hidden text-white/30 sm:inline" aria-hidden="true">
                    &middot;
                  </span>
                  <span className="truncate text-xs text-neutral-200">{activeNode.detail}</span>
                </div>

                {/* Clickable Quick Dot Strip */}
                <div className="hidden items-center gap-1.5 sm:flex">
                  {ORBIT_NODES.map((node) => {
                    const isCurrent = node.id === activeNodeId;
                    return (
                      <button
                        key={`dot-${node.id}`}
                        type="button"
                        aria-label={`Select ${node.label}`}
                        onClick={() => {
                          setIsPaused(true);
                          setActiveNodeId(node.id);
                        }}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF8A3D]",
                          isCurrent ? "w-4 bg-[#FF5812]" : "w-1.5 bg-white/25 hover:bg-white/50"
                        )}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip Anchor */}
      <div className="relative z-10 w-full pb-5">
        <TrustStrip theme="orange-red-glass" className="!mt-0" />
      </div>
    </section>
  );
}
