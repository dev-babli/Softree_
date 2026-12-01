"use client";

import React from "react";
import { Gallery4, Gallery4Props } from "@/components/blocks/gallery4";
import { FlowButton } from "@/components/ui/flow-button";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { typography } from "@/lib/typography";

export const caseStudyDataList = [
  {
    id: "smart-hospital-analytics-platform",
    title: "Smart Hospital Analytics Platform",
    summary:
      "An enterprise-grade Power BI dashboard for real-time patient admissions tracking, resource allocation, and clinical analytics.",
    impact:
      "Enhanced hospital operational efficiency by 40% and improved patient admissions forecasting accuracy.",
    tech: ["Power BI", "Data Analytics", "Azure Data Factory", "EHR Integration"],
    image: "/images/case-study/power-apps/hr.webp",
    href: "/case-studies/smart-hospital-analytics-platform",
    results: [
      { value: "40%", label: "Operational Efficiency" },
      { value: "Real-Time", label: "Admissions Tracking" },
    ],
  },
  {
    id: "healthcare-revenue-cycle-intelligence-dashboard",
    title: "Healthcare Revenue Intelligence",
    summary:
      "An analytics platform that cleanses, models, and visualizes complex medical billing data, identifying leakage points and optimizing revenue cycles.",
    impact:
      "Identified 15% revenue leakage and accelerated billing cycles by 40% using advanced data analysis.",
    tech: ["Power BI", "Azure Data Factory", "Data Modeling", "Billing Integration"],
    image: "/images/case-study/home/health.webp",
    href: "/case-studies/healthcare-revenue-cycle-intelligence-dashboard",
    results: [
      { value: "15%", label: "Revenue Leakage Found" },
      { value: "40%", label: "Faster Billing Cycles" },
    ],
  },
  {
    id: "ai-powered-itsm-analytics-platform",
    title: "AI-Powered ITSM Analytics Platform",
    summary:
      "Global enterprise unified ITSM operations with Microsoft Fabric and AI, reducing incident resolution time by 79% and achieving 99.2% SLA compliance.",
    impact:
      "Reduced incident resolution time by 79%, boosted SLA compliance to 99.2%, and cut manual reporting efforts by over 85%.",
    tech: [
      "Microsoft Fabric",
      "Power BI",
      "Azure Data Factory",
      "Azure Data Lake Storage",
    ],
    image: "/images/case-study/power-apps/itsm-analytics.webp",
    href: "/case-studies/ai-powered-itsm-analytics-platform",
    results: [
      { value: "79%", label: "Faster Resolution Time" },
      { value: "99.2%", label: "SLA Compliance" },
    ],
  },
  {
    id: "ai-based-fraud-detection-in-logistics",
    title: "AI-Based Fraud Detection in Logistics",
    summary:
      "A global logistics enterprise used AI-based fraud detection to identify suspicious orders, shipment patterns, and delivery activity while reducing fraud risk.",
    impact:
      "Transformed rule-based detection into behavioral AI analysis, reducing fraudulent shipments, financial losses, and manual investigation.",
    tech: ["Microsoft Power BI", "Microsoft Fabric", "Data Analytics", "DAX", "AI/ML"],
    image: "/images/case-study/power-apps/fraud-detection.webp",
    href: "/case-studies/ai-based-fraud-detection-in-logistics",
    results: [
      { value: "AI/ML", label: "Behavioral Fraud Analysis" },
      { value: "Reduced", label: "Fraudulent Shipments" },
    ],
  },
  {
    id: "hr-analytics-and-employee-experience-platform",
    title: "HR Analytics & Employee Experience Platform",
    summary:
      "A unified HR analytics portal consolidating workforce metrics, hiring pipeline data, and employee experience tracking across legacy databases.",
    impact:
      "Saved 80% reporting time, achieved 65% HR query deflection via AI, and secured 90% self-service adoption rate.",
    tech: ["Power BI", "Azure Data Lake", "Data Modeling", "AI Insights"],
    image: "/images/case-study/power-apps/hr-analytics.webp",
    href: "/case-studies/hr-analytics-and-employee-experience-platform",
    results: [
      { value: "80%", label: "Reporting Time Saved" },
      { value: "90%", label: "Self-Service Adoption" },
    ],
  },
];

const CARD_BACKGROUNDS: React.ReactNode[] = [
  <AnimatedGradient
    key="bg-1"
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
  />,
  <AnimatedGradient key="bg-2" config={{ preset: "Lava" }} />,
  <AnimatedGradient
    key="bg-3"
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
  />,
  <AnimatedGradient
    key="bg-4"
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
  />,
  <AnimatedGradient
    key="bg-5"
    config={{
      preset: "custom",
      color1: "#111111",
      color2: "#EA3C12",
      color3: "#0a0f1d",
      rotation: 45,
      proportion: 50,
      scale: 0.5,
      speed: 25,
      distortion: 3,
      swirl: 40,
      swirlIterations: 4,
      softness: 80,
      offset: -100,
      shape: "Checks",
      shapeSize: 35,
    }}
  />,
];

const galleryData: Gallery4Props = {
  title: (
    <div className="flex flex-col items-start">
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-200 bg-orange-50 ${typography.caption.default} text-[#FF6B00] uppercase mb-4 w-fit`}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></div>
        SSIS TO DATABRICKS MIGRATION SUCCESS STORIES
      </div>
      <span className={`${typography.heading.h2} text-slate-900 leading-tight text-left`}>
        Successful SSIS Migrations Built for{" "}
        <span className="text-orange-600">Modern Data Engineering</span>
      </span>
    </div>
  ) as any,

  description:
    "Explore how legacy SSIS workflows can be modernized with Databricks to improve ETL performance, simplify data integration, and build scalable data engineering platforms for evolving business needs.",

  items: caseStudyDataList.map((study, idx) => ({
    id: study.id,
    title: study.title,
    href: study.href,
    bgComponent: CARD_BACKGROUNDS[idx % CARD_BACKGROUNDS.length],
    description: (
      <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
        <p
          className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}
        >
          {study.summary}
        </p>
        <div className="flex flex-col gap-2.5">
          {study.results.map((result, rIdx) => (
            <div key={rIdx} className="flex items-center gap-2.5 text-xs">
              <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[65px]">
                {result.value}
              </span>
              <span
                className={`text-white/80 ${typography.caption.meta} uppercase tracking-wider`}
              >
                {result.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  })),
};

export function SsisToDatabricksSuccessStories() {
  return (
    <div className="relative bg-white flex flex-col items-center pt-8 md:pt-14 -mb-8 md:-mb-12">
      <div className="w-full">
        <Gallery4
          {...galleryData}
          action={
            <FlowButton
              href="/case-studies"
              text="View SSIS Migration Success Stories"
              variant="orange-filled"
              className="py-3 px-6 text-xs sm:text-sm font-bold shadow-md"
            />
          }
        />
      </div>
    </div>
  );
}

export default SsisToDatabricksSuccessStories;
