"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Handshake } from "lucide-react";
import { TestimonialSlider } from "@/components/ui/testimonial-slider-1";
import { FlowButton } from "@/components/ui/flow-button";

const REVIEWS = [
  {
    id: "01",
    title: "CEOs & Business Leaders",
    question: "Looking for a technology partner you can trust with what matters most?",
    asking: [
      "Can we trust you with business-critical work?",
      "Can you prove it with clients like us",
      "What protects our data, IP, and business?"
    ],
    howWeHelp: [
      "Experienced teams with clear ownership and accountable delivery.",
      "NDAs and Intellectual Property Agreements to protect your business and IP.",
      "Relevant client experience, case studies, and references where appropriate."
    ],
    outcome: "A technology partner you can trust to deliver, adapt, and grow with your business.",
    imageSrc: "/images/serve/4.webp",
    thumbnailSrc: "/images/serve/4.webp",
  },
  {
    id: "02",
    title: "CTOs & Technology Leaders",
    question: "Looking for the technical expertise to solve complex challenges without compromising quality?",
    asking: [
      "Can you solve the technical challenges we can't handle in-house?",
      "Can your engineers work within our existing architecture and technology stack?",
      "Can you maintain the engineering quality we expect?"
    ],
    howWeHelp: [
      "Experienced engineers across Microsoft, AI, cloud, data, and modern engineering.",
      "Teams that integrate with your architecture, tools, standards, and ways of working.",
      "Disciplined engineering practices focused on quality and reliable delivery."
    ],
    outcome: "The technical expertise and engineering capacity to move complex initiatives forward with confidence.",
    imageSrc: "/images/serve/3.webp",
    thumbnailSrc: "/images/serve/3.webp",
  },
  {
    id: "03",
    title: "Microsoft Partners & Consultancies",
    question: "Looking for a trusted partner to extend your Microsoft delivery capabilities?",
    asking: [
      "Can you handle the Microsoft projects we don't have the capacity for?",
      "Do you have the expertise in Power Platform, Azure AI Foundry, and workflow migration?",
      "Can we trust you with our clients, their data, and our reputation?"
    ],
    howWeHelp: [
      "Extend your delivery capacity with experienced Microsoft engineering teams.",
      "Deliver Power Platform, Azure AI Foundry, Azure OpenAI, and workflow migration solutions.",
      "Work securely behind the scenes while protecting client information and IP."
    ],
    outcome: "More Microsoft projects delivered with the expertise and capacity to grow your business.",
    imageSrc: "/images/serve/5.webp",
    thumbnailSrc: "/images/serve/5.webp",
  },
  {
    id: "04",
    title: "Digital Agencies",
    question: "Looking for a trusted engineering partner to deliver more for your clients?",
    asking: [
      "Can you handle the development work we don't have the capacity for?",
      "Can you work behind the scenes without putting our client relationships at risk?",
      "Can we trust you with our clients' data, projects, and intellectual property?"
    ],
    howWeHelp: [
      "Extend your team with experienced engineers across modern technologies.",
      "Work seamlessly within your delivery model while you remain client-facing.",
      "Protect client information and IP through NDAs and Intellectual Property Agreements."
    ],
    outcome: "More projects delivered reliably—without increasing your internal delivery overhead.",
    imageSrc: "/images/serve/2.webp",
    thumbnailSrc: "/images/serve/2.webp",
  },
  {
    id: "05",
    title: "Product & SaaS Companies",
    question: "Looking for an engineering partner who can keep pace with your product roadmap?",
    asking: [
      "Can you help us ship product features faster without compromising quality?",
      "Do you have the engineering expertise to solve our evolving product challenges?",
      "Can we trust you with our product, IP, and roadmap?"
    ],
    howWeHelp: [
      "Extend your product team with experienced engineering talent.",
      "Bring expertise across AI, Microsoft, cloud, data, and modern engineering.",
      "Protect your product and IP through NDAs and Intellectual Property Agreements."
    ],
    outcome: "More product momentum with the engineering capacity and expertise to scale with your roadmap.",
    imageSrc: "/images/serve/1.webp",
    thumbnailSrc: "/images/serve/1.webp",
  },
];

