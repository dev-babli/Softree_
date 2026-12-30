"use client";

import {
  Briefcase,
  ClipboardCheck,
  FileText,
  Layers,
  Wrench,
} from "lucide-react";
import WhyChooseTestimonialsSection, {
  type WhyChooseItem,
} from "@/components/sections/WhyChooseTestimonialsSection";

const WEB_APP_PENTEST_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: Briefcase,
    title: "Application-Focused Testing",
    desc: "Assess application functionality, authentication, authorization, APIs, and business workflows within the approved testing scope.",
  },
  {
    icon: ClipboardCheck,
    title: "Structured Security Assessment",
    desc: "Follow defined testing boundaries and a consistent evaluation approach for web applications and related components.",
  },
  {
    icon: FileText,
    title: "Clear Technical Reporting",
    desc: "Provide documented security findings, supporting evidence, severity classifications, and application-specific observations.",
  },
  {
    icon: Wrench,
    title: "Practical Remediation Guidance",
    desc: "Help development teams understand identified weaknesses and plan appropriate application security improvements.",
  },
  {
    icon: Layers,
    title: "Flexible Engagement Models",
    desc: "Support assessments for specific web applications, authenticated environments, APIs, or agreed follow-up testing requirements.",
  },
];

export default function WebApplicationPenetrationWhyChoose() {
  return (
    <div className="py-10 sm:py-12 lg:py-14">
      <WhyChooseTestimonialsSection
        eyebrow="WHY WORK WITH US"
        headingPrefix="Web Application Security Partner"
        headingAccent=""
        whyChoose={WEB_APP_PENTEST_WHY_CHOOSE}
        feedbackHeading="Trusted by Security & Engineering Teams"
        containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      />
    </div>
  );
}
