"use client";

import React, { useEffect, useRef, useState } from "react";
import { Gallery4, Gallery4Props, GalleryItem } from "@/components/blocks/gallery4";
import { FlowButton } from "@/components/ui/flow-button";
import AnimatedGradient from "@/components/ui/animated-gradient";
import { typography } from "@/lib/typography";

export interface CaseStudyHighlight {
  value: string;
  label: string;
}

export interface SanityHealthcareCaseStudy {
  slug: string;
  title: string;
  excerpt?: string | null;
  imageUrl?: string | null;
  imageAlt?: string | null;
  highlights?: CaseStudyHighlight[];
}

const CARD_GRADIENTS = [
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
    shape: "Checks" as const,
    shapeSize: 35,
  },
  {
    preset: "custom" as const,
    color1: "#050505",
    color2: "#FF5812",
    color3: "#140804",
    rotation: -25,
    proportion: 42,
    scale: 0.55,
    speed: 34,
    distortion: 4,
    swirl: 55,
    swirlIterations: 6,
    softness: 90,
    offset: -180,
    shape: "Edge" as const,
    shapeSize: 42,
  },
];

const CASE_STUDY_HIGHLIGHTS: Record<string, CaseStudyHighlight[]> = {
  "wellkies-healthcare-consultation-platform": [
    { value: "React + Node", label: "Doctor Discovery & Scheduling" },
    { value: "Patient Portal", label: "Dashboards & Prescriptions" },
  ],
  "multilingual-patient-appointment-portal": [
    { value: "3 Wks → 4 Days", label: "UAT Cycle Reduction" },
    { value: "SharePoint + AAD", label: "Multilingual Booking Portal" },
  ],
  "labtrack-pro-pathology-report-management": [
    { value: "SharePoint + SPFx", label: "Automated Report Delivery" },
    { value: "Graph API", label: "Permission-Based Access" },
  ],
  "hospital-stock-management-inventory-optimization": [
    { value: "Fabric + BI", label: "Inventory & Demand Analytics" },
    { value: "Automated", label: "Stock Level Visibility" },
  ],
  "operating-room-scheduling-optimization-agent": [
    { value: "Web + AI", label: "Surgical Team Coordination" },
    { value: "Proactive", label: "Resource Conflict Detection" },
  ],
};

const DEFAULT_HEALTHCARE_WEB_CASE_STUDIES: SanityHealthcareCaseStudy[] = [
  {
    slug: "wellkies-healthcare-consultation-platform",
    title: "Wellkies Healthcare Consultation Platform",
    excerpt:
      "A custom healthcare web consultation platform built with React, Material UI, React Router, Node.js, Express.js and MongoDB for doctor discovery, clinic selection, appointment scheduling, patient dashboards, prescription access, profile management and workflow automation.",
    highlights: CASE_STUDY_HIGHLIGHTS["wellkies-healthcare-consultation-platform"],
  },
  {
    slug: "multilingual-patient-appointment-portal",
    title: "CareSync 360: Multilingual Patient Appointment Portal",
    excerpt:
      "A SharePoint Online appointment portal featuring Azure Active Directory authentication, patient self-service booking, physician calendar integration, multilingual interfaces, role-based access and automated regression testing that reduced UAT cycles from three weeks to four days.",
    highlights: CASE_STUDY_HIGHLIGHTS["multilingual-patient-appointment-portal"],
  },
  {
    slug: "labtrack-pro-pathology-report-management",
    title: "LabTrack Pro: Pathology Report Management",
    excerpt:
      "A SharePoint-based healthcare application and document management solution built on SharePoint Online using SPFx web parts and Microsoft Graph API integration for automated report delivery, permission-based document access and secure patient report access.",
    highlights: CASE_STUDY_HIGHLIGHTS["labtrack-pro-pathology-report-management"],
  },
  {
    slug: "hospital-stock-management-inventory-optimization",
    title: "Hospital Stock Management & Inventory Optimization",
    excerpt:
      "A connected healthcare inventory and demand analytics solution leveraging Microsoft Fabric and Power BI to centralize stock visibility, track hospital supply levels and support data-driven procurement decisions.",
    highlights: CASE_STUDY_HIGHLIGHTS["hospital-stock-management-inventory-optimization"],
  },
  {
    slug: "operating-room-scheduling-optimization-agent",
    title: "Operating Room Scheduling Optimization Agent",
    excerpt:
      "An operational scheduling solution designed for hospital teams to coordinate surgical schedules, detect resource conflicts early and improve visibility across operating room utilization.",
    highlights: CASE_STUDY_HIGHLIGHTS["operating-room-scheduling-optimization-agent"],
  },
];

