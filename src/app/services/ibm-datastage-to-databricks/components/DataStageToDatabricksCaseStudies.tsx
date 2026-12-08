"use client";

import React from "react";
import { Gallery4, Gallery4Props } from "@/components/blocks/gallery4";
import { FlowButton } from "@/components/ui/flow-button";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { typography } from "@/lib/typography";

const caseStudyData: Gallery4Props = {
  title: (
    <div className="flex flex-col items-start">
      <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
        <span className="typo-caption text-[#FF6B2C] uppercase">
          DATABRICKS MIGRATION CASE STUDIES
        </span>
      </div>
      <span className={`${typography.heading.h2} text-slate-900 leading-tight text-left`}>
        Databricks <span className="text-orange-600">Migration Success Stories</span>
      </span>
    </div>
  ) as any,

  description:
    "Explore how our offshore data engineering teams help digital agencies, consultancies, and technology leaders modernize data pipelines, analytics, and operational platforms.",

  items: [
    {
      id: "ai-powered-emergency-department-performance-analytics",
      title: "AI Emergency Department Performance Analytics",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            An intelligent healthcare analytics platform providing live operational visibility, surge forecasting, and automated clinical workflows.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "35%", label: "Less Patient Wait Time" },
              { value: "40%", label: "Less Manual Reporting" },
            ].map((result, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs">
                <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[45px]">
                  {result.value}
                </span>
                <span className={`text-white/80 ${typography.caption.meta} uppercase tracking-wider`}>
                  {result.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
      href: "/case-studies/ai-powered-emergency-department-performance-analytics",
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
            shapeSize: 45
          }}
        />
      ),
    },
    {
      id: "ai-powered-manufacturing-operations-platform",
      title: "AI-Powered Manufacturing Operations Platform",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Developed an AI-powered manufacturing operations platform that automates production planning, predicts equipment failures, and provides real-time operational intelligence.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "55%", label: "Manual Scheduling Reduction" },
              { value: "48%", label: "Unplanned Downtime Reduction" },
            ].map((result, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs">
                <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[45px]">
                  {result.value}
                </span>
                <span className={`text-white/80 ${typography.caption.meta} uppercase tracking-wider`}>
                  {result.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
      href: "/case-studies/ai-powered-manufacturing-operations-platform",
      bgComponent: <AnimatedGradient config={{ preset: "Lava" }} />,
    },
    {
      id: "ai-competitive-gap-report-businesses-outperform-competitors",
      title: "AI Competitive Gap Report That Helps Businesses Outperform Competitors",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Built an AI-powered Competitive Intelligence platform that automatically scans competitor websites, benchmarks capabilities, detects changes, and generates executive-ready reports.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "85%", label: "Manual Analysis Reduction" },
              { value: "< 2 Min", label: "Website Analysis Completed" },
            ].map((result, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs">
                <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[55px]">
                  {result.value}
                </span>
                <span className={`text-white/80 ${typography.caption.meta} uppercase tracking-wider`}>
                  {result.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
      href: "/case-studies/ai-competitive-gap-report-businesses-outperform-competitors",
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
            shapeSize: 28
          }}
        />
      ),
    },
    {
      id: "delivery-performance-sla-analytics-dashboard",
      title: "Delivery Performance & SLA Analytics Dashboard",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Built an end-to-end delivery performance and SLA analytics dashboard to monitor service-level compliance, turnaround times, and operational bottlenecks in real time.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "Real-Time", label: "SLA Compliance Tracking" },
              { value: "100%", label: "Unified Delivery Visibility" },
            ].map((result, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs">
                <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[65px]">
                  {result.value}
                </span>
                <span className={`text-white/80 ${typography.caption.meta} uppercase tracking-wider`}>
                  {result.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
      href: "/case-studies/delivery-performance-sla-analytics-dashboard",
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
            shapeSize: 48
          }}
        />
      ),
    }

  ],
};

export default function DataStageToDatabricksCaseStudies() {
  return (
    <div className="relative bg-transparent flex flex-col items-center py-8 md:py-12 border-b border-slate-100">
      <div className="w-full">
        <Gallery4
          {...caseStudyData}
          action={
            <FlowButton
              href="/case-studies"
              text="Explore Migration Case Studies"
              variant="orange-filled"
              className="py-3 px-6 text-xs sm:text-sm font-bold shadow-md"
            />
          }
        />
      </div>
    </div>
  );
}
