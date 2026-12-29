"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { FileText, AlertTriangle, Lightbulb } from "lucide-react";

import "swiper/css";

export interface SanityCaseStudyItem {
  title: string;
  slug: string;
  clientCountry?: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  image: string;
  href: string;
}

export default function AIAppDevelopmentCaseStudies({
  caseStudies,
}: {
  caseStudies: SanityCaseStudyItem[];
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!caseStudies || caseStudies.length === 0) {
    return null;
  }

  return (
    <section className="relative py-12 lg:py-16">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-6">
        {/* ================= HEADER ================= */}
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 typo-caption mb-3 uppercase">
            OUR AI WORK
          </span>

          <h2 className="typo-heading-2 text-gray-900 mb-3">
            AI App Development Case Studies
          </h2>

          <p className="max-w-4xl mx-auto typo-description text-gray-600">
            Explore how Softree Technology develops intelligent applications that combine AI models, enterprise data, automation, and modern application technologies to address real business requirements.
          </p>
        </div>

        <div
          className="
                w-full
                h-auto min-h-[680px] lg:h-[70vh] lg:max-h-[680px]
                bg-gradient-to-br from-[#ff461e] via-[#d93510] to-[#8d1904]
                rounded-[32px]
                border border-[#ff7648]/45
                shadow-[0_24px_60px_-22px_rgba(217,53,16,0.5)]
                overflow-hidden
              "
        >
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            loop={caseStudies.length > 1}
            observer={true}
            observeParents={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={900}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="h-full w-full overflow-hidden"
          >
            {caseStudies.map((item, index) => (
              <SwiperSlide key={item.slug || index} className="h-full w-full">
                {/* FULL WIDTH CARD */}
                <div className="relative w-full h-full overflow-hidden rounded-[32px]">
                  {/* Border */}
                  <div className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-white/25" />

                  {/* CARD BODY */}
                  <div
                    className="
                          w-full
                          h-full
                          bg-gradient-to-br from-[#ff461e] via-[#d93510] to-[#8d1904]
                          p-6 sm:p-10
                          flex flex-col justify-center
                        "
                  >
                    {/* Header */}
                    <div className="text-center mb-6">
                      <h3 className="typo-heading-3 text-white">
                        {item.title} — Case Study
                      </h3>

                      <p className="mt-2 typo-body-sm text-orange-100 flex items-center justify-center gap-2">
                        📍 Client Country
                        <span className="font-medium text-white">
                          {item.clientCountry || "United States 🇺🇸"}
                        </span>
                      </p>
                    </div>

                    {/* Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                      {/* Image */}
                      <div className="flex justify-center w-full min-w-0 max-w-sm mx-auto lg:max-w-none">
                        <div className="w-full aspect-video overflow-hidden rounded-xl shadow-md ring-1 ring-white/25 shrink-0 bg-black/25">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white/60 text-sm">
                              {item.title}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Text */}
                      <div className="space-y-5 min-w-0 w-full">
                        {/* SUMMARY */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-orange-100" />
                            <h4 className="typo-caption-meta text-orange-100 uppercase">
                              Summary
                            </h4>
                          </div>
                          <p className="typo-body-sm text-orange-50/95 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>

                        {/* PROBLEM */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-orange-100" />
                            <h4 className="typo-caption-meta text-orange-100 uppercase">
                              Problem
                            </h4>
                          </div>
                          <p className="typo-body-sm text-orange-50/95 leading-relaxed">
                            {item.challenge}
                          </p>
                        </div>

                        {/* SOLUTION */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-orange-100" />
                            <h4 className="typo-caption-meta text-orange-100 uppercase">
                              Solution
                            </h4>
                          </div>
                          <p className="typo-body-sm text-orange-50/95 leading-relaxed">
                            {item.solution}
                          </p>
                        </div>

                        {/* IMPACT BOX */}
                        <div
                          className="
                            relative
                            rounded-xl
                            px-5 py-4
                            flex flex-col gap-4
                            xl:flex-row xl:items-center xl:justify-between
                            bg-black/25 border border-white/25
                            text-white
                            shadow-lg
                            overflow-hidden
                            w-full
                          "
                        >
                          <div className="relative z-10 space-y-0.5 flex-1 min-w-0 pr-3">
                            <p className="typo-caption-meta text-orange-100 truncate uppercase">
                              Impact
                            </p>
                            <p className="typo-body-sm font-semibold break-words text-white">
                              {item.impact || "Read the full case study for detailed outcomes."}
                            </p>
                          </div>

                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                              relative z-10
                              inline-flex items-center justify-center
                              px-4 py-2
                              typo-button-sm uppercase
                              rounded-full
                              bg-white text-[#c82d09] font-bold
                              hover:scale-105
                              transition-all duration-300
                              whitespace-nowrap
                              flex-shrink-0
                            "
                          >
                            View Case Study →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ================= PAGINATION (clean spacing) ================= */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 shadow-md">
            <div className="flex items-center gap-5">
              {caseStudies.map((item, i) => (
                <button
                  key={item.slug || i}
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                  className={`text-xs font-medium tracking-widest transition
                    ${
                      activeIndex === i
                        ? "text-orange-600 scale-125"
                        : "text-gray-400 hover:text-gray-700"
                    }
                  `}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
            </div>

            <div className="w-36 h-[3px] bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-600 to-amber-500 transition-all duration-500"
                style={{
                  width: `${((activeIndex + 1) / caseStudies.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
