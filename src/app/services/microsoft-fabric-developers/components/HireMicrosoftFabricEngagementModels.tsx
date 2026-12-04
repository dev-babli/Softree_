"use client";

import React, { useState, useEffect } from "react";
import { SqueezeCarousel, type SqueezeSlide } from "@/components/ui/carousel-squeeze";
import { WavyBrandBackground } from "@/components/ui/wavy-brand-background";
import { typography } from "@/lib/typography";

export const settings = {
  height: 560,
  radius: 18,
  duration: 700,
  hoverGrow: true,
  openOnHover: true,
  autoplay: false,
  interval: 6000,
  controls: false,
};

type DemoProps = Partial<typeof settings>;

const slides: SqueezeSlide[] = [
  {
    id: "dedicated-microsoft-fabric-developers",
    category: "Dedicated Engagement",
    title: "Dedicated Microsoft Fabric Developers",
    shortTitle: "Dedicated Developers",
    description:
      "Hire dedicated Microsoft Fabric developers who work alongside your internal team to build, manage, and optimize modern data platforms. Best For: Long-term data engineering initiatives, continuous platform development, and expanding your existing team.",
    bullets: [
      "Dedicated Data Engineering Resources",
      "Direct Team Collaboration",
      "Ongoing Development Support",
      "Flexible Resource Allocation",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Hire Dedicated Developers",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={5} />
    ),
  },
  {
    id: "project-based-fabric-development",
    category: "Fixed-Scope Delivery",
    title: "Project-Based Fabric Development",
    shortTitle: "Project-Based Delivery",
    description:
      "Get specialized Microsoft Fabric development services for defined projects, with clear deliverables, milestones, and implementation timelines. Best For: Lakehouse implementation, data warehouse development, pipeline creation, and platform modernization.",
    bullets: [
      "Defined Project Scope",
      "Milestone-Based Delivery",
      "Specialized Fabric Expertise",
      "Predictable Project Execution",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Discuss Your Project",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={1} totalParts={5} />
    ),
  },
  {
    id: "fabric-team-augmentation",
    category: "On-Demand Capacity",
    title: "Team Augmentation",
    shortTitle: "Team Augmentation",
    description:
      "Extend your existing data engineering team with experienced Microsoft Fabric developers who can support your current projects and technical requirements. Best For: Organizations that need additional technical capacity or specialized Fabric skills for ongoing projects.",
    bullets: [
      "Skilled Fabric Developers",
      "Seamless Team Integration",
      "Flexible Team Scaling",
      "Faster Project Execution",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Extend Your Team",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={2} totalParts={5} />
    ),
  },
  {
    id: "offshore-microsoft-fabric-development",
    category: "Offshore & White-Label",
    title: "Offshore Microsoft Fabric Development",
    shortTitle: "Offshore Development",
    description:
      "Work with an offshore Microsoft Fabric development team to build and maintain data engineering solutions with flexible collaboration and delivery support. Best For: Consulting firms, system integrators, and businesses looking for offshore data engineering capabilities.",
    bullets: [
      "Offshore Development Resources",
      "Cost-Effective Engagement",
      "Flexible Collaboration",
      "White-Label Delivery Support",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Explore Offshore Hiring",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={3} totalParts={5} />
    ),
  },
  {
    id: "microsoft-fabric-consulting-support",
    category: "Advisory & Support",
    title: "Microsoft Fabric Consulting & Development Support",
    shortTitle: "Consulting & Support",
    description:
      "Get expert guidance and technical assistance for Microsoft Fabric architecture, implementation, migration, optimization, and ongoing platform improvements. Best For: Businesses planning Microsoft Fabric adoption, migrating legacy data platforms, or improving existing Fabric environments.",
    bullets: [
      "Fabric Architecture Guidance",
      "Data Platform Modernization",
      "Performance Optimization",
      "Ongoing Technical Assistance",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Talk to Our Experts",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={4} totalParts={5} />
    ),
  },
];

export function HireMicrosoftFabricEngagementModels(props: DemoProps) {
  const [carouselHeight, setCarouselHeight] = useState<number | string>(560);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCarouselHeight(700);
        setIsTouchDevice(true);
      } else if (width < 1024) {
        setCarouselHeight(620);
        setIsTouchDevice(true);
      } else {
        setCarouselHeight(560);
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
    <section className="w-full bg-white py-12 sm:py-16 md:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-8 sm:mb-10 md:mb-12 max-w-4xl">
          {/* Eyebrow Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
            <span
              className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
            >
              FLEXIBLE ENGAGEMENT WITH MICROSOFT FABRIC DEVELOPERS
            </span>
          </div>

          {/* Big Heading */}
          <h2 className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}>
            <span>Choose the Right Microsoft Fabric Development</span>
            <span className="text-[#FF6B2C]"> Engagement Model</span>
          </h2>

          {/* Description */}
          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Every organization has different data engineering and analytics requirements. Whether you need dedicated Microsoft Fabric developers to extend your existing team or specialized resources for a specific data project, Softree offers flexible engagement models to support your goals.
          </p>
        </div>

        {/* Squeeze Carousel */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="Flexible Microsoft Fabric Engagement Models"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default HireMicrosoftFabricEngagementModels;
