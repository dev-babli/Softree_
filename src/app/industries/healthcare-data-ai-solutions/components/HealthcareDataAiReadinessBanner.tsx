"use client";

import React, { useState, useEffect } from "react";
import { SqueezeCarousel, type SqueezeSlide } from "@/components/ui/carousel-squeeze";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";
import { typography } from "@/lib/typography";

export const settings = {
  height: 520,
  radius: 18,
  duration: 700,
  hoverGrow: true,
  openOnHover: true,
  autoplay: false,
  interval: 6000,
  controls: false,
};

type BannerProps = Partial<typeof settings>;

const slides: SqueezeSlide[] = [
  {
    id: "fragmented-healthcare-data",
    category: "DATA CONNECTIVITY",
    title: "Fragmented Healthcare Data",
    shortTitle: "Fragmented Data",
    description:
      "Healthcare information spread across disconnected EHR/EMR systems, applications, and databases makes unified data access and analysis difficult.",
    bullets: [
      "Disconnected EHR/EMR data sources",
      "Siloed healthcare applications",
      "Inconsistent data formats",
      "Limited cross-system data visibility",
    ],
    bulletTitle: "KEY CHALLENGES",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={5} />,
  },
  {
    id: "legacy-data-infrastructure",
    category: "DATA INFRASTRUCTURE",
    title: "Legacy Data Infrastructure",
    shortTitle: "Legacy Infrastructure",
    description:
      "Outdated data environments can restrict system integration, limit scalability, and slow the adoption of modern analytics and AI technologies.",
    bullets: [
      "Legacy database environments",
      "Limited data platform scalability",
      "Complex data migration",
      "Restricted analytics capabilities",
    ],
    bulletTitle: "KEY CHALLENGES",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={1} totalParts={5} />,
  },
  {
    id: "limited-operational-visibility",
    category: "ANALYTICS & VISIBILITY",
    title: "Limited Operational Visibility",
    shortTitle: "Operational Visibility",
    description:
      "Disconnected reporting systems and manual data processing make it difficult to monitor healthcare performance, identify trends, and access timely insights.",
    bullets: [
      "Manual reporting processes",
      "Disconnected business dashboards",
      "Delayed performance insights",
      "Limited operational monitoring",
    ],
    bulletTitle: "KEY CHALLENGES",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={2} totalParts={5} />,
  },
  {
    id: "healthcare-data-governance",
    category: "DATA GOVERNANCE",
    title: "Healthcare Data Governance",
    shortTitle: "Data Governance",
    description:
      "Healthcare information requires appropriate data access, privacy controls, security measures, and governance practices across connected systems.",
    bullets: [
      "Sensitive healthcare information",
      "Data access and permissions",
      "Privacy and security controls",
      "Data quality and governance",
    ],
    bulletTitle: "KEY CHALLENGES",
    action: "Explore Healthcare Software Testing Services",
    href: "/industries/healthcare-software-testing-services",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={3} totalParts={5} />,
  },
  {
    id: "healthcare-data-integration-complexity",
    category: "SYSTEM INTEGRATION",
    title: "Healthcare Data Integration Complexity",
    shortTitle: "Data Integration",
    description:
      "Connecting multiple healthcare systems and applications requires reliable integration workflows and consistent data transformation.",
    bullets: [
      "Complex API integrations",
      "Inconsistent source data",
      "Cross-platform connectivity",
      "Reliable data synchronization",
    ],
    bulletTitle: "KEY CHALLENGES",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={4} totalParts={5} />,
  },
];

export function HealthcareDataAiReadinessBanner(props: BannerProps) {
  const [carouselHeight, setCarouselHeight] = useState<number | string>(520);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCarouselHeight(680);
        setIsTouchDevice(true);
      } else if (width < 1024) {
        setCarouselHeight(600);
        setIsTouchDevice(true);
      } else {
        setCarouselHeight(520);
        setIsTouchDevice(false);
      }
    };

    const rafId = requestAnimationFrame(handleResize);
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const options = {
    ...settings,
    height: carouselHeight,
    openOnHover: !isTouchDevice,
    ...props,
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-12">
        {/* Header with White Background Styling: Dark text with Softree Orange */}
        <div className="mb-8 sm:mb-10 md:mb-12 max-w-4xl">
          {/* Eyebrow Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
            <span className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}>
              HEALTHCARE DATA &amp; AI CHALLENGES
            </span>
          </div>

          {/* Big Heading: Dark Charcoal / Black + Softree Orange Highlight */}
          <h2 className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}>
            <span>Overcoming Data and Analytics</span>
            <span className="text-[#FF6B2C]"> Challenges in Healthcare</span>
          </h2>

          {/* Description in balanced dark neutral */}
          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Healthcare organizations manage information across multiple applications, databases, and operational systems. Without a connected data strategy, integrating information, maintaining visibility, and generating meaningful insights can become challenging.
          </p>
        </div>

        {/* Squeeze Carousel with controls turned off and clean panels */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="Healthcare Data & AI Challenges"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default HealthcareDataAiReadinessBanner;
