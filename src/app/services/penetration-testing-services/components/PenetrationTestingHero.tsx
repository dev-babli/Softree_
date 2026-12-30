"use client";

import React, { useEffect, useState } from "react";
import TrustStrip from "@/components/sections/TrustStrip";
import BallStudy from "@/components/ui/ball-study";
import { typography } from "@/lib/typography";

export default function PenetrationTestingHero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative w-full min-h-[85svh] lg:min-h-[88svh] flex flex-col justify-between overflow-hidden bg-zinc-950 font-sans">
      {/* Hero Content - 3 Column Layout with Grand Scale */}
      <div className="relative z-20 flex flex-1 w-full items-center justify-center px-4 sm:px-8 lg:px-12 xl:px-16 pt-16 pb-2 lg:pt-20 lg:pb-2">
        <div
          className={`w-full max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-12 items-stretch transition-all duration-1000 ease-out transform ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          {/* Column 1 (Left): Eyebrow & Continuous H1 Headline */}
          <div className="lg:col-span-4 flex flex-col justify-center items-start text-left h-full min-h-[260px] sm:min-h-[320px] lg:min-h-[420px] py-2">
            {/* Eyebrow Pill */}
            <div className={`inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-orange-400 uppercase mb-6 ${typography.caption.default}`}>
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              PENETRATION TESTING SERVICES
            </div>

            {/* Single Continuous H1 with inline orange span */}
            <h1 className="text-balance text-2xl sm:text-3xl lg:text-[30px] xl:text-[36px] 2xl:text-[40px] font-extrabold tracking-tight text-white leading-[1.16] drop-shadow-sm">
              Penetration Testing Services{" "}
              <span className="text-[#FF6B2C]">
                Identify Security Weaknesses
              </span>{" "}
              Before They Become Business Risks
            </h1>
          </div>

          {/* Column 2 (Middle): Giant Rotating Transparent Globe */}
          <div className="lg:col-span-4 relative w-full h-full min-h-[260px] sm:min-h-[320px] lg:min-h-[420px] flex items-center justify-center">
            <div className="relative w-full aspect-square max-h-[420px] sm:max-h-[460px] lg:max-h-[500px] xl:max-h-[540px] flex items-center justify-center">
              <BallStudy className="block h-full w-full" />
            </div>
          </div>

          {/* Column 3 (Right): Summarised Description & Capability Points */}
          <div className="lg:col-span-4 flex flex-col justify-center items-start text-left h-full min-h-[260px] sm:min-h-[320px] lg:min-h-[420px] py-2 space-y-6">
            <p className={`${typography.description.default} text-slate-200 leading-relaxed drop-shadow-sm font-normal`}>
              Uncover vulnerabilities across applications, networks, APIs, and cloud environments
              before they are exploited — with prioritized findings and practical remediation
              guidance.
            </p>

            <div className="pt-6 border-t border-white/10 w-full space-y-3.5">
              <div className={`flex items-start gap-3 text-slate-300 font-medium ${typography.body.sm}`}>
                <span className="w-2 h-2 rounded-full bg-[#FF6B2C] mt-2 shrink-0 shadow-[0_0_8px_#FF6B2C]" />
                <span>Applications, APIs, Networks &amp; Cloud Assessments</span>
              </div>
              <div className={`flex items-start gap-3 text-slate-300 font-medium ${typography.body.sm}`}>
                <span className="w-2 h-2 rounded-full bg-[#FF6B2C] mt-2 shrink-0 shadow-[0_0_8px_#FF6B2C]" />
                <span>Prioritized Findings &amp; Risk Classification</span>
              </div>
              <div className={`flex items-start gap-3 text-slate-300 font-medium ${typography.body.sm}`}>
                <span className="w-2 h-2 rounded-full bg-[#FF6B2C] mt-2 shrink-0 shadow-[0_0_8px_#FF6B2C]" />
                <span>Practical Remediation Guidance &amp; Retesting</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Strip anchored to bottom */}
      <div className="relative w-full z-20 pt-0 pb-6 sm:pb-8 mt-auto">
        <TrustStrip theme="dark" className="!mt-0" />
      </div>
    </section>
  );
}
