"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { EASE_T, VIEWPORT } from "@/lib/motion";

const TECH_EXPERTISE = [
  "AI & Agentic AI Solutions",
  "Data & Analytics Engineering",
  "Microsoft & Power Platform",
  "Web & Mobile Application Development",
  "Automation & Quality Engineering",
  "Cloud & DevOps Services",
] as const;

const LAUREL_LEAVES = (() => {
  const p0: [number, number] = [110, 190];
  const p1: [number, number] = [67, 178];
  const p2: [number, number] = [37, 133];
  const ts = [0.09, 0.17, 0.25, 0.34, 0.43, 0.52, 0.61, 0.7, 0.79, 0.88];
  const out: string[] = [];

  const evalCurve = (t: number) => {
    const mt = 1 - t;
    const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0];
    const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1];
    const dx = 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { x, y, angle };
  };

  for (const t of ts) {
    const { x, y, angle } = evalCurve(t);
    const mx = 210 - x;
    const mAngle = 180 - angle;
    out.push(
      `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(angle + 28).toFixed(1)})`,
      `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(angle - 28).toFixed(1)})`,
      `translate(${mx.toFixed(1)} ${y.toFixed(1)}) rotate(${(mAngle - 28).toFixed(1)})`,
      `translate(${mx.toFixed(1)} ${y.toFixed(1)}) rotate(${(mAngle + 28).toFixed(1)})`,
    );
  }

  const tip = evalCurve(0.94);
  out.push(
    `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)}) rotate(${tip.angle.toFixed(1)})`,
    `translate(${(210 - tip.x).toFixed(1)} ${tip.y.toFixed(1)}) rotate(${(180 - tip.angle).toFixed(1)})`,
  );

  return out;
})();

const LAUREL_LEAF_D =
  "M 0 0 C 3 -2.5 7.5 -2.2 10.5 0 C 7.5 2.2 3 2.5 0 0 Z";

const GF_OUTER_HEX =
  "M 94.6 16.0 Q 105.0 10.0 115.4 16.0 L 176.6 51.1 Q 187.0 57.0 187.0 69.0 L 187.0 147.0 Q 187.0 159.0 176.6 164.9 L 115.4 200.0 Q 105.0 206.0 94.6 200.0 L 33.4 164.9 Q 23.0 159.0 23.0 147.0 L 23.0 69.0 Q 23.0 57.0 33.4 51.1 Z";
const GF_SILVER_HEX =
  "M 95.5 18.5 Q 105.0 13.0 114.5 18.5 L 174.5 53.1 Q 184.0 58.6 184.0 69.6 L 184.0 146.4 Q 184.0 157.4 174.5 162.9 L 114.5 197.5 Q 105.0 203.0 95.5 197.5 L 35.5 162.9 Q 26.0 157.4 26.0 146.4 L 26.0 69.6 Q 26.0 58.6 35.5 53.1 Z";
const GF_INNER_HEX =
  "M 96.4 22.0 Q 105.0 17.0 113.6 22.0 L 171.4 55.6 Q 180.0 60.7 180.0 70.7 L 180.0 145.3 Q 180.0 155.3 171.4 160.4 L 113.6 194.0 Q 105.0 199.0 96.4 194.0 L 38.6 160.4 Q 30.0 155.3 30.0 145.3 L 30.0 70.7 Q 30.0 60.7 38.6 55.6 Z";

const CLUTCH_OUTER_HEX =
  "M 94.5 20.8 Q 105.0 15.0 115.5 20.8 L 176.5 54.8 Q 187.0 60.6 187.0 72.6 L 187.0 147.4 Q 187.0 159.4 176.5 165.2 L 115.5 199.2 Q 105.0 205.0 94.5 199.2 L 33.5 165.2 Q 23.0 159.4 23.0 147.4 L 23.0 72.6 Q 23.0 60.6 33.5 54.8 Z";
const CLUTCH_INNER_STROKE_HEX =
  "M 97.1 28.4 Q 105.0 24.0 112.9 28.4 L 171.1 60.9 Q 179.0 65.3 179.0 74.3 L 179.0 145.7 Q 179.0 154.7 171.1 159.1 L 112.9 191.6 Q 105.0 196.0 97.1 191.6 L 38.9 159.1 Q 31.0 154.7 31.0 145.7 L 31.0 74.3 Q 31.0 65.3 38.9 60.9 Z";

