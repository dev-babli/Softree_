"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { A11y, Autoplay, Keyboard, Pagination } from "swiper/modules"
import type { Swiper as SwiperType } from "swiper"
import Grainient from "@/components/homepage-light/Grainient"
import "swiper/css"
import "swiper/css/pagination"
import "./GeneralHeaderHero.css"
import type { CaseStudyHeroSlide } from "@/app/case-studies/types"

type Stat = { score: string; label: string }

type CustomerLogo = {
  src: string
  alt: string
  width: number
  height: number
  bgColor?: string
  fullBleed?: boolean
}

type GeneralHeaderHeroProps = {
  title: string
  description: string
  eyebrow?: string
  slides?: CaseStudyHeroSlide[]
  customerLogos?: CustomerLogo[]
  trustLabel?: string
}

const DEFAULT_LOGOS: CustomerLogo[] = [
  {
    src: "/images/logo/microsoft-cloud.svg",
    alt: "Microsoft Cloud",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/sanofi.svg",
    alt: "Sanofi",
    width: 200,
    height: 80,
    bgColor: "#26004B",
    fullBleed: true,
  },
  {
    src: "/images/logo/nuvento.svg",
    alt: "Nuvento",
    width: 200,
    height: 80,
    bgColor: "#0B1150",
    fullBleed: true,
  },
  {
    src: "/images/logo/sp-marketplace.svg",
    alt: "SP Marketplace",
    width: 200,
    height: 80,
    bgColor: "#45BDF2",
    fullBleed: true,
  },
  {
    src: "/images/logo/goerp.svg",
    alt: "GO ERP",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/kwiz.svg",
    alt: "Kwiz",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/jonians.svg",
    alt: "Jonians",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/ecg.svg",
    alt: "Export Control Group",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/emscale.svg",
    alt: "Emscale",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/link-innovations.svg",
    alt: "Link Innovations",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/intellectt.svg",
    alt: "Intellectt",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/adiva.svg",
    alt: "ADIVA Information Technology",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/cubeet.svg",
    alt: "Cubeet",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/maxtube.svg",
    alt: "Maxtube",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/snapon-software.svg",
    alt: "Snap-on Software",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/solariescomp.svg",
    alt: "Solariescomp",
    width: 200,
    height: 80,
  },
  {
    src: "/images/logo/wickedpoint.svg",
    alt: "WickedPoint",
    width: 200,
    height: 80,
  },
]

function splitScore(value: string): { primary: string; suffix: string } {
  if (value.includes("/")) {
    const [left, right] = value.split("/")
    return { primary: left, suffix: `/${right || ""}` }
  }
  return { primary: value, suffix: "" }
}

export default function GeneralHeaderHero({
  title,
  description,
  eyebrow = "Enterprise Delivery",
  slides = [],
  customerLogos = DEFAULT_LOGOS,
  trustLabel = "Top enterprises trust Softree",
}: GeneralHeaderHeroProps) {
  const swiperRef = useRef<SwiperType | null>(null)
  const hasSlides = slides.length > 0

  return (
    <section className="gh-hero" aria-label={title}>
      <div className="gh-grainient-layer" aria-hidden>
        <Grainient
          timeSpeed={0}
          colorBalance={0.02}
          warpStrength={0.85}
          warpFrequency={3.2}
          warpSpeed={0}
          warpAmplitude={62}
          blendAngle={18}
          blendSoftness={0.08}
          rotationAmount={340}
          noiseScale={1.7}
          grainAmount={0.06}
          grainScale={2.2}
          grainAnimated={false}
          contrast={1.15}
          gamma={1}
          saturation={1.07}
          centerX={0.03}
          centerY={-0.02}
          zoom={0.94}
          color1="#d2dbff"
          color2="#3a57d8"
          color3="#1a2a86"
          className="h-full w-full"
        />
      </div>
      <div className="gh-hero-inner">
        <header className="gh-hero-top">
          <span className="gh-hero-eyebrow">{eyebrow}</span>
          <h1 className="gh-hero-title">{title}</h1>
          <p className="gh-hero-desc">{description}</p>
        </header>

        {hasSlides ? (
          <div className="gh-slider-wrap">
            <Swiper
              modules={[Pagination, Autoplay, A11y, Keyboard]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper
              }}
              slidesPerView={1}
              loop={slides.length > 1}
              speed={750}
              autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              keyboard={{ enabled: true }}
              pagination={{ clickable: true, el: ".gh-pagination" }}
              a11y={{ enabled: true }}
            >
              {slides.map((slide, index) => {
              const fit: "cover" | "contain" =
                slide.imageFit ?? (slide.image.endsWith(".svg") ? "contain" : "cover")
              return (
                <SwiperSlide key={`${slide.company}-${index}`}>
                  <article className="gh-slide">
                    <div className="gh-slide-content" style={{ justifyContent: "center", gap: "1.5rem" }}>
                      <div>
                        <h2 className="gh-slide-heading">{slide.title}</h2>
                        <p className="gh-slide-desc">{slide.description}</p>
                      </div>

                      <Link href={slide.ctaHref} className="gh-slide-cta">
                        <span>{slide.ctaText}</span>
                        <span className="gh-slide-cta-icon" aria-hidden>
                          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                            <path
                              d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </Link>
                    </div>

                    <div className="gh-slide-media">
                      <div className="gh-slide-media-frame">
                        <span className="gh-slide-tag">{slide.company}</span>
                        <Image
                          src={slide.image}
                          alt={slide.imageAlt}
                          fill
                          unoptimized
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className={`gh-slide-image${fit === "contain" ? " is-contain" : ""}`}
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              )
            })}
          </Swiper>

          <div className="gh-controls" aria-label="Customer story slider controls">
            <div className="gh-pagination" />
            <div className="gh-nav">
              <button
                type="button"
                className="gh-nav-btn"
                aria-label="Previous customer story"
                onClick={() => swiperRef.current?.slidePrev()}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M9 1L3 7L9 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                className="gh-nav-btn"
                aria-label="Next customer story"
                onClick={() => swiperRef.current?.slideNext()}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M5 1L11 7L5 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
          </div>
        ) : null}

        <div className="gh-trust">
          <span className="gh-trust-label">{trustLabel}</span>
          <div className="gh-trust-logos">
            {customerLogos.map((logo) => (
              <div
                className={`gh-trust-logo-card${logo.fullBleed ? " gh-trust-logo-card--fullbleed" : ""}`}
                key={logo.src}
                style={
                  logo.bgColor
                    ? {
                        backgroundColor: logo.bgColor,
                        borderColor: "rgba(255, 255, 255, 0.24)",
                      }
                    : undefined
                }
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
