"use client";

import React from "react";
import { GlassCube } from "@/components/ui/glass-cube";
import TrustStrip from "@/components/sections/TrustStrip";
import { typography } from "@/lib/typography";

const MICROSOFT_CUBE_COLORS: [string, string, string, string] = [
  "#00A4EF", // Microsoft Blue
  "#F25022", // Microsoft Red
  "#FFB900", // Microsoft Yellow
  "#7FBA00", // Microsoft Green
];

export default function M365SecurityHero() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-black border-b border-white/10">
      {/* Foreground Hero Layout — Mobile: Eyebrow+H1 -> Cube -> Description | Desktop: Left (Eyebrow+H1) | Center (3D Cube) | Right (Description) */}
      <div className="mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-5 pt-24 pb-4 sm:px-8 sm:pt-28 lg:static lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-[1fr_minmax(320px,430px)_1fr] lg:gap-8 xl:gap-12">
          {/* LEFT (Desktop) / TOP (Mobile): Eyebrow + H1 */}
          <div className="pointer-events-none relative z-20 flex flex-col justify-center text-center lg:text-left">
            <div className="mx-auto mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-orange-500/40 bg-black/55 px-3.5 py-1.5 backdrop-blur-md lg:mx-0">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B2C] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-[#FF8A00] to-[#EF4444]" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-100 sm:text-xs">
                MICROSOFT 365 SECURITY ASSESSMENT
              </span>
            </div>

            <h1 className="text-[1.75rem] font-extrabold tracking-tight text-white leading-[1.15] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[2.1rem] xl:text-[2.45rem]">
              <span className="block">Microsoft 365</span>{" "}
              <span className="mt-1 inline-block bg-gradient-to-r from-[#FF8A00] via-[#FF5500] to-[#EF4444] bg-clip-text text-transparent">
                Security Assessment Services
              </span>{" "}
              <span className="mt-1 block">to Protect Your Business Environment</span>
            </h1>
          </div>

          {/* CENTER (Desktop full-bleed backdrop) / MIDDLE (Mobile dedicated 3D stage) */}
          <div className="relative z-10 h-[320px] w-full sm:h-[360px] lg:static lg:h-[360px]">
            <div className="relative h-full w-full overflow-hidden lg:absolute lg:inset-0 lg:z-0">
              <GlassCube
                theme="black"
                lightColors={MICROSOFT_CUBE_COLORS}
                distribution="quadrants"
                glassColor="#ffffff"
                clarity={0.78}
                glow={2.85}
                glowSize={0.34}
                shadow={1.15}
                shadowTint={0.9}
                wheelZoom={false}
                aria-label="Interactive 3D Microsoft-colored glass cube"
              />
              {/* Radial black fade so edges melt smoothly into pure black on mobile & desktop */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_76%_at_50%_48%,transparent_26%,rgba(0,0,0,0.62)_72%,#000000_100%)] lg:bg-[radial-gradient(circle_at_50%_46%,transparent_22%,rgba(0,0,0,0.55)_72%,rgba(0,0,0,0.92)_100%)]" />
            </div>
          </div>

          {/* RIGHT (Desktop) / BOTTOM (Mobile): Description */}
          <div className="pointer-events-none relative z-20 flex flex-col justify-center text-center lg:text-left">
            <p
              className={`${typography.description.default} mx-auto max-w-md text-sm leading-relaxed text-zinc-100/95 drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] sm:text-base lg:mx-0 lg:max-w-[430px]`}
            >
              Identify security gaps, misconfigurations, and access risks across your Microsoft 365
              tenant. Softree Technology helps businesses evaluate Entra ID, Exchange Online,
              SharePoint, Teams, and Defender controls to strengthen tenant security.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Trust Bar — TRUSTED BY BUSINESSES AND TECHNOLOGY PARTNERS WORLDWIDE */}
      <div className="relative z-20 mt-4 w-full pb-5 sm:mt-6 sm:pb-7 lg:mt-auto [&>div]:!mt-2 [&>div]:!gap-4 sm:[&>div]:!gap-6">
        <TrustStrip theme="dark" />
      </div>

      {/* Subtle bottom glowing orange accent line */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-px bg-gradient-to-r from-transparent via-[#FF6B2C]/40 to-transparent" />
    </section>
  );
}
