"use client";
 
import React, { useEffect, useRef, useState } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  User,
  MapPin,
  Users,
  Tag,
  Expand,
  BrainCircuit,
  UserPlus,
  Globe,
} from "lucide-react";
 
/* ================= WHY CHOOSE DATA ================= */
const whyChoose = [
  {
    icon: Users,
    title: "Dedicated Migration Engineers",
    desc: "Certified .NET and reporting engineers with deep expertise across SAP Crystal Reports, DevExpress XtraReports, and C# expressions.",
  },
  {
    icon: Tag,
    title: "Zero-Variance Reconciliation",
    desc: "Automated pixel-level visual regression and mathematical data-diff testing guarantee 100% parity before production cutover.",
  },
  {
    icon: Expand,
    title: "Flexible Engagement Models",
    desc: "Turnkey project-based report migration waves, dedicated offshore engineering pods, or white-label partner capacity.",
  },
  {
    icon: BrainCircuit,
    title: "Modern .NET & Web Architecture",
    desc: "Migrate legacy 32-bit COM dependencies to native .NET 8/9, ASP.NET Core, Blazor, Angular, and React document viewers.",
  },
  {
    icon: UserPlus,
    title: "Seamless Team Extension",
    desc: "Work with Softree as an agile extension of your development team, collaborating via Azure DevOps, Jira, GitHub, and Slack.",
  },
  {
    icon: Globe,
    title: "Cost-Effective Global Delivery",
    desc: "Leverage experienced India-based engineering teams to reduce migration costs by 60% while maintaining high engineering velocity.",
  },
];
 
/* ================= REVIEWS DATA ================= */
const reviews = [
  {
    name: "Natasha Adams",
    company: "Wicked Point LLC",
    rating: 5,
    comment:
      "We had a very positive experience working with Softree Technology. The developers were responsive and delivery was on time. We appreciate the attention they gave our project and their great communication. The final product was exactly what we wanted.",
    location: "Virginia, USA",
  },
  {
    name: "Arkady Fedorovtsjev",
    company: "ECG Group",
    rating: 5,
    comment:
      "Overall, we are very satisfied with our collaboration. Modernizing our complex report templates into DevExpress eliminated our maintenance bottlenecks completely.",
    location: "Netherlands",
  },
  {
    name: "Darrell Trimble",
    company: "SP Marketplace",
    rating: 5,
    comment:
      "SOFTREE staff worked with us to convert complex business logic and delivered exactly what we needed with precision and zero downtime.",
    location: "California, USA",
  },
];

export function CrystalToDevExpressWhyChooseWithTestimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
 
  /* AUTOPLAY */
  useEffect(() => {
    if (paused) return;
 
    const interval = setInterval(() => {
      setIndex((prev) => (prev >= reviews.length - 1 ? 0 : prev + 1));
    }, 4000);
 
    return () => clearInterval(interval);
  }, [paused]);
 
  return (
    <section className="text-gray-900 py-12 md:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:items-stretch items-start">
        {/* ================= LEFT : WHY CHOOSE ================= */}
        <div className="relative">
          {/* Small Label */}
          <div className="text-orange-600 text-xs uppercase tracking-[0.15em] mb-3">
            Why Choose Softree
          </div>
 
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
            Engineered for{" "}
            <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
              Precision & Scale
            </span>
          </h2>
 
          {/* Vertical Accent Line */}
          <div className="absolute left-[11px] top-[105px] bottom-4 w-px bg-gradient-to-b from-orange-500/40 via-orange-400/20 to-transparent hidden md:block" />
 
          {/* Features */}
          <div className="space-y-4">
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
 
                      <h3 className="text-[15px] font-semibold">{item.title}</h3>
                    </div>
 
                    <p className="text-gray-600 text-[13px] leading-snug max-w-md">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
 
        {/* ================= RIGHT : TESTIMONIALS ================= */}
        <div className="rounded-2xl p-10 bg-gradient-to-r from-black via-[#4c1c02] to-black border border-white/10 shadow-2xl h-full flex flex-col">
          {/* Header */}
          <div className="mb-10">
            <div className="text-white text-xs uppercase tracking-widest mb-3">
              Client Feedback
            </div>
 
            <h3 className="text-2xl font-semibold mb-6 text-white">
              Trusted by Enterprise Teams
            </h3>
 
            <div className="flex items-center gap-4 mb-2">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
 
              <p className="font-semibold text-white">4.9 / 5</p>
              <p className="text-gray-300 text-sm">average rating</p>
            </div>
 
            <p className="text-sm text-gray-400">
              Based on{" "}
              <span className="font-medium text-white">
                150+ client reviews
              </span>
            </p>
          </div>
 
          {/* Reviews Slider */}
          <div className="overflow-hidden relative w-full">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {reviews.map((review, i) => (
                <div key={i} className="w-full shrink-0">
                  <div className="max-w-xl">
                    {/* Rating Stars */}
                    <div className="mb-3 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-500"
                          }`}
                        />
                      ))}
                    </div>
 
                    {/* Review Comment */}
                    <p className="text-gray-200 text-base leading-relaxed mb-6">
                      “{review.comment}”
                    </p>
 
                    {/* Reviewer Info */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-orange-400" />
                        <div>
                          <p className="font-semibold text-white text-sm">
                            {review.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            {review.company}
                          </p>
                        </div>
                      </div>
 
                      <div className="flex items-center gap-2">
                        <MapPin size={13} className="text-gray-400" />
                        <p className="text-xs text-gray-400">
                          {review.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
 
          {/* Controls */}
          <div className="flex items-center gap-6 mt-auto pt-8 text-gray-400">
            <button
              onClick={() =>
                setIndex((i) => (i === 0 ? reviews.length - 1 : i - 1))
              }
              className="hover:text-white transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
 
            <button
              onClick={() => setPaused(!paused)}
              className="hover:text-white transition"
              aria-label={paused ? "Play testimonials" : "Pause testimonials"}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
 
            <button
              onClick={() =>
                setIndex((i) => (i >= reviews.length - 1 ? 0 : i + 1))
              }
              className="hover:text-white transition"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CrystalToDevExpressWhyChooseWithTestimonials;
