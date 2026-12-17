"use client";

import React from "react";
import { typography } from "@/lib/typography";
import TiltStackCards, { type TiltStackCard } from "@/components/ui/tilt-stack-cards";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { FlowButton } from "@/components/ui/flow-button";

const GRADIENT_CONFIGS = [
  {
    preset: "custom" as const,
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
    shape: "Edge" as const,
    shapeSize: 48,
  },
  {
    preset: "Lava" as const,
  },
  {
    preset: "custom" as const,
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
    shape: "Checks" as const,
    shapeSize: 45,
  },
  {
    preset: "custom" as const,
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
    shape: "Checks" as const,
    shapeSize: 28,
  },
  {
    preset: "custom" as const,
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
    shape: "Edge" as const,
    shapeSize: 35,
  },
  {
    preset: "Lava" as const,
    speed: 25,
    color1: "#FF8C00",
    color2: "#FF3B00",
    color3: "#050505",
  },
];

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #050505 0%, #5c1900 48%, #FF4500 80%, #050505 100%)",
  "linear-gradient(135deg, #0c0603 0%, #992200 45%, #FF6B2C 78%, #050505 100%)",
  "linear-gradient(135deg, #050505 0%, #4d1f00 50%, #FF6B00 82%, #1a0b04 100%)",
  "linear-gradient(135deg, #2b1200 0%, #8f3700 45%, #000000 85%)",
  "linear-gradient(135deg, #0a0a0a 0%, #662200 45%, #FF5500 75%, #150800 100%)",
  "linear-gradient(135deg, #050505 0%, #7a2900 48%, #FF8C00 80%, #050505 100%)",
];

const SERVICE_ITEMS = [
  {
    kicker: "01 — Patient Engagement",
    title: "Patient Engagement & Appointment Apps",
    description:
      "Develop mobile applications that help patients discover healthcare services, manage appointments, receive notifications and communicate with healthcare organizations through convenient digital experiences.",
    tags: ["Patient Mobile Apps", "Appointment Scheduling"],
  },
  {
    kicker: "02 — Digital Consultations",
    title: "Telemedicine & Digital Consultation Apps",
    description:
      "Build mobile experiences that support virtual consultations, appointment coordination, communication and digital healthcare service delivery based on organizational requirements.",
    tags: ["Virtual Consultations", "Digital Care Delivery"],
  },
  {
    kicker: "03 — Clinician Mobility",
    title: "Doctor & Clinician Mobile Applications",
    description:
      "Develop mobile applications that support healthcare professionals with relevant information access, appointment coordination, communication and administrative workflows.",
    tags: ["Clinician Workflows", "Schedule Coordination"],
  },
  {
    kicker: "04 — Care Coordination",
    title: "Hospital & Care Coordination Applications",
    description:
      "Create mobile applications that help healthcare teams coordinate operational activities, access relevant information and manage defined hospital workflows.",
    tags: ["Hospital Mobility", "Team Coordination"],
  },
  {
    kicker: "05 — Workflow Mobility",
    title: "Healthcare Workflow & Administrative Apps",
    description:
      "Develop custom mobile applications to support patient requests, staff coordination, administrative activities, notifications and other business workflows.",
    tags: ["Workflow Automation", "Administrative Mobility"],
  },
  {
    kicker: "06 — System Integration",
    title: "Custom Healthcare App Integration",
    description:
      "Connect healthcare mobile applications with existing business systems, approved APIs and relevant enterprise platforms to support connected digital experiences.",
    tags: ["REST APIs", "Enterprise Integrations"],
  },
];

export const HealthcareMobileAppServices = () => {
  const cards: TiltStackCard[] = SERVICE_ITEMS.map((item, idx) => ({
    title: item.title,
    kicker: item.kicker,
    description: item.description,
    tags: item.tags,
    accent: "#FF6B2C",
    fallbackBackground: FALLBACK_GRADIENTS[idx % FALLBACK_GRADIENTS.length],
    bgComponent: (
      <AnimatedGradient config={GRADIENT_CONFIGS[idx % GRADIENT_CONFIGS.length]} />
    ),
  }));

  return (
    <section id="services" className="relative w-full pt-12 md:pt-16 pb-0 bg-transparent">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-0 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="flex flex-col items-start text-left">
          <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
            <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
              HEALTHCARE MOBILE APPLICATION CAPABILITIES
            </span>
          </div>

          <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
            Healthcare Mobile App Solutions <br className="hidden md:block" />
            <span className="text-[#FF6B2C]">for Modern Healthcare Organizations</span>
          </h2>

          <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
            Explore healthcare mobile application development capabilities designed to improve patient engagement, support healthcare professionals and streamline digital healthcare experiences. Softree Technology helps organizations build custom mobile solutions aligned with their operational workflows, integration requirements and business objectives.
          </p>
        </div>

        <div className="shrink-0">
          <FlowButton
            href="/industries/healthcare-technology-partner"
            text="Explore Healthcare Technology Services"
            variant="orange-filled"
          />
        </div>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackCards
        cards={cards}
        heading="Healthcare Mobile App Development Solutions for Modern Healthcare Organizations"
        hideHeader={true}
        showProgress={false}
        height="clamp(470px, 64vh, 560px)"
        stepHeight="52svh"
        snap={false}
        virtualizeBackgrounds={true}
        useFlowButton={true}
      />
    </section>
  );
};

export default HealthcareMobileAppServices;
