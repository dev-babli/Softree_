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
          HEALTHCARE POWER PLATFORM CASE STUDIES
        </span>
      </div>
      <span className={`${typography.heading.h2} text-slate-900 leading-tight text-left`}>
        Healthcare <span className="text-orange-600">Power Platform Success Stories</span>
      </span>
    </div>
  ),

  description:
    "Explore how our Microsoft Power Platform engineers help hospitals, labs, and clinics automate prior authorizations, appointments, pathology workflows, and hospital analytics.",

  items: [
    {
      id: "ai-powered-healthcare-prior-authorization-agent",
      title: "AI-Powered Healthcare Prior Authorization Agent",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Automated prior-authorization packet extraction, payer rule checks, and approval routing to eliminate manual clinical bottlenecks.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "75%", label: "Faster Prior Auth Turnaround" },
              { value: "Automated", label: "Payer & EHR Workflow" },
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
      href: "/case-studies/ai-powered-healthcare-prior-authorization-agent",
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
      id: "ai-powered-patient-appointment-and-follow-up-automation",
      title: "AI-Powered Patient Appointment & Follow-Up Automation",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Streamlined patient scheduling, automated reminders, and post-visit follow-ups integrated directly with clinic workflows.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "45%", label: "Fewer No-Show Appointments" },
              { value: "24/7", label: "Automated Patient Follow-Up" },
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
      href: "/case-studies/ai-powered-patient-appointment-and-follow-up-automation",
      bgComponent: (
        <AnimatedGradient
          config={{
            preset: "Lava",
          }}
        />
      ),
    },
    {
      id: "labtrack-pro-pathology-report-management",
      title: "LabTrack Pro Pathology Report Management",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Built a structured pathology sample tracking and automated report distribution platform for diagnostic lab teams.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "Real-Time", label: "Sample Chain Tracking" },
              { value: "60%", label: "Faster Report Turnaround" },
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
      href: "/case-studies/labtrack-pro-pathology-report-management",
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
      id: "smart-hospital-analytics-platform",
      title: "Smart Hospital Analytics Platform",
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            Unified hospital operations, bed utilization, and Power BI executive clinical dashboards into one governed analytics platform.
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { value: "Unified", label: "Hospital Operations BI" },
              { value: "HIPAA-Ready", label: "Clinical Data Platform" },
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
      href: "/case-studies/smart-hospital-analytics-platform",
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

export default function HealthcarePowerPlatformCaseStudies() {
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
