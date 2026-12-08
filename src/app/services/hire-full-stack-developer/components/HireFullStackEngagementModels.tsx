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
    id: "dedicated-full-stack-developers",
    category: "Dedicated Engagement",
    title: "Dedicated Full Stack Developers",
    shortTitle: "Dedicated Developers",
    description:
      "Hire dedicated offshore full stack developers who embed into your sprints to build, maintain, and scale web and cloud applications. Best For: Long-term product roadmaps, continuous feature delivery, and growing engineering teams.",
    bullets: [
      "Dedicated Full Stack Engineers",
      "Direct Sprint & Slack Collaboration",
      "Ongoing Product Maintenance",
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
    id: "project-based-full-stack-delivery",
    category: "Fixed-Scope Delivery",
    title: "Project-Based Full Stack Delivery",
    shortTitle: "Project-Based Delivery",
    description:
      "Get end-to-end full stack development for defined milestones, clear deliverables, and predictable launch timelines. Best For: MVP builds, SaaS portals, API integrations, and legacy web app modernization.",
    bullets: [
      "Defined Scope & Milestones",
      "Frontend, Backend & Cloud Delivery",
      "Automated QA & Testing",
      "Predictable Execution Timeline",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Discuss Your Project",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={1} totalParts={5} />
    ),
  },
  {
    id: "full-stack-team-augmentation",
    category: "On-Demand Capacity",
    title: "Team Augmentation",
    shortTitle: "Team Augmentation",
    description:
      "Extend your internal engineering squad with vetted React, Next.js, Node.js, and Python developers who ship code from day one. Best For: Teams needing extra velocity for upcoming product launches or backlog reduction.",
    bullets: [
      "Vetted Full Stack Talent",
      "Seamless Git & CI/CD Integration",
      "Fast Team Scaling",
      "Zero Recruitment Overhead",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Extend Your Team",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={2} totalParts={5} />
    ),
  },
  {
    id: "offshore-full-stack-development",
    category: "Offshore & White-Label",
    title: "Offshore Full Stack Development",
    shortTitle: "Offshore Development",
    description:
      "Partner with an offshore full stack engineering pod to build and maintain client-facing web platforms with transparent sprint reporting. Best For: Digital agencies, consultancies, and product companies scaling offshore.",
    bullets: [
      "Offshore Engineering Pods",
      "Cost-Effective Delivery",
      "Timezone-Aligned Overlap",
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
    id: "full-stack-consulting-support",
    category: "Advisory & Support",
    title: "Architecture & Modernization Support",
    shortTitle: "Consulting & Support",
    description:
      "Get senior engineering guidance for frontend/backend architecture, database tuning, API security, and legacy app refactoring. Best For: Businesses upgrading older web portals or optimizing performance and Core Web Vitals.",
    bullets: [
      "Full Stack Architecture Review",
      "Legacy App Modernization",
      "API & Database Optimization",
      "Ongoing Technical Support",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Talk to Our Experts",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={4} totalParts={5} />
    ),
  },
];

export function HireFullStackEngagementModels(props: DemoProps) {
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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
            <span
              className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
            >
              FLEXIBLE ENGAGEMENT WITH FULL STACK DEVELOPERS
            </span>
          </div>

          <h2 className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}>
            <span>Choose the Right Full Stack Development</span>
            <span className="text-[#FF6B2C]"> Engagement Model</span>
          </h2>

          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Every product team has different roadmap and engineering needs. Whether you want dedicated offshore full stack developers embedded in your daily standups or a fixed-scope delivery squad, Softree offers flexible engagement models built around your goals.
          </p>
        </div>

        {/* Squeeze Carousel */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="Flexible Full Stack Engagement Models"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default HireFullStackEngagementModels;
