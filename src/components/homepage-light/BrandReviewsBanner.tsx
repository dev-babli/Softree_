"use client";

import React, { useId } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/softree-technology-pvt-ltd/",
    icon: (
      <span className="text-[14px] font-bold leading-none tracking-tight font-sans">
        in
      </span>
    ),
  },

];

function LaurelHalf({ gradId }: { gradId: string }) {
  // Elliptical arc from bottom-left (theta = 104deg) clockwise through 180deg up to top-left (theta = 236deg)
  const cx = 105;
  const cy = 91;
  const rx = 74;
  const ry = 72;
  const steps = 11;
  const tStart = (103 * Math.PI) / 180;
  const tEnd = (237 * Math.PI) / 180;

  // Classic pointed olive/laurel leaf rooted cleanly at (0, 0) growing along +X
  const leafPath = "M0,0 C4.8,-3.5 11.8,-3.1 17.8,0 C11.8,3.1 4.8,3.5 0,0 Z";

  const stemPoints: string[] = [];
  const leafNodes: Array<{
    x: number;
    y: number;
    outerRot: number;
    innerRot: number;
    scale: number;
    isTip: boolean;
    tanDeg: number;
  }> = [];

  for (let i = 0; i < steps; i++) {
    const p = i / (steps - 1);
    const theta = tStart + p * (tEnd - tStart);
    const x = cx + rx * Math.cos(theta);
    const y = cy + ry * Math.sin(theta);

    // Derivative vector pointing along increasing theta (bottom -> top)
    const dx = -rx * Math.sin(theta);
    const dy = ry * Math.cos(theta);
    const tanDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

    stemPoints.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);

    // Smooth bell taper from bottom tip to middle and top tip
    const taper = Math.sin(p * Math.PI);
    const scale = 0.62 + 0.42 * taper;

    leafNodes.push({
      x,
      y,
      outerRot: tanDeg - 27,
      innerRot: tanDeg + 27,
      scale,
      isTip: i === steps - 1,
      tanDeg,
    });
  }

  // Extend subtle curved stem base slightly downward toward bottom center
  const firstTheta = tStart - 0.14;
  const stemTailX = cx + rx * Math.cos(firstTheta);
  const stemTailY = cy + ry * Math.sin(firstTheta);

  return (
    <g>
      {/* Curved branch stem connecting every leaf base cleanly */}
      <path
        d={`M${stemTailX.toFixed(1)},${stemTailY.toFixed(1)} ${stemPoints.join(" ")}`}
        fill="none"
        stroke="#9CA3AF"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />

      {leafNodes.map((n, idx) =>
        n.isTip ? (
          <g
            key={idx}
            transform={`translate(${n.x.toFixed(1)}, ${n.y.toFixed(1)}) rotate(${(n.tanDeg + 2).toFixed(1)}) scale(${(n.scale * 1.1).toFixed(2)})`}
          >
            <path d={leafPath} fill={`url(#${gradId})`} />
          </g>
        ) : (
          <g key={idx}>
            <g
              transform={`translate(${n.x.toFixed(1)}, ${n.y.toFixed(1)}) rotate(${n.outerRot.toFixed(1)}) scale(${n.scale.toFixed(2)})`}
            >
              <path d={leafPath} fill={`url(#${gradId})`} />
            </g>
            <g
              transform={`translate(${n.x.toFixed(1)}, ${n.y.toFixed(1)}) rotate(${n.innerRot.toFixed(1)}) scale(${(n.scale * 0.92).toFixed(2)})`}
            >
              <path d={leafPath} fill={`url(#${gradId})`} fillOpacity="0.95" />
            </g>
          </g>
        )
      )}
    </g>
  );
}

function LaurelWreathSvg() {
  const id = useId().replace(/:/g, "");
  const gradId = `laurelSilver-${id}`;

  return (
    <svg
      viewBox="0 0 210 176"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E5E7EB" />
          <stop offset="55%" stopColor="#BAC2CC" />
          <stop offset="100%" stopColor="#8B95A5" />
        </linearGradient>
      </defs>

      {/* Left curved branch */}
      <LaurelHalf gradId={gradId} />

      {/* Exact mirrored right curved branch around x = 105 */}
      <g transform="translate(210, 0) scale(-1, 1)">
        <LaurelHalf gradId={gradId} />
      </g>
    </svg>
  );
}

function FiveStars({ color, rating }: { color: string; rating: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className="mt-2 flex items-center justify-center gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => {
        const fillRatio = Math.max(0, Math.min(1, rating - i));
        const pct = Math.round(fillRatio * 100);
        const clipId = `starClip-${id}-${i}`;

        return (
          <svg key={i} viewBox="0 0 20 20" className="h-[13px] w-[13px] sm:h-[14px] sm:w-[14px]">
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width={`${(20 * pct) / 100}`} height="20" />
              </clipPath>
            </defs>
            {/* Unfilled neutral light gray base */}
            <polygon
              points="10,1.5 12.6,7 18.6,7.8 14.2,12 15.3,18 10,15.1 4.7,18 5.8,12 1.4,7.8 7.4,7"
              fill="#D1D5DB"
            />
            {/* Colored portion clipped to exact rating fraction */}
            {pct > 0 && (
              <polygon
                points="10,1.5 12.6,7 18.6,7.8 14.2,12 15.3,18 10,15.1 4.7,18 5.8,12 1.4,7.8 7.4,7"
                fill={color}
                clipPath={`url(#${clipId})`}
              />
            )}
          </svg>
        );
      })}
    </div>
  );
}