function GoodFirmsProShieldBadge() {
  const uid = useId().replace(/:/g, "");
  const blueId = `gf-pro-blue-${uid}`;
  const goldId = `gf-pro-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 210 220"
      width={148}
      height={155}
      className="h-auto w-[132px] shrink-0 drop-shadow-[0_8px_18px_rgba(19,78,182,0.18)] sm:w-[146px] md:w-[108px] lg:w-[136px] xl:w-[148px]"
      role="img"
      aria-label="GoodFirms PRO Verified Business"
    >
      <defs>
        <linearGradient id={blueId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2775EE" />
          <stop offset="100%" stopColor="#114BB1" />
        </linearGradient>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F6B932" />
          <stop offset="50%" stopColor="#FFE177" />
          <stop offset="100%" stopColor="#F6B932" />
        </linearGradient>
      </defs>

      <path d={GF_OUTER_HEX} fill="#1E62D0" />
      <path d={GF_SILVER_HEX} fill="#CBD5E1" />
      <path d={GF_INNER_HEX} fill={`url(#${blueId})`} />

      <polygon points="4,104 28,100 28,128 4,132 13,118" fill="#F2B129" />
      <polygon points="206,104 182,100 182,128 206,132 197,118" fill="#F2B129" />
      <polygon points="18,129 28,127 28,136" fill="#B57B11" />
      <polygon points="192,129 182,127 182,136" fill="#B57B11" />

      <g transform="translate(93, 28) scale(0.95)">
        <path
          d="M3 24.5V9.5C3 5.2 6.2 2.5 10.5 2.5H24.2L22.5 8.2H9.8C8.9 8.2 8.2 8.9 8.2 9.8V24.5H3Z"
          fill="#FFFFFF"
        />
        <path
          d="M10.5 10.5H22.2C23.5 10.5 24 11.4 23.7 12.6L20.8 22.8C20.4 23.9 19.6 24.5 18.4 24.5H10.5V19.3H16.9L17.6 16.2H10.5V10.5Z"
          fill="#FFFFFF"
        />
      </g>

      <g transform="translate(42, 60) scale(0.6)">
        <path
          d="M3 24.5V9.5C3 5.2 6.2 2.5 10.5 2.5H24.2L22.5 8.2H9.8C8.9 8.2 8.2 8.9 8.2 9.8V24.5H3Z"
          fill="#FFFFFF"
        />
        <path
          d="M10.5 10.5H22.2C23.5 10.5 24 11.4 23.7 12.6L20.8 22.8C20.4 23.9 19.6 24.5 18.4 24.5H10.5V19.3H16.9L17.6 16.2H10.5V10.5Z"
          fill="#FFFFFF"
        />
      </g>
      <text
        x="118"
        y="75"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="var(--font-sans), Inter, Arial, sans-serif"
        fontSize="20"
        fontWeight="700"
        letterSpacing="-0.4"
      >
        GoodFirms
      </text>

      <path d="M 18 98 Q 105 84 192 98 L 192 130 Q 105 116 18 130 Z" fill={`url(#${goldId})`} />
      <polygon
        points="52,102 54.2,106.6 59.2,107.3 55.6,110.8 56.4,115.8 52,113.4 47.6,115.8 48.4,110.8 44.8,107.3 49.8,106.6"
        fill="#FFFFFF"
      />
      <text
        x="105"
        y="116"
        textAnchor="middle"
        fill="#172B3B"
        fontFamily="var(--font-sans), Inter, Arial, sans-serif"
        fontSize="22"
        fontWeight="900"
        letterSpacing="1.2"
      >
        PRO
      </text>
      <polygon
        points="158,102 160.2,106.6 165.2,107.3 161.6,110.8 162.4,115.8 158,113.4 153.6,115.8 154.4,110.8 150.8,107.3 155.8,106.6"
        fill="#FFFFFF"
      />

      <text
        x="105"
        y="146"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="var(--font-sans), Inter, Arial, sans-serif"
        fontSize="15"
        fontWeight="700"
      >
        Verified
      </text>
      <text
        x="105"
        y="164"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="var(--font-sans), Inter, Arial, sans-serif"
        fontSize="15"
        fontWeight="700"
      >
        Business
      </text>

      <path
        d="M 110 190 Q 67 178 37 133"
        fill="none"
        stroke="#E5A520"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M 100 190 Q 143 178 173 133"
        fill="none"
        stroke="#E5A520"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <g fill="#FBBF24">
        {LAUREL_LEAVES.map((transform, idx) => (
          <path key={idx} d={LAUREL_LEAF_D} transform={transform} />
        ))}
      </g>
    </svg>
  );
}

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

