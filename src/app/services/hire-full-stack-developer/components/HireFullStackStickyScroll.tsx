"use client";

import React from "react";
import { typography } from "@/lib/typography";
import TiltStackScroll, { type TiltStackCard } from "@/components/ui/tilt-stack-scroll";
import AnimatedGradient from "@/components/ui/animated-gradient";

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

const SKILL_ITEMS = [
  {
    kicker: "01 — Frontend Engineering",
    title: "React, Next.js & TypeScript Development",
    description:
      "Build fast, SEO-friendly web interfaces using React, Next.js App Router, TypeScript, and Tailwind CSS with accessible component architecture.",
    tags: ["React & Next.js", "TypeScript & Design Systems"],
  },
  {
    kicker: "02 — Backend & APIs",
    title: "Node.js, Python & .NET Backend Engineering",
    description:
      "Develop scalable REST and GraphQL APIs, event-driven services, and business logic using Node.js, NestJS, Python (FastAPI/Django), and .NET.",
    tags: ["REST & GraphQL APIs", "Microservices Architecture"],
  },
  {
    kicker: "03 — Databases & Caching",
    title: "PostgreSQL, MongoDB & Redis Data Modeling",
    description:
      "Design high-performance relational and NoSQL schemas with indexing, query tuning, migrations, and Redis caching for low-latency apps.",
    tags: ["PostgreSQL & MongoDB", "Prisma, Drizzle & Redis"],
  },
  {
    kicker: "04 — Cloud & DevOps",
    title: "AWS, Azure, Docker & CI/CD Automation",
    description:
      "Deploy and scale full stack applications using Docker, Kubernetes, GitHub Actions, AWS, and Microsoft Azure with automated rollbacks.",
    tags: ["AWS & Azure Cloud", "Docker & CI/CD Pipelines"],
  },
  {
    kicker: "05 — Security & Auth",
    title: "Authentication, RBAC & API Security",
    description:
      "Implement OAuth 2.0, OIDC, JWT, SSO, role-based access control, and OWASP security best practices across frontend and backend layers.",
    tags: ["OAuth 2.0 & SSO", "Role-Based Access Control"],
  },
  {
    kicker: "06 — AI & Integrations",
    title: "Third-Party APIs, Payments & AI Integration",
    description:
      "Integrate Stripe payments, webhooks, CRMs, and LLM/RAG workflows directly into your full stack product for automated user experiences.",
    tags: ["Stripe, CRM & Webhooks", "AI & LLM App Integration"],
  },
  {
    kicker: "07 — Testing & QA",
    title: "Automated Testing & Core Web Vitals",
    description:
      "Ensure production reliability with unit, integration, and end-to-end tests using Vitest, Jest, and Playwright alongside performance profiling.",
    tags: ["Playwright & Vitest", "Core Web Vitals Tuning"],
  },
  {
    kicker: "08 — Modernization",
    title: "Legacy App Modernization & Refactoring",
    description:
      "Upgrade monolithic legacy web portals into modular, cloud-ready full stack architectures without disrupting live customer workflows.",
    tags: ["Monolith-to-Modular", "Zero-Downtime Migration"],
  },
];

export const HireFullStackStickyScroll = () => {
  const cards: TiltStackCard[] = SKILL_ITEMS.map((item, idx) => ({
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
    <section className="relative w-full bg-white">
      {/* Top Section Header */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-12 sm:pt-16 md:pt-20 pb-0 flex flex-col items-start text-left">
        <div className="shadow-[inset_2px_2px_5px_#e4e4e7,inset_-2px_-2px_5px_#ffffff] bg-zinc-50/50 px-3.5 py-1 rounded-full border border-white/60 mb-4 inline-block">
          <span className={`${typography.caption.default} text-[#FF6B2C] uppercase`}>
            SKILLED DEVELOPERS ACROSS THE MODERN FULL STACK ECOSYSTEM
          </span>
        </div>

        <h2 className={`${typography.heading.h2} text-slate-900 mb-4`}>
          Full Stack Developers <br />
          <span className="text-[#FF6B2C]">
            with the Technical Skills Your Product Needs
          </span>
        </h2>

        <p className={`${typography.description.default} text-slate-500 max-w-3xl`}>
          Find offshore full stack developers who can architect responsive frontends, build resilient backend APIs, and manage cloud deployments. Our engineers bring hands-on expertise across React, Next.js, Node.js, Python, PostgreSQL, and AWS/Azure.
        </p>
      </div>

      {/* Interactive 3D Tilt Stack Cards */}
      <TiltStackScroll
        cards={cards}
        heading="Full Stack Developers with the Technical Skills Your Product Needs"
        hideHeader={true}
        showProgress={false}
        height="clamp(470px, 64vh, 560px)"
        stepHeight="52svh"
        snap={false}
        virtualizeBackgrounds={true}
      />
    </section>
  );
};

export default HireFullStackStickyScroll;
export { HireFullStackStickyScroll as StickyScroll };
