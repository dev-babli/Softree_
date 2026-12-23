"use client";

import React from "react";

export type TrustedLogoItem = {
  name: string;
  src?: string;
};

type TrustedBrandsMarqueeProps = {
  surface?: "legacy" | "light" | "transparent" | "white";
  items?: TrustedLogoItem[];
  title?: string;
  description?: string;
  className?: string;
};

export const DEFAULT_TRUSTED_LOGOS: TrustedLogoItem[] = [
  { name: "GO ERP", src: "/images/logo/goerp.svg" },
  { name: "Nuvento", src: "/images/logo/nuvento.svg" },
  { name: "Snapon", src: "/images/logo/snapon-software.svg" },
  { name: "Jonians", src: "/images/logo/jonians.svg" },
  { name: "Export Control Group", src: "/images/logo/ecg.svg" },
  { name: "SP Marketplace", src: "/images/logo/sp-marketplace.svg" },
  { name: "Emscale", src: "/images/logo/emscale.svg" },
  { name: "Link Innovation", src: "/images/logo/link-innovations.svg" },
  { name: "Intellectt", src: "/images/logo/intellectt.svg" },
  { name: "Kwiz", src: "/images/logo/kwiz.svg" },
  { name: "Adiva", src: "/images/logo/adiva.svg" },
  { name: "Cubeet", src: "/images/logo/cubeet.svg" },
  { name: "Maxtube", src: "/images/logo/maxtube.svg" },
  { name: "Sanofi", src: "/images/logo/sanofi.svg" },
  { name: "Solariescomp", src: "/images/logo/solariescomp.svg" },
  { name: "Wicked Point", src: "/images/logo/wickedpoint.svg" },
];

export function TrustedLogoGrid({ items }: { items: TrustedLogoItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map((logo) => (
        <div
          key={logo.name}
          className="group relative flex h-28 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-[0_6px_22px_-6px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5812]/40 hover:shadow-[0_14px_30px_-8px_rgba(255,88,18,0.18)] sm:h-32"
        >
          {/* Curved Softree orange bottom-right corner accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            fill="none"
            className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 text-[#FF5812] transition-transform duration-300 group-hover:scale-110 sm:h-9 sm:w-9"
          >
            <path
              d="M36 4C33 21 21 33 4 36H36V4Z"
              fill="currentColor"
            />
          </svg>

          {logo.src ? (
            <img
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              className="relative z-10 max-h-12 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04] sm:max-h-14"
            />
          ) : (
            <span className="relative z-10 text-center text-sm font-semibold tracking-wide text-slate-800 transition-colors group-hover:text-[#FF5812]">
              {logo.name}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function TrustedBrandsMarquee({
  surface = "white",
  items,
  title = "Trusted by Partners & Clients",
  description = "We collaborate with businesses and technology partners across industries to deliver reliable digital engineering, Microsoft solutions, automation, and data-driven technology services.",
  className,
}: TrustedBrandsMarqueeProps) {
  const displayItems = items && items.length > 0 ? items : DEFAULT_TRUSTED_LOGOS;
  const isDefaultTitle = title === "Trusted by Partners & Clients";

  return (
    <section
      aria-label={title}
      className={`${
        surface === "transparent"
          ? "relative overflow-hidden bg-transparent py-14 md:py-20"
          : "relative overflow-hidden bg-white py-14 md:py-20"
      }${className ? ` ${className}` : ""}`}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading & Description */}
        <div className="mx-auto mb-6 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            {isDefaultTitle ? (
              <>
                Trusted by{" "}
                <span className="text-[#FF5812]">Partners &amp; Clients</span>
              </>
            ) : (
              title
            )}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[17px]">
            {description}
          </p>
        </div>

        {/* Static Multi-Row Responsive Logo Grid: 2 mobile, 3 tablet, 4 medium desktop, 5 wide desktop */}
        <TrustedLogoGrid items={displayItems} />
      </div>
    </section>
  );
}
