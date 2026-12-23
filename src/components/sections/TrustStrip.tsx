"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, Users, Layers, Lock, Calendar } from "lucide-react";

interface TrustStripProps {
  theme?: "light" | "dark" | "orange-red-glass";
  className?: string;
}

const TRUST_ITEMS = [
  {
    title: "ISO 27001:2022",
    subtitle: "Information Security\nManagement",
    icon: ShieldCheck,
    color: "text-blue-600",
  },
  {
    title: "ISO 9001:2015",
    subtitle: "Quality\nManagement System",
    icon: Award,
    color: "text-blue-500",
  },
  {
    title: "OFFSHORE\nDELIVERY",
    subtitle: "India-Based\nEngineering Teams",
    icon: Users,
    color: "text-purple-500",
  },
  {
    title: "WHITE-LABEL\nREADY",
    subtitle: "Your Brand.\nOur Delivery.",
    icon: Layers,
    color: "text-[#FF5812]",
  },
  {
    title: "NDA & IP\nPROTECTED",
    subtitle: "Confidential\nEngagements",
    icon: Lock,
    color: "text-green-500",
  },
  {
    title: "13+ YEARS",
    subtitle: "Engineering\nExperience",
    icon: Calendar,
    color: "text-red-500",
  },
];

function ClutchLogo() {
  return (
    <span className="inline-flex items-center select-none" aria-label="Clutch">
      <svg
        viewBox="0 0 112 32"
        className="h-[19px] sm:h-[21px] w-auto"
        role="img"
        aria-label="Clutch"
      >
        <text
          x="0"
          y="25"
          fill="#111111"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="28"
          letterSpacing="-0.5"
        >
          Clut
        </text>
        {/* Geometric 'c' with signature red dot inside */}
        <path
          d="M72.8 11.4c-1.5-1.5-3.6-2.3-6.1-2.3-5.1 0-8.8 3.6-8.8 8.7s3.7 8.7 8.8 8.7c2.6 0 4.8-.9 6.3-2.5l-2.6-2.5c-.9 1-2.1 1.5-3.6 1.5-3.1 0-5.1-2-5.1-5.2s2-5.2 5.1-5.2c1.4 0 2.6.5 3.5 1.4l2.5-2.6z"
          fill="#111111"
        />
        <circle cx="66.9" cy="17.8" r="2.7" fill="#FF3D2E" />
        <text
          x="75"
          y="25"
          fill="#111111"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="28"
          letterSpacing="-0.5"
        >
          h
        </text>
        <text
          x="93"
          y="14"
          fill="#111111"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="600"
          fontSize="7"
          opacity="0.65"
        >
          ®
        </text>
      </svg>
    </span>
  );
}

function GoodFirmsLogo() {
  return (
    <span className="inline-flex items-center gap-1.5 select-none" aria-label="GoodFirms">
      {/* Original GoodFirms rounded G/F mark */}
      <svg
        viewBox="0 0 28 28"
        className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px] shrink-0"
        aria-hidden="true"
      >
        {/* Outer top-left rounded hook */}
        <path
          d="M11 1H27V7H12A5 5 0 0 0 7 12V27H1V11A10 10 0 0 1 11 1Z"
          fill="#2563EB"
        />
        {/* Inner block with left horizontal cutout and rounded bottom-right corner */}
        <path
          d="M10 10H27V18A9 9 0 0 1 18 27H10V19.8H18.5A1.3 1.3 0 0 0 18.5 17.2H10V10Z"
          fill="#2563EB"
        />
      </svg>
      <span className="text-[14px] sm:text-[15.5px] font-bold tracking-tight text-blue-600 leading-none">
        GoodFirms
      </span>
    </span>
  );
}

