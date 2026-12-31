"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { BarChart3, Code2, Crosshair, ShieldCheck } from "lucide-react";
import TrustStrip from "@/components/sections/TrustStrip";
import { typography } from "@/lib/typography";

interface FloatingCard {
  id: string;
  code: string;
  title: string;
  sublabel: string;
  positionClass: string;
  icon: React.ComponentType<{ className?: string }>;
  floatOffset: number;
  duration: number;
  delay: number;
}

const FLOATING_CARDS: FloatingCard[] = [
  {
    id: "vulnerability-testing",
    code: "01",
    title: "Vulnerability Testing",
    sublabel: "Active Discovery",
    positionClass: "left-[3%] top-[3%] sm:left-[4%] sm:top-[4%]",
    icon: Crosshair,
    floatOffset: -6,
    duration: 4.4,
    delay: 0.1,
  },
  {
    id: "security-assessment",
    code: "02",
    title: "Security Assessment",
    sublabel: "Apps, APIs & Cloud",
    positionClass: "left-[3%] bottom-[8%] sm:left-[4%] sm:bottom-[10%]",
    icon: Code2,
    floatOffset: 6,
    duration: 4.8,
    delay: 0.35,
  },
  {
    id: "risk-analysis",
    code: "03",
    title: "Risk Analysis",
    sublabel: "Severity & Impact",
    positionClass: "right-0 top-0",
    icon: BarChart3,
    floatOffset: -6,
    duration: 4.2,
    delay: 0.25,
  },
  {
    id: "remediation-guidance",
    code: "04",
    title: "Remediation Guidance",
    sublabel: "Fix & Retesting",
    positionClass: "right-[2%] bottom-[8%] sm:right-[3%] sm:bottom-[10%]",
    icon: ShieldCheck,
    floatOffset: 6,
    duration: 4.6,
    delay: 0.5,
  },
];

const TERMINAL_LINES = [
  { text: "$ scope.verify --authorized", color: "text-[#FF8A3D]" },
  { text: "GET /api/v2/auth/session 200", color: "text-neutral-300" },
  { text: "tls.cipher -> TLS_1_3 OK", color: "text-emerald-300/90" },
  { text: "rbac.boundary -> ENFORCED", color: "text-emerald-300/90" },
  { text: "headers.csp -> PRESENT", color: "text-neutral-300" },
  { text: "POST /api/v2/roles -> 403", color: "text-neutral-400" },
  { text: "api.bola_check -> VERIFIED", color: "text-orange-200" },
  { text: "retest.queue -> 0 open", color: "text-emerald-300/90" },
];

const KEY_ROWS = [12, 11, 10, 9];

