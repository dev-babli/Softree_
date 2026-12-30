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

const PENETRATION_TESTING_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: Briefcase,
    title: "Business-Focused Assessments",
    desc: "Align testing activities with your applications, infrastructure, business priorities, and assessment objectives.",
  },
  {
    icon: ClipboardCheck,
    title: "Structured Testing Approach",
    desc: "Follow documented assessment scopes, authorized testing boundaries, and consistent evaluation practices.",
  },
  {
    icon: FileText,
    title: "Clear Security Reporting",
    desc: "Present findings with severity, technical evidence, potential impact, and remediation context.",
  },
  {
    icon: Wrench,
    title: "Practical Remediation Guidance",
    desc: "Help technical teams understand identified weaknesses and prioritize security improvements.",
  },
  {
    icon: Layers,
    title: "Flexible Engagements",
    desc: "Support assessments for specific applications, networks, cloud environments, or broader enterprise environments.",
  },
];

export default function PenetrationTestingWhyChoose() {
  return (
    <div className="py-10 sm:py-12 lg:py-14">
      <WhyChooseTestimonialsSection
        eyebrow="WHY WORK WITH US"
        headingPrefix="Penetration Testing Partner"
        headingAccent=""
        whyChoose={PENETRATION_TESTING_WHY_CHOOSE}
        feedbackHeading="Trusted by Security & Engineering Teams"
        containerClassName="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      />
    </div>
  );
}
