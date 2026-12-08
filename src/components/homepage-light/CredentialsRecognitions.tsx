"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function StarRow({
  count,
  cx = 110,
  y = 136,
  size = 6.5,
  gap = 15,
  fill = "#FBBF24",
}: {
  count: number;
  cx?: number;
  y?: number;
  size?: number;
  gap?: number;
  fill?: string;
}) {
  const startX = cx - ((count - 1) * gap) / 2;
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const x = startX + i * gap;
        const pts: string[] = [];
        for (let k = 0; k < 10; k++) {
          const r = k % 2 === 0 ? size : size * 0.43;
          const angle = (Math.PI / 5) * k - Math.PI / 2;
          pts.push(`${(x + r * Math.cos(angle)).toFixed(2)},${(y + r * Math.sin(angle)).toFixed(2)}`);
        }
        return <polygon key={i} points={pts.join(" ")} fill={fill} />;
      })}
    </g>
  );
}

function GoodFirmsBadge() {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 220 190"
      className="w-full h-auto max-w-[168px] drop-shadow-[0_6px_14px_rgba(10,34,64,0.18)]"
      role="img"
      aria-label="GoodFirms Top Power Apps Developer 2024"
    >
      <defs>
        <linearGradient id={`gfGold-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`gfNavy-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123158" />
          <stop offset="100%" stopColor="#071931" />
        </linearGradient>
        <linearGradient id={`gfRibbon-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Ribbon fold back wings */}
      <polygon points="8,88 34,88 34,116 8,116 17,102" fill="#B45309" />
      <polygon points="212,88 186,88 186,116 212,116 203,102" fill="#B45309" />
      <polygon points="22,116 34,116 34,123" fill="#78350F" />
      <polygon points="198,116 186,116 186,123" fill="#78350F" />

      {/* Outer gold circular bezel */}
      <circle cx="110" cy="95" r="78" fill={`url(#gfGold-${id})`} />
      <circle cx="110" cy="95" r="73" fill={`url(#gfNavy-${id})`} stroke="#FEF08A" strokeWidth="1.2" strokeOpacity="0.6" />
      <circle cx="110" cy="95" r="67" fill="none" stroke="#FBBF24" strokeWidth="1" strokeOpacity="0.45" />

      {/* Top F stylized emblem */}
      <g transform="translate(97, 29)">
        <rect x="0" y="0" width="26" height="7.5" rx="1.8" fill="#FBBF24" />
        <rect x="0" y="0" width="8.5" height="22" rx="1.8" fill="#FBBF24" />
        <rect x="0" y="10.5" width="18" height="6.2" rx="1.6" fill="#F59E0B" />
      </g>

      {/* GoodFirms wordmark */}
      <text
        x="110"
        y="74"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="19"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.02em"
      >
        GoodFirms
      </text>

      {/* Ribbon Banner */}
      <rect x="18" y="83" width="184" height="29" rx="2.5" fill={`url(#gfRibbon-${id})`} stroke="#FEF3C7" strokeWidth="0.8" />
      <text
        x="110"
        y="101.5"
        textAnchor="middle"
        fill="#071931"
        fontSize="11.2"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.01em"
      >
        Top Power Apps Developer
      </text>

      {/* Stars & Year */}
      <StarRow count={5} cx={110} y={131} size={6.8} gap={15.5} fill="#FBBF24" />
      <text
        x="110"
        y="153"
        textAnchor="middle"
        fill="#E2E8F0"
        fontSize="12"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.08em"
      >
        2024
      </text>
    </svg>
  );
}

function ClutchBadge() {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 180 200"
      className="w-full h-auto max-w-[144px] drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)]"
      role="img"
      aria-label="Clutch Top Power Apps Developer 2024"
    >
      <defs>
        <clipPath id={`clutchHexClip-${id}`}>
          <polygon points="90,10 166,53 166,147 90,190 14,147 14,53" />
        </clipPath>
      </defs>

      {/* Outer hexagon card */}
      <polygon
        points="90,7 169,51.5 169,148.5 90,193 11,148.5 11,51.5"
        fill="#FFFFFF"
        stroke="#F97316"
        strokeWidth="3.2"
      />
      <polygon
        points="90,13 163,55 163,145 90,187 17,145 17,55"
        fill="none"
        stroke="#FB923C"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />

      {/* Middle dark Clutch band clipped cleanly to hexagon */}
      <g clipPath={`url(#clutchHexClip-${id})`}>
        <rect x="10" y="96" width="160" height="32" fill="#10253B" />
      </g>

      {/* Top label */}
      <text
        x="90"
        y="46"
        textAnchor="middle"
        fill="#10253B"
        fontSize="12.5"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.06em"
      >
        TOP
      </text>
      <text
        x="90"
        y="64"
        textAnchor="middle"
        fill="#10253B"
        fontSize="13.5"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.03em"
      >
        POWER APPS
      </text>
      <text
        x="90"
        y="81"
        textAnchor="middle"
        fill="#10253B"
        fontSize="12.5"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.05em"
      >
        DEVELOPER
      </text>

      {/* Clutch wordmark */}
      <text
        x="89"
        y="119"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="22"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.02em"
      >
        Clutch
      </text>
      {/* Characteristic Clutch orange dot accent */}
      <circle cx="71.5" cy="113" r="2.6" fill="#FF5812" />

      {/* Year */}
      <text
        x="90"
        y="157"
        textAnchor="middle"
        fill="#10253B"
        fontSize="14.5"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.06em"
      >
        2024
      </text>
    </svg>
  );
}

function MicrosoftCertifiedShield({
  line1,
  line2,
  singleBannerText,
  showAssociateInOrange = true,
  starSize = 7,
  starGap = 18,
  ariaLabel,
}: {
  line1?: string;
  line2?: string;
  singleBannerText?: string;
  showAssociateInOrange?: boolean;
  starSize?: number;
  starGap?: number;
  ariaLabel: string;
}) {
  const id = useId().replace(/:/g, "");
  const shieldPath =
    "M92.5,11 C124,11 153,19 162,25 C164,26.5 165,28.5 165,31 L165,118 C165,147 137,172 92.5,189 C48,172 20,147 20,118 L20,31 C20,28.5 21,26.5 23,25 C32,19 61,11 92.5,11 Z";

  return (
    <svg
      viewBox="0 0 185 200"
      className="w-full h-auto max-w-[156px] drop-shadow-[0_8px_18px_rgba(15,23,42,0.16)]"
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient id={`msNavy-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B3C5C" />
          <stop offset="100%" stopColor="#081A2E" />
        </linearGradient>
        <linearGradient id={`msOrange-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF6B2C" />
          <stop offset="100%" stopColor="#EA4C0A" />
        </linearGradient>
        <clipPath id={`msClip-${id}`}>
          <path d={shieldPath} />
        </clipPath>
      </defs>

      {/* Outer silver/slate rim */}
      <path d={shieldPath} fill={`url(#msNavy-${id})`} stroke="#0F172A" strokeWidth="4" />

      {/* Lower orange section */}
      <g clipPath={`url(#msClip-${id})`}>
        <rect x="10" y="96" width="170" height="100" fill={`url(#msOrange-${id})`} />
        <path
          d="M20,30 C45,18 75,14 92.5,14 C110,14 140,18 165,30"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeOpacity="0.22"
        />
      </g>

      {/* Inner subtle shield outline */}
      <path d={shieldPath} fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeOpacity="0.35" />

      {/* Microsoft 4-square emblem + wordmark */}
      <g transform="translate(46, 36)">
        <rect x="0" y="0" width="7.2" height="7.2" fill="#F25022" />
        <rect x="8.3" y="0" width="7.2" height="7.2" fill="#7FBA00" />
        <rect x="0" y="8.3" width="7.2" height="7.2" fill="#00A4EF" />
        <rect x="8.3" y="8.3" width="7.2" height="7.2" fill="#FFB900" />
        <text
          x="21"
          y="12.5"
          fill="#FFFFFF"
          fontSize="14.5"
          fontWeight="600"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="-0.01em"
        >
          Microsoft
        </text>
      </g>

      {/* CERTIFIED subtitle */}
      <text
        x="92.5"
        y="68"
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.18em"
      >
        CERTIFIED
      </text>

      {/* Folded shadow tails behind white banner */}
      <polygon points="8,88 20,83 20,126 10,120" fill="#B8C4D4" />
      <polygon points="177,88 165,83 165,126 175,120" fill="#B8C4D4" />

      {/* Center white curved ribbon banner */}
      <path
        d="M8,83 Q92.5,73 177,83 L172,122 Q92.5,132 13,122 Z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.4"
      />

      {singleBannerText ? (
        <text
          x="92.5"
          y="108"
          textAnchor="middle"
          fill="#0B192C"
          fontSize="16"
          fontWeight="800"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="0.06em"
        >
          {singleBannerText}
        </text>
      ) : (
        <>
          <text
            x="92.5"
            y="99"
            textAnchor="middle"
            fill="#0B192C"
            fontSize={line1 && line1.length > 12 ? "11.5" : "13"}
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="0.03em"
          >
            {line1}
          </text>
          <text
            x="92.5"
            y="116"
            textAnchor="middle"
            fill="#0B192C"
            fontSize="12.5"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="0.04em"
          >
            {line2}
          </text>
        </>
      )}

      {/* Lower orange tier + stars */}
      {showAssociateInOrange ? (
        <>
          <text
            x="92.5"
            y="147"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="0.14em"
          >
            ASSOCIATE
          </text>
          <StarRow count={2} cx={92.5} y={163} size={starSize} gap={starGap} fill="#FFFFFF" />
        </>
      ) : (
        <StarRow count={2} cx={92.5} y={152} size={starSize} gap={starGap} fill="#FFFFFF" />
      )}
    </svg>
  );
}

function IsoSealBadge({
  isoCode,
  topArcText,
  iconType,
}: {
  isoCode: string;
  topArcText: string;
  iconType: "globe" | "lock";
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 190 190"
      className="w-full h-auto max-w-[154px] drop-shadow-[0_6px_14px_rgba(15,23,42,0.14)]"
      role="img"
      aria-label={`${isoCode} Certified - ${topArcText}`}
    >
      <defs>
        <path id={`isoTopArc-${id}`} d="M 32,95 A 63,63 0 1,1 158,95" />
        <path id={`isoBotArc-${id}`} d="M 33.51,130.5 A 71,71 0 0,0 156.49,130.5" />
        <linearGradient id={`isoOrange-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="50%" stopColor="#FF5812" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={`isoInnerTop-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FB923C" />
        </linearGradient>
        <clipPath id={`isoInnerCircle-${id}`}>
          <circle cx="95" cy="95" r="52" />
        </clipPath>
      </defs>

      {/* Outer dark & metallic white ring */}
      <circle cx="95" cy="95" r="82" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <circle cx="95" cy="95" r="78" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
      <circle cx="95" cy="95" r="54" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />

      {/* Orange upper dome inside inner ring */}
      <g clipPath={`url(#isoInnerCircle-${id})`}>
        <rect x="40" y="40" width="110" height="44" fill={`url(#isoInnerTop-${id})`} />
      </g>

      {/* Stars inside upper orange crescent */}
      <StarRow count={3} cx={95} y={66} size={4.8} gap={18} fill="#FFFFFF" />

      {/* Curved arc labels */}
      <text
        fill="#0F172A"
        fontSize="8.2"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.09em"
      >
        <textPath href={`#isoTopArc-${id}`} startOffset="50%" textAnchor="middle">
          {topArcText}
        </textPath>
      </text>

      <text
        fill="#0F172A"
        fontSize="10"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.16em"
      >
        <textPath href={`#isoBotArc-${id}`} startOffset="50%" textAnchor="middle">
          CERTIFIED
        </textPath>
      </text>

      {/* Small bottom security/quality medallion */}
      <circle cx="95" cy="128" r="12" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
      {iconType === "globe" ? (
        <g stroke="#FBBF24" strokeWidth="1.2" fill="none">
          <circle cx="95" cy="128" r="6" />
          <ellipse cx="95" cy="128" rx="2.8" ry="6" />
          <line x1="89" y1="128" x2="101" y2="128" />
        </g>
      ) : (
        <g fill="#FBBF24">
          <rect x="91" y="127" width="8" height="6" rx="1.2" />
          <path d="M92.5,127 V125 A2.5,2.5 0 0,1 97.5,125 V127" fill="none" stroke="#FBBF24" strokeWidth="1.4" />
        </g>
      )}

      {/* Center overlapping ISO banner */}
      <rect
        x="8"
        y="79"
        width="174"
        height="31"
        rx="4"
        fill={`url(#isoOrange-${id})`}
        stroke="#FFF7ED"
        strokeWidth="1.2"
      />
      <text
        x="95"
        y="100"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16.5"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.03em"
      >
        {isoCode}
      </text>
    </svg>
  );
}

export function CredentialsRecognitions() {
  const bgId = useId().replace(/:/g, "");

  return (
    <section
      aria-labelledby="credentials-heading"
      className="relative w-full overflow-hidden bg-white py-12 sm:py-16 md:py-20 border-t border-[#0a0a1a]/[0.05]"
    >
      {/* Top-Left & Bottom-Right Decorative Flowing Ribbons */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 220"
        className="pointer-events-none absolute -top-6 -left-10 w-[260px] sm:w-[340px] md:w-[400px] opacity-85"
      >
        <defs>
          <linearGradient id={`waveTop-${bgId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF5812" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#FB923C" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FED7AA" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20,0 L260,0 C190,65 110,95 30,185 L-20,185 Z"
          fill={`url(#waveTop-${bgId})`}
        />
        <path
          d="M-10,20 C75,85 155,40 240,0"
          fill="none"
          stroke="#FF5812"
          strokeWidth="2.5"
          strokeOpacity="0.35"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 420 220"
        className="pointer-events-none absolute -bottom-8 -right-10 w-[240px] sm:w-[320px] md:w-[380px] opacity-80"
      >
        <defs>
          <linearGradient id={`waveBot-${bgId}`} x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FF5812" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#FB923C" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FED7AA" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M440,220 L160,220 C230,150 315,125 390,35 L440,35 Z"
          fill={`url(#waveBot-${bgId})`}
        />
      </svg>

      {/* Subtle corner dot grids */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-8 hidden md:block h-20 w-28 opacity-40"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-8 hidden md:block h-20 w-28 opacity-40"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center flex flex-col items-center max-w-4xl mx-auto"
        >
          {/* Eyebrow Pill Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF5812]/20 bg-[#FFF2EB] px-4 py-1.5 shadow-sm">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#FF5812] text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs sm:text-sm font-bold tracking-wide text-[#FF5812]">
              Our Credentials &amp; Recognitions
            </span>
          </div>

          {/* Main Heading */}
          <h2
            id="credentials-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.12] text-[#0a0a1a]"
          >
            <span>Trusted Expertise. </span>
            <span className="text-[#FF5812] drop-shadow-[0_2px_12px_rgba(255,88,18,0.14)]">
              Proven Capabilities.
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mt-4 max-w-3xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-600">
            Industry recognitions, Microsoft certifications, and globally accepted standards that reflect
            our commitment to quality, security, and customer success.
          </p>
        </motion.div>

        {/* Rounded Badge Showcase Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="relative mt-10 md:mt-12 rounded-[28px] sm:rounded-[34px] bg-white border border-orange-200/70 shadow-[0_18px_50px_rgba(15,23,42,0.08)] overflow-hidden px-5 py-7 sm:px-8 sm:py-9 lg:px-10"
        >
          {/* Left card corner swoosh */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="pointer-events-none absolute top-0 left-0 h-28 w-28 sm:h-36 sm:w-36"
          >
            <path
              d="M0,0 L125,0 C75,35 35,78 0,145 Z"
              fill="#FF5812"
              fillOpacity="0.88"
            />
            <path
              d="M14,14 C52,20 75,6 115,0 L0,0 L0,115 C6,72 10,42 14,14 Z"
              fill="#FDBA74"
              fillOpacity="0.4"
            />
          </svg>

          {/* Right card corner swoosh */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="pointer-events-none absolute bottom-0 right-0 h-28 w-28 sm:h-36 sm:w-36"
          >
            <path
              d="M180,180 L45,180 C105,148 145,108 180,32 Z"
              fill="#FF5812"
              fillOpacity="0.88"
            />
            <path
              d="M166,166 C128,160 105,174 65,180 L180,180 L180,65 C174,108 170,138 166,166 Z"
              fill="#FDBA74"
              fillOpacity="0.38"
            />
          </svg>

          {/* Badges Row */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 items-center justify-items-center gap-x-4 gap-y-6 sm:gap-x-5 lg:gap-4">
            <div className="flex items-center justify-center w-full transition-transform duration-300 hover:-translate-y-1.5">
              <GoodFirmsBadge />
            </div>

            <div className="flex items-center justify-center w-full transition-transform duration-300 hover:-translate-y-1.5">
              <ClutchBadge />
            </div>

            <div className="flex items-center justify-center w-full transition-transform duration-300 hover:-translate-y-1.5">
              <MicrosoftCertifiedShield
                line1="POWER BI"
                line2="DEVELOPER"
                showAssociateInOrange={true}
                starSize={6.2}
                starGap={16}
                ariaLabel="Microsoft Certified Power BI Developer Associate"
              />
            </div>

            <div className="flex items-center justify-center w-full transition-transform duration-300 hover:-translate-y-1.5">
              <MicrosoftCertifiedShield
                line1="POWER PLATFORM"
                line2="DEVELOPER"
                showAssociateInOrange={true}
                starSize={6.2}
                starGap={16}
                ariaLabel="Microsoft Certified Power Platform Developer Associate"
              />
            </div>

            <div className="flex items-center justify-center w-full transition-transform duration-300 hover:-translate-y-1.5">
              <MicrosoftCertifiedShield
                singleBannerText="ASSOCIATE"
                showAssociateInOrange={false}
                starSize={9.5}
                starGap={26}
                ariaLabel="Microsoft Certified Associate"
              />
            </div>

            <div className="flex items-center justify-center w-full transition-transform duration-300 hover:-translate-y-1.5">
              <IsoSealBadge
                isoCode="ISO 9001:2015"
                topArcText="QUALITY MANAGEMENT SYSTEM"
                iconType="globe"
              />
            </div>

            <div className="col-span-2 sm:col-span-1 flex items-center justify-center w-full transition-transform duration-300 hover:-translate-y-1.5">
              <IsoSealBadge
                isoCode="ISO 27001:2022"
                topArcText="INFORMATION SECURITY"
                iconType="lock"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CredentialsRecognitions;
