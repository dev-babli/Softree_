"use client";

import React from "react";
import TrustStrip from "@/components/sections/TrustStrip";
import { WebApplicationPenetrationVisual } from "./WebApplicationPenetrationVisual";

export default function WebApplicationPenetrationHero() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-black border-b border-white/10">
      {/* Dark Ambient Highlights & Sweeping Bottom-Right Accent Wave (Echoing Design Silhouette) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute right-[-6%] top-[-6%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.16)_0%,rgba(255,85,0,0.08)_45%,transparent_72%)] blur-3xl" />
        <div className="absolute left-[-10%] top-[22%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.08)_0%,transparent_70%)] blur-3xl" />

        {/* Subtle Sweeping Accent Curve at Bottom-Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 h-[140px] w-full opacity-45 sm:h-[180px]"
        >
          <defs>
            <linearGradient id="wapWaveGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF5500" stopOpacity="0" />
              <stop offset="48%" stopColor="#FF5500" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0.42" />
            </linearGradient>
          </defs>
          <path
            d="M0,190 C340,120 680,225 1040,165 C1210,136 1350,82 1440,35 L1440,240 L0,240 Z"
            fill="url(#wapWaveGlow)"
          />
          <path
            d="M0,190 C340,120 680,225 1040,165 C1210,136 1350,82 1440,35"
            fill="none"
            stroke="#FF6B2C"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Two-Column Split Hero — Responsive Across Mobile, Tablet, Laptop & Desktop */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-24 pb-4 sm:px-6 sm:pt-28 sm:pb-6 lg:px-8 lg:pt-24 lg:pb-4 xl:px-10 xl:pt-28">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-10">
          {/* LEFT COLUMN: Exact Preserved Content & Colors (No CTA buttons) */}
          <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
            {/* Terminal Status Pill — Exact Same Color & Styling */}
            <div className="mb-4 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-orange-500/35 bg-black/80 px-3.5 py-1.5 backdrop-blur-md shadow-[0_0_25px_rgba(255,107,44,0.3)] sm:mb-5 sm:gap-2.5 sm:px-4">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gradient-to-r from-orange-500 to-red-500" />
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.11em] text-zinc-200 sm:text-xs sm:tracking-wider">
                WEB APPLICATION SECURITY SERVICES
              </span>
            </div>

            {/* Main Heading — Exact Orange-Red Gradient Text */}
            <h1 className="max-w-2xl text-[1.75rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.5rem] lg:text-[2.2rem] xl:text-[2.65rem]">
              <span className="bg-gradient-to-r from-[#FF8A00] via-[#FF5500] to-[#EF4444] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(255,107,44,0.4)] inline-block">
                Web Application Penetration Testing
              </span>
            </h1>

            {/* Supporting Headline — Exact White/95 Color, Matching Heading Scale */}
            <span className="mt-2 block max-w-2xl text-[1.75rem] font-extrabold leading-[1.12] tracking-tight text-white/95 sm:mt-2.5 sm:text-4xl md:text-[2.5rem] lg:text-[2.2rem] xl:text-[2.65rem]">
              Identify Application Vulnerabilities Before They Become Security Risks
            </span>

            {/* Exact Preserved Subtitle */}
            <p className="mt-4 max-w-xl text-sm font-normal leading-relaxed text-zinc-200 sm:mt-5 sm:text-base lg:text-[15.5px] xl:text-[17px] drop-shadow-md">
              Uncover vulnerabilities across authentication, access controls, APIs, sessions, and
              business logic with clear risk assessments and practical remediation guidance.
            </p>
          </div>

          {/* RIGHT COLUMN: Unobstructed Browser Inspection View + Right Test Coverage & Shield */}
          <div className="relative flex w-full items-center justify-center lg:col-span-7">
            <WebApplicationPenetrationVisual />
          </div>
        </div>
      </div>

      {/* Preserved Trust Strip anchored to bottom border of the hero */}
      <div className="relative z-20 mt-auto w-full pb-5 sm:pb-7 [&>div]:!mt-2 [&>div]:!gap-3 sm:[&>div]:!gap-5">
        <TrustStrip theme="dark" />
      </div>

      {/* Subtle bottom glowing orange accent line at border */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-px bg-gradient-to-r from-transparent via-[#FF6B2C]/40 to-transparent" />
    </section>
  );
}
