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
    id: "dedicated-ai-development-team",
    category: "Model 01 · Dedicated Team",
    title: "Dedicated AI Development Team",
    shortTitle: "Dedicated AI Team",
    description:
      "Work with dedicated AI engineers, developers, and technical specialists who integrate with your organization to build and improve AI-powered applications.",
    bullets: [
      "Long-term AI delivery",
      "Product improvements",
      "Enterprise AI talent",
      "Direct collaboration",
    ],
    bulletTitle: "SUITABLE FOR",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={0}
        totalParts={5}
      />
    ),
  },
  {
    id: "project-based-ai-development",
    category: "Model 02 · Defined Scope",
    title: "Project-Based AI Development",
    shortTitle: "Project-Based Delivery",
    description:
      "Engage Softree for a defined AI application development project, from technical planning and architecture to implementation, testing, and deployment.",
    bullets: [
      "Custom AI apps",
      "Generative AI builds",
      "AI agent projects",
      "RAG implementation",
    ],
    bulletTitle: "SUITABLE FOR",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={1}
        totalParts={5}
      />
    ),
  },
  {
    id: "ai-consulting-and-prototyping",
    category: "Model 03 · Discovery & POC",
    title: "AI Consulting & Prototyping",
    shortTitle: "Consulting & Prototyping",
    description:
      "Explore AI opportunities, assess technical feasibility, validate use cases, and develop prototypes before committing to full application development.",
    bullets: [
      "AI solution discovery",
      "LLM feasibility checks",
      "POC development",
      "Architecture planning",
    ],
    bulletTitle: "SUITABLE FOR",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={2}
        totalParts={5}
      />
    ),
  },
  {
    id: "ongoing-development-and-support",
    category: "Model 04 · Continuous Care",
    title: "Ongoing Development & Support",
    shortTitle: "Ongoing Support",
    description:
      "Continue improving deployed AI applications through feature enhancements, model integration updates, application maintenance, and performance optimization.",
    bullets: [
      "App maintenance",
      "Model & API updates",
      "Feature enhancements",
      "Performance tuning",
    ],
    bulletTitle: "SUITABLE FOR",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={3}
        totalParts={5}
      />
    ),
  },
  {
    id: "hourly-ai-engineering-support",
    category: "Model 05 · Flexible Hours",
    title: "Hourly AI Engineering Support",
    shortTitle: "Hourly Support",
    description:
      "Access specialized technical expertise for AI integration, application enhancements, and development requirements.",
    bullets: [
      "AI integration help",
      "App enhancements",
      "Flexible hours",
      "On-demand experts",
    ],
    bulletTitle: "SUITABLE FOR",
    background: (
      <WavyBrandBackground
        className="absolute inset-0"
        partIndex={4}
        totalParts={5}
      />
    ),
  },
];

export function AIAppDevelopmentEngagementModels(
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
              ENGAGEMENT MODELS
            </span>
          </div>

          {/* Big Heading */}
          <h2
            className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}
          >
            AI App Development Engagement Models
          </h2>

          {/* Description */}
          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Choose an engagement model that aligns with your AI application requirements, development scope, technical complexity, and delivery goals. Softree provides flexible engineering support from initial AI development to ongoing application improvements.
          </p>
        </div>

        {/* Squeeze Carousel with 5 engagement models */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="AI Development Engagement Models"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default AIAppDevelopmentEngagementModels;