function LazyAnimatedGradient({
  config,
}: {
  config: (typeof CARD_GRADIENTS)[number];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className="w-full h-full"
      style={{
        background: `linear-gradient(135deg, ${config.color1} 0%, ${config.color2} 55%, ${config.color3} 100%)`,
      }}
    >
      {visible ? <AnimatedGradient config={config} /> : null}
    </div>
  );
}

interface HealthcareWebApplicationSuccessStoriesProps {
  caseStudies?: SanityHealthcareCaseStudy[];
}

export function HealthcareWebApplicationSuccessStories({
  caseStudies,
}: HealthcareWebApplicationSuccessStoriesProps) {
  const studies =
    caseStudies && caseStudies.length > 0
      ? caseStudies
      : DEFAULT_HEALTHCARE_WEB_CASE_STUDIES;

  const items: GalleryItem[] = studies.map((study, idx) => {
    const highlights =
      study.highlights && study.highlights.length > 0
        ? study.highlights
        : CASE_STUDY_HIGHLIGHTS[study.slug] || [];

    return {
      id: study.slug,
      title: <span className="line-clamp-2 min-h-[2.5em] block">{study.title}</span>,
      description: (
        <div className="space-y-3 bg-[#0a0f1d]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-xl">
          <p className={`text-white/90 ${typography.body.sm} leading-relaxed mb-3 border-b border-white/10 pb-3`}>
            {study.excerpt || ""}
          </p>
          {highlights.length > 0 && (
            <div className="flex flex-col gap-2.5">
              {highlights.map((result, rIdx) => (
                <div key={rIdx} className="flex items-center gap-2.5 text-xs">
                  <span className="text-[#FF6B2C] font-mono font-bold tracking-tight shrink-0 min-w-[92px]">
                    {result.value}
                  </span>
                  <span className={`text-white/80 ${typography.caption.meta} uppercase tracking-wider`}>
                    {result.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ),
      href: `/case-studies/${study.slug}`,
      image: study.imageUrl || undefined,
      bgComponent: (
        <LazyAnimatedGradient config={CARD_GRADIENTS[idx % CARD_GRADIENTS.length]} />
      ),
      ctaText: "Explore Case Study",
    };
  });

  const galleryProps: Gallery4Props = {
    title: (
      <div className="flex flex-col items-start">
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-200 bg-orange-50 ${typography.caption.default} text-[#FF6B00] uppercase mb-4 w-fit`}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></div>
          HEALTHCARE WEB APPLICATION PROJECT EXPERIENCE
        </div>
        <h2 className={`${typography.heading.h2} text-slate-900 leading-tight text-left`}>
          Healthcare Web Applications<br className="hidden sm:block" />
          <span className="text-orange-600">Built Around Real Needs</span>
        </h2>
      </div>
    ) as unknown as string,
    description:
      "Explore how Softree Technology develops healthcare web applications and connected digital platforms to improve patient access, streamline appointments, strengthen document management and support healthcare operations. Discover our experience across patient portals, consultation platforms and healthcare application workflows.",
    items,
  };

  return (
    <div className="relative bg-white flex flex-col items-center py-0">
      <div className="w-full">
        <Gallery4
          {...galleryProps}
          action={
            <FlowButton
              href="/case-studies"
              text="Explore All Case Studies"
              variant="orange-filled"
              className="py-3 px-6 text-xs sm:text-sm font-bold shadow-md"
            />
          }
        />
      </div>
    </div>
  );
}

export default HealthcareWebApplicationSuccessStories;
