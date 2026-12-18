"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Database,
  Layers,
  Linkedin,
  Lock,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Grainient from "@/components/homepage-light/Grainient";
import { FlowButton } from "@/components/ui/flow-button";
import { useOptionalConsent } from "@/components/consent/ConsentContext";

type StickyFooterProps = React.ComponentProps<"footer">;

const CREAM = "#F6F1E6";
const LOGO_LIGHT = "/logo/Softree-Technology-Final-Logo.png";

type FooterLink = {
  title: string;
  href: string;
  external?: boolean;
};

type ServiceCategory = {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  links: FooterLink[];
};

const COMPANY_LINKS: FooterLink[] = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about-us" },
  { title: "Who We Serve", href: "/who-do-we-serve" },
  { title: "Careers", href: "/careers" },
  { title: "Contact Us", href: "/contact" },
];

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: "AI & Automation",
    icon: Sparkles,
    links: [
      { title: "AI Development Services", href: "/services/ai-development-services" },
      { title: "Generative AI Development", href: "/services/generative-ai" },
      { title: "AI Automation", href: "/services/ai-agents-development" },
      { title: "RAG Development", href: "/services/enterprise-rag-development" },
    ],
  },
  {
    title: "Microsoft & Data",
    icon: Database,
    links: [
      { title: "Microsoft Fabric Development", href: "/services/microsoft-fabric-development-services" },
      { title: "Power Platform Development", href: "/services/offshore-power-platform-development" },
      { title: "SharePoint Development", href: "/services/offshore-sharepoint-development" },
      { title: "Power BI & Analytics", href: "/services/power-bi-development-services" },
      { title: "Azure Development", href: "/services/azure-openai-development" },
    ],
  },
];

const HIRE_DEVELOPER_LINKS: FooterLink[] = [
  { title: "Hire AI Developers", href: "/services/hire-ai-developer" },
  { title: "Hire Full-Stack Developers", href: "/services/hire-full-stack-developer" },
  { title: "Hire Power Apps Developers", href: "/services/power-apps-developers" },
  { title: "Hire Microsoft Fabric Developers", href: "/services/microsoft-fabric-developers" },
  { title: "Hire SharePoint Developers", href: "/services/sharepoint-developer" },
  { title: "Hire Power BI Developers", href: "/services/power-bi-developer" },
];

const MIGRATION_LINKS: FooterLink[] = [
  { title: "Data Migration Services", href: "/services/data-migration-services" },
  { title: "Tableau to Power BI Migration", href: "/services/tableau-to-power-bi-migration" },
  { title: "Azure Data Factory to Microsoft Fabric", href: "/services/azure-data-factory-to-microsoft-fabric-migration" },
  { title: "Azure Synapse to Microsoft Fabric", href: "/services/azure-synapse-to-microsoft-fabric-migration" },
  { title: "SSRS to Power BI", href: "/services/ssrs-to-power-bi" },
  { title: "Alteryx to Microsoft Fabric", href: "/services/alteryx-to-microsoft-fabric" },
  { title: "SQL Server to Microsoft Fabric", href: "/services/sql-server-to-microsoft-fabric-migration" },
];

const ENGAGEMENT_ITEMS: string[] = [
  "Dedicated Developers",
  "Offshore Development Team",
  "White-Label Development",
  "Staff Augmentation",
  "Project-Based Delivery",
];

const RESOURCE_LINKS: FooterLink[] = [
  { title: "Case Studies", href: "/case-studies" },
  { title: "Blog", href: "/blog" },
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Cookie Policy", href: "/cookie-policy" },
  { title: "Terms of Service", href: "/terms" },
];

const CONNECT_LINKS = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/softree-technology-pvt-ltd/",
    external: true,
    icon: Linkedin,
    isLinkedIn: true,
  },
  {
    id: "email",
    label: "Email Us",
    href: "mailto:sales@softreetechnology.com",
    external: false,
    icon: Mail,
    isLinkedIn: false,
  },
];

function IsoBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-10 w-11 shrink-0", className)}
    >
      {/* Dense wireframe globe (top & bottom hemispheres) */}
      <circle cx="22" cy="20" r="16" stroke="#334155" strokeWidth="1.5" fill="none" />
      <ellipse cx="22" cy="20" rx="11" ry="16" stroke="#475569" strokeWidth="1.25" fill="none" />
      <ellipse cx="22" cy="20" rx="5.5" ry="16" stroke="#475569" strokeWidth="1.25" fill="none" />
      <line x1="22" y1="4" x2="22" y2="36" stroke="#475569" strokeWidth="1.25" />
      <path d="M9 11.5C13 13.4 17.4 14.3 22 14.3C26.6 14.3 31 13.4 35 11.5" stroke="#475569" strokeWidth="1.25" />
      <path d="M12.5 7.5C15.5 8.9 18.7 9.6 22 9.6C25.3 9.6 28.5 8.9 31.5 7.5" stroke="#475569" strokeWidth="1.15" />
      <path d="M9 28.5C13 26.6 17.4 25.7 22 25.7C26.6 25.7 31 26.6 35 28.5" stroke="#475569" strokeWidth="1.25" />
      <path d="M12.5 32.5C15.5 31.1 18.7 30.4 22 30.4C25.3 30.4 28.5 31.1 31.5 32.5" stroke="#475569" strokeWidth="1.15" />
      {/* Cream band knockout behind ISO lettering */}
      <rect x="0" y="13.5" width="44" height="13" fill="#F6F1E6" />
      {/* Heavy slab-serif ISO wordmark */}
      <text
        x="22"
        y="25.2"
        textAnchor="middle"
        fill="#003366"
        stroke="#003366"
        strokeWidth="0.6"
        fontSize="15.5"
        fontWeight="900"
        fontFamily="Georgia, 'Times New Roman', serif"
        letterSpacing="0.8"
      >
        ISO
      </text>
    </svg>
  );
}

const TRUST_CREDENTIALS = [
  {
    title: "ISO 27001:2022",
    subtitle: "Information Security Management",
    icon: IsoBadgeIcon,
    accent: "",
  },
  {
    title: "ISO 9001:2015",
    subtitle: "Quality Management",
    icon: IsoBadgeIcon,
    accent: "",
  },
  {
    title: "Offshore Engineering",
    subtitle: "",
    icon: Users,
    accent: "text-[#FF5812]",
  },
  {
    title: "White-Label Ready",
    subtitle: "",
    icon: Layers,
    accent: "text-[#FF5812]",
  },
  {
    title: "NDA & IP Protected",
    subtitle: "",
    icon: Lock,
    accent: "text-[#FF5812]",
  },
];

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="mb-3.5 flex flex-col items-start">
      <p className="text-[12px] md:text-[13px] text-[#FF5812] uppercase font-bold tracking-[0.14em] border-b-[2px] border-[#FF5812] pb-1 leading-none">
        {label}
      </p>
    </div>
  );
}

