"use client";

import React from "react";
import { SiBurpsuite, SiOwasp, SiPostman } from "react-icons/si";
import { BookOpen, Globe, Radar, ShieldCheck, Terminal, Wrench } from "lucide-react";
import {
  TechStackIconsGrid,
  type TechStackIconItem,
} from "@/components/ui/tech-stack-icons";
import { typography } from "@/lib/typography";

const WEB_APP_TESTING_TOOLS: TechStackIconItem[] = [
  // 01 — Web Application Security Testing
  {
    id: "burp-suite",
    label: "burp suite",
    category: "Web Application Security Testing",
    icon: <SiBurpsuite className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "owasp-zap",
    label: "owasp zap",
    category: "Web Application Security Testing",
    icon: <SiOwasp className="h-8 w-8" aria-hidden="true" />,
  },
  // 02 — API Security Testing
  {
    id: "postman",
    label: "postman",
    category: "API Security Testing",
    icon: <SiPostman className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "burp-api-testing",
    label: "burp suite api",
    category: "API Security Testing",
    icon: <SiBurpsuite className="h-8 w-8" aria-hidden="true" />,
  },
  // 03 — Application Vulnerability Assessment
  {
    id: "app-scanners",
    label: "app scanners",
    category: "Application Vulnerability Assessment",
    icon: <Radar className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "assessment-utilities",
    label: "vuln utilities",
    category: "Application Vulnerability Assessment",
    icon: <Wrench className="h-8 w-8" aria-hidden="true" />,
  },
  // 04 — Testing Standards & References
  {
    id: "owasp-wstg",
    label: "owasp wstg",
    category: "Testing Standards & References",
    icon: <BookOpen className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "owasp-top-10",
    label: "owasp top 10",
    category: "Testing Standards & References",
    icon: <ShieldCheck className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "owasp-api-top-10",
    label: "owasp api top 10",
    category: "Testing Standards & References",
    icon: <ShieldCheck className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "owasp-asvs",
    label: "owasp asvs",
    category: "Testing Standards & References",
    icon: <BookOpen className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "browser-devtools",
    label: "browser devtools",
    category: "Web Application Security Testing",
    icon: <Globe className="h-8 w-8" aria-hidden="true" />,
  },
  {
    id: "curl",
    label: "curl",
    category: "API Security Testing",
    icon: <Terminal className="h-8 w-8" aria-hidden="true" />,
  },
];

export default function WebApplicationPenetrationTechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="web-app-pentest-techstack-heading"
      className="relative w-full bg-transparent py-10 text-neutral-950 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className={`inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 uppercase text-[#FF5812] ${typography.caption.default}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            APPLICATION SECURITY TECHNOLOGIES
          </span>

          <h2
            id="web-app-pentest-techstack-heading"
            className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
          >
            Web Application Testing Tools
          </h2>

          <p className={`mt-3 ${typography.description.default} mx-auto max-w-2xl text-neutral-600`}>
            Use appropriate application security testing tools and established testing references to
            evaluate web applications, APIs, authentication mechanisms, and application
            vulnerabilities.
          </p>
        </div>

        {/* Minimalist Shadcn Icon Grid */}
        <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
          <TechStackIconsGrid items={WEB_APP_TESTING_TOOLS} />
        </div>
      </div>
    </section>
  );
}
