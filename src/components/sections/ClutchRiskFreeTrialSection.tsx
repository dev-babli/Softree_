"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ShieldCheck,
  Users,
} from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CLUTCH_PROFILE_URL = "https://clutch.co/profile/softree-technology";

function ClutchWordmark({
  dark = false,
  className = "h-[20px]",
}: {
  dark?: boolean;
  className?: string;
}) {
  const textColor = dark ? "#0B132B" : "#FFFFFF";
  return (
    <svg
      viewBox="0 0 100 32"
      className={`${className} w-auto shrink-0`}
      role="img"
      aria-label="Clutch"
    >
      <text
        x="0"
        y="25"
        fill={textColor}
        fontFamily="Inter, system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="28"
        letterSpacing="-0.5"
      >
        Clut
      </text>
      <path
        d="M72.8 11.4c-1.5-1.5-3.6-2.3-6.1-2.3-5.1 0-8.8 3.6-8.8 8.7s3.7 8.7 8.8 8.7c2.6 0 4.8-.9 6.3-2.5l-2.6-2.5c-.9 1-2.1 1.5-3.6 1.5-3.1 0-5.1-2-5.1-5.2s2-5.2 5.1-5.2c1.4 0 2.6.5 3.5 1.4l2.5-2.6z"
        fill={textColor}
      />
      <circle cx="66.9" cy="17.8" r="2.7" fill="#FF3D2E" />
      <text
        x="75"
        y="25"
        fill={textColor}
        fontFamily="Inter, system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="28"
        letterSpacing="-0.5"
      >
        h
      </text>
      <text
        x="93"
        y="14"
        fill={textColor}
        fontFamily="Inter, system-ui, -apple-system, sans-serif"
        fontWeight="600"
        fontSize="7"
        opacity="0.7"
      >
        ®
      </text>
    </svg>
  );
}

