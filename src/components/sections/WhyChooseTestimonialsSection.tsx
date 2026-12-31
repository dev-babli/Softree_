"use client";

import React, { useEffect, useState } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MapPin,
  Users,
  Tag,
  Expand,
  BrainCircuit,
  UserPlus,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { typography } from "@/lib/typography";

export interface WhyChooseItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface WhyChooseTestimonialsSectionProps {
  eyebrow?: string;
  headingPrefix?: string;
  headingAccent?: string;
  headingSuffix?: string;
  headingBreak?: boolean;
  description?: React.ReactNode;
  whyChoose?: WhyChooseItem[];
  feedbackEyebrow?: string;
  feedbackHeading?: string;
  testimonialCardTheme?: "dark" | "orange-red";
  containerClassName?: string;
  sectionClassName?: string;
}

/* ================= DEFAULT WHY CHOOSE DATA ================= */
export const DEFAULT_WHY_CHOOSE: WhyChooseItem[] = [
  {
    icon: Users,
    title: "Offshore Engineering Teams",
    desc: "Access experienced, pre-vetted engineering talent that integrates seamlessly with your team and workflows.",
  },
  {
    icon: Tag,
    title: "White-Label Delivery",
    desc: "Deliver solutions under your brand while Softree handles development, QA, and delivery behind the scenes.",
  },
  {
    icon: Expand,
    title: "Flexible & Scalable Engagements",
    desc: "Scale engineering capacity through dedicated teams, project delivery, or on-demand offshore resources.",
  },
  {
    icon: BrainCircuit,
    title: "AI, Microsoft & Modern Engineering Expertise",
    desc: "Build and modernize solutions across Agentic AI, Microsoft Azure, Power Platform, SharePoint, data, cloud, and modern applications.",
  },
  {
    icon: UserPlus,
    title: "Your Team, Extended",
    desc: "Work with Softree as an extension of your engineering organization, from discovery and design through production and ongoing support.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage India-based engineering teams to increase delivery capacity while maintaining quality and continuity.",
  },
];

