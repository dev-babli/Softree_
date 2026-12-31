"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Bug,
  Check,
  Lock,
  Activity,
  ScanSearch,
  KeyRound,
  UserCheck,
  Network,
  Workflow,
} from "lucide-react";

interface CheckStage {
  id: string;
  label: string;
  endpoint: string;
  vector: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CHECK_STAGES: CheckStage[] = [
  {
    id: "auth",
    label: "Authentication Testing",
    endpoint: "/api/v1/auth/session",
    vector: "JWT · MFA · Session Fixation",
    tag: "OWASP A07",
    icon: KeyRound,
  },
  {
    id: "access",
    label: "Access Control Testing",
    endpoint: "/api/v1/tenants/roles",
    vector: "IDOR · RBAC · Privilege Path",
    tag: "OWASP A01",
    icon: UserCheck,
  },
  {
    id: "api",
    label: "API Security Testing",
    endpoint: "/graphql?query=tokens",
    vector: "SQLi · SSRF · Rate Limits",
    tag: "API TOP 10",
    icon: Network,
  },
  {
    id: "logic",
    label: "Business Logic Testing",
    endpoint: "/api/v1/checkout/flow",
    vector: "Race Condition · Flow Bypass",
    tag: "LOGIC AUDIT",
    icon: Workflow,
  },
];

const TELEMETRY_ROWS = [
  { title: "TLS · Session Security", width: "86%", state: "VERIFIED" },
  { title: "RBAC · Access Controls", width: "74%", state: "TESTING" },
  { title: "Input · SQLi / XSS Scan", width: "92%", state: "SCANNED" },
  { title: "Logic · Flow Validation", width: "68%", state: "AUDITED" },
];

function ChecklistCard({
  activeIndex,
  onSelect,
  className = "",
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0, y: [0, -3, 0] }}
      transition={{
        opacity: { duration: 0.55, delay: 0.15 },
        x: { duration: 0.55, delay: 0.15 },
        y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`rounded-2xl border border-white/15 bg-[#0E111A]/95 p-3 shadow-[0_24px_55px_rgba(0,0,0,0.85),0_0_30px_rgba(255,85,0,0.18)] backdrop-blur-xl sm:p-3.5 ${className}`}
    >
      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
          TEST COVERAGE
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[9px] text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          4/4 ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-1 gap-1.5 min-[440px]:grid-cols-2 sm:grid-cols-1">
        {CHECK_STAGES.map((item, idx) => {
          const isActive = idx === activeIndex;
          const ItemIcon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(idx)}
              onMouseEnter={() => onSelect(idx)}
              className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-[#FF5500]/20 to-[#EF4444]/10 ring-1 ring-[#FF6B2C]/50"
                  : "hover:bg-white/[0.04]"
              }`}
            >
              <span
                className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md transition-all xl:h-5 xl:w-5 ${
                  isActive
                    ? "bg-gradient-to-br from-[#FF8A00] via-[#FF5500] to-[#EF4444] shadow-[0_0_12px_rgba(255,85,0,0.55)]"
                    : "bg-[#EF4444]/85"
                }`}
              >
                <Check className="h-2.5 w-2.5 stroke-[3] text-white xl:h-3 xl:w-3" aria-hidden="true" />
              </span>
              <span
                className={`min-w-0 flex-1 truncate text-[11.5px] font-medium xl:text-xs ${
                  isActive ? "text-white" : "text-zinc-300"
                }`}
              >
                {item.label}
              </span>
              <ItemIcon
                className={`h-3.5 w-3.5 shrink-0 ${
                  isActive ? "text-[#FF8A00]" : "text-zinc-500"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

function BugMagnifier({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: [0, 5, -2, 0],
        y: [0, -4, 2, 0],
        rotate: [0, 2, -1.5, 0],
      }}
      transition={{
        opacity: { duration: 0.6, delay: 0.2 },
        scale: { duration: 0.6, delay: 0.2 },
        x: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`pointer-events-none ${className}`}
    >
      <div className="relative flex items-center justify-center pb-5 pl-5 sm:pb-6 sm:pl-6">
        <div className="relative flex items-center justify-center">
          {/* Seamlessly Attached Angled Handle pointing bottom-left */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0 rotate-45">
            <div className="absolute -left-1.5 top-[38px] h-9 w-3 rounded-b-full rounded-t-sm border border-white/20 bg-gradient-to-b from-[#334155] via-[#1E293B] to-[#0F172A] shadow-lg sm:-left-2 sm:top-[42px] sm:h-9 sm:w-3.5 xl:top-[46px] xl:h-10" />
          </div>

          {/* Outer Dark Metallic Rim */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-[5px] border-[#1F2937] bg-[#0B0E17]/95 shadow-[0_18px_40px_rgba(0,0,0,0.9),0_0_32px_rgba(239,68,68,0.28)] ring-1 ring-white/15 backdrop-blur-md sm:h-22 sm:w-22 sm:border-[5px] xl:h-24 xl:w-24 xl:border-[6px]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              className="absolute inset-1.5 rounded-full border border-dashed border-[#FF6B2C]/45"
            />
            <motion.div
              animate={{ scale: [0.85, 1.12, 0.85], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-12 w-12 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.45)_0%,transparent_72%)] sm:h-14 sm:w-14"
            />
            <Bug className="relative z-10 h-8 w-8 text-[#FF5500] drop-shadow-[0_0_16px_rgba(239,68,68,0.75)] sm:h-9 sm:w-9 xl:h-10 xl:w-10" />
            <div className="absolute left-2.5 top-2 h-2.5 w-6 -rotate-25 rounded-full bg-white/15 blur-[1px] sm:left-3 sm:top-2.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SecurityShield({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
      transition={{
        opacity: { duration: 0.6, delay: 0.25 },
        scale: { duration: 0.6, delay: 0.25 },
        y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`pointer-events-none relative flex items-center justify-center ${className}`}
    >
      <motion.div
        animate={{ scale: [0.9, 1.4], opacity: [0.55, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        className="absolute h-20 w-20 rounded-full border border-[#FF6B2C]/60 sm:h-24 sm:w-24"
      />
      <motion.div
        animate={{ scale: [0.9, 1.4], opacity: [0.45, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: 1.3 }}
        className="absolute h-20 w-20 rounded-full border border-[#EF4444]/50 sm:h-24 sm:w-24"
      />

      <div className="relative flex h-20 w-[72px] items-center justify-center drop-shadow-[0_18px_36px_rgba(239,68,68,0.45)] sm:h-24 sm:w-[84px] xl:h-26 xl:w-[92px]">
        <svg viewBox="0 0 96 112" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="wapShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8A00" />
              <stop offset="48%" stopColor="#FF5500" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
            <linearGradient id="wapShieldBorder" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FED7AA" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path
            d="M48 4 L88 19 V51 C88 78 69 98 48 108 C27 98 8 78 8 51 V19 L48 4 Z"
            fill="url(#wapShieldGrad)"
            stroke="url(#wapShieldBorder)"
            strokeWidth="3.2"
          />
          <path
            d="M48 8 L48 103 C29 94 12 75 12 51 V21 L48 8 Z"
            fill="#FFFFFF"
            fillOpacity="0.12"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
          <div className="flex flex-col items-center">
            <div className="h-3 w-4 rounded-t-full border-[2.5px] border-b-0 border-white sm:h-3.5 sm:w-5 sm:border-[3px]" />
            <div className="flex h-5 w-6 items-center justify-center rounded-md bg-white shadow-sm sm:h-6 sm:w-7">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626] sm:h-2" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function WebApplicationPenetrationVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CHECK_STAGES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeStage = CHECK_STAGES[activeIndex];

  return (
    <div
      className="relative mx-auto flex w-full max-w-[700px] xl:max-w-[740px] select-none flex-col items-center justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Ambient Orbital Glow Sphere Behind Top-Right Junction */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.07, 1], opacity: [0.62, 0.86, 0.62] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[10%] top-[2%] h-40 w-40 rounded-full bg-gradient-to-tr from-[#EF4444]/60 via-[#FF5500]/50 to-[#FF8A00]/40 blur-md sm:right-[14%] sm:top-0 sm:h-52 sm:w-52"
        style={{
          boxShadow: "0 0 80px rgba(255, 85, 0, 0.32), 0 0 130px rgba(239, 68, 68, 0.2)",
        }}
      />

      {/* Subtle Ambient Radar Rings Behind Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[38%] top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF6B2C]/15 sm:h-[360px] sm:w-[360px] xl:h-[420px] xl:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[38%] top-1/2 h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 sm:h-[270px] sm:w-[270px] xl:h-[320px] xl:w-[320px]"
      />

      {/* Main Split Visual Stage — Unobstructed Browser Left + Docked Test Coverage & Shield Right */}
      <div className="relative flex w-full flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-3.5 md:gap-4 lg:gap-3.5 xl:gap-4">
        {/* BROWSER STAGE (Left / Primary — 100% Unobstructed) */}
        <div className="relative flex-1 min-w-0 sm:pb-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative z-10 w-full overflow-hidden rounded-2xl border border-white/15 bg-[#090B12]/95 shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(255,85,0,0.14)] backdrop-blur-xl"
          >
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121622] px-3 py-2.5 sm:px-3.5">
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
              </div>

              {/* Address Bar — Full URL + Active Endpoint Unclipped */}
              <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-white/10 bg-black/55 px-2.5 py-1 sm:px-3">
                <Lock className="h-3 w-3 shrink-0 text-emerald-400" aria-hidden="true" />
                <span className="truncate font-mono text-[10.5px] text-zinc-200 sm:text-[11px]">
                  https://yourapp.com
                  <span className="text-[#FF8A00]">{activeStage.endpoint}</span>
                </span>
              </div>

              {/* Live Status Pill */}
              <div className="hidden items-center gap-1 rounded-full border border-[#FF6B2C]/30 bg-[#FF5500]/10 px-2 py-0.5 md:inline-flex">
                <Activity className="h-2.5 w-2.5 text-[#FF6B2C]" aria-hidden="true" />
                <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-orange-300">
                  PROBE
                </span>
              </div>
            </div>

            {/* Browser Inner Security Inspection Canvas */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E1320] to-[#080A10] p-3.5 sm:p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Sweeping Laser Scan Beam */}
              <motion.div
                aria-hidden="true"
                animate={{ x: ["-25%", "130%"] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-transparent via-[#FF6B2C]/22 to-transparent"
              >
                <div className="h-full w-px bg-gradient-to-b from-transparent via-[#FF6B2C]/80 to-transparent shadow-[0_0_16px_rgba(255,107,44,0.9)]" />
              </motion.div>

              {/* Browser Wireframe Content — Responsive Stack on Tight Laptop Widths, Side-by-Side on xl */}
              <div className="relative z-10 grid grid-cols-1 gap-3 xl:grid-cols-12 xl:gap-3.5">
                {/* App Surface Map Panel */}
                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#13192B]/80 p-2.5 xl:col-span-5 xl:p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                      SURFACE MAP
                    </span>
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6B2C]" />
                  </div>

                  <div className="my-2 flex flex-col gap-1.5 xl:my-3 xl:gap-2">
                    <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-2 py-1.5">
                      <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FF8A00] to-[#EF4444]" />
                      <div className="h-1.5 flex-1 rounded-full bg-white/20" />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="h-6 rounded-lg border border-[#FF6B2C]/25 bg-[#FF5500]/10 p-1.5 xl:h-7">
                        <div className="h-1.5 w-3/4 rounded-full bg-[#FF8A00]/65" />
                        <div className="mt-1 h-1 w-1/2 rounded-full bg-white/25" />
                      </div>
                      <div className="h-6 rounded-lg border border-white/10 bg-white/5 p-1.5 xl:h-7">
                        <div className="h-1.5 w-2/3 rounded-full bg-zinc-400/60" />
                        <div className="mt-1 h-1 w-4/5 rounded-full bg-white/20" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-1.5 xl:pt-2">
                    <span className="font-mono text-[9px] text-zinc-400">{activeStage.tag}</span>
                    <span className="font-mono text-[9px] font-semibold text-orange-400">
                      ACTIVE
                    </span>
                  </div>
                </div>

                {/* Telemetry Bars & Endpoint Audit Feed */}
                <div className="flex flex-col justify-between gap-2 xl:col-span-7">
                  {TELEMETRY_ROWS.map((row, idx) => {
                    const isFocused = idx === activeIndex;
                    return (
                      <div
                        key={row.title}
                        className={`rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
                          isFocused
                            ? "border-[#FF6B2C]/50 bg-[#FF5500]/12 shadow-[0_0_20px_rgba(255,85,0,0.16)]"
                            : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-[10px] text-zinc-200">
                            {row.title}
                          </span>
                          <span
                            className={`shrink-0 font-mono text-[8.5px] font-semibold ${
                              isFocused ? "text-[#FF8A00]" : "text-zinc-500"
                            }`}
                          >
                            {row.state}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            animate={{
                              opacity: isFocused ? [0.7, 1, 0.7] : 0.45,
                            }}
                            transition={{ duration: 1.6, repeat: Infinity }}
                            className={`h-full rounded-full ${
                              isFocused
                                ? "bg-gradient-to-r from-[#FF8A00] via-[#FF5500] to-[#EF4444]"
                                : "bg-zinc-500/70"
                            }`}
                            style={{ width: row.width }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Payload Bar — Left-Padded on >=sm so Bug Magnifier Never Covers Text */}
              <div className="relative z-10 mt-3 flex items-center justify-between rounded-lg border border-white/10 bg-black/50 px-3 py-2 sm:pl-24">
                <div className="flex min-w-0 items-center gap-2">
                  <ScanSearch className="h-3.5 w-3.5 shrink-0 text-[#FF6B2C]" aria-hidden="true" />
                  <span className="truncate font-mono text-[10px] text-zinc-300">
                    {activeStage.vector}
                  </span>
                </div>
                <span className="ml-2 shrink-0 rounded bg-[#FF5500]/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#FF8A00]">
                  200 OK
                </span>
              </div>
            </div>
          </motion.div>

          {/* Animated Bug Magnifier tucked neatly at bottom-left corner without obscuring text */}
          <BugMagnifier className="hidden sm:block sm:absolute sm:-bottom-1 sm:-left-4 sm:z-30" />
        </div>

        {/* RIGHT PANEL (>= sm): Docked Test Coverage Card + Animated Shield Directly Below */}
        <div className="hidden sm:flex sm:w-[222px] sm:shrink-0 sm:flex-col sm:items-center sm:justify-between sm:gap-5 md:w-[235px] lg:w-[222px] xl:w-[244px] sm:pb-6">
          <ChecklistCard
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            className="w-full"
          />
          <SecurityShield className="my-auto" />
        </div>

        {/* MOBILE RESPONSIVE LAYOUT (< sm) — Clean Zero-Overlap Stacking */}
        <div className="relative z-20 flex flex-col gap-4 sm:hidden">
          <ChecklistCard
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            className="w-full"
          />
          <div className="flex items-center justify-around gap-4 pt-1">
            <BugMagnifier />
            <SecurityShield />
          </div>
        </div>
      </div>
    </div>
  );
}
