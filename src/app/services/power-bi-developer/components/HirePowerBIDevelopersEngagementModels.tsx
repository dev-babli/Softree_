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
    id: "dedicated-power-bi-developers",
    category: "Model 01 · Dedicated Resource",
    title: "Dedicated Power BI Developers",
    shortTitle: "Dedicated Developers",
    description:
      "Hire dedicated Power BI developers who work alongside your internal team on ongoing dashboard development, data modeling, reporting, and data integration. Best for: Organizations requiring long-term Power BI support, continuous dashboard improvements, and dedicated technical resources.",
    bullets: [
      "Dedicated BI development focus",
      "Direct internal team collaboration",
      "Consistent analytics involvement",
      "Flexible process coordination",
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
    id: "part-time-power-bi-developers",
    category: "Model 02 · Flexible Hours",
    title: "Part-Time Power BI Developers",
    shortTitle: "Part-Time Developers",
    description:
      "Engage Power BI developers for a defined number of working hours based on your project requirements without a full-time commitment. Best for: Businesses needing periodic dashboard updates, DAX development, reporting improvements, or data transformations.",
    bullets: [
      "Flexible developer involvement",
      "Targeted Power BI expertise",
      "Ideal for ongoing reporting needs",
      "Agreed hours and priorities",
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
    id: "project-based-power-bi-development",
    category: "Model 03 · Defined Scope",
    title: "Project-Based Power BI Development",
    shortTitle: "Project-Based BI",
    description:
      "Get specialized Power BI development support for defined BI projects—from dashboard creation and data integration to reporting automation and semantic models. Best for: Organizations requiring new Power BI dashboards, business reporting, or specific analytics projects.",
    bullets: [
      "Defined scope and requirements",
      "Focused technical implementation",
      "Milestone-based delivery plan",
      "Project-specific BI support",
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
    id: "dedicated-power-bi-development-team",
    category: "Model 04 · Full BI Team",
    title: "Dedicated Power BI Development Team",
    shortTitle: "Dedicated BI Team",
    description:
      "Engage a dedicated team combining Power BI development, data engineering, SQL, data modeling, and Microsoft Fabric capabilities for broader BI initiatives. Best for: Organizations building enterprise reporting environments, multiple dashboards, or modern data platforms.",
    bullets: [
      "Complementary BI & data skills",
      "Multi-stream coordination",
      "Enterprise analytics support",
      "Flexible team composition",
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
    id: "on-demand-power-bi-development-support",
    category: "Model 05 · Targeted Assistance",
    title: "On-Demand Power BI Development Support",
    shortTitle: "On-Demand Support",
    description:
      "Get targeted Power BI assistance for dashboard troubleshooting, DAX optimization, Power Query transformations, report improvements, or data model enhancements. Best for: Businesses needing occasional developer assistance, troubleshooting, or specialized reporting support.",
    bullets: [
      "Targeted technical assistance",
      "Focused challenge resolution",
      "Flexible immediate-need scope",
      "Specialized Power BI expertise",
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

export function HirePowerBIDevelopersEngagementModels(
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
        {/* Header with White Background Styling: Dark text with Softree Orange */}
        <div className="mb-8 sm:mb-10 md:mb-12 max-w-4xl">
          {/* Eyebrow Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
            <span
              className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
            >
              FLEXIBLE POWER BI DEVELOPMENT SERVICES &amp; HIRING MODELS
            </span>
          </div>

          {/* Big Heading: Dark Charcoal / Black + Softree Orange Highlight */}
          <h2
            className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}
          >
            <span>Choose the Right Power BI Developer</span>
            <span className="text-[#FF6B2C]"> Engagement Model</span>
          </h2>

          {/* Description in balanced dark neutral */}
          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Every organization has different analytics and reporting requirements. Whether you need to hire dedicated Power BI developers, engage part-time support, or partner with a Power BI development team, Softree Technology offers Power BI development services aligned with your project scope and business goals.
          </p>
        </div>

        {/* Squeeze Carousel with 5 engagement models */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="Power BI Developer Engagement Models"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default HirePowerBIDevelopersEngagementModels;