/* ================= REVIEWS DATA ================= */
const REVIEWS = [
  {
    name: "Natasha Adams",
    company: "Wicked Point LLC",
    logo: "/images/logo/wickedpoint.svg",
    rating: 5,
    comment:
      "We had a very positive experience working with Softree Technology. The developers were responsive and delivery was on time. We appreciate the attention they gave our project and their great communication. The final product was exactly what we wanted and we look forward to working with Softree in the future.",
    location: "Virginia",
  },
  {
    name: "Arkady Fedorovtsjev",
    company: "ECG Group",
    logo: "/images/logo/ecg.svg",
    rating: 5,
    comment:
      "Overall, we are satisfied with our collaboration in the past and your last action and response to our reported issue, really makes a difference.",
    location: "Netherlands",
  },
  {
    name: "Darrell Trimble",
    company: "SP Marketplace",
    logo: "/images/logo/sp-marketplace.svg",
    rating: 5,
    comment:
      "SOFTREE staff worked with us to learn our installation automation technology and built exactly what we needed.",
    location: "California",
  },
];

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function WhyChooseTestimonialsSection({
  eyebrow = "Why Choose Softree",
  headingPrefix = "Built for",
  headingAccent = "Long-Term Impact",
  headingSuffix,
  headingBreak = false,
  description,
  whyChoose = DEFAULT_WHY_CHOOSE,
  feedbackEyebrow = "Client Feedback",
  feedbackHeading = "Trusted by Engineering & Business Teams",
  testimonialCardTheme = "dark",
  containerClassName = "max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12",
  sectionClassName = "",
}: WhyChooseTestimonialsSectionProps) {
  const isOrangeTheme = testimonialCardTheme === "orange-red";
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  /* AUTOPLAY */
  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev >= REVIEWS.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [paused]);

  return (
    <section className={`text-gray-900 py-7 lg:py-9 bg-white ${sectionClassName}`}>
      <div className={`${containerClassName} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 lg:items-stretch items-start`}>
        {/* ================= LEFT : WHY CHOOSE ================= */}
        <div className="relative h-full flex flex-col">
          {/* Small Label */}
          <div className={`${typography.caption.default} text-orange-600 uppercase tracking-[0.15em] mb-3`}>
            {eyebrow}
          </div>

          {/* Heading */}
          <h2 className={`${typography.heading.h2} font-bold leading-tight ${description ? "mb-3" : "mb-6"}`}>
            {headingPrefix}
            {headingBreak ? <br /> : " "}
            <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
              {headingAccent}
            </span>
            {headingSuffix ? ` ${headingSuffix}` : null}
          </h2>

          {description ? (
            <p className={`${typography.body.sm} text-gray-600 leading-relaxed mb-6 max-w-xl whitespace-pre-line`}>
              {description}
            </p>
          ) : null}

          {/* Features */}
          <div className="relative flex-1 flex flex-col justify-between gap-4">
            {/* Vertical Accent Line */}
            <div className="absolute left-[11px] top-3 bottom-6 w-px bg-gradient-to-b from-orange-500/40 via-orange-400/20 to-transparent hidden md:block" />

            {whyChoose.map((item, i) => {
              const Icon = item.icon;

              return (
                <div key={i} className="relative flex gap-4 items-start">
                  {/* Number */}
                  <div className="relative z-10 flex items-center justify-center w-6 h-6 mt-1 text-[11px] font-semibold text-orange-600 bg-white">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  {/* Content */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 flex items-center justify-center rounded-md bg-orange-50 text-orange-600 shrink-0">
                        <Icon size={14} />
                      </div>

                      <h3 className={`${typography.heading.h4} font-semibold`}>{item.title}</h3>
                    </div>

                    <p className={`${typography.body.sm} text-gray-600 leading-snug max-w-lg`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= RIGHT : TESTIMONIALS ================= */}
        <div
          className={`rounded-2xl p-6 sm:p-8 lg:p-9 shadow-2xl h-full flex flex-col justify-between ${
            isOrangeTheme
              ? "bg-gradient-to-br from-[var(--softree-orange-red-from)] via-[var(--softree-orange-red-via)] to-[var(--softree-orange-red-to)] border border-[var(--softree-orange-red-border)]"
              : "bg-gradient-to-r from-black via-[var(--softree-surface-ember)] to-black border border-white/10"
          }`}
        >
          {/* Header */}
          <div className="mb-6">
            <div className={`${typography.caption.default} text-white uppercase tracking-widest mb-2`}>
              {feedbackEyebrow}
            </div>

            <h3 className={`${typography.heading.h3} font-semibold mb-4 text-white`}>
              {feedbackHeading}
            </h3>

            <div className="flex items-center gap-4 mb-1.5">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="font-semibold text-white">4.9 / 5</p>
              <p className={`text-sm ${isOrangeTheme ? "text-orange-100" : "text-gray-300"}`}>
                average rating
              </p>
            </div>

            <p className={`text-sm ${isOrangeTheme ? "text-orange-100/90" : "text-gray-400"}`}>
              Based on{" "}
              <span className="font-medium text-white">
                150+ client reviews
              </span>
            </p>
          </div>

          {/* Reviews Slider */}
          <div className="overflow-hidden relative w-full my-auto">
            <div
              className="flex items-stretch transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {REVIEWS.map((review, i) => (
                <div key={i} className="w-full shrink-0 pr-1 flex">
                  <div
                    className={`w-full min-h-[270px] sm:min-h-[280px] flex flex-col justify-between rounded-2xl p-5 sm:p-6 ${
                      isOrangeTheme
                        ? "border border-white/20 bg-black/20 shadow-lg"
                        : "border border-white/12 bg-white/[0.04] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_40px_-16px_rgba(0,0,0,0.6)]"
                    }`}
                  >
                    {/* Top Row: Prominent Company Logo + Rating Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      {review.logo && (
                        <div className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 shadow-[0_10px_28px_rgba(0,0,0,0.4)] ring-1 ring-white/30 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={review.logo}
                            alt={`${review.company} logo`}
                            loading="lazy"
                            decoding="async"
                            className="h-12 sm:h-14 w-auto max-w-[190px] sm:max-w-[210px] object-contain scale-110"
                          />
                        </div>
                      )}

                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-3 py-1.5">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`w-3.5 h-3.5 ${
                                idx < review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-500"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-white/90 ml-1">
                          {review.rating}.0
                        </span>
                      </div>
                    </div>

                    {/* Review Comment */}
                    <p className={`${typography.body.default} text-gray-100 leading-relaxed mb-5`}>
                      “{review.comment}”
                    </p>

                    {/* Reviewer Info */}
                    <div className="border-t border-white/10 pt-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500/15 border border-orange-500/35 text-orange-400 text-xs font-bold tracking-wide shrink-0">
                          {getInitials(review.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-white text-sm leading-tight">
                            {review.name}
                          </p>
                          <p className="text-xs text-gray-300 mt-0.5">
                            {review.company}
                          </p>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
                        <MapPin size={12} className="text-orange-400 shrink-0" />
                        <span>{review.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className={`flex items-center gap-4 pt-5 ${isOrangeTheme ? "text-white" : "text-gray-400"}`}>
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                setIndex((i) => (i === 0 ? REVIEWS.length - 1 : i - 1))
              }
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isOrangeTheme
                  ? "border-white/25 bg-black/20 hover:bg-white hover:text-[var(--softree-orange-red-via)]"
                  : "border-white/10 bg-white/5 hover:bg-white/10 hover:text-white"
              }`}
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              aria-label={paused ? "Play testimonials" : "Pause testimonials"}
              onClick={() => setPaused(!paused)}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isOrangeTheme
                  ? "border-white/25 bg-black/20 hover:bg-white hover:text-[var(--softree-orange-red-via)]"
                  : "border-white/10 bg-white/5 hover:bg-white/10 hover:text-white"
              }`}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() =>
                setIndex((i) => (i >= REVIEWS.length - 1 ? 0 : i + 1))
              }
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isOrangeTheme
                  ? "border-white/25 bg-black/20 hover:bg-white hover:text-[var(--softree-orange-red-via)]"
                  : "border-white/10 bg-white/5 hover:bg-white/10 hover:text-white"
              }`}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseTestimonialsSection;
