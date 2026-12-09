"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { typography } from "@/lib/typography";

export const PARTNER_LOGOS = [
  { name: "GO ERP", src: "/images/logo/goerp.svg", accent: "#3b82f6" },
  { name: "Nuvento", src: "/images/logo/nuvento.svg", accent: "#06b6d4" },
  { name: "Kwiz", src: "/images/logo/kwiz.svg", accent: "#8b5cf6" },
  { name: "Jonians", src: "/images/logo/jonians.svg", accent: "#10b981" },
  { name: "Export Control", src: "/images/logo/ecg.svg", accent: "#ef4444" },
  { name: "SP Marketplace", src: "/images/logo/sp-marketplace.svg", accent: "#f59e0b" },
  { name: "Emscale", src: "/images/logo/emscale.svg", accent: "#22c55e" },
  { name: "Link Innovation", src: "/images/logo/link-innovations.svg", accent: "#0ea5e9" },
  { name: "Intellectt", src: "/images/logo/intellectt.svg", accent: "#a855f7" },
  { name: "Adiva", src: "/images/logo/adiva.svg", accent: "#f97316" },
  { name: "Cubeet", src: "/images/logo/cubeet.svg", accent: "#6366f1" },
  { name: "Maxtube", src: "/images/logo/maxtube.svg", accent: "#ef4444" },
  { name: "Sanofi", src: "/images/logo/sanofi.svg", accent: "#8b5cf6" },
  { name: "Snap-on", src: "/images/logo/snapon-software.svg", accent: "#dc2626" },
  { name: "Solariescomp", src: "/images/logo/solariescomp.svg", accent: "#06b6d4" },
  { name: "Wicked Point", src: "/images/logo/wickedpoint.svg", accent: "#f59e0b" },
] as const;

export type Logo = (typeof PARTNER_LOGOS)[number];

const PARTNERS: Logo[] = [...PARTNER_LOGOS];

// Simple, clean styles for logo hover states
const logoCardStyles = `
  .partner-logo-card {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .partner-logo-card:hover {
    transform: translateY(-4px);
    border-color: rgba(0, 0, 0, 0.15) !important;
    box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.08) !important;
  }
`;

