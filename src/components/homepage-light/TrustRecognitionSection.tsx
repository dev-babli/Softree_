"use client";

import React, { useId } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { EASE_T, VIEWPORT } from "@/lib/motion";

const TECH_EXPERTISE: ReadonlyArray<{
  id: string;
  title: string;
  href: string;
}> = [
  {
    id: "agentic-ai",
    title: "AI & Agentic AI Solutions",
    href: "/services/ai-development-services",
  },
  {
    id: "data-analytics",
    title: "Data & Analytics Engineering",
    href: "/services/microsoft-fabric-development-services",
  },
  {
    id: "microsoft-power-platform",
    title: "Microsoft & Power Platform",
    href: "/services/offshore-power-platform-development",
  },
  {
    id: "web-mobile",
    title: "Web & Mobile Application Development",
    href: "/services/offshore-web-app-development",
  },
  {
    id: "automation-qa",
    title: "Automation & Quality Engineering",
    href: "/quality-engineering/automation-testing-services",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps Services",
    href: "/services/microsoft-foundry-development",
  },
];

function ClutchWordmarkPaths({
  fill = "#FFFFFF",
  showRegistered = false,
}: {
  fill?: string;
  showRegistered?: boolean;
}) {
  return (
    <g>
      <path
        d="M21.2 12.6C19.6 10.9 17.5 10 14.8 10C9.4 10 5.5 14 5.5 19.8C5.5 25.6 9.4 29.6 14.8 29.6C17.6 29.6 19.7 28.6 21.3 26.8L18.7 24.4C17.6 25.5 16.4 26.1 14.9 26.1C11.4 26.1 9.3 23.5 9.3 19.8C9.3 16.1 11.4 13.5 14.9 13.5C16.3 13.5 17.6 14.1 18.6 15.1L21.2 12.6Z"
        fill={fill}
      />
      <rect x="25.2" y="10.2" width="3.5" height="19.1" rx="0.5" fill={fill} />
      <path
        d="M33.2 15.2H36.7V22.9C36.7 25 37.9 26.3 39.7 26.3C41.7 26.3 43 24.9 43 22.6V15.2H46.5V29.3H43.1V27.6C42.1 28.9 40.5 29.6 38.6 29.6C35.2 29.6 33.2 27.3 33.2 23.4V15.2Z"
        fill={fill}
      />
      <path
        d="M51.3 11.3H54.8V15.2H58.2V18.3H54.8V24C54.8 25.6 55.5 26.2 57 26.2C57.5 26.2 58 26.1 58.4 26V29.1C57.7 29.4 56.8 29.6 55.9 29.6C52.6 29.6 51.3 27.8 51.3 24.4V18.3H49.1V15.2H51.3V11.3Z"
        fill={fill}
      />
      <path
        d="M73.5 17.2C72.2 15.7 70.3 14.9 68 14.9C63.6 14.9 60.4 18 60.4 22.3C60.4 26.6 63.6 29.6 68 29.6C70.3 29.6 72.3 28.8 73.6 27.2L71.2 25.1C70.4 26 69.3 26.4 68.1 26.4C65.6 26.4 63.9 24.7 63.9 22.3C63.9 19.9 65.6 18.1 68.1 18.1C69.3 18.1 70.3 18.6 71.1 19.4L73.5 17.2Z"
        fill={fill}
      />
      <circle cx="68.3" cy="22.3" r="2.35" fill="#FF3D2E" />
      <path
        d="M76.8 10.2H80.3V17.1C81.3 15.7 82.9 14.9 84.9 14.9C88.3 14.9 90.4 17.2 90.4 21.1V29.3H86.9V21.7C86.9 19.5 85.7 18.2 83.8 18.2C81.8 18.2 80.3 19.6 80.3 22V29.3H76.8V10.2Z"
        fill={fill}
      />
      {showRegistered ? (
        <g>
          <circle cx="94.8" cy="14.2" r="2.1" fill="none" stroke={fill} strokeWidth="0.6" />
          <text
            x="94.8"
            y="15.1"
            textAnchor="middle"
            fill={fill}
            fontFamily="sans-serif"
            fontSize="2.6"
            fontWeight="700"
          >
            R
          </text>
        </g>
      ) : null}
    </g>
  );
}

