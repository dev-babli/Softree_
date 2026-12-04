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
    id: "dedicated-power-apps-developers",
    category: "Dedicated Engagement",
    title: "Dedicated Power Apps Developers",
    shortTitle: "Dedicated Developers",
    description:
      "Hire dedicated Power Apps developers who work as an extension of your team to build, customize, and maintain business applications tailored to your workflows and operational requirements. Best For: Long-term Power Apps initiatives, continuous application enhancements, and organizations looking to expand their internal development capacity.",
    bullets: [
      "Dedicated development resources",
      "Direct team collaboration",
      "Ongoing application development and support",
      "Flexible resource allocation",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Hire Dedicated Power Apps Developers",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={5} />
    ),
  },
  {
    id: "project-based-power-apps-development",
    category: "Fixed-Scope Delivery",
    title: "Project-Based Power Apps Development",
    shortTitle: "Project-Based Delivery",
    description:
      "Get experienced Power Apps developers for clearly defined projects, from custom business application development to workflow automation and Microsoft Dataverse integration. Best For: Custom Power Apps development, business process digitization, application modernization, and specific Power Platform implementation projects.",
    bullets: [
      "Clearly defined project scope",
      "Dedicated technical expertise",
      "Milestone-based delivery",
      "Flexible project timelines",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Discuss Your Power Apps Project",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={1} totalParts={5} />
    ),
  },
  {
    id: "power-apps-team-augmentation",
    category: "On-Demand Capacity",
    title: "Power Apps Team Augmentation",
    shortTitle: "Team Augmentation",
    description:
      "Strengthen your existing development team with skilled Power Apps professionals who can support ongoing projects, handle development tasks, and help accelerate delivery. Best For: Teams that need additional Power Platform expertise or temporary development capacity.",
    action: "Augment Your Development Team",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={2} totalParts={5} />
    ),
  },
  {
    id: "power-apps-consulting-development",
    category: "Advisory & Implementation",
    title: "Power Apps Consulting & Development",
    shortTitle: "Consulting & Development",
    description:
      "Get expert guidance from experienced Power Apps developers to plan, design, and implement solutions that align with your business processes. Softree helps you select the right Power Platform approach and turn business requirements into functional applications. Best For: Businesses planning new Power Apps solutions, improving existing applications, or seeking expert technical guidance.",
    bullets: [
      "Power Apps architecture and consulting",
      "Canvas and model-driven app development",
      "Dataverse solution design",
      "Power Platform implementation guidance",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Get Power Apps Consulting",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={3} totalParts={5} />
    ),
  },
  {
    id: "power-apps-maintenance-support",
    category: "Ongoing Optimization",
    title: "Power Apps Maintenance & Support",
    shortTitle: "Maintenance & Support",
    description:
      "Keep your business applications reliable and efficient with ongoing Power Apps maintenance and support. Our developers help troubleshoot issues, enhance application functionality, optimize performance, and adapt solutions as your business requirements evolve. Best For: Organizations with existing Power Apps that need continuous improvements, maintenance, and technical assistance.",
    bullets: [
      "Application monitoring and troubleshooting",
      "Bug fixes and performance optimization",
      "Feature enhancements and updates",
      "Ongoing technical support",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Get Power Apps Support",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={4} totalParts={5} />
    ),
  },
];

export function HirePowerAppsEngagementModels(props: DemoProps) {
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
              FLEXIBLE WAYS TO ENGAGE POWER APPS DEVELOPERS
            </span>
          </div>

          {/* Big Heading */}
          <h2 className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}>
            <span>Choose the Right Power Apps Development</span>
            <span className="text-[#FF6B2C]"> Engagement Model</span>
          </h2>

          {/* Description */}
          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Every business has different application development needs. Whether you need dedicated Power Apps developers to extend your existing team or specialized resources for a specific project, Softree offers flexible engagement models to help you build, customize, and scale business applications using Microsoft Power Apps and the Power Platform.
          </p>
        </div>

        {/* Squeeze Carousel */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="Flexible Power Apps Engagement Models"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default HirePowerAppsEngagementModels;