function GoldLaurelBranch({ mirror = false }: { mirror?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 80"
      className={`h-16 w-10 shrink-0 ${mirror ? "-scale-x-100" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M36 72C18 58 12 36 18 10"
        stroke="#F5B301"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="14" cy="20" rx="5" ry="2.4" transform="rotate(-35 14 20)" fill="#FFD13B" />
      <ellipse cx="22" cy="16" rx="5" ry="2.4" transform="rotate(28 22 16)" fill="#F5B301" />
      <ellipse cx="10" cy="34" rx="5.5" ry="2.5" transform="rotate(-22 10 34)" fill="#FFD13B" />
      <ellipse cx="21" cy="31" rx="5.2" ry="2.5" transform="rotate(38 21 31)" fill="#F5B301" />
      <ellipse cx="13" cy="49" rx="5.5" ry="2.5" transform="rotate(-10 13 49)" fill="#FFD13B" />
      <ellipse cx="24" cy="47" rx="5.2" ry="2.5" transform="rotate(42 24 47)" fill="#F5B301" />
      <ellipse cx="22" cy="63" rx="5.5" ry="2.5" transform="rotate(8 22 63)" fill="#FFD13B" />
      <ellipse cx="32" cy="61" rx="5" ry="2.4" transform="rotate(52 32 61)" fill="#F5B301" />
    </svg>
  );
}

export default function ClutchRiskFreeTrialSection({
  className = "",
}: {
  className?: string;
}) {
  return (
    <motion.section
      aria-labelledby="clutch-guarantee-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: EASE }}
      className={`w-full mt-0 mb-8 md:mb-12 ${className}`}
    >
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#0B132B]/[0.08] bg-white shadow-[0_14px_45px_rgba(11,19,43,0.06)]">
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-7 lg:gap-6 xl:gap-8 px-6 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-6">
          {/* Column 1 — Main Message & CTAs */}
          <div className="w-full lg:flex-[1.18] flex flex-col items-start text-left min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8FBE8] px-3 py-1 text-[11.5px] font-semibold text-[#065F46]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00875A] stroke-[2.2]" aria-hidden="true" />
              Work With Confidence
            </span>

            <h2
              id="clutch-guarantee-heading"
              className="mt-3 text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0B132B]"
            >
              <span className="block lg:whitespace-nowrap">
                14-Day Risk-Free Trial with
              </span>
              <span className="mt-1 inline-flex items-baseline gap-2 flex-wrap">
                <span className="relative inline-block px-2 py-0.5 rounded-lg bg-[#FFF0E6] text-[#0B132B]">
                  Clutch
                  <svg
                    className="pointer-events-none absolute -bottom-1 left-0 w-full h-2"
                    viewBox="0 0 120 8"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 6C34 2 86 2 118 5"
                      stroke="#FF5A00"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="text-[#007958]">Guarantee</span>
              </span>
            </h2>

            <p className="mt-3 max-w-[440px] text-[13.5px] sm:text-[14px] leading-relaxed text-[#334155]">
              Start your engagement with Softree with complete peace of mind.
              Our work is backed by a{" "}
              <strong className="font-semibold text-[#0B132B]">
                14-day money-back guarantee through Clutch
              </strong>
              , so you can evaluate our work with zero risk.
            </p>

            <div className="mt-5 flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full sm:w-auto">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 sm:px-5 py-2.5 text-[13.5px] font-semibold text-white whitespace-nowrap shadow-[0_6px_18px_rgba(255,85,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e64c00] hover:shadow-[0_10px_24px_rgba(255,85,0,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] focus-visible:ring-offset-2 w-full sm:w-auto"
              >
                <span>Start Your 14-Day Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>

              <a
                href={CLUTCH_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-[13.5px] font-bold text-[#0B132B] whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 hover:border-[#94A3B8] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B] focus-visible:ring-offset-2 w-full sm:w-auto"
              >
                <span>View Our</span>
                <ClutchWordmark dark className="h-[16px]" />
                <span>Profile</span>
                <ArrowUpRight className="h-4 w-4 text-[#0B132B]/75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Column 2 — Clutch Guarantee Emerald-Teal Visual Card */}
          <div className="shrink-0 w-full max-w-[290px] lg:w-[270px] xl:w-[285px] flex justify-center">
            <div className="relative w-full rounded-[20px] bg-[radial-gradient(circle_at_50%_38%,#14B88A_0%,#006E5B_42%,#003A46_72%,#08153E_100%)] px-4 py-5 text-center text-white shadow-[0_14px_34px_rgba(0,64,58,0.24)] overflow-hidden">
              {/* Soft bright starburst glow behind shield */}
              <div
                className="pointer-events-none absolute left-1/2 top-[34%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A7F3D0]/35 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col items-center">
                <ClutchWordmark dark={false} className="h-[26px]" />

                {/* Shield + Gold Laurel Wreath */}
                <div className="mt-2 flex items-center justify-center gap-1">
                  <GoldLaurelBranch />
                  <div className="relative flex h-[74px] w-[66px] items-center justify-center">
                    <svg
                      viewBox="0 0 66 74"
                      className="h-full w-full drop-shadow-md"
                      aria-hidden="true"
                    >
                      <path
                        d="M33 3L60 13V34C60 51.5 48.2 64.6 33 70.5C17.8 64.6 6 51.5 6 34V13L33 3Z"
                        fill="#0A1931"
                        stroke="#E2E8F0"
                        strokeWidth="2.5"
                      />
                    </svg>
                    <span className="absolute text-[34px] font-extrabold leading-none text-[#7CF7C6] select-none">
                      $
                    </span>
                  </div>
                  <GoldLaurelBranch mirror />
                </div>

                {/* Ribbon Banner */}
                <div className="relative -mt-2 inline-flex items-center justify-center">
                  {/* Left Orange Ribbon Tail */}
                  <span
                    className="h-6 w-4 -mr-1.5 bg-[#FF8A00] [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,45%_50%)]"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 rounded-md bg-white px-4 py-1 text-[13px] font-extrabold tracking-tight text-[#0B132B] shadow-md">
                    Clutch Guarantee
                  </span>
                  {/* Right Orange Ribbon Tail */}
                  <span
                    className="h-6 w-4 -ml-1.5 bg-[#FF8A00] [clip-path:polygon(0_0,100%_0,55%_50%,100%_100%,0_100%)]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3.5 text-[19px] sm:text-[21px] font-extrabold leading-[1.18] tracking-tight text-white">
                  We stand behind
                  <br />
                  our work.
                </h3>

                <p className="mt-2 text-[12px] italic leading-relaxed text-white/90 max-w-[235px]">
                  Backed by a 14-day money-back guarantee through{" "}
                  <span className="font-bold not-italic text-white border-b-2 border-[#FF8A00] pb-[1px]">
                    Clutch.
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Column 3 — Three Assurance Points */}
          <div className="w-full lg:flex-[0.9] flex flex-col justify-center gap-4 lg:border-l lg:border-[#0B132B]/10 lg:pl-6">
            {/* 1. 14-Day Trial */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7FBF1] text-[#00875A]">
                <Calendar className="h-5 w-5 stroke-[2]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h4 className="text-[15px] font-bold leading-snug text-[#0B132B]">
                  14-Day Trial
                </h4>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#475569]">
                  Evaluate our work with zero risk.
                </p>
              </div>
            </div>

            {/* 2. Money-Back Guarantee */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7FBF1] text-[#00875A]">
                <ShieldCheck className="h-5 w-5 stroke-[2]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h4 className="text-[15px] font-bold leading-snug text-[#0B132B]">
                  Money-Back Guarantee
                </h4>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#475569]">
                  Full refund within 14 days, no questions asked.
                </p>
              </div>
            </div>

            {/* 3. Trusted by Clutch */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7FBF1] text-[#00875A]">
                <Users className="h-5 w-5 stroke-[2]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h4 className="text-[15px] font-bold leading-snug text-[#0B132B] flex items-center gap-1.5 flex-wrap">
                  <span>Trusted by</span>
                  <span className="inline-flex items-center rounded-md bg-[#FFF0E6] px-1.5 py-0.5">
                    <ClutchWordmark dark className="h-[14px]" />
                  </span>
                </h4>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#475569]">
                  An added layer of trust from the world&apos;s leading B2B platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