function ReviewStarRow({ filledCount }: { filledCount: 4 | 5 }) {
  const starPath =
    "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z";

  return (
    <div className="mt-2 inline-flex items-center gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => {
        const isFilled = i < filledCount;
        return (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className="h-4 w-4 lg:h-5 lg:w-5"
            fill={isFilled ? "#F59E0B" : "none"}
            stroke="#F59E0B"
            strokeWidth={isFilled ? 0 : 1.5}
          >
            <path d={starPath} />
          </svg>
        );
      })}
    </div>
  );
}

function IsoGlobeMark() {
  const uid = useId().replace(/:/g, "");
  const clipTop = `iso-top-${uid}`;
  const clipBottom = `iso-bottom-${uid}`;
  const clipGlobe = `iso-globe-${uid}`;

  return (
    <svg
      viewBox="0 0 144 120"
      className="h-16 w-20 shrink-0 md:h-14 md:w-16 lg:h-[78px] lg:w-[94px]"
      role="img"
      aria-label="ISO Certified"
    >
      <defs>
        <clipPath id={clipTop}>
          <rect x="10" y="4" width="124" height="35" />
        </clipPath>
        <clipPath id={clipBottom}>
          <rect x="10" y="81" width="124" height="35" />
        </clipPath>
        <clipPath id={clipGlobe}>
          <circle cx="72" cy="60" r="48" />
        </clipPath>
      </defs>
      <g stroke="#1053B8" strokeWidth="2.1" fill="none">
        <g clipPath={`url(#${clipTop})`}>
          <circle cx="72" cy="60" r="48" />
          <g clipPath={`url(#${clipGlobe})`}>
            <ellipse cx="72" cy="60" rx="34" ry="48" />
            <ellipse cx="72" cy="60" rx="17" ry="48" />
            <line x1="72" y1="12" x2="72" y2="39" />
            <path d="M 24 35 Q 72 43 120 35" />
            <path d="M 32 23 Q 72 31 112 23" />
          </g>
        </g>
        <g clipPath={`url(#${clipBottom})`}>
          <circle cx="72" cy="60" r="48" />
          <g clipPath={`url(#${clipGlobe})`}>
            <ellipse cx="72" cy="60" rx="34" ry="48" />
            <ellipse cx="72" cy="60" rx="17" ry="48" />
            <line x1="72" y1="81" x2="72" y2="108" />
            <path d="M 24 85 Q 72 77 120 85" />
            <path d="M 32 97 Q 72 89 112 97" />
          </g>
        </g>
      </g>
      {/* Heavy slab-serif ISO extending beyond globe edge */}
      <path d="M8 43H37V50H29V70H37V77H8V70H16V50H8V43Z" fill="#0B50B5" />
      <path
        d="M77 52.5C74.5 49.5 68.5 48 63 48C57.5 48 54.5 49.6 54.5 52C54.5 54.8 58 55.6 65.5 56.5C75.5 57.8 81 60.5 81 67.3C81 74 74.5 78 62.5 78C54.5 78 47.5 75.8 43 72.5L47.5 65.2C51.5 68.2 57 70.2 62.8 70.2C67.5 70.2 70 68.8 70 66.5C70 64.2 67 63.3 59 62.2C48.5 60.8 43.5 58 43.5 51.5C43.5 45.2 50 42 62 42C69.5 42 76 43.5 80.5 46L77 52.5Z"
        fill="#0B50B5"
      />
      <path
        fillRule="evenodd"
        d="M111 42C126 42 136 49.5 136 60C136 70.5 126 78 111 78C96 78 86 70.5 86 60C86 49.5 96 42 111 42ZM111 49.8C103 49.8 98.5 54 98.5 60C98.5 66 103 70.2 111 70.2C119 70.2 123.5 66 123.5 60C123.5 54 119 49.8 111 49.8Z"
        fill="#0B50B5"
      />
    </svg>
  );
}