/* Tiny external-link arrow */
function Arrow() {
  return (
    <svg
      width="8"
      height="8"
      viewBox="0 0 10 10"
      fill="none"
      className="ml-1 inline-block shrink-0 text-[#FF5812] transition-all duration-300 group-hover:scale-125 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:drop-shadow-[0_0_8px_rgba(255,88,18,0.8)]"
    >
      <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FooterLinkItem({ link }: { link: FooterLink }) {
  const words = link.title.trim().split(/\s+/);
  const lastWord = words.pop() ?? "";
  const leadingText = words.length > 0 ? `${words.join(" ")} ` : "";

  return (
    <li>
      <Link
        href={link.href}
        target={link.external ? "_blank" : undefined}
        rel={link.external ? "noopener noreferrer" : undefined}
        className="group inline-block py-1 rounded-md text-[13.5px] font-medium leading-snug text-black/90 transition-colors hover:text-[#FF5812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
      >
        {leadingText}
        <span className="whitespace-nowrap">
          {lastWord}
          <Arrow />
        </span>
      </Link>
    </li>
  );
}

function FooterCookieSettingsItem() {
  const consent = useOptionalConsent();
  if (!consent) return null;

  return (
    <li>
      <button
        type="button"
        onClick={consent.openPreferences}
        className="group inline-block cursor-pointer py-1 text-left rounded-md text-[13.5px] font-medium leading-snug text-black/90 transition-colors hover:text-[#FF5812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
      >
        Cookie{" "}
        <span className="whitespace-nowrap">
          Settings
          <Arrow />
        </span>
      </button>
    </li>
  );
}

export function StickyFooter({ className, ...props }: StickyFooterProps) {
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

        {/* Layer 1 — Orange Grainient full-bleed */}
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

        {/* Layer 3 — Bottom branding zone */}
        <div
          className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-stretch justify-end pb-6 md:pb-8 px-6 sm:px-8 md:px-12 lg:px-16"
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
            <p className="typo-caption text-white/70">
              © {new Date().getFullYear()} Softree Technology
            </p>
          </div>
        </div>

        {/* Layer 4 — All cream-zone content */}
        <div
          className="relative z-30 flex min-h-[100svh] flex-col justify-between px-5 pt-9 sm:px-8 md:px-12 md:pt-11 lg:px-14 xl:px-16"
          style={{ paddingBottom: "calc(var(--dark-left) + 28px)" }}
        >
          {/* MAIN FOOTER ROW: Left Brand Intro + 6 Horizontal Navigation Groups */}
          <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:gap-8 2xl:gap-10">
            {/* Far-Left Brand Introduction */}
            <div className="flex flex-col items-start xl:w-[220px] 2xl:w-[240px] shrink-0">
              <Link
                href="/"
                aria-label="Softree home"
                className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
              >
                <Image
                  src={LOGO_LIGHT}
                  alt="Softree Technology"
                  width={140}
                  height={36}
                  className="h-9 w-auto object-contain opacity-95 hover:opacity-100 transition-opacity"
                />
              </Link>
              <h3 className="mt-5 text-[18px] md:text-[19px] font-bold leading-snug tracking-tight text-slate-900">
                Your Offshore Engineering Partner.
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600">
                AI, Microsoft, Data &amp; Modern Engineering — delivered by a team that extends your business.
              </p>
              <div className="mt-5">
                <FlowButton
                  href="/contact"
                  text="Get in Touch"
                  variant="orange-filled"
                />
              </div>
            </div>

            {/* 5-GROUP NAVIGATION GRID */}
            <div className="grid flex-1 min-w-0 grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[0.72fr_1.28fr_1.15fr_1.45fr_1.4fr] xl:gap-x-7">
              {/* 1. COMPANY */}
              <div className="flex min-w-0 flex-col">
                <SectionHeading label="Company" />
                <ul className="space-y-0.5">
                  {COMPANY_LINKS.map((link) => (
                    <FooterLinkItem key={link.title} link={link} />
                  ))}
                </ul>
              </div>

              {/* 2. SERVICES */}
              <div className="flex min-w-0 flex-col">
                <SectionHeading label="Services" />
                <div className="space-y-4">
                  {SERVICE_CATEGORIES.map((category) => {
                    const CategoryIcon = category.icon;
                    return (
                      <div key={category.title}>
                        <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-md bg-[#FF5812]/10 px-2 py-0.5">
                          <CategoryIcon className="h-3 w-3 shrink-0 text-[#FF5812]" />
                          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-900">
                            {category.title}
                          </span>
                        </div>
                        <ul className="space-y-0.5">
                          {category.links.map((link) => (
                            <FooterLinkItem key={link.title} link={link} />
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. HIRE DEVELOPERS */}
              <div className="flex min-w-0 flex-col">
                <SectionHeading label="Hire Developers" />
                <ul className="space-y-0.5">
                  {HIRE_DEVELOPER_LINKS.map((link) => (
                    <FooterLinkItem key={link.title} link={link} />
                  ))}
                </ul>
              </div>

              {/* 4. MIGRATION SERVICES */}
              <div className="flex min-w-0 flex-col">
                <SectionHeading label="Migration Services" />
                <ul className="space-y-0.5">
                  {MIGRATION_LINKS.map((link) => (
                    <FooterLinkItem key={link.title} link={link} />
                  ))}
                </ul>
              </div>

              {/* 5. ENGAGEMENT (TOP) + RESOURCES & CONNECT SIDE-BY-SIDE (BELOW) */}
              <div className="flex min-w-0 flex-col sm:col-span-2 md:col-span-1">
                <SectionHeading label="Engagement" />
                <ul className="space-y-1.5">
                  {ENGAGEMENT_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="py-0.5 text-[13.5px] font-medium leading-snug text-black/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 grid grid-cols-[1.2fr_1fr] gap-x-4 gap-y-6 border-t border-black/10 pt-4">
                  {/* RESOURCES */}
                  <div className="flex min-w-0 flex-col">
                    <SectionHeading label="Resources" />
                    <ul className="space-y-0.5">
                      {RESOURCE_LINKS.map((link) => (
                        <FooterLinkItem key={link.title} link={link} />
                      ))}
                      <FooterCookieSettingsItem />
                    </ul>
                  </div>

                  {/* CONNECT */}
                  <div className="flex min-w-0 flex-col">
                    <SectionHeading label="Connect" />
                    <ul className="space-y-2">
                      {CONNECT_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.id}>
                            <Link
                              href={item.href}
                              target={item.external ? "_blank" : undefined}
                              rel={item.external ? "noopener noreferrer" : undefined}
                              className="group inline-flex items-center gap-2.5 py-0.5 rounded-md text-[13.5px] font-medium leading-snug text-black/90 transition-colors hover:text-[#FF5812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
                            >
                              {item.isLinkedIn ? (
                                <span
                                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-white transition-opacity group-hover:opacity-85"
                                  style={{ background: "linear-gradient(135deg, #0A66C2 0%, #004182 100%)" }}
                                >
                                  <Icon className="h-3.5 w-3.5" />
                                </span>
                              ) : (
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#FF5812]/25 bg-[#FF5812]/10 text-[#FF5812]">
                                  <Icon className="h-3.5 w-3.5" />
                                </span>
                              )}
                              <span>
                                {item.label}
                                <Arrow />
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TRUST & CREDENTIALS STRIP */}
          <div className="mt-10 border-y border-black/10 py-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8 xl:gap-10">
              <p className="shrink-0 text-[13px] md:text-[14px] font-bold uppercase tracking-[0.14em] text-[#FF5812]">
                Trust &amp; Credentials
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:flex lg:flex-1 lg:flex-wrap xl:flex-nowrap lg:items-center lg:justify-between lg:gap-y-3 lg:divide-x lg:divide-black/10">
                {TRUST_CREDENTIALS.map((cred) => {
                  const Icon = cred.icon;
                  const isIso = cred.icon === IsoBadgeIcon;
                  return (
                    <div
                      key={cred.title}
                      className="flex items-center gap-3 lg:px-4 xl:px-5 first:lg:pl-0 last:lg:pr-0"
                    >
                      <Icon className={cn(isIso ? "h-10 w-11" : "h-6 w-6", "shrink-0", cred.accent)} />
                      <div className="min-w-0 leading-tight">
                        <p className="text-[14px] md:text-[15px] font-bold text-slate-900">
                          {cred.title}
                        </p>
                        {cred.subtitle && (
                          <p className="mt-0.5 text-[12px] md:text-[12.5px] text-slate-600">
                            {cred.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
