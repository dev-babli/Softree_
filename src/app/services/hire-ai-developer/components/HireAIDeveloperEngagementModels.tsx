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
    id: "dedicated-ai-developers",
    category: "Dedicated Engagement",
    title: "Dedicated AI Developers",
    shortTitle: "Dedicated Developers",
    description:
      "Hire dedicated offshore AI developers who work inside your product sprints to build, fine-tune, and maintain LLM and ML systems. Best For: Long-term AI product roadmaps, continuous model iteration, and scaling your engineering team.",
    bullets: [
      "Dedicated AI & ML Engineers",
      "Direct Sprint & Slack Collaboration",
      "Continuous Eval & Model Tuning",
      "Flexible Resource Allocation",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Hire Dedicated AI Developers",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={5} />
    ),
  },
  {
    id: "project-based-ai-delivery",
    category: "Fixed-Scope Delivery",
    title: "Project-Based AI Delivery",
    shortTitle: "Project-Based Delivery",
    description:
      "Get end-to-end AI engineering for defined milestones, clear accuracy benchmarks, and predictable launch timelines. Best For: Custom RAG copilots, AI agents, document automation, and rapid POC-to-production builds.",
    bullets: [
      "Defined Scope & Milestones",
      "RAG, Agents & API Delivery",
      "Automated Eval Benchmarks",
      "Predictable Launch Execution",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Discuss Your AI Project",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={1} totalParts={5} />
    ),
  },
  {
    id: "ai-team-augmentation",
    category: "On-Demand Capacity",
    title: "AI Team Augmentation",
    shortTitle: "Team Augmentation",
    description:
      "Extend your existing engineering squad with vetted Python, LangChain, LangGraph, and ML developers who ship production AI features fast. Best For: Teams needing specialized generative AI skills for active product releases.",
    bullets: [
      "Vetted Generative AI Talent",
      "Seamless Git & MLOps Integration",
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
    id: "offshore-ai-development",
    category: "Offshore & White-Label",
    title: "Offshore AI Development",
    shortTitle: "Offshore Development",
    description:
      "Partner with an offshore AI engineering pod to build and maintain intelligent applications with transparent sprint reporting. Best For: Consulting firms, digital agencies, and product companies scaling AI delivery offshore.",
    bullets: [
      "Offshore AI Engineering Pods",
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
    id: "ai-consulting-mlops-support",
    category: "Advisory & Support",
    title: "AI Architecture & MLOps Support",
    shortTitle: "Consulting & Support",
    description:
      "Get senior AI engineering guidance for LLM selection, RAG accuracy tuning, guardrails, token cost reduction, and MLOps monitoring. Best For: Teams moving AI prototypes into reliable, cost-controlled production.",
    bullets: [
      "LLM & RAG Architecture Review",
      "Prompt & Retrieval Optimization",
      "Guardrails & Token Cost Tuning",
      "Ongoing MLOps Support",
    ],
    bulletTitle: "KEY BENEFITS",
    action: "Talk to Our AI Experts",
    href: "/contact",
    background: (
      <WavyBrandBackground className="absolute inset-0" partIndex={4} totalParts={5} />
    ),
  },
];

export function HireAIDeveloperEngagementModels(props: DemoProps) {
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
        <div className="mb-8 sm:mb-10 md:mb-12 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
            <span
              className={`${typography.caption.default} font-bold tracking-wider text-[#FF6B2C] uppercase font-mono`}
            >
              FLEXIBLE ENGAGEMENT WITH AI DEVELOPERS
            </span>
          </div>

          <h2 className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}>
            <span>Choose the Right AI Development</span>
            <span className="text-[#FF6B2C]"> Engagement Model</span>
          </h2>

          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Every product team has different AI and automation goals. Whether you want dedicated offshore AI developers embedded in your daily standups or a fixed-scope delivery squad, Softree offers flexible engagement models built around your roadmap.
          </p>
        </div>

        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="Flexible AI Developer Engagement Models"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default HireAIDeveloperEngagementModels;