function ClutchLogo() {
  return (
    <span className="inline-flex items-center select-none" aria-label="Clutch">
      <svg
        viewBox="0 0 112 32"
        className="h-[24px] sm:h-[26px] w-auto"
        role="img"
        aria-label="Clutch"
      >
        <text
          x="0"
          y="25"
          fill="#111111"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="28"
          letterSpacing="-0.5"
        >
          Clut
        </text>
        <path
          d="M72.8 11.4c-1.5-1.5-3.6-2.3-6.1-2.3-5.1 0-8.8 3.6-8.8 8.7s3.7 8.7 8.8 8.7c2.6 0 4.8-.9 6.3-2.5l-2.6-2.5c-.9 1-2.1 1.5-3.6 1.5-3.1 0-5.1-2-5.1-5.2s2-5.2 5.1-5.2c1.4 0 2.6.5 3.5 1.4l2.5-2.6z"
          fill="#111111"
        />
        <circle cx="66.9" cy="17.8" r="2.7" fill="#FF3D2E" />
        <text
          x="75"
          y="25"
          fill="#111111"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="28"
          letterSpacing="-0.5"
        >
          h
        </text>
        <text
          x="93"
          y="14"
          fill="#111111"
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="600"
          fontSize="7"
          opacity="0.6"
        >
          ®
        </text>
      </svg>
    </span>
  );
}

function GoodFirmsLogo() {
  return (
    <span className="inline-flex items-center gap-1.5 select-none" aria-label="GoodFirms">
      <svg
        viewBox="0 0 28 28"
        className="h-[22px] w-[22px] sm:h-[24px] sm:w-[24px] shrink-0"
        aria-hidden="true"
      >
        <path
          d="M11 1H27V7H12A5 5 0 0 0 7 12V27H1V11A10 10 0 0 1 11 1Z"
          fill="#2563EB"
        />
        <path
          d="M10 10H27V18A9 9 0 0 1 18 27H10V19.8H18.5A1.3 1.3 0 0 0 18.5 17.2H10V10Z"
          fill="#2563EB"
        />
      </svg>
      <span className="text-[18px] sm:text-[19px] font-bold tracking-tight text-[#2563EB] leading-none">
        GoodFirms
      </span>
    </span>
  );
}