function IsoShieldIcon() {
  return (
    <svg
      viewBox="0 0 48 52"
      className="h-11 w-11 shrink-0 md:h-10 md:w-10 lg:h-[52px] lg:w-[52px]"
      role="img"
      aria-hidden="true"
    >
      <path
        d="M24 3L43 10.5V24.5C43 36.2 34.8 45.8 24 49.2C13.2 45.8 5 36.2 5 24.5V10.5L24 3Z"
        fill="#ECFDF5"
        stroke="#0E9F53"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 25.5L21.5 31L32.5 19.5"
        fill="none"
        stroke="#0E9F53"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ISO_ROSETTE_D =
  "M 28.0 8.5 Q 35.0 3.6 37.7 11.7 Q 46.2 11.8 43.7 19.9 Q 50.5 25.0 43.7 30.1 Q 46.2 38.2 37.7 38.3 Q 35.0 46.4 28.0 41.5 Q 21.0 46.4 18.3 38.3 Q 9.8 38.2 12.3 30.1 Q 5.5 25.0 12.3 19.9 Q 9.8 11.8 18.3 11.7 Q 21.0 3.6 28.0 8.5 Z";

function IsoSealRibbonIcon() {
  return (
    <svg
      viewBox="0 0 56 62"
      className="h-12 w-12 shrink-0 md:h-11 md:w-11 lg:h-[58px] lg:w-[58px]"
      role="img"
      aria-hidden="true"
    >
      <path d="M17 38L9 56L19.5 51L26 57.5L28 40" fill="#0E9F53" />
      <path d="M39 38L47 56L36.5 51L30 57.5L28 40" fill="#0E9F53" />
      <path
        d={ISO_ROSETTE_D}
        fill="#ECFDF5"
        stroke="#0E9F53"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M20 25.5L25.5 31L36.5 19.5"
        fill="none"
        stroke="#0E9F53"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TrustRecognitionSection({
  bgClassName = "bg-[#F8F9FC]",
  className = "",
  containerClassName = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-10",
}: {
  bgClassName?: string;
  className?: string;
  containerClassName?: string;
} = {}) {
  return (
    <section
      aria-labelledby="trust-recognition-heading"
      className={`relative overflow-hidden ${bgClassName} py-14 sm:py-16 lg:py-20 ${className}`}
    >
      <div className={`relative z-10 ${containerClassName}`}>
        {/* ================= TOP HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT.default}
          transition={{ duration: 0.55, ease: EASE_T.silk }}
          className="text-center"
        >
          <div className="mb-3 inline-flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-[1.5px] w-10 bg-gradient-to-r from-transparent to-[#FF5812] sm:w-16" />
            <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-slate-900 sm:text-[13px]">
              Trust &amp; Recognition
            </span>
            <span className="h-[1.5px] w-10 bg-gradient-to-l from-transparent to-[#FF5812] sm:w-16" />
          </div>

          <h2
            id="trust-recognition-heading"
            className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem]"
          >
            Trusted Engineering <span className="text-[#FF5812]">&amp; Verified Quality</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-[16px]">
            Independent client reviews and full-stack engineering capabilities backed by
            ISO-certified quality and information security standards.
          </p>
        </motion.div>

        {/* ================= 1. FIRST ROW: CLUTCH + GOODFIRMS + TECHNOLOGY EXPERTISE (COMPACT 3-COLUMN ROW) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT.default}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_T.silk }}
          className="mt-9 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:mt-11 lg:grid-cols-[1.05fr_1.05fr_0.95fr] lg:items-center lg:gap-6"
        >
          {/* COLUMN 1: CLUTCH 5.0 / 5.0 */}
          <div
            className="flex flex-col items-center gap-4 overflow-hidden rounded-2xl border p-5 shadow-[0_8px_24px_rgba(255,88,18,0.06)] sm:flex-row sm:gap-5 md:p-5 lg:gap-4 lg:p-5 xl:gap-6 xl:px-6 xl:py-6"
            style={{
              borderColor: "rgb(246, 181, 152)",
              background:
                "linear-gradient(135deg, rgb(255, 245, 242) 0%, rgb(255, 255, 255) 48%, rgb(254, 238, 238) 100%)",
            }}
          >
            <div className="flex w-full shrink-0 items-center justify-center sm:w-[116px] lg:w-[106px] xl:w-[132px]">
              <svg
                viewBox="3 9 96 22"
                className="h-8 w-auto xl:h-9"
                role="img"
                aria-label="Clutch"
              >
                <ClutchWordmarkPaths fill="#17313B" showRegistered />
              </svg>
            </div>

            <span
              className="hidden w-px self-stretch bg-slate-300/75 sm:block"
              aria-hidden="true"
            />

            <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-left">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold tracking-tight text-slate-950 xl:text-[1.85rem]">
                  5.0
                </span>
                <span className="text-sm font-bold text-slate-700 xl:text-base">/ 5.0</span>
              </div>
              <ReviewStarRow filledCount={5} />
              <p className="mt-2 text-[12.5px] font-medium leading-snug text-slate-700 xl:text-[13px]">
                Rated by Softree clients on Clutch.
              </p>
            </div>
          </div>

          {/* COLUMN 2: GOODFIRMS 4.8 / 5.0 */}
          <div className="flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-blue-200/85 bg-gradient-to-br from-white via-blue-50/35 to-blue-100/55 p-5 shadow-[0_8px_24px_rgba(24,82,255,0.05)] sm:flex-row sm:gap-5 md:p-5 lg:gap-4 lg:p-5 xl:gap-6 xl:px-6 xl:py-6">
            <div className="flex w-full shrink-0 flex-col items-center justify-center sm:w-[116px] lg:w-[106px] xl:w-[132px]">
              <svg
                viewBox="2 2 23 23"
                className="h-8 w-8 xl:h-9 xl:w-9"
                role="img"
                aria-hidden="true"
              >
                <path
                  d="M3 24.5V9.5C3 5.2 6.2 2.5 10.5 2.5H24.2L22.5 8.2H9.8C8.9 8.2 8.2 8.9 8.2 9.8V24.5H3Z"
                  fill="#2B74FF"
                />
                <path
                  d="M10.5 10.5H22.2C23.5 10.5 24 11.4 23.7 12.6L20.8 22.8C20.4 23.9 19.6 24.5 18.4 24.5H10.5V19.3H16.9L17.6 16.2H10.5V10.5Z"
                  fill="#2B74FF"
                />
              </svg>
              <span
                className="mt-1 inline-flex items-start text-[16px] font-bold tracking-tight xl:text-[19px]"
                style={{ color: "rgb(43, 116, 255)" }}
              >
                GoodFirms
                <sup className="ml-0.5 mt-1 text-[8px] font-bold leading-none">®</sup>
              </span>
            </div>

            <span
              className="hidden w-px self-stretch bg-slate-300/75 sm:block"
              aria-hidden="true"
            />

            <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-left">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold tracking-tight text-slate-950 xl:text-[1.85rem]">
                  4.8
                </span>
                <span className="text-sm font-bold text-slate-700 xl:text-base">/ 5.0</span>
              </div>
              <ReviewStarRow filledCount={4} />
              <p className="mt-2 text-[12.5px] font-medium leading-snug text-slate-700 xl:text-[13px]">
                Rated by Softree clients on GoodFirms.
              </p>
            </div>
          </div>

          {/* COLUMN 3: OUR TECHNOLOGY EXPERTISE (COMPACT VERTICAL CHECKLIST WITH LINKS) */}
          <div className="pt-2 md:col-span-2 md:pt-2 lg:col-span-1 lg:border-l lg:border-slate-200/85 lg:pl-6 lg:pt-0">
            <h3 className="text-[18px] font-bold tracking-tight text-slate-950 md:text-center lg:text-left sm:text-[19px]">
              Our Technology Expertise
            </h3>

            <ul className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {TECH_EXPERTISE.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2.5 rounded-md transition-colors hover:text-[#FF5812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]"
                  >
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5812] text-white transition-transform duration-200 group-hover:scale-105"
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className="text-[14px] font-medium text-slate-700 transition-colors group-hover:text-[#FF5812] sm:text-[14.5px]">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* ================= 3. ISO CERTIFIED QUALITY & INFORMATION SECURITY ================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT.default}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_T.silk }}
          className="mt-14 lg:mt-16"
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center gap-3 sm:gap-4">
              <span className="hidden h-[1.5px] w-10 shrink-0 bg-gradient-to-r from-transparent to-[#FF5812] sm:block sm:w-16" />
              <h3 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-[1.7rem]">
                ISO Certified Quality &amp; Information Security
              </h3>
              <span className="hidden h-[1.5px] w-10 shrink-0 bg-gradient-to-l from-transparent to-[#FF5812] sm:block sm:w-16" />
            </div>
            <p className="mt-1.5 text-[14.5px] text-slate-600 sm:text-[15.5px]">
              Our commitment to structured quality management and information security.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {/* ISO/IEC 27001:2022 */}
            <div className="flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-emerald-200/90 bg-gradient-to-br from-white via-emerald-50/40 to-emerald-100/60 p-5 shadow-[0_8px_24px_rgba(16,185,129,0.06)] sm:flex-row sm:gap-5 md:gap-3.5 md:p-4 lg:gap-6 lg:px-7 lg:py-6">
              <IsoGlobeMark />

              <span
                className="hidden w-px self-stretch bg-slate-300/75 sm:block"
                aria-hidden="true"
              />

              <div className="flex min-w-0 flex-1 flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left md:gap-2.5 lg:gap-4">
                <div className="min-w-0">
                  <h4 className="text-[17px] font-extrabold tracking-tight text-slate-950 md:text-[15.5px] lg:text-[19px] xl:text-[20px]">
                    ISO/IEC 27001:2022
                  </h4>
                  <p className="mt-1 text-[13px] leading-snug text-slate-700 md:text-[12px] lg:text-[14px]">
                    Information Security Management System
                  </p>
                </div>
                <IsoShieldIcon />
              </div>
            </div>

            {/* ISO 9001:2015 */}
            <div className="flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-emerald-200/90 bg-gradient-to-br from-white via-emerald-50/40 to-emerald-100/60 p-5 shadow-[0_8px_24px_rgba(16,185,129,0.06)] sm:flex-row sm:gap-5 md:gap-3.5 md:p-4 lg:gap-6 lg:px-7 lg:py-6">
              <IsoGlobeMark />

              <span
                className="hidden w-px self-stretch bg-slate-300/75 sm:block"
                aria-hidden="true"
              />

              <div className="flex min-w-0 flex-1 flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left md:gap-2.5 lg:gap-4">
                <div className="min-w-0">
                  <h4 className="text-[17px] font-extrabold tracking-tight text-slate-950 md:text-[15.5px] lg:text-[19px] xl:text-[20px]">
                    ISO 9001:2015
                  </h4>
                  <p className="mt-1 text-[13px] leading-snug text-slate-700 md:text-[12px] lg:text-[14px]">
                    Quality Management System
                  </p>
                </div>
                <IsoSealRibbonIcon />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