function RatingLaurel({
  score,
  ratingNum,
  label,
  starColor,
  brandNode,
}: {
  score: string;
  ratingNum: number;
  label: string;
  starColor: string;
  brandNode: React.ReactNode;
}) {
  return (
    <div
      className="group relative flex aspect-[210/176] w-full max-w-[185px] xl:max-w-[208px] flex-col items-center justify-center text-center transition-transform duration-300 hover:-translate-y-1"
      aria-label={`${label} rating ${score} out of 5`}
    >
      <LaurelWreathSvg />
      <div className="relative z-10 flex flex-col items-center justify-center px-6 pt-1">
        <div className="flex items-baseline justify-center">
          <span className="text-[26px] sm:text-[28px] font-medium leading-none tracking-tight text-white">
            {score}
          </span>
          <span className="ml-0.5 text-[11px] font-normal text-white/75">/5</span>
        </div>
        <div className="mt-1.5 flex items-center justify-center">{brandNode}</div>
        <FiveStars color={starColor} rating={ratingNum} />
      </div>
    </div>
  );
}

export function BrandReviewsBanner() {
  const waveId = useId().replace(/:/g, "");

  return (
    <section
      aria-label="Softree Technology reviews and social channels"
      className="relative w-full overflow-hidden bg-[#060B13] border-y border-white/10"
    >
      {/* Top-Left Smooth Layered Orange Ribbon Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 380 180"
        className="pointer-events-none absolute top-0 left-0 w-[190px] sm:w-[250px] md:w-[300px]"
      >
        <defs>
          <linearGradient id={`darkWaveTopA-${waveId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF6B2C" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#C2410C" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#060B13" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`darkWaveTopB-${waveId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#7C2D12" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#060B13" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L260,0 C190,46 115,58 0,130 Z"
          fill={`url(#darkWaveTopB-${waveId})`}
        />
        <path
          d="M0,0 L215,0 C145,42 75,38 0,104 Z"
          fill={`url(#darkWaveTopA-${waveId})`}
        />
      </svg>

      {/* Bottom-Right Smooth Layered Orange Ribbon Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 180"
        className="pointer-events-none absolute bottom-0 right-0 w-[210px] sm:w-[280px] md:w-[350px]"
      >
        <defs>
          <linearGradient id={`darkWaveBotA-${waveId}`} x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FF6B2C" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#C2410C" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#060B13" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`darkWaveBotB-${waveId}`} x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#7C2D12" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#060B13" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M420,180 L90,180 C185,135 280,122 420,40 Z"
          fill={`url(#darkWaveBotB-${waveId})`}
        />
        <path
          d="M420,180 L150,180 C240,140 325,135 420,66 Z"
          fill={`url(#darkWaveBotA-${waveId})`}
        />
      </svg>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.55, ease: EASE }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-12 py-8 sm:py-10"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-8 xl:gap-10">
          {/* Left: Logo + Tagline + Social Circles */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
            <Image
              src="/logo/Softree-Technology-Final-Logo-Dark-BG.webp"
              alt="Softree Technology"
              width={210}
              height={50}
              className="h-10 sm:h-11 w-auto object-contain"
            />

            <p className="mt-3.5 text-[15px] sm:text-[17px] leading-snug font-medium text-white/95">
              Empowering Businesses with
              <span className="block font-bold text-[#FF5812]">
                Microsoft &amp; AI-Powered Solutions
              </span>
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/30 bg-white/[0.02] text-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF5812] hover:bg-[#FF5812] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Subtle Vertical Divider */}
          <div className="hidden lg:block h-28 w-px bg-white/10 shrink-0" aria-hidden="true" />

          {/* Right: 4 Laurel Rating Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center justify-items-center gap-3 sm:gap-4 lg:gap-2 xl:gap-5 flex-1 w-full">
            {/* Glassdoor */}
            <RatingLaurel
              score="4.8"
              ratingNum={4.8}
              label="Glassdoor"
              starColor="#0CAA41"
              brandNode={
                <span className="text-[17px] sm:text-[18px] font-bold tracking-tight text-[#0CAA41]">
                  Glassdoor<sup className="text-[8px] font-semibold">®</sup>
                </span>
              }
            />

            {/* Google */}
            <RatingLaurel
              score="4.6"
              ratingNum={4.6}
              label="Google"
              starColor="#2563EB"
              brandNode={
                <span className="text-[19px] sm:text-[20px] font-semibold tracking-tight" aria-label="Google">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </span>
              }
            />

            {/* Clutch */}
            <RatingLaurel
              score="4.7"
              ratingNum={4.7}
              label="Clutch"
              starColor="#EF4444"
              brandNode={
                <span className="inline-flex items-center text-[19px] sm:text-[20px] font-extrabold tracking-tight text-white">
                  Clutch<sup className="ml-0.5 text-[8px] font-semibold text-white/80">®</sup>
                </span>
              }
            />

            {/* Trustpilot */}
            <RatingLaurel
              score="4.2"
              ratingNum={4.2}
              label="Trustpilot"
              starColor="#00B67A"
              brandNode={
                <span className="inline-flex items-center gap-1 text-[15px] sm:text-[16px] font-bold tracking-tight text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#00B67A]" fill="currentColor" aria-hidden="true">
                    <polygon points="12,1.5 14.9,8.7 22.7,9.2 16.6,14.1 18.6,21.7 12,17.4 5.4,21.7 7.4,14.1 1.3,9.2 9.1,8.7" />
                  </svg>
                  Trustpilot<sup className="text-[8px] font-semibold text-white/80">®</sup>
                </span>
              }
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default BrandReviewsBanner;