function RatingStars() {
  return (
    <div className="flex items-center justify-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="#ff6a1a"
          className="w-3.5 h-3.5 shrink-0"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 00-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

export function IndependentClientRecognitionBanner() {
  return (
    <div className="px-4 sm:px-6 md:px-10 mt-6 md:mt-8 mb-6 md:mb-8">
      <div className="relative mx-auto max-w-[1260px] rounded-2xl sm:rounded-3xl bg-[#0B1220] text-white overflow-hidden shadow-[0_14px_40px_rgba(11,18,32,0.18)]">
        {/* Flowing Layered Orange Corner Waves */}
        <svg
          className="pointer-events-none absolute top-0 left-0 w-24 h-24 sm:w-28 sm:h-28"
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cornerWaveGlowTL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9A3412" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#7C2D12" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cornerWaveMidTL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF6A1A" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="cornerWaveTopTL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9A00" />
              <stop offset="100%" stopColor="#FF6A00" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 0H165C118 44 68 96 0 170V0Z"
            fill="url(#cornerWaveGlowTL)"
            animate={{
              d: [
                "M0 0H165C118 44 68 96 0 170V0Z",
                "M0 0H174C128 62 76 84 0 160V0Z",
                "M0 0H158C104 34 62 108 0 178V0Z",
                "M0 0H165C118 44 68 96 0 170V0Z",
              ],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0 0H122C82 32 42 78 0 142V0Z"
            fill="url(#cornerWaveMidTL)"
            animate={{
              d: [
                "M0 0H122C82 32 42 78 0 142V0Z",
                "M0 0H132C90 48 52 66 0 130V0Z",
                "M0 0H116C74 26 36 88 0 148V0Z",
                "M0 0H122C82 32 42 78 0 142V0Z",
              ],
            }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />
          <motion.path
            d="M0 0H86C58 24 28 54 0 98V0Z"
            fill="url(#cornerWaveTopTL)"
            animate={{
              d: [
                "M0 0H86C58 24 28 54 0 98V0Z",
                "M0 0H94C64 34 36 46 0 88V0Z",
                "M0 0H80C50 18 24 62 0 104V0Z",
                "M0 0H86C58 24 28 54 0 98V0Z",
              ],
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          />
        </svg>

        <svg
          className="pointer-events-none absolute bottom-0 right-0 w-36 h-36 sm:w-44 sm:h-44 rotate-180"
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cornerWaveGlowBR" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9A3412" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#7C2D12" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cornerWaveMidBR" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF6A1A" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="cornerWaveTopBR" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9A00" />
              <stop offset="100%" stopColor="#FF6A00" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 0H165C118 44 68 96 0 170V0Z"
            fill="url(#cornerWaveGlowBR)"
            animate={{
              d: [
                "M0 0H165C118 44 68 96 0 170V0Z",
                "M0 0H174C128 62 76 84 0 160V0Z",
                "M0 0H158C104 34 62 108 0 178V0Z",
                "M0 0H165C118 44 68 96 0 170V0Z",
              ],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />
          <motion.path
            d="M0 0H122C82 32 42 78 0 142V0Z"
            fill="url(#cornerWaveMidBR)"
            animate={{
              d: [
                "M0 0H122C82 32 42 78 0 142V0Z",
                "M0 0H132C90 48 52 66 0 130V0Z",
                "M0 0H116C74 26 36 88 0 148V0Z",
                "M0 0H122C82 32 42 78 0 142V0Z",
              ],
            }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.0 }}
          />
          <motion.path
            d="M0 0H86C58 24 28 54 0 98V0Z"
            fill="url(#cornerWaveTopBR)"
            animate={{
              d: [
                "M0 0H86C58 24 28 54 0 98V0Z",
                "M0 0H94C64 34 36 46 0 88V0Z",
                "M0 0H80C50 18 24 62 0 104V0Z",
                "M0 0H86C58 24 28 54 0 98V0Z",
              ],
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
          />
        </svg>

        <div className="relative z-10 flex flex-col lg:flex-row items-stretch gap-6 lg:gap-0 px-6 sm:px-10 lg:pl-16 lg:pr-10 py-6 sm:py-7">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center text-center lg:text-left lg:w-[36%] xl:w-[34%] lg:pr-8">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF7A1A] drop-shadow-sm">
              Independent Client Recognition
            </span>
            <h3 className="mt-2 text-2xl sm:text-[28px] xl:text-[31px] font-bold leading-[1.12] tracking-tight text-white">
              Don&apos;t Just Take Our{" "}
              <span className="text-[#FF6A1A] block">Word for It.</span>
            </h3>
            <p className="mt-2.5 text-xs sm:text-[13.5px] text-white/75 leading-relaxed max-w-xs mx-auto lg:mx-0">
              See what our clients say on leading B2B review platforms.
            </p>
          </div>

          {/* Vertical Divider */}
          <div className="hidden lg:block w-px bg-white/15 shrink-0 my-1" aria-hidden="true" />

          {/* Right Column: Review Cards + Trust Badges */}
          <div className="flex-1 flex flex-col justify-center gap-4 lg:pl-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
              {/* Clutch Card */}
              <div className="group bg-white rounded-2xl px-4 sm:px-5 py-3 flex items-center justify-between gap-3 sm:gap-4 border border-[#FF6A1A]/70 border-l-[5px] border-r-[5px] border-l-[#FF6A1A] border-r-[#FF6A1A] shadow-[0_6px_20px_rgba(255,106,26,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,106,26,0.28)]">
                <div className="shrink-0 flex items-center justify-center flex-1">
                  <ClutchLogo />
                </div>
                <div className="h-9 w-px bg-black/15 shrink-0" aria-hidden="true" />
                <div className="flex-1 flex flex-col items-center text-center min-w-0">
                  <span className="text-[15px] sm:text-[17px] font-extrabold tracking-tight leading-none text-[#111827]">
                    5<span className="text-[#FF6A1A]">/5</span>
                  </span>
                  <div className="mt-1">
                    <RatingStars />
                  </div>
                  <span className="mt-1 text-[10px] sm:text-[11px] font-medium text-[#374151] whitespace-nowrap">
                    Verified Client Reviews
                  </span>
                </div>
              </div>

              {/* GoodFirms Card */}
              <div className="group bg-white rounded-2xl px-4 sm:px-5 py-3 flex items-center justify-between gap-3 sm:gap-4 border border-[#FF6A1A]/70 border-l-[5px] border-r-[5px] border-l-[#FF6A1A] border-r-[#FF6A1A] shadow-[0_6px_20px_rgba(255,106,26,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,106,26,0.28)]">
                <div className="shrink-0 flex items-center justify-center flex-1">
                  <GoodFirmsLogo />
                </div>
                <div className="h-9 w-px bg-black/15 shrink-0" aria-hidden="true" />
                <div className="flex-1 flex flex-col items-center text-center min-w-0">
                  <span className="text-[15px] sm:text-[17px] font-extrabold tracking-tight leading-none text-[#111827]">
                    4.8<span className="text-[#FF6A1A]">/5</span>
                  </span>
                  <div className="mt-1">
                    <RatingStars />
                  </div>
                  <span className="mt-1 text-[10px] sm:text-[11px] font-medium text-[#374151] whitespace-nowrap">
                    Verified Client Reviews
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom 3 Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 sm:gap-0 pt-1">
              <div className="flex items-center justify-center gap-2.5 sm:px-3">
                <ShieldCheck className="w-6 h-6 text-[#FF6A1A] stroke-[1.8] shrink-0" />
                <span className="text-xs sm:text-[13px] font-semibold text-white leading-tight text-left">
                  Transparent<br />Reviews
                </span>
              </div>

              <div className="relative flex items-center justify-center gap-2.5 sm:px-3">
                <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-7 w-px bg-white/25" aria-hidden="true" />
                <Users className="w-6 h-6 text-[#FF6A1A] stroke-[1.8] shrink-0" />
                <span className="text-xs sm:text-[13px] font-semibold text-white leading-tight text-left">
                  Real Client<br />Feedback
                </span>
              </div>

              <div className="relative flex items-center justify-center gap-2.5 sm:px-3">
                <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-7 w-px bg-white/25" aria-hidden="true" />
                <Handshake className="w-6 h-6 text-[#FF6A1A] stroke-[1.8] shrink-0" />
                <span className="text-xs sm:text-[13px] font-semibold text-white leading-tight text-left">
                  Long-term<br />Partnerships
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewWhoDoWeServeSection({ className }: { className?: string }) {
  return (
    <section className={`relative w-full pt-0 pb-8 md:pb-12 border-t border-[#0a0a1a]/[0.06] overflow-hidden ${className || "bg-[#F8F9FC]"}`}>
      <div className="mx-auto w-full max-w-[1400px]">

        {/* Main Component Content */}
        <TestimonialSlider
          reviews={REVIEWS}
          eyebrow="WHO DO WE SERVE"
          heading="Who Do We Serve?"
          description="We help businesses, technology teams, and service providers extend their capabilities with offshore engineering, Agentic AI, and Microsoft expertise."
        />

        {/* Independent Client Recognition Banner */}
        <IndependentClientRecognitionBanner />

        {/* Bottom CTA */}
        <div className="mt-0 flex flex-col items-center text-center border-t border-[#0a0a1a]/[0.06] pt-6 md:pt-8 px-6">
          <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#0a0a1a] w-full max-w-none md:whitespace-nowrap">
            Whatever you&apos;re building, modernizing, or scaling, we&apos;re ready to work alongside you.
          </h3>
          <FlowButton href="/who-do-we-serve" text="Explore Who We Serve" className="mt-6" />
        </div>

      </div>
    </section>
  );
}
