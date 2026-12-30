"use client";

import React from "react";
import {
  SiBurpsuite,
  SiKalilinux,
  SiMetasploit,
  SiOwasp,
  SiPostman,
  SiWireshark,
} from "react-icons/si";
import { BookOpen, Network, Radar, ShieldCheck } from "lucide-react";
import {
  TechStackIconsGrid,
  type TechStackIconItem,
} from "@/components/ui/tech-stack-icons";
import { typography } from "@/lib/typography";

const PENETRATION_TESTING_TOOLS: TechStackIconItem[] = [
  {
    id: "burp-suite",
    label: "burp suite",
    category: "Web & API Security Testing",
    icon: <SiBurpsuite className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "owasp-zap",
    label: "owasp zap",
    category: "Web & API Security Testing",
    icon: <SiOwasp className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "postman",
    label: "postman",
    category: "Web & API Security Testing",
    icon: <SiPostman className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "nmap",
    label: "nmap",
    category: "Network Assessment",
    icon: <Network className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "wireshark",
    label: "wireshark",
    category: "Network Assessment",
    icon: <SiWireshark className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "kali-linux",
    label: "kali linux",
    category: "Security Testing Platform",
    icon: <SiKalilinux className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "metasploit",
    label: "metasploit",
    category: "Controlled Validation",
    icon: <SiMetasploit className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "nessus",
    label: "nessus",
    category: "Vulnerability Assessment",
    icon: <Radar className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "owasp-guide",
    label: "owasp guide",
    category: "Security Testing Standards",
    icon: <BookOpen className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "owasp-top-10",
    label: "owasp top 10",
    category: "Security Testing Standards",
    icon: <SiOwasp className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "ptes",
    label: "ptes",
    category: "Security Testing Standards",
    icon: <ShieldCheck className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "nist",
    label: "nist guidance",
    category: "Security Testing Standards",
    icon: <ShieldCheck className="h-8 w-8" aria-hidden="true" />,
  },
];

export default function PenetrationTestingTechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="penetration-testing-techstack-heading"
      className="relative w-full bg-transparent py-10 text-neutral-950 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className={`inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 uppercase text-[#FF5812] ${typography.caption.default}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            SECURITY TESTING TECHNOLOGIES
          </span>

          <h2
            id="penetration-testing-techstack-heading"
            className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
          >
            Penetration Testing Tools
          </h2>

          <p className={`mt-3 ${typography.description.default} mx-auto max-w-2xl text-neutral-600`}>
            Proven security testing tools and assessment frameworks selected to match your
            authorized scope and environment.
          </p>
        </div>

        {/* Minimalist Shadcn Icon Grid (2 balanced rows of 6) */}
        <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
          <TechStackIconsGrid items={PENETRATION_TESTING_TOOLS} />
        </div>
      </div>
    </section>
  );
}
