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
          HEALTHCARE FABRIC MIGRATION CASE STUDIES
        </span>
      </div>
      <span className={`${typography.heading.h2} text-slate-900 leading-tight text-left`}>
        Healthcare <span className="text-orange-600">Data &amp; Fabric Success Stories</span>
      </span>
    </div>
  ),

  description:
    "Explore how our Microsoft Fabric and healthcare data engineers help hospitals, clinics, and health tech teams modernize warehouses, unify clinical data, and accelerate analytics.",

  items: [
    {
      id: "predictive-hospital-bed-occupancy-analytics",
      title: "Predictive Hospital Bed Occupancy Analytics",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Unified inpatient EHR feeds into a lakehouse forecasting bed demand, ICU utilization, and discharge readiness.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "94%", label: "Occupancy Forecast Accuracy" },
              { value: "35%", label: "Less Boarding Delay" },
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
      href: "/case-studies/predictive-hospital-bed-occupancy-analytics",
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
      id: "ai-powered-emergency-department-performance-analytics",
      title: "AI-Powered Emergency Department Performance Analytics",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Replaced fragmented ED reporting with real-time streaming analytics and Power BI clinical dashboards.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "Real-Time", label: "ED Triage Visibility" },
              { value: "28%", label: "Faster Patient Throughput" },
            ].map((result, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs">
                <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[75px]">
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
            preset: "Lava",
          }}
        />
      ),
    },
    {
      id: "operating-room-scheduling-optimization-agent",
      title: "Operating Room Scheduling Optimization Agent",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Connected surgical schedules and clinical data pipelines to optimize operating room block utilization.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "22%", label: "Higher OR Utilization" },
              { value: "Automated", label: "Block Reallocation" },
            ].map((result, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs">
                <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[75px]">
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
      href: "/case-studies/operating-room-scheduling-optimization-agent",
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
      id: "wellkies-healthcare-consultation-platform",
      title: "Wellkies Healthcare Consultation Platform",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Delivered a unified telehealth consultation platform streamlining patient booking, virtual visits, and records.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "End-to-End", label: "Telehealth Workflow" },
              { value: "HIPAA-Ready", label: "Patient Data Architecture" },
            ].map((result, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs">
                <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[85px]">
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
      href: "/case-studies/wellkies-healthcare-consultation-platform",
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
  ],
};

export default function HealthcareFabricCaseStudies() {
  return (
    <div className="relative bg-transparent flex flex-col items-center py-8 md:py-12 border-b border-slate-100">
      <div className="w-full">
        <Gallery4
          {...caseStudyData}
          action={
            <FlowButton
              href="/case-studies"
              text="Explore Healthcare Case Studies"
              variant="orange-filled"
              className={`py-3 px-6 ${typography.button.sm} shadow-md`}
            />
          }
        />
      </div>
    </div>
  );
}