function ClutchVerifiedHexBadge() {
  return (
    <svg
      viewBox="0 0 210 220"
      width={146}
      height={153}
      className="h-auto w-[130px] shrink-0 drop-shadow-[0_8px_18px_rgba(15,23,42,0.14)] sm:w-[144px] md:w-[106px] lg:w-[134px] xl:w-[146px]"
      role="img"
      aria-label="Clutch Verified Badge"
    >
      <path d={CLUTCH_OUTER_HEX} fill="#142B3A" />
      <path d={CLUTCH_INNER_STROKE_HEX} fill="none" stroke="#FFFFFF" strokeWidth="3.2" />

      <g transform="translate(46, 52) scale(1.22)">
        <ClutchWordmarkPaths fill="#FFFFFF" />
      </g>

      <polygon points="4,104 28,104 28,132 4,132 13,118" fill="#EF3B2D" />
      <polygon points="206,104 182,104 182,132 206,132 197,118" fill="#EF3B2D" />
      <polygon points="18,132 28,128 28,137" fill="#9E2218" />
      <polygon points="192,132 182,128 182,137" fill="#9E2218" />
      <rect x="19" y="96" width="172" height="33" rx="3" fill="#FF3D2E" />
      <text
        x="105"
        y="119"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="var(--font-sans), Inter, Arial, sans-serif"
        fontSize="18.5"
        fontWeight="800"
        letterSpacing="3.2"
      >
        VERIFIED
      </text>

      <circle cx="105" cy="158" r="14.5" fill="#FFFFFF" />
      <path
        d="M98.5 158.5L103 163L112 153.5"
        fill="none"
        stroke="#142B3A"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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
}: {
  bgClassName?: string;
} = {}) {
  return (
    <section
      aria-labelledby="trust-recognition-heading"
      className={`relative overflow-hidden ${bgClassName} py-14 sm:py-16 lg:py-20`}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* ================= 1. TOP HEADER & VERIFIED PARTNER ================= */}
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
            A Verified <span className="text-[#FF5812]">Technology Partner</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-[16.5px]">
            Independently verified and recognised for delivering software engineering, Microsoft
            solutions, AI, data and quality engineering services.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT.default}
          transition={{ duration: 0.6, delay: 0.06, ease: EASE_T.silk }}
          className="mt-9 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:mt-11 lg:gap-6 xl:grid-cols-[1.08fr_1.05fr_0.97fr] xl:items-center"
        >
          {/* Card 1: GoodFirms PRO */}
          <div className="flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-blue-200/85 bg-gradient-to-br from-white via-blue-50/40 to-blue-100/55 p-5 shadow-[0_8px_28px_rgba(24,82,255,0.05)] sm:flex-row sm:gap-5 md:gap-3.5 md:p-4 lg:gap-5 lg:p-5 xl:p-6">
            <GoodFirmsProShieldBadge />

            <span
              className="my-2 hidden w-px self-stretch bg-blue-200/80 sm:block"
              aria-hidden="true"
            />

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <h3 className="text-[17px] font-extrabold leading-tight tracking-tight text-slate-950 md:text-[16.5px] lg:text-[18.5px]">
                GoodFirms
                <br />
                PRO
              </h3>
              <span className="mt-2 inline-block rounded-md bg-blue-100/90 px-2.5 py-1 text-[12px] font-semibold text-blue-700 lg:px-3 lg:text-[12.5px]">
                Verified Business
              </span>
              <p className="mt-2.5 text-[13px] leading-snug text-slate-600 lg:text-[14px]">
                Business credentials verified by GoodFirms.
              </p>
            </div>
          </div>

          {/* Card 2: Clutch Verified */}
          <div className="flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-rose-200/85 bg-gradient-to-br from-white via-rose-50/40 to-rose-100/55 p-5 shadow-[0_8px_28px_rgba(255,88,18,0.05)] sm:flex-row sm:gap-5 md:gap-3.5 md:p-4 lg:gap-5 lg:p-5 xl:p-6">
            <ClutchVerifiedHexBadge />

            <span
              className="my-2 hidden w-px self-stretch bg-rose-200/80 sm:block"
              aria-hidden="true"
            />

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <h3 className="text-[17px] font-extrabold leading-tight tracking-tight text-slate-950 md:text-[16.5px] lg:text-[18.5px]">
                Clutch
                <br />
                Verified
              </h3>
              <span className="mt-2 inline-block rounded-md bg-emerald-100/85 px-2.5 py-1 text-[12px] font-semibold text-emerald-700 lg:px-3 lg:text-[12.5px]">
                Verified Company
              </span>
              <p className="mt-2.5 text-[13px] leading-snug text-slate-600 lg:text-[14px]">
                Company verification by Clutch.
              </p>
            </div>
          </div>

          {/* Column 3: Our Technology Expertise */}
          <div className="pt-2 md:col-span-2 md:pt-3 xl:col-span-1 xl:border-l xl:border-slate-200/85 xl:pl-6 xl:pt-0">
            <h3 className="text-[18px] font-bold tracking-tight text-slate-950 md:text-center xl:text-left sm:text-[20px]">
              Our Technology Expertise
            </h3>

            <ul className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-1">
              {TECH_EXPERTISE.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5812] text-white"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span className="text-[14px] font-medium text-slate-700 sm:text-[14.5px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* ================= 2. TRUSTED BY OUR CLIENTS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT.default}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_T.silk }}
          className="mt-14 lg:mt-16"
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center gap-3 sm:gap-4">
              <span className="h-[1.5px] w-10 bg-gradient-to-r from-transparent to-[#FF5812] sm:w-16" />
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[1.75rem]">
                Trusted by Our Clients
              </h3>
              <span className="h-[1.5px] w-10 bg-gradient-to-l from-transparent to-[#FF5812] sm:w-16" />
            </div>
            <p className="mt-1.5 text-[14.5px] text-slate-600 sm:text-[15.5px]">
              Independent reviews. Real client experiences.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {/* Clutch 5.0 / 5.0 */}
            <div
              className="flex flex-col items-center gap-4 overflow-hidden rounded-2xl border p-5 shadow-[0_8px_24px_rgba(255,88,18,0.06)] sm:flex-row sm:gap-6 md:gap-4 md:p-5 lg:gap-6 lg:px-7 lg:py-6 xl:gap-7 xl:px-8 xl:py-7"
              style={{
                borderColor: "rgb(246, 181, 152)",
                background:
                  "linear-gradient(135deg, rgb(255, 245, 242) 0%, rgb(255, 255, 255) 48%, rgb(254, 238, 238) 100%)",
              }}
            >
              <div className="flex w-full shrink-0 items-center justify-center sm:w-[136px] md:w-[106px] lg:w-[148px] xl:w-[170px]">
                <svg
                  viewBox="3 9 96 22"
                  className="h-9 w-auto md:h-7 lg:h-10 xl:h-11"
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
                  <span className="text-2xl font-extrabold tracking-tight text-slate-950 lg:text-3xl xl:text-[2rem]">
                    5.0
                  </span>
                  <span className="text-sm font-bold text-slate-700 lg:text-base xl:text-lg">/ 5.0</span>
                </div>
                <ReviewStarRow filledCount={5} />
                <p className="mt-2.5 text-[12.5px] font-medium leading-snug text-slate-700 lg:text-[13.5px] xl:text-[14px]">
                  Rated by Softree clients on Clutch.
                </p>
              </div>
            </div>

            {/* GoodFirms 4.8 / 5.0 */}
            <div className="flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-blue-200/85 bg-gradient-to-br from-white via-blue-50/35 to-blue-100/55 p-5 shadow-[0_8px_24px_rgba(24,82,255,0.05)] sm:flex-row sm:gap-6 md:gap-4 md:p-5 lg:gap-6 lg:px-7 lg:py-6 xl:gap-7 xl:px-8 xl:py-7">
              <div className="flex w-full shrink-0 flex-col items-center justify-center sm:w-[136px] md:w-[106px] lg:w-[148px] xl:w-[170px]">
                <svg
                  viewBox="2 2 23 23"
                  className="h-9 w-9 md:h-8 md:w-8 lg:h-10 lg:w-10 xl:h-11 xl:w-11"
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
                  className="mt-1 inline-flex items-start text-[18px] font-bold tracking-tight md:text-[16px] lg:text-[21px] xl:text-[23px]"
                  style={{ color: "rgb(43, 116, 255)" }}
                >
                  GoodFirms
                  <sup className="ml-0.5 mt-1 text-[8px] font-bold leading-none lg:text-[9px]">®</sup>
                </span>
              </div>

              <span
                className="hidden w-px self-stretch bg-slate-300/75 sm:block"
                aria-hidden="true"
              />

              <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-left">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold tracking-tight text-slate-950 lg:text-3xl xl:text-[2rem]">
                    4.8
                  </span>
                  <span className="text-sm font-bold text-slate-700 lg:text-base xl:text-lg">/ 5.0</span>
                </div>
                <ReviewStarRow filledCount={4} />
                <p className="mt-2.5 text-[12.5px] font-medium leading-snug text-slate-700 lg:text-[13.5px] xl:text-[14px]">
                  Rated by Softree clients on GoodFirms.
                </p>
              </div>
            </div>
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
