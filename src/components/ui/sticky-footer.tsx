"use client";

import React from "react";
import Link from "next/link";
import { useConsent } from "@/components/consent/ConsentContext";
import Image from "next/image";
import { Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import Grainient from "@/components/homepage-light/Grainient";
import { FlowButton } from "@/components/ui/flow-button";

type StickyFooterProps = React.ComponentProps<"footer">;

const CREAM = "#F6F1E6";
const LOGO_LIGHT = "/logo/Softree-Technology-Final-Logo.png";

type FooterLink = {
  title: string;
  href: string;
  external?: boolean;
};

type FooterColumn = {
  label: string;
  links: FooterLink[];
};

const footerColumns: FooterColumn[] = [
  {
    label: "Company",
    links: [
      { title: "Home", href: "/" },
      { title: "About Us", href: "/about-us" },
      { title: "Contact", href: "/contact" },
      { title: "Careers", href: "/careers" },
      { title: "Who Do We Serve", href: "/who-do-we-serve" },
    ],
  },
  {
    label: "Services",
    links: [
      { title: "AI Development Services", href: "/services/ai-development-services" },
      { title: "Power Platform Development", href: "/services/offshore-power-platform-development" },
      { title: "Power BI Development", href: "/services/power-bi-development-services" },
      { title: "Microsoft Fabric Development", href: "/services/microsoft-fabric-development-services" },
    ],
  },
  {
    label: "Hire Developers",
    links: [
      { title: "Hire SharePoint Developers", href: "/services/sharepoint-developer" },
      { title: "Hire Power BI Developers", href: "/services/power-bi-developer" },
      { title: "Hire Power Apps Developers", href: "/services/power-apps-developers" },
      { title: "Hire Microsoft Fabric Developers", href: "/services/microsoft-fabric-developers" },
    ],
  },
  {
    label: "Migrate Services",
    links: [
      { title: "Tableau to Power BI Migration", href: "/services/tableau-to-power-bi-migration" },
      { title: "Azure Data Factory to Microsoft Fabric", href: "/services/azure-data-factory-to-microsoft-fabric-migration" },
      { title: "Azure Synapse to Microsoft Fabric", href: "/services/azure-synapse-to-microsoft-fabric-migration" },
      { title: "SQL Server to Microsoft Fabric", href: "/services/sql-server-to-microsoft-fabric-migration" },
      { title: "SSRS to Power BI", href: "/services/ssrs-to-power-bi" },
      { title: "Alteryx to Microsoft Fabric", href: "/services/alteryx-to-microsoft-fabric" },
    ],
  },
  {
    label: "Resources",
    links: [
      { title: "Case Studies", href: "/case-studies" },
      { title: "Blog", href: "/blog" },
      { title: "Privacy Policy", href: "/privacy-policy" },
      { title: "Terms of Service", href: "/terms" },
    ],
  },
];

const SOCIAL_PILLS = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/softree-technology-pvt-ltd/",
    icon: Linkedin,
    gradient: "linear-gradient(135deg, #0A66C2 0%, #004182 100%)",
  },
];

