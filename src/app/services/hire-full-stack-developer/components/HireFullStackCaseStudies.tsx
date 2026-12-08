"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FileText, AlertTriangle, Lightbulb } from "lucide-react";

import "swiper/css";

const caseStudies = [
  {
    title: "Wellkies Healthcare Consultation Platform",
    category: "Web App Development",
    summary:
      "A HIPAA-compliant web app facilitating virtual consultation booking, video calls, medical record tracking, and doctor-patient chats.",
    challenge:
      "Fragmented telehealth tools resulted in scheduling overlap, patient check-in bottlenecks, and insecure communication paths.",
    solution:
      "Built a unified Next.js dashboard with integrated WebRTC video rooms, calendar scheduling, and secure messaging.",
    impact:
      "Supported 50k+ monthly virtual consultations, improving patient appointment onboarding efficiency by 65%.",
    tech: ["React.js", "Next.js", "WebRTC", "Node.js", "MongoDB"],
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/444d74f43868f720fee656ea5c8de8ba10bc015a-1536x1024.png",
    href: "/case-studies/wellkies-healthcare-consultation-platform",
  },
  {
    title: "Digital Learning Management Platform",
    category: "Web App Development",
    summary:
      "A comprehensive digital learning management platform for online course delivery, student progress tracking, and analytics.",
    challenge:
      "Traditional classroom training models were hard to scale and track across decentralized locations.",
    solution:
      "Developed a cross-platform learning application with interactive progress tracking, offline access, and automated assessments.",
    impact:
      "Scaled learning reach to over 10,000 active students and boosted course completion rates by 40%.",
    tech: ["React Native", "Node.js", "MongoDB", "LMS Integration"],
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/515539c70439c2a345c0e88a80a943d4714fe328-1536x1024.png",
    href: "/case-studies/digital-learning-management-platform",
  },
  {
    title: "AI-Powered Website & RAG Platform Development",
    category: "Web App Development",
    summary:
      "Engineering an AI-powered web platform using retrieval-augmented generation (RAG) to serve instant compliance, engineering, and sales resources.",
    challenge:
      "B2B buyers struggled to find relevant technical resources across thousands of siloed documents, reducing sales velocity.",
    solution:
      "Built a custom Next.js web application integrated with secure vector databases, custom RAG pipelines, and conversational search interfaces.",
    impact:
      "Reduced resource discovery time by 80%, automated 60% of preliminary sales inquiries, and improved user engagement metrics by 2.5×.",
    tech: ["Next.js", "Vector DB", "RAG Pipeline", "LLM Integration"],
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/8cd5b3bbd4a520a2fc4ba28daea7b5670e26195c-1672x941.png",
    href: "/case-studies/enterprise-ai-website-development",
  },
  {
    title: "Modern Technology Website Design & Development",
    category: "Web App Development",
    summary:
      "Rebuilding a high-performance corporate marketing website and developer portal with Next.js, customized block builders, and global edge delivery.",
    challenge:
      "A slow, rigid legacy CMS hindered content publishing speed, had poor SEO crawlability, and struggled under sudden traffic spikes.",
    solution:
      "Designed a headless architecture utilizing Next.js, custom block schemas, Tailwind CSS, and Vercel edge caching.",
    impact:
      "Achieved 98+ Lighthouse performance scores, slashed page load times by 65%, and increased organic search traffic by 40%.",
    tech: ["Next.js", "Headless CMS", "Tailwind CSS", "Vercel Edge"],
    image:
      "https://cdn.sanity.io/images/1zmh4sfw/production/6244478d7a261c19f6e3fb094eae1e5c21e1f011-1672x941.png",
    href: "/case-studies/enterprise-technology-website-design-development",
  },
];

export default function HireFullStackCaseStudies() {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative py-12 sm:py-16 md:py-20 flex items-center bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-8 w-full">
        {/* HEADER */}
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 typo-caption uppercase">
            REAL-WORLD FULL STACK DEVELOPMENT EXPERIENCE
          </span>

          <h2 className="typo-heading-2 text-gray-900 mt-2">
            <span className="block">Full Stack Engineering in Action:</span>
            <span className="block text-orange-600">
              Web &amp; Cloud Applications Built
            </span>
            <span className="block text-orange-600">
              for Real-World Challenges
            </span>
          </h2>

          <p className="mt-2 max-w-4xl mx-auto typo-description text-gray-600">
            Explore how our offshore full stack developers help businesses build scalable web applications, modernize legacy portals, and ship custom APIs and cloud platforms.
          </p>
        </div>

        <div
          className="
            w-full
            h-auto min-h-[680px] md:h-[70vh] md:max-h-[680px]
            bg-gradient-to-r from-[#eef2f7] via-[#ffedd5] to-[#eef2f7]
            rounded-[32px]
            border border-slate-200
            shadow-xl
            overflow-hidden
          "
        >
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            loop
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
              <SwiperSlide key={index} className="h-full w-full">
                <div className="relative w-full h-full overflow-hidden rounded-[32px]">
                  <div className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-white/15" />

                  <div
                    className="
                      w-full
                      h-full
                      bg-gradient-to-r from-black via-[#4c1c02] to-black
                      p-6 sm:p-8 md:p-10
                      flex flex-col justify-center
                    "
                  >
                    {/* Header */}
                    <div className="text-center mb-6">
                      <h3 className="typo-heading-3 text-white">
                        {item.title} — Case Study
                      </h3>

                      <p className="mt-2 typo-body-sm text-slate-300 flex items-center justify-center gap-2">
                        📍 Client Country
                        <span className="font-medium text-white">
                          United States 🇺🇸
                        </span>
                      </p>
                    </div>

                    {/* Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                      {/* Image */}
                      <div className="flex justify-center w-full min-w-0 max-w-sm mx-auto lg:max-w-none">
                        <div className="w-full aspect-video overflow-hidden rounded-xl shadow-md ring-1 ring-white/10 shrink-0 bg-black/40">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>

                      {/* Text */}
                      <div className="space-y-5 min-w-0 w-full">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-orange-400" />
                            <h4 className="typo-caption-meta text-orange-400 uppercase">
                              Summary
                            </h4>
                          </div>
                          <p className="typo-body-sm text-slate-300 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-rose-400" />
                            <h4 className="typo-caption-meta text-rose-400 uppercase">
                              Problem
                            </h4>
                          </div>
                          <p className="typo-body-sm text-slate-300 leading-relaxed">
                            {item.challenge}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-cyan-400" />
                            <h4 className="typo-caption-meta text-cyan-400 uppercase">
                              Solution
                            </h4>
                          </div>
                          <p className="typo-body-sm text-slate-300 leading-relaxed">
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
                            bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500
                            text-white
                            shadow-lg
                            overflow-hidden
                            w-full
                          "
                        >
                          <div className="relative z-10 space-y-0.5 flex-1 min-w-0 pr-3">
                            <p className="typo-caption-meta text-white/70 truncate uppercase">
                              Impact
                            </p>
                            <p className="typo-body-sm font-semibold break-words">
                              {item.impact}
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
                              bg-white text-orange-700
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

        {/* PAGINATION */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 shadow-md">
            <div className="flex items-center gap-5">
              {caseStudies.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                  className={`text-xs font-medium tracking-widest transition ${
                    activeIndex === i
                      ? "text-orange-600 scale-125"
                      : "text-gray-400 hover:text-gray-700"
                  }`}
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