export function PartnerLogo({
  partner,
}: {
  partner: Logo;
}) {
  const [error, setError] = useState(false);

  return (
    <div
      className="partner-logo-card group relative flex h-[88px] w-[220px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-6 py-4 shadow-[0_6px_22px_-6px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5812]/40 hover:shadow-[0_14px_30px_-8px_rgba(255,88,18,0.18)]"
    >
      {/* Curved Softree orange bottom-right corner accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        fill="none"
        className="pointer-events-none absolute bottom-0 right-0 h-7 w-7 text-[#FF5812] transition-transform duration-300 group-hover:scale-110"
      >
        <path d="M36 4C33 21 21 33 4 36H36V4Z" fill="currentColor" />
      </svg>

      {error ? (
        <span className={`${typography.caption.meta} relative z-10 font-semibold tracking-tight text-slate-700`}>
          {partner.name}
        </span>
      ) : (
        <Image
          src={partner.src}
          alt={`${partner.name} Brand Logo`}
          width={150}
          height={44}
          className="relative z-10 max-h-[44px] w-auto object-contain transition-all duration-300 group-hover:scale-105"
          onError={() => setError(true)}
          unoptimized
        />
      )}
    </div>
  );
}

const STATS_DATA = [
  {
    value: "200+",
    label: "Enterprise Deployments",
    desc: "Production-ready solutions shipped worldwide",
  },
  {
    value: "98%",
    label: "Client Retention",
    desc: "Long-term co-engineering partnerships",
  },
  {
    value: "50+",
    label: "Partner Certifications",
    desc: "Gold status across Microsoft & AI platforms",
  },
] as const;

export function AboutClientStatsGrid({
  inView = true,
  dark = false,
}: {
  inView?: boolean;
  dark?: boolean;
}) {
  return (
    <div className="relative mx-auto max-w-5xl">
      <motion.div
        className={
          dark
            ? "grid grid-cols-1 divide-y divide-neutral-800 border border-neutral-800 bg-neutral-950/40 overflow-hidden rounded-xl backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            : "grid grid-cols-1 divide-y divide-neutral-200 border border-neutral-200/60 bg-white/60 overflow-hidden rounded-xl backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        }
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {STATS_DATA.map((stat, i) => (
          <div
            key={stat.label}
            className={`group relative flex flex-col justify-center px-8 py-10 text-center transition-all duration-500 ${dark ? "hover:bg-neutral-900/40" : "hover:bg-neutral-50/50"
              }`}
          >
            <span
              className="font-serif text-[3.25rem] font-medium tracking-tight text-[#FF5812] transition-transform duration-500 group-hover:scale-[1.04] sm:text-[3.75rem]"
            >
              {stat.value}
            </span>

            <span className={`mt-2 ${typography.caption.default} font-extrabold uppercase ${dark ? "text-neutral-400" : "text-neutral-500"
              }`}>
              {stat.label}
            </span>

            <span className={`mt-2 ${typography.body.sm} font-normal leading-relaxed ${dark ? "text-neutral-500" : "text-neutral-500"
              }`}>
              {stat.desc}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function GlobalPartnersLogos({
  marqueeOnly = false,
}: {
  marqueeOnly?: boolean;
} = {}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      id="coengineered-logos"
      className="relative w-full overflow-hidden py-12 md:py-16 lg:py-20 bg-white text-neutral-950 border-y border-neutral-200/60"
    >
      <style>{logoCardStyles}</style>

      {/* Clean, light dot grid background pattern matching the design theme */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.6]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(15, 23, 42, 0.03) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-12">

        {/* Centered headline section with section header */}
        <motion.div
          className="mx-auto max-w-4xl text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-4 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/20 bg-[#FF5812]/5 px-3 py-1 typo-caption text-[#FF5812] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]"></span>
              OUR GLOBAL NETWORK
            </span>
          </div>
          <h2 className={`${typography.heading.h2} text-[#0a0a1a] mb-4 flex flex-col items-center`}>
            <span className="max-w-none block w-full">
              <span className="text-[#0a0a1a]">Trusted by Businesses and</span>{" "}
              <span className="text-[#FF5812] drop-shadow-[0_2px_12px_rgba(255,88,18,0.15)]">Technology Partners Worldwide</span>
            </span>
          </h2>
          <div className="space-y-2 max-w-3xl mx-auto mt-2">
            <p className={`${typography.description.default} text-zinc-600/90 font-normal leading-relaxed`}>
              We believe successful partnerships are built on trust, collaboration and shared business objectives. Softree has established business relationships and collaborations across international markets, working with organizations to extend their capabilities and support their growth.
            </p>
          </div>
        </motion.div>

        {/* Infinite scrolling marquee of company logos passing from left to right */}
        <div className="relative w-full overflow-hidden mb-0 py-2">
          {/* Gradient Masks */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent" />

          {/* Scrolling Track */}
          <div className="flex gap-6 overflow-hidden select-none">
            <motion.div
              className="flex gap-6 shrink-0"
              animate={{
                x: ["-33.333%", "0%"],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 25,
                  ease: "linear",
                },
              }}
            >
              {[...PARTNERS, ...PARTNERS, ...PARTNERS].map((partner, index) => (
                <PartnerLogo key={`${partner.name}-${index}`} partner={partner} />
              ))}
            </motion.div>
          </div>
        </div>

        {/* Centered button: MORE CUSTOMER STORIES */}
        {/* <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="/global-partners"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:bg-neutral-50 hover:shadow-sm"
          >
            View Our Global Partner Network →
          </Link>
        </motion.div> */}

        {/* Stats Grid - Kept clean below if not in marqueeOnly mode */}
        {/* {!marqueeOnly && (
          <div className="relative mx-auto mt-10 max-w-5xl border-t border-neutral-200/60 pt-10">
            <AboutClientStatsGrid inView={isInView} dark={false} />
          </div>
        )} */}

      </div>
    </section>
  );
}
