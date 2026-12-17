"use client";

import React from "react";
import { Gallery4, Gallery4Props } from "@/components/blocks/gallery4";
import { FlowButton } from "@/components/ui/flow-button";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { typography } from "@/lib/typography";

const caseStudyData: Gallery4Props = {
  title: (
    <div className="flex flex-col items-start">
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-200 bg-orange-50 ${typography.caption.default} text-[#FF6B00] uppercase mb-4 w-fit`}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></div>
        CLIENT SUCCESS STORIES
      </div>
      <span className={`${typography.heading.h2} text-slate-900 leading-tight text-left`}>
        Healthcare Data &amp; Success Stories:{" "}
        <span className="text-orange-600">Turning Data into Actionable Insights</span>
      </span>
    </div>
  ),

  description:
    "Explore how healthcare organizations can use data engineering, business intelligence, and AI solutions to improve operational visibility, modernize data environments, and make informed decisions.",

  items: [
    {
      id: "ai-prior-authorization",
      title: "AI-Powered Prior Authorization",
      description: (
        <div className="space-y-2.5 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Challenge
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              Manual prior authorization creates significant care delays and paperwork.
            </span>
          </div>
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Solution
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              Intelligent data extraction and automated prior authorization workflows.
            </span>
          </div>
        </div>
      ),
      href: "/case-studies/ai-powered-healthcare-prior-authorization-agent",
      bgComponent: (
        <AnimatedGradient
          config={{
            preset: "custom",
            color1: "#050505",
            color2: "#FF4500",
            color3: "#050505",
            rotation: 0,
            proportion: 33,
            scale: 0.48,
            speed: 39,
            distortion: 4,
            swirl: 65,
            swirlIterations: 5,
            softness: 100,
            offset: -235,
            shape: "Edge",
            shapeSize: 48,
          }}
        />
      ),
    },
    {
      id: "healthcare-knowledge-intelligence",
      title: "Healthcare Knowledge Intelligence",
      description: (
        <div className="space-y-2.5 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Challenge
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              Healthcare professionals search across massive siloed data for answers.
            </span>
          </div>
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Solution
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              RAG healthcare knowledge assistant connecting EHR data with conversational AI.
            </span>
          </div>
        </div>
      ),
      href: "/case-studies/healthcare-patient-intelligence-platform",
      bgComponent: <AnimatedGradient config={{ preset: "Lava" }} />,
    },
    {
      id: "intelligent-document-processing",
      title: "Intelligent Document Processing",
      description: (
        <div className="space-y-2.5 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Challenge
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              High-volume records and claims require extensive manual classification.
            </span>
          </div>
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Solution
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              AI document understanding and automated structured data extraction.
            </span>
          </div>
        </div>
      ),
      href: "/case-studies",
      bgComponent: (
        <AnimatedGradient
          config={{
            preset: "custom",
            color1: "#050505",
            color2: "#FF6B00",
            color3: "#1a0b04",
            rotation: -50,
            proportion: 1,
            scale: 0.01,
            speed: 30,
            distortion: 0,
            swirl: 50,
            swirlIterations: 16,
            softness: 47,
            offset: -299,
            shape: "Checks",
            shapeSize: 45,
          }}
        />
      ),
    },
    {
      id: "healthcare-ai-test-automation",
      title: "Healthcare AI Test Automation",
      description: (
        <div className="space-y-2.5 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Challenge
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              Manual QA across patient management platforms caused delivery delays and compliance risks.
            </span>
          </div>
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Solution
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              Autonomous AI test automation suite ensuring HIPAA compliance and zero-defect EHR workflows.
            </span>
          </div>
        </div>
      ),
      href: "/case-studies",
      bgComponent: (
        <AnimatedGradient
          config={{
            preset: "custom",
            color1: "#FF7300",
            color2: "#000000",
            color3: "#000000",
            rotation: 0,
            proportion: 63,
            scale: 0.75,
            speed: 30,
            distortion: 5,
            swirl: 61,
            swirlIterations: 5,
            softness: 100,
            offset: -168,
            shape: "Checks",
            shapeSize: 28,
          }}
        />
      ),
    },
    {
      id: "ai-healthcare-operations-platform",
      title: "AI Healthcare Operations Platform",
      description: (
        <div className="space-y-2.5 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Challenge
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              High administrative overhead and scheduling friction created significant operational delays.
            </span>
          </div>
          <div className="flex items-start gap-2.5 text-xs">
            <span
              className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
            >
              Solution
            </span>
            <span className={`text-white/90 ${typography.body.sm}`}>
              AI orchestration platform with intelligent agents automating workflows and appointment dispatch.
            </span>
          </div>
        </div>
      ),
      href: "/case-studies",
      bgComponent: (
        <AnimatedGradient
          config={{
            preset: "custom",
            color1: "#0a0a0a",
            color2: "#FF5500",
            color3: "#150800",
            rotation: 45,
            proportion: 40,
            scale: 0.5,
            speed: 35,
            distortion: 6,
            swirl: 70,
            swirlIterations: 8,
            softness: 90,
            offset: 120,
            shape: "Edge",
            shapeSize: 35,
          }}
        />
      ),
    },
  ],
};

export function HealthcareDataAiSuccessStories() {
  return (
    <div className="relative bg-white flex flex-col items-center -mt-4 md:-mt-8 -mb-8 md:-mb-12">
      <div className="w-full">
        <Gallery4
          {...caseStudyData}
          action={
            <FlowButton
              href="/case-studies"
              text="Explore Healthcare Case Studies"
              variant="orange-filled"
              className="py-3 px-6 text-xs sm:text-sm font-bold shadow-md"
            />
          }
        />
      </div>
    </div>
  );
}

export default HealthcareDataAiSuccessStories;
