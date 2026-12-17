"use client";

import React from "react";
import { Gallery4, Gallery4Props } from "@/components/blocks/gallery4";
import { FlowButton } from "@/components/ui/flow-button";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { typography } from "@/lib/typography";

const renderCaseStudyDescription = (challenge: string, solution: string) => (
  <div className="space-y-2.5 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
    <div className="flex items-start gap-2.5 text-xs">
      <span
        className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
      >
        Challenge
      </span>
      <span className={`text-white/90 ${typography.body.sm}`}>
        {challenge}
      </span>
    </div>
    <div className="flex items-start gap-2.5 text-xs">
      <span
        className={`text-[#FF6B2C] ${typography.caption.meta} font-bold uppercase tracking-wider shrink-0 mt-0.5 w-[75px]`}
      >
        Solution
      </span>
      <span className={`text-white/90 ${typography.body.sm}`}>
        {solution}
      </span>
    </div>
  </div>
);

const HEALTHCARE_CASE_STUDIES = [
  {
    id: "healthcare-patient-intelligence-platform",
    title: "Healthcare Patient Intelligence Platform",
    challenge:
      "Fragmented EMR, EHR, claims, and operational data across hospitals slowed executive reporting and visibility into high-risk patients.",
    solution:
      "Microsoft Fabric healthcare intelligence platform consolidating EHR/FHIR and claims data—reducing claims denials from 18% to 8% and reporting from 14 days to 1 day.",
    href: "/case-studies/healthcare-patient-intelligence-platform",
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
    id: "ai-powered-healthcare-prior-authorization-agent",
    title: "AI-Powered Healthcare Prior Authorization Agent",
    challenge:
      "High prior authorization volumes relied on manual coordination and manual document review across providers, administrative teams, and payers.",
    solution:
      "AI-powered prior authorization solution built with Microsoft Power Apps, Dataverse, and Copilot Studio to validate requests and automate workflows.",
    href: "/case-studies/ai-powered-healthcare-prior-authorization-agent",
    bgComponent: <AnimatedGradient config={{ preset: "Lava" }} />,
  },
  {
    id: "ai-powered-patient-appointment-and-follow-up-automation",
    title: "AI-Powered Patient Appointment & Follow-Up Automation",
    challenge:
      "Manual appointment scheduling, patient communication, and fragmented care coordination created administrative delays across a multi-hospital network.",
    solution:
      "AI agents on Power Platform, Copilot Studio, and Azure OpenAI automating scheduling and follow-ups—cutting scheduling effort by 58% and admin work by 72%.",
    href: "/case-studies/ai-powered-patient-appointment-and-follow-up-automation",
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
    id: "ai-powered-healthcare-operations-knowledge-assistant",
    title: "AI-Powered Healthcare Operations Knowledge Assistant",
    challenge:
      "Appointment procedures, follow-up guidelines, and operational SOPs were scattered across disconnected repositories, requiring manual searches.",
    solution:
      "Azure OpenAI & Azure AI Search RAG knowledge assistant with React and FastAPI—reducing document search time by up to 35% with source traceability.",
    href: "/case-studies/ai-powered-healthcare-operations-knowledge-assistant",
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
    id: "ai-healthcare-patient-care-coordinator",
    title: "AI Healthcare Patient Care Coordinator",
    challenge:
      "Routine patient coordination created repetitive administrative work, delayed responses, and limited support availability across care teams.",
    solution:
      "Voice-first AI Patient Care Coordinator built with Amazon Nova 2 Sonic, Amazon Bedrock, and AgentCore to automate routine appointments and follow-ups.",
    href: "/case-studies/ai-healthcare-patient-care-coordinator",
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
];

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
        Healthcare Agentic AI &amp; Success Stories:{" "}
        <span className="text-orange-600">Intelligent Automation for Healthcare</span>
      </span>
    </div>
  ),

  description:
    "Explore how agentic AI solutions can help healthcare organizations automate administrative workflows, improve information access, and streamline document processing through intelligent AI agents.",

  items: HEALTHCARE_CASE_STUDIES.map((story) => ({
    id: story.id,
    title: story.title,
    description: renderCaseStudyDescription(story.challenge, story.solution),
    href: story.href,
    bgComponent: story.bgComponent,
  })),
};

export function HealthcareAgenticAiSuccessStories() {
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

export default HealthcareAgenticAiSuccessStories;