function FiveStars() {
  return (
    <div className="flex items-center justify-center gap-0.5 mt-1.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="#ff4d1a"
          className="w-3.5 h-3.5 shrink-0"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 00-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

export default function TrustStrip({ theme = "light", className = "" }: TrustStripProps) {
  const isGlassOrangeRed = theme === "orange-red-glass";
  const isDark = theme === "dark" || isGlassOrangeRed;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`mt-10 w-full flex flex-col items-center gap-6 sm:gap-8 text-center z-10 relative px-3 sm:px-4 ${className}`}
    >
      {/* Section Heading with Lines */}
      <div className="flex items-center w-full max-w-[95%] md:max-w-4xl gap-4">
        <div
          className={`h-px flex-1 ${
            isGlassOrangeRed
              ? "bg-gradient-to-r from-transparent via-[var(--softree-orange-red-border)] to-white/30"
              : isDark
                ? "bg-white/20"
                : "bg-slate-200/70"
          }`}
        />
        <span className={`typo-caption ${isDark ? "text-white/90" : "text-slate-800"}`}>
          TRUSTED BY BUSINESSES AND TECHNOLOGY PARTNERS WORLDWIDE
        </span>
        <div
          className={`h-px flex-1 ${
            isGlassOrangeRed
              ? "bg-gradient-to-l from-transparent via-[var(--softree-orange-red-border)] to-white/30"
              : isDark
                ? "bg-white/20"
                : "bg-slate-200/70"
          }`}
        />
      </div>

      {/* Trust Strip Container */}
      <div
        style={
          isGlassOrangeRed
            ? {
                background: "var(--softree-glass-red-orange-bg)",
                borderColor: "var(--softree-glass-red-orange-border)",
                boxShadow: "var(--softree-glass-red-orange-shadow)",
              }
            : undefined
        }
        className={`w-full max-w-[1360px] mx-auto rounded-2xl sm:rounded-3xl lg:rounded-[1.75rem] p-2 sm:p-2.5 lg:p-2.5 border ${
          isGlassOrangeRed
            ? "backdrop-blur-xl"
            : isDark
              ? "bg-black border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
              : "bg-black border-black/10 shadow-[0_8px_32px_rgba(10,10,26,0.16)]"
        }`}
      >
        <div className="flex flex-col lg:flex-row items-stretch">
          {/* Left Highlighted Card: Rated & Reviewed on Clutch | GoodFirms */}
          <div className="shrink-0 w-full lg:w-[270px] xl:w-[300px] rounded-xl sm:rounded-2xl lg:rounded-[1.25rem] border border-[var(--softree-trust-badge-border)] border-l-[6px] border-l-[var(--softree-trust-badge-border)] bg-[var(--softree-trust-badge-bg)] px-4 py-3.5 sm:py-4 flex flex-col items-center justify-center">
            <span className="text-[12px] sm:text-[13px] font-semibold text-gray-900 tracking-tight mb-2">
              Rated &amp; Reviewed on
            </span>
            <div className="flex items-center justify-center gap-3.5 sm:gap-4 w-full">
              {/* Clutch */}
              <div className="flex flex-col items-center">
                <ClutchLogo />
                <FiveStars />
              </div>

              {/* Vertical Divider */}
              <div className="h-7 w-px bg-black/20 shrink-0" />

              {/* GoodFirms */}
              <div className="flex flex-col items-center">
                <GoodFirmsLogo />
                <FiveStars />
              </div>
            </div>
          </div>

          {/* Right 6 Trust Items */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-stretch mt-2 lg:mt-0 lg:pl-2">
            {TRUST_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className={`group relative flex flex-col items-center justify-center text-center px-2.5 py-4 sm:px-3 sm:py-4 lg:py-3 xl:px-4 transition-colors duration-300 rounded-xl lg:rounded-none ${
                  isGlassOrangeRed ? "hover:bg-white/[0.08]" : "hover:bg-white/[0.03]"
                }`}
              >
                {/* Vertical divider between items on desktop */}
                {idx > 0 && (
                  <div
                    className={`hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-14 w-px ${
                      isGlassOrangeRed ? "bg-white/25" : "bg-white/60"
                    }`}
                    aria-hidden="true"
                  />
                )}
                <item.icon className={`w-7 h-7 sm:w-8 sm:h-8 ${item.color} stroke-[1.75] shrink-0`} />
                <span className="mt-2.5 text-[11px] sm:text-[12px] font-bold text-white tracking-wide uppercase leading-tight whitespace-pre-line">
                  {item.title}
                </span>
                <span
                  className={`mt-1 text-[10px] sm:text-[11px] leading-snug whitespace-pre-line ${
                    isGlassOrangeRed ? "text-orange-50/90" : "text-white/80"
                  }`}
                >
                  {item.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
