"use client";

import React from "react";
import {
  SiBurpsuite,
  SiCheckmarx,
  SiCloudflare,
  SiDocker,
  SiGithubactions,
  SiGitlab,
  SiKalilinux,
  SiKubernetes,
  SiMetasploit,
  SiOwasp,
  SiPostman,
  SiSnyk,
  SiSonar,
  SiTerraform,
  SiTrivy,
  SiVault,
  SiWireshark,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import {
  TechStackIconsGrid,
  type TechStackIconItem,
} from "@/components/ui/tech-stack-icons";
import { typography } from "@/lib/typography";

const CYBERSECURITY_TOOLS: TechStackIconItem[] = [
  { id: "owasp", label: "owasp", icon: <SiOwasp className="h-8 w-8" aria-hidden="true" /> },
  { id: "burp-suite", label: "burp suite", icon: <SiBurpsuite className="h-8 w-8" aria-hidden="true" /> },
  { id: "kali-linux", label: "kali linux", icon: <SiKalilinux className="h-8 w-8" aria-hidden="true" /> },
  { id: "metasploit", label: "metasploit", icon: <SiMetasploit className="h-8 w-8" aria-hidden="true" /> },
  { id: "wireshark", label: "wireshark", icon: <SiWireshark className="h-8 w-8" aria-hidden="true" /> },
  { id: "postman", label: "postman", icon: <SiPostman className="h-8 w-8" aria-hidden="true" /> },
  { id: "sonarqube", label: "sonarqube", icon: <SiSonar className="h-8 w-8" aria-hidden="true" /> },
  { id: "snyk", label: "snyk", icon: <SiSnyk className="h-8 w-8" aria-hidden="true" /> },
  { id: "trivy", label: "trivy", icon: <SiTrivy className="h-8 w-8" aria-hidden="true" /> },
  { id: "checkmarx", label: "checkmarx", icon: <SiCheckmarx className="h-8 w-8" aria-hidden="true" /> },
  { id: "vault", label: "vault", icon: <SiVault className="h-8 w-8" aria-hidden="true" /> },
  { id: "terraform", label: "terraform", icon: <SiTerraform className="h-8 w-8" aria-hidden="true" /> },
  { id: "docker", label: "docker", icon: <SiDocker className="h-8 w-8" aria-hidden="true" /> },
  { id: "kubernetes", label: "kubernetes", icon: <SiKubernetes className="h-8 w-8" aria-hidden="true" /> },
  { id: "cloudflare", label: "cloudflare", icon: <SiCloudflare className="h-8 w-8" aria-hidden="true" /> },
  { id: "github-actions", label: "github actions", icon: <SiGithubactions className="h-8 w-8" aria-hidden="true" /> },
  { id: "gitlab", label: "gitlab sec", icon: <SiGitlab className="h-8 w-8" aria-hidden="true" /> },
  { id: "aws", label: "aws security", icon: <FaAws className="h-8 w-8" aria-hidden="true" /> },
];

export default function CybersecurityTechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="cybersecurity-techstack-heading"
      className="relative w-full bg-transparent py-8 text-neutral-950 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Clean Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5812]/25 bg-[#FF5812]/10 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FF5812]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]" aria-hidden="true" />
            PENETRATION TESTING &amp; DEVSECOPS STACK
          </span>

          <h2
            id="cybersecurity-techstack-heading"
            className={`mt-3 ${typography.heading.h2} font-extrabold tracking-tight text-neutral-950`}
          >
            Enterprise Security Testing{" "}
            <span className="bg-gradient-to-r from-[#FF5812] to-[#FF8A3D] bg-clip-text text-transparent">
              Tools &amp; Pipeline Controls
            </span>
          </h2>

          <p className={`mt-3 ${typography.description.default} mx-auto max-w-2xl text-neutral-600`}>
            Industry-standard offensive security suites, SAST/DAST analyzers, container scanners,
            and cloud hardening controls paired with manual verification.
          </p>
        </div>

        {/* Minimalist Shadcn Icon Grid */}
        <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
          <TechStackIconsGrid items={CYBERSECURITY_TOOLS} />
        </div>
      </div>
    </section>
  );
}
