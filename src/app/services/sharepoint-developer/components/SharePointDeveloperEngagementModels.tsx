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

type EngagementModelsProps = Partial<typeof settings>;

const slides: SqueezeSlide[] = [
  {
    id: "dedicated-sharepoint-developers",
    category: "Model 01 · Dedicated Resource",
    title: "Dedicated SharePoint Developers",
    shortTitle: "Dedicated Developers",
    description:
      "Engage dedicated SharePoint developers who work alongside your internal team to deliver ongoing SharePoint Development Services, SPFx web parts, SharePoint Online customization, and Microsoft 365 integrations. Best for: Long-term projects, continuous development, and team augmentation.",
    bullets: [
      "Dedicated development resources",
      "Direct communication and collaboration",
      "Flexible engagement duration",
      "Consistent development support",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={0}
        totalParts={5}
      />
    ),
  },
  {
    id: "part-time-sharepoint-developers",
    category: "Model 02 · Flexible Hours",
    title: "Part-Time SharePoint Developers",
    shortTitle: "Part-Time Developers",
    description:
      "Engage SharePoint Online and SPFx developers for a defined number of hours without a full-time commitment. Best for: Businesses needing periodic intranet updates, custom React web parts, Power Automate workflow adjustments, or ongoing portal enhancements.",
    bullets: [
      "Flexible developer involvement",
      "Targeted SPFx & SharePoint expertise",
      "Ideal for ongoing portal updates",
      "Agreed hours and sprint priorities",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={1}
        totalParts={5}
      />
    ),
  },
  {
    id: "project-based-sharepoint-development",
    category: "Model 03 · Defined Scope",
    title: "Project-Based SharePoint Development",
    shortTitle: "Project-Based Development",
    description:
      "Partner with Softree Technology for milestone-driven SharePoint Development Services tailored to clearly defined project requirements—from custom SPFx applications and SharePoint workflow automation to migrations and API integrations. Best for: Custom SharePoint applications, migrations, integrations, and short-term development projects.",
    bullets: [
      "Clearly defined project requirements",
      "Milestone-based development",
      "Focused technical execution",
      "Defined project deliverables",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={2}
        totalParts={5}
      />
    ),
  },
  {
    id: "dedicated-sharepoint-development-team",
    category: "Model 04 · Full SharePoint Team",
    title: "Dedicated SharePoint Development Team",
    shortTitle: "Dedicated Team",
    description:
      "Engage a cross-functional team combining SharePoint Online architects, SPFx React/TypeScript engineers, Power Automate specialists, and QA engineers for large-scale Microsoft 365 initiatives. Best for: Enterprises building multi-site intranets, custom business portals, or complex migrations.",
    bullets: [
      "Complementary SPFx & M365 skills",
      "Multi-stream delivery coordination",
      "Enterprise intranet & portal support",
      "Flexible team scaling as needs grow",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={3}
        totalParts={5}
      />
    ),
  },
  {
    id: "on-demand-sharepoint-development-support",
    category: "Model 05 · Targeted Assistance",
    title: "On-Demand SharePoint Support",
    shortTitle: "On-Demand Support",
    description:
      "Get targeted SharePoint developer assistance for SPFx troubleshooting, SharePoint REST API or Microsoft Graph integration, performance tuning, permission audits, and bug fixes. Best for: Teams needing rapid technical resolution or specialized Microsoft 365 support.",
    bullets: [
      "Targeted technical troubleshooting",
      "SPFx upgrades & performance tuning",
      "Flexible immediate-need scope",
      "Specialized Microsoft 365 expertise",
    ],
    bulletTitle: "KEY BENEFITS",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={4}
        totalParts={5}
      />
    ),
  },
];

export function SharePointDeveloperEngagementModels(
  props: EngagementModelsProps
) {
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

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const options = {
    ...settings,
    height: carouselHeight,
    openOnHover: !isTouchDevice,
    ...props,
  };

  return (
    <section className="w-full bg-transparent py-12 lg:py-16 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-8 sm:mb-10 md:mb-12 max-w-4xl">
          {/* Eyebrow Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
            <span
              className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
            >
              FLEXIBLE SHAREPOINT DEVELOPMENT ENGAGEMENT MODELS
            </span>
          </div>

          {/* Big Heading (2 uniform rows) */}
          <h2
            className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}
          >
            <span>Choose the Right SharePoint</span> <br />
            <span className="text-[#FF6B2C]">Development Engagement Model</span>
          </h2>

          {/* Description */}
          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Every SharePoint project has different technical and resource requirements. Whether you need dedicated developers for ongoing development or specialized resources for a defined project, Softree Technology offers flexible engagement approaches aligned with your development scope, collaboration requirements, and business objectives.
          </p>
        </div>

        {/* Squeeze Carousel with 5 engagement models, no card buttons */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="SharePoint Development Engagement Models"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default SharePointDeveloperEngagementModels;