export default function PenetrationTestingHero() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [lockPulseKey, setLockPulseKey] = useState(0);
  const [showLockedBadge, setShowLockedBadge] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleLockClick = () => {
    setLockPulseKey((k) => k + 1);
    setShowLockedBadge(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setShowLockedBadge(false);
    }, 1800);
  };

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 18 });

  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-22, -12]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [11, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      aria-labelledby="penetration-testing-hero-heading"
      className="relative isolate flex min-h-[85svh] w-full flex-col justify-between overflow-hidden bg-zinc-950 font-sans text-white lg:min-h-[88svh]"
    >
      {/* Atmospheric Softree Ember Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute right-[-8%] top-[-6%] h-[580px] w-[580px] rounded-full opacity-55 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,88,18,0.34) 0%, rgba(184,46,6,0.14) 48%, transparent 74%)",
          }}
        />
        <div
          className="absolute left-[-10%] bottom-[4%] h-[360px] w-[360px] rounded-full opacity-30 blur-[110px]"
          style={{
            background: "radial-gradient(circle, rgba(255,107,44,0.22) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
      </div>

      {/* Main 2-Column Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pt-20 pb-8 sm:px-8 lg:px-10 lg:pt-24 lg:pb-10">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* LEFT COLUMN: Preserved Dark Design */}
          <div className="flex flex-col items-start text-left lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className={`inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-orange-400 uppercase mb-6 ${typography.caption.default}`}
            >
              <span
                className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"
                aria-hidden="true"
              />
              PENETRATION TESTING SERVICES
            </motion.div>

            <motion.h1
              id="penetration-testing-hero-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06 }}
              className="text-balance text-2xl sm:text-3xl lg:text-[34px] xl:text-[40px] 2xl:text-[44px] font-extrabold tracking-tight text-white leading-[1.14] drop-shadow-sm"
            >
              Penetration Testing Services{" "}
              <span className="text-[#FF6B2C]">
                Identify Security Weaknesses
              </span>{" "}
              Before They Become Business Risks
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className={`mt-5 max-w-lg text-slate-200 leading-relaxed drop-shadow-sm font-normal ${typography.description.default}`}
            >
              Uncover vulnerabilities across applications, networks, APIs, and cloud environments
              before they are exploited — with prioritized findings and practical remediation
              guidance.
            </motion.p>
          </div>

          {/* RIGHT COLUMN: Cinematic Isometric 3D Laptop Command Center */}
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative mx-auto flex w-full max-w-[620px] items-center justify-center lg:col-span-6 lg:max-w-none"
          >
            <div className="relative aspect-[1.24/1] w-full max-w-[660px] py-6 sm:py-8">
              {/* Orbital Radar Rings & Dotted Connectors */}
              <svg
                viewBox="0 0 640 500"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="pt-iso-aura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FF5812" stopOpacity="0.38" />
                    <stop offset="52%" stopColor="#D93510" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="320" cy="240" rx="260" ry="190" fill="url(#pt-iso-aura)" />
                <motion.circle
                  cx="320"
                  cy="228"
                  r="195"
                  fill="none"
                  stroke="rgba(255,107,44,0.22)"
                  strokeWidth="1.2"
                  strokeDasharray="6 10"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "320px 228px" }}
                />
                <circle
                  cx="320"
                  cy="228"
                  r="156"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                {/* Subtle dashed signal lines from floating cards to laptop core */}
                <g stroke="rgba(255,122,47,0.35)" strokeWidth="1" strokeDasharray="3 5">
                  <line x1="110" y1="88" x2="215" y2="165" />
                  <line x1="108" y1="365" x2="210" y2="305" />
                  <line x1="530" y1="78" x2="430" y2="160" />
                  <line x1="528" y1="382" x2="438" y2="310" />
                </g>
              </svg>

              {/* Soft Floor Reflection Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[10%] left-1/2 h-16 w-[72%] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
                style={{ background: "radial-gradient(circle, #FF5812 0%, transparent 72%)" }}
              />

              {/* 3D Isometric Laptop Wrapper */}
              <div
                className="relative z-10 flex h-full w-full items-center justify-center"
                style={{ perspective: "1400px" }}
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    transformStyle: "preserve-3d",
                    rotateY: prefersReducedMotion ? -17 : tiltY,
                    rotateX: prefersReducedMotion ? 8 : tiltX,
                    rotateZ: 1,
                  }}
                  className="relative w-[74%] sm:w-[70%]"
                >
                  {/* Laptop Lid / Sculpted Space-Black Aluminum Frame */}
                  <div className="relative overflow-hidden rounded-t-[18px] border border-white/25 bg-gradient-to-br from-[#34343B] via-[#141419] to-[#08080B] p-[7px] shadow-[0_34px_72px_-18px_rgba(0,0,0,0.9),0_0_54px_-16px_rgba(255,88,18,0.48),inset_0_1px_0_rgba(255,255,255,0.22)] sm:p-[8px]">
                    {/* Subtle Diagonal Glass Glare Streak */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 z-30 h-[140%] w-24 rotate-[24deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
                    />
                    {/* Top Webcam Notch */}
                    <div
                      aria-hidden="true"
                      className="absolute left-1/2 top-[7px] z-30 flex h-2.5 w-14 -translate-x-1/2 items-center justify-center rounded-b-md bg-[#0A0A0D]"
                    >
                      <span className="h-1 w-1 rounded-full bg-zinc-700 ring-1 ring-white/10" />
                    </div>
                    {/* Glass Screen Interior — Click anywhere on the screen to test lock */}
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Test lock security"
                      onClick={handleLockClick}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleLockClick();
                        }
                      }}
                      className="relative aspect-[16/10] w-full cursor-pointer select-none overflow-hidden rounded-[11px] border border-white/10 bg-[#09070B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D]"
                    >
                      {/* Top Command Bar */}
                      <div className="relative z-20 flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#FF5812]" />
                          <span className="h-2 w-2 rounded-full bg-amber-400/75" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
                          <span className="ml-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-neutral-400">
                            softree-pentest-console
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[8px] font-bold uppercase text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          authorized
                        </span>
                      </div>

                      {/* Screen Body: Split Telemetry + Posture Bars */}
                      <div className="relative grid h-[calc(100%-29px)] grid-cols-12 gap-2.5 p-2.5 sm:p-3">
                        {/* Left Pane: Scrolling Live Terminal */}
                        <div className="relative col-span-7 overflow-hidden rounded-lg border border-white/10 bg-black/55 p-2">
                          <motion.div
                            aria-hidden="true"
                            animate={prefersReducedMotion ? undefined : { y: ["0%", "-50%"] }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="space-y-1.5 font-mono text-[8px] sm:text-[9.5px]"
                          >
                            {[...TERMINAL_LINES, ...TERMINAL_LINES].map((line, idx) => (
                              <p key={idx} className={`${line.color} whitespace-nowrap`}>
                                <span className="mr-1.5 text-neutral-600">
                                  {String((idx % TERMINAL_LINES.length) + 1).padStart(2, "0")}
                                </span>
                                {line.text}
                              </p>
                            ))}
                          </motion.div>
                        </div>

                        {/* Right Pane: Compact Security Metrics */}
                        <div className="col-span-5 flex flex-col justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.025] p-2">
                          <div>
                            <p className="font-mono text-[7.5px] uppercase tracking-wider text-neutral-400">
                              Scope Coverage
                            </p>
                            <div className="mt-1.5 space-y-1.5">
                              {[
                                { label: "Web & API", w: "w-[92%]", tone: "bg-[#FF5812]" },
                                { label: "Network", w: "w-[84%]", tone: "bg-[#FF8A3D]" },
                                { label: "Cloud IAM", w: "w-[78%]", tone: "bg-emerald-400" },
                              ].map((bar) => (
                                <div key={bar.label}>
                                  <div className="flex justify-between font-mono text-[7px] text-neutral-300">
                                    <span>{bar.label}</span>
                                    <span>OK</span>
                                  </div>
                                  <div className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                                    <div className={`h-full rounded-full ${bar.w} ${bar.tone}`} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-1 border-t border-white/10 pt-1.5 font-mono">
                            <div className="rounded bg-white/[0.04] px-1.5 py-1">
                              <p className="text-[6.5px] uppercase text-neutral-400">Mode</p>
                              <p className="text-[8.5px] font-bold text-[#FF8A3D]">Scoped</p>
                            </div>
                            <div className="rounded bg-white/[0.04] px-1.5 py-1">
                              <p className="text-[6.5px] uppercase text-neutral-400">Checks</p>
                              <p className="text-[8.5px] font-bold text-emerald-300">Active</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Sweeping Vertical Laser Scan Beam */}
                      {!prefersReducedMotion && (
                        <motion.div
                          aria-hidden="true"
                          animate={{ x: ["-100%", "420%"] }}
                          transition={{
                            duration: 4.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            repeatDelay: 1.5,
                          }}
                          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[26%] bg-gradient-to-r from-transparent via-[#FF5812]/16 to-transparent"
                        />
                      )}

                      {/* Central Interactive Unbreakable Holographic Shield */}
                      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center pr-6 sm:pr-10">
                        <div className="relative flex h-[54%] w-[54%] items-center justify-center">
                          {/* Expanding Shockwave Ripple on Click */}
                          <AnimatePresence>
                            {lockPulseKey > 0 && (
                              <motion.span
                                key={`ripple-${lockPulseKey}`}
                                aria-hidden="true"
                                initial={{ scale: 0.65, opacity: 0.9 }}
                                animate={{ scale: 1.9, opacity: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                                className="pointer-events-none absolute h-[74%] w-[74%] rounded-full border-2 border-[#FF8A3D] shadow-[0_0_24px_rgba(255,88,18,0.6)]"
                              />
                            )}
                          </AnimatePresence>

                          {/* Continuous Ambient Radar Pulse */}
                          {!prefersReducedMotion && (
                            <motion.span
                              aria-hidden="true"
                              animate={{ scale: [0.9, 1.38], opacity: [0.42, 0] }}
                              transition={{
                                duration: 2.8,
                                repeat: Infinity,
                                ease: "easeOut",
                              }}
                              className="pointer-events-none absolute h-[66%] w-[66%] rounded-full border border-[#FF7A2F]/55"
                            />
                          )}

                          {/* Shield Visual (vibrates cleanly when screen is clicked, never breaks) */}
                          <motion.div
                            key={lockPulseKey > 0 ? `lock-${lockPulseKey}` : "lock-idle"}
                            initial={false}
                            animate={
                              lockPulseKey > 0 && !prefersReducedMotion
                                ? {
                                    x: [0, -6, 6, -5, 5, -3, 3, -1, 0],
                                    rotate: [0, -4, 4, -2.5, 2.5, -1, 0],
                                    scale: [1, 1.07, 0.95, 1.03, 1],
                                  }
                                : prefersReducedMotion
                                  ? undefined
                                  : { y: [0, -3.5, 0] }
                            }
                            transition={
                              lockPulseKey > 0 && !prefersReducedMotion
                                ? { duration: 0.48, ease: "easeInOut" }
                                : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                            }
                            whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                            className="relative flex h-full w-full items-center justify-center rounded-full"
                          >
                            <svg
                              viewBox="0 0 140 140"
                              className="h-full w-full drop-shadow-[0_0_24px_rgba(255,88,18,0.72)]"
                              aria-hidden="true"
                            >
                              <defs>
                                <linearGradient id="pt-iso-shield" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#FF8A3D" />
                                  <stop offset="52%" stopColor="#FF5812" />
                                  <stop offset="100%" stopColor="#9E2405" />
                                </linearGradient>
                              </defs>
                              <motion.circle
                                cx="70"
                                cy="70"
                                r="58"
                                fill="none"
                                stroke="rgba(255,163,102,0.58)"
                                strokeWidth="1.2"
                                strokeDasharray="14 9"
                                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                                style={{ transformOrigin: "70px 70px" }}
                              />
                              <path
                                d="M 70 20 L 106 34 V 66 C 106 91 89 109 70 119 C 51 109 34 91 34 66 V 34 Z"
                                fill="url(#pt-iso-shield)"
                                stroke="#FFD6B5"
                                strokeWidth="2.4"
                              />
                              <path
                                d="M 70 29 L 97 40 V 66 C 97 85 84 100 70 108 C 56 100 43 85 43 66 V 40 Z"
                                fill="none"
                                stroke="rgba(255,255,255,0.4)"
                                strokeWidth="1"
                              />
                              {/* Padlock Shackle */}
                              <path
                                d="M 60 66 V 58 A 10 10 0 0 1 80 58 V 66"
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="3.8"
                                strokeLinecap="round"
                              />
                              {/* Padlock Body */}
                              <rect x="54" y="65" width="32" height="27" rx="5.5" fill="#FFFFFF" />
                              <circle cx="70" cy="76" r="3.2" fill="#B82E06" />
                              <path d="M 68 78 L 72 78 L 73 85 H 67 Z" fill="#B82E06" />
                            </svg>
                          </motion.div>
                        </div>

                        {/* Transient Status Pill After Click */}
                        <AnimatePresence>
                          {showLockedBadge && (
                            <motion.div
                              initial={{ opacity: 0, y: 6, scale: 0.92 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -4, scale: 0.95 }}
                              transition={{ duration: 0.2 }}
                              className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#FF8A3D]/45 bg-zinc-950/90 px-2.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#FFD0A6] shadow-lg backdrop-blur-md"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              <span>Secured · Unbroken</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Precision Hinge Bar */}
                  <div className="mx-auto h-1.5 w-[94%] bg-gradient-to-b from-zinc-950 via-zinc-700 to-zinc-800" />

                  {/* Unified Angled 3D Keyboard Deck + Integrated Front Aluminum Edge */}
                  <div
                    className="relative -ml-[3%] w-[106%] origin-top rounded-b-xl border border-t-0 border-white/20 border-b-[6px] border-b-zinc-500/90 bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-950 px-4 pt-2.5 pb-3 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.22)] sm:px-5"
                    style={{
                      transform: "rotateX(58deg)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div className="space-y-1 opacity-60">
                      {KEY_ROWS.map((count, rIdx) => (
                        <div key={rIdx} className="flex justify-center gap-1">
                          {Array.from({ length: count }).map((_, kIdx) => (
                            <span
                              key={kIdx}
                              className="h-1.5 flex-1 rounded-[2px] bg-zinc-950/90 ring-1 ring-white/10"
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="mx-auto mt-2 h-3.5 w-16 rounded-md bg-zinc-900/80 ring-1 ring-white/15 sm:h-4 sm:w-20" />
                    {/* Integrated Thumb Notch */}
                    <div
                      aria-hidden="true"
                      className="mx-auto mt-1.5 h-1 w-12 rounded-full bg-zinc-950/80 ring-1 ring-white/10"
                    />
                  </div>
                </motion.div>
              </div>

              {/* 4 Modern Frosted Floating HUD Cards */}
              <div className="hidden sm:block">
                {FLOATING_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={card.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 1, scale: 1, y: [0, card.floatOffset, 0] }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.4 }
                          : {
                            opacity: { duration: 0.5, delay: card.delay },
                            scale: { duration: 0.5, delay: card.delay },
                            y: {
                              duration: card.duration,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: card.delay,
                            },
                          }
                      }
                      className={`group absolute z-30 flex items-center gap-3 rounded-2xl border border-white/15 bg-zinc-950/82 px-3.5 py-2.5 shadow-[0_18px_42px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition-colors duration-200 hover:border-[#FF6B2C]/65 ${card.positionClass}`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF6B2C]/35 bg-[#FF5812]/15 text-[#FF7A2F] shadow-[0_0_16px_rgba(255,88,18,0.2)] transition-colors duration-200 group-hover:bg-[#FF5812] group-hover:text-white">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#FF8A3D]">
                          {card.code} · {card.sublabel}
                        </p>
                        <p className="whitespace-nowrap text-[13px] font-bold leading-snug text-white">
                          {card.title}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Feature Cards Grid (< sm) */}
          <div className="grid grid-cols-2 gap-3 sm:hidden">
            {FLOATING_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-zinc-900/90 p-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#FF6B2C]/30 bg-[#FF5812]/15 text-[#FF7A2F]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="font-mono text-[8.5px] font-bold uppercase text-[#FF8A3D]">
                      {card.code}
                    </p>
                    <p className="text-xs font-bold text-white">{card.title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Trust Strip anchored to bottom */}
      <div className="relative z-10 mt-auto w-full pb-6 sm:pb-8">
        <TrustStrip theme="dark" className="!mt-0" />
      </div>
    </section>
  );
}