function SocialPillRow() {
  return (
    <div className="flex h-11 items-center gap-2">
      {SOCIAL_PILLS.map((pill) => {
        const Icon = pill.icon;
        return (
          <Link
            key={pill.id}
            href={pill.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={pill.label}
            className="group flex items-center gap-3 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/50 rounded-lg pr-2"
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-full text-white group-hover:opacity-85"
              style={{ background: pill.gradient }}
            >
              <Icon className="h-[18px] w-[18px]" />
            </div>
            <span className="inline-flex items-center text-[15px] md:text-[16px] font-medium text-black transition-colors group-hover:text-black/70">
              {pill.label}
              <Arrow />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/* Tiny external-link arrow */
function Arrow() {
  return (
    <svg
      width="9"
      height="9"
      viewBox="0 0 10 10"
      fill="none"
      className="ml-1 inline-block text-[#FF5812] transition-all duration-300 group-hover:scale-125 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:drop-shadow-[0_0_8px_rgba(255,88,18,0.8)]"
    >
      <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StickyFooter({ className, ...props }: StickyFooterProps) {
  const { openPreferences } = useConsent();
  return (
    <footer
      className={cn("w-full bg-black", className)}
      {...props}
    >
      <style dangerouslySetInnerHTML={{
        __html: `
        .sticky-footer-container {
          --dark-left: max(220px, 43svh);
          --dark-right: max(180px, 35svh);
        }
        @media (min-width: 768px) {
          .sticky-footer-container {
            --dark-left: max(300px, 43svh);
            --dark-right: max(240px, 35svh);
          }
        }
      `}} />
      {/* FULL-WIDTH CARD — fills entire viewport height */}
      <div className="sticky-footer-container relative w-full overflow-hidden" style={{ minHeight: "100svh" }}>

        {/* Layer 1 — Purple Grainient full-bleed */}
        <div className="absolute inset-0 z-0">
          <Grainient
            color1="#ff7a2f"
            color2="#b84500"
            color3="#0d0500"
            grainAmount={0.22}
            grainAnimated
            warpStrength={1.5}
            warpFrequency={4.5}
            warpSpeed={1.0}
            warpAmplitude={32}
            contrast={1.7}
            saturation={1.4}
            zoom={0.9}
          />
        </div>

        {/* Layer 2 — Cream shape with stepped diagonal */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: CREAM,
            clipPath: "polygon(0 0, 100% 0, 100% calc(100% - var(--dark-right)), 40% calc(100% - var(--dark-right)), 32% calc(100% - var(--dark-left)), 0 calc(100% - var(--dark-left)))",
          }}
        />

        {/* Layer 3 — Purple zone: wordmark + metadata stacked at bottom-left, logo at bottom-right */}
        <div
          className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-stretch justify-end pb-6 md:pb-8 px-8 md:px-12 lg:px-16"
          style={{ height: "var(--dark-left)" }}
        >
          {/* Giant white SOFTREE. wordmark */}
          <div aria-hidden className="w-full overflow-hidden leading-none mb-3">
            <span
              className="select-none font-black leading-none tracking-[-0.045em] text-white whitespace-nowrap block"
              style={{ fontSize: "clamp(72px, 12vw, 190px)", opacity: 1, lineHeight: 0.88, transform: "translateX(-0.02em)" }}
            >
              SOFTREE.
            </span>
          </div>
          {/* Metadata row below wordmark */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href="/privacy-policy" className="inline-flex py-2 items-center rounded-lg typo-caption text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
              Privacy Policy
            </Link>
            <Link href="/terms" className="inline-flex py-2 items-center rounded-lg typo-caption text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="inline-flex py-2 items-center rounded-lg typo-caption text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
              Cookie Policy
            </Link>
            <button
              type="button"
              onClick={openPreferences}
              className="inline-flex py-2 items-center rounded-lg typo-caption text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
            >
              Cookie Settings
            </button>
            <p className="typo-caption text-white/70">
              © {new Date().getFullYear()} Softree Technology
            </p>
          </div>
        </div>

        {/* Layer 4 — All content */}
        <div
          className="relative z-30 flex min-h-[100svh] flex-col px-5 pt-7 sm:px-8 md:px-12 md:pt-8 lg:px-16"
          style={{ paddingBottom: "calc(var(--dark-left) + 32px)" }}
        >

          {/* TOP BAR — real logo + CTAs */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              aria-label="Softree home"
              className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
            >
              <Image
                src={LOGO_LIGHT}
                alt="Softree Technology"
                width={130}
                height={32}
                className="h-8 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <div className="flex flex-wrap items-center gap-2.5">
              <FlowButton
                href="/contact"
                text="Get in Touch"
                variant="orange-filled"
              />
            </div>
          </div>

          {/* 5-COLUMN NAV */}
          <div className="mt-8 grid flex-1 grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:mt-10 md:grid-cols-3 lg:grid-cols-[0.85fr_1.2fr_1.2fr_1.45fr_0.9fr] xl:gap-x-8 2xl:gap-x-10">
            {footerColumns.map((col) => (
              <div key={col.label} className="flex min-w-0 flex-col">
                <div className="mb-4 flex flex-col items-start">
                  <p className="text-[13px] md:text-[14px] text-[#FF5812] uppercase font-bold tracking-[0.14em] border-b-[2px] border-[#FF5812] pb-1.5 leading-none">
                    {col.label}
                  </p>
                </div>
                <ul className="space-y-1">
                  {col.links.map((link) => (
                    <li key={link.title}>
                      <Link
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="group inline-block py-1.5 rounded-lg text-[15px] md:text-[16px] font-medium leading-snug text-black transition-colors hover:text-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
                      >
                        {link.title}
                        <Arrow />
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* CONNECT SUBSECTION — directly below Resources in the 5th column */}
                {col.label === "Resources" && (
                  <div className="mt-5 border-t border-black/10 pt-5">
                    <div className="mb-4 flex flex-col items-start">
                      <p className="text-[13px] md:text-[14px] text-[#FF5812] uppercase font-bold tracking-[0.14em] border-b-[2px] border-[#FF5812] pb-1.5 leading-none">
                        Connect
                      </p>
                    </div>
                    <SocialPillRow />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CREAM-ZONE BOTTOM — spacer so content ends above diagonal */}
          <div className="pt-3 pb-1" />
        </div>
      </div>
    </footer>
  );
}
