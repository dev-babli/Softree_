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
    id: "repetitive-administrative-workflows",
    category: "Workflow Efficiency",
    title: "Repetitive Administrative Workflows",
    shortTitle: "Administrative Workflows",
    description:
      "Manual administrative tasks consume valuable time and create delays across healthcare operations. AI agents can assist with repetitive processes and workflow coordination.",
    bullets: [
      "Manual administrative task handling",
      "Repetitive data entry and processing",
      "Delays in routine workflow execution",
      "Time-consuming task coordination",
    ],
    bulletTitle: "CHALLENGE AREAS",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={0} totalParts={5} />,
  },
  {
    id: "disconnected-healthcare-systems",
    category: "System Integration",
    title: "Disconnected Healthcare Systems",
    shortTitle: "Disconnected Systems",
    description:
      "Fragmented healthcare applications and data sources make it difficult to coordinate workflows and access information efficiently.",
    bullets: [
      "Disconnected healthcare applications",
      "Limited system interoperability",
      "Siloed organizational information",
      "Complex enterprise integrations",
    ],
    bulletTitle: "CHALLENGE AREAS",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={1} totalParts={5} />,
  },
  {
    id: "complex-information-retrieval",
    category: "Knowledge Access",
    title: "Complex Information Retrieval",
    shortTitle: "Information Retrieval",
    description:
      "Finding relevant information across documents, databases, and organizational knowledge sources can be time-consuming.",
    bullets: [
      "Scattered organizational documents",
      "Manual information searches",
      "Limited knowledge accessibility",
      "Difficulty retrieving relevant context",
    ],
    bulletTitle: "CHALLENGE AREAS",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={2} totalParts={5} />,
  },
  {
    id: "limited-workflow-coordination",
    category: "Process Automation",
    title: "Limited Workflow Coordination",
    shortTitle: "Workflow Coordination",
    description:
      "Multi-step healthcare processes involving different systems and teams can be difficult to manage without intelligent automation.",
    bullets: [
      "Multi-step process dependencies",
      "Manual task handoffs",
      "Limited cross-system coordination",
      "Delayed workflow execution",
    ],
    bulletTitle: "CHALLENGE AREAS",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={3} totalParts={5} />,
  },
  {
    id: "ai-governance-human-oversight",
    category: "Governance & Safety",
    title: "AI Governance & Human Oversight",
    shortTitle: "AI Governance",
    description:
      "Healthcare AI workflows require appropriate access controls, output validation, and human oversight to support responsible implementation.",
    bullets: [
      "Sensitive healthcare information",
      "Access and permission management",
      "AI output validation",
      "Human approval requirements",
    ],
    bulletTitle: "CHALLENGE AREAS",
    action: "Explore Healthcare Software Testing Services",
    href: "/industries/healthcare-software-testing-services",
    background: <WavyBrandBackground className="absolute inset-0" partIndex={4} totalParts={5} />,
  },
];

export function HealthcareAgenticAiReadinessBanner(props: BannerProps) {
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
              HEALTHCARE AGENTIC AI CHALLENGES
            </span>
          </div>

          {/* Big Heading: Dark Charcoal / Black + Softree Orange Highlight */}
          <h2 className={`mt-4 ${typography.heading.h2} text-[#0f172a] leading-[1.12]`}>
            <span>Overcoming Healthcare Workflow</span>
            <span className="text-[#FF6B2C]"> Challenges with AI Agents</span>
          </h2>

          {/* Description in balanced dark neutral */}
          <p className={`mt-5 ${typography.description.default} text-slate-600 max-w-3xl`}>
            Healthcare organizations face complex workflows, disconnected systems, and growing information demands. Agentic AI can help streamline operations, coordinate tasks, and improve access to relevant information.
          </p>
        </div>

        {/* Squeeze Carousel with controls turned off and clean panels */}
        <div className="w-full">
          <SqueezeCarousel
            slides={slides}
            label="Healthcare Agentic AI Challenges"
            accent="#FF6B2C"
            accentForeground="#ffffff"
            {...options}
          />
        </div>
      </div>
    </section>
  );
}

export default HealthcareAgenticAiReadinessBanner;
