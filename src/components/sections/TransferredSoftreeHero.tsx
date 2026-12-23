"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE, prefersReducedMotion } from "@/lib/motion";
import { MicrosoftCloudCardVisual } from "./MicrosoftCloudCardVisual";
import { MicrosoftParticleTorusVisual } from "./MicrosoftParticleTorusVisual";

const ParticleSphereCard = dynamic(() => import("./ParticleSphereCard"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#0d1522]" />,
});

import ModernEngineeringHeroCardVisual from "./ModernEngineeringHeroCardVisual";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** About Us / light editorial DNA */
const ACCENT = "#FF5812";
const SURFACE_LIGHT = "#fafaf9";
/* ──────────────────────────── Assets ──────────────────────────── */
const ASSET_BG = "/hero/hero_BG.webp";
const ASSET_SUBJECT = "/hero/hero_subject_wide.webp";
const ASSET_REF = "/hero/reference.webp";

/* Uniform card size */
const CARD_SIZE = "w-[clamp(240px,22vw,380px)] aspect-[0.8]";

/* ────────────────── Hero Subject Alignment Controls ──────────────────
 * Tweak these four values to position and size the VR subject image.
 *   - SUBJECT_LEFT   : horizontal offset (negative = nudge left)
 *   - SUBJECT_BOTTOM : vertical offset from bottom (higher % = subject higher)
 *   - SUBJECT_WIDTH  : container width (>100% = overflow horizontally)
 *   - SUBJECT_HEIGHT : container height (>100% = zoom-in effect)
 * ──────────────────────────────────────────────────────────────────── */
const SUBJECT_LEFT = "-3%";
const SUBJECT_BOTTOM = "0%";
const SUBJECT_WIDTH = "104vw";
const SUBJECT_HEIGHT = "115%";

/** Mask burst anchor — aligned to subject torso (wash expands over the figure) */
const MASK_ANCHOR = {
  left: "54%",
  bottom: "6%",
  width: "min(48vw, 480px)",
  height: "min(58vh, 540px)",
} as const;

function ReviewStars() {
  return (
    <div className="inline-flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-3.5 w-3.5 text-[#FF5812]"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

function ClutchReviewBadge() {
  return (
    <div
      className="inline-flex items-center gap-3 rounded-[22px] border-2 bg-white px-4 py-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.32)] sm:gap-4 sm:px-5 sm:py-3"
      style={{ borderColor: ACCENT }}
      aria-label="Clutch 4.8 out of 5 verified client reviews"
    >
      {/* Clutch Wordmark */}
      <svg
        viewBox="3 9 95 22"
        className="h-6 w-auto shrink-0 sm:h-7"
        role="img"
        aria-label="Clutch"
      >
        {/* C */}
        <path
          d="M21.2 12.6C19.6 10.9 17.5 10 14.8 10C9.4 10 5.5 14 5.5 19.8C5.5 25.6 9.4 29.6 14.8 29.6C17.6 29.6 19.7 28.6 21.3 26.8L18.7 24.4C17.6 25.5 16.4 26.1 14.9 26.1C11.4 26.1 9.3 23.5 9.3 19.8C9.3 16.1 11.4 13.5 14.9 13.5C16.3 13.5 17.6 14.1 18.6 15.1L21.2 12.6Z"
          fill="#17313B"
        />
        {/* l */}
        <rect x="25.2" y="10.2" width="3.5" height="19.1" rx="0.5" fill="#17313B" />
        {/* u */}
        <path
          d="M33.2 15.2H36.7V22.9C36.7 25 37.9 26.3 39.7 26.3C41.7 26.3 43 24.9 43 22.6V15.2H46.5V29.3H43.1V27.6C42.1 28.9 40.5 29.6 38.6 29.6C35.2 29.6 33.2 27.3 33.2 23.4V15.2Z"
          fill="#17313B"
        />
        {/* t */}
        <path
          d="M51.3 11.3H54.8V15.2H58.2V18.3H54.8V24C54.8 25.6 55.5 26.2 57 26.2C57.5 26.2 58 26.1 58.4 26V29.1C57.7 29.4 56.8 29.6 55.9 29.6C52.6 29.6 51.3 27.8 51.3 24.4V18.3H49.1V15.2H51.3V11.3Z"
          fill="#17313B"
        />
        {/* c + dot */}
        <path
          d="M73.5 17.2C72.2 15.7 70.3 14.9 68 14.9C63.6 14.9 60.4 18 60.4 22.3C60.4 26.6 63.6 29.6 68 29.6C70.3 29.6 72.3 28.8 73.6 27.2L71.2 25.1C70.4 26 69.3 26.4 68.1 26.4C65.6 26.4 63.9 24.7 63.9 22.3C63.9 19.9 65.6 18.1 68.1 18.1C69.3 18.1 70.3 18.6 71.1 19.4L73.5 17.2Z"
          fill="#17313B"
        />
        <circle cx="68.3" cy="22.3" r="2.35" fill="#FF3D2E" />
        {/* h */}
        <path
          d="M76.8 10.2H80.3V17.1C81.3 15.7 82.9 14.9 84.9 14.9C88.3 14.9 90.4 17.2 90.4 21.1V29.3H86.9V21.7C86.9 19.5 85.7 18.2 83.8 18.2C81.8 18.2 80.3 19.6 80.3 22V29.3H76.8V10.2Z"
          fill="#17313B"
        />
        {/* Registered mark */}
        <circle cx="94.8" cy="17.2" r="2.1" fill="none" stroke="#17313B" strokeWidth="0.6" />
        <text x="94.8" y="18.1" textAnchor="middle" fill="#17313B" fontFamily="sans-serif" fontSize="2.6" fontWeight="700">
          R
        </text>
      </svg>

      <span className="h-8 w-px shrink-0 bg-slate-200 sm:h-9" aria-hidden="true" />

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className="text-[15px] font-extrabold tracking-tight text-slate-900 sm:text-[17px]">
            5/5
          </span>
          <ReviewStars />
        </div>
        <span className="mt-1 whitespace-nowrap text-[11px] font-semibold text-slate-700 sm:text-[12px]">
          Verified Client Reviews
        </span>
      </div>
    </div>
  );
}

function GoodFirmsReviewBadge() {
  return (
    <div
      className="inline-flex items-center gap-3 rounded-[22px] border-2 bg-white px-4 py-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.32)] sm:gap-4 sm:px-5 sm:py-3"
      style={{ borderColor: ACCENT }}
      aria-label="GoodFirms 4.9 out of 5 verified company profile"
    >
      {/* GoodFirms Logo Mark + Wordmark */}
      <div className="inline-flex shrink-0 items-center gap-1.5">
        <svg
          viewBox="2 2 23 23"
          className="h-6 w-6 shrink-0 sm:h-[26px] sm:w-[26px]"
          role="img"
          aria-hidden="true"
        >
          <path
            d="M3 24.5V9.5C3 5.2 6.2 2.5 10.5 2.5H24.2L22.5 8.2H9.8C8.9 8.2 8.2 8.9 8.2 9.8V24.5H3Z"
            fill="#2B74FF"
          />
          <path
            d="M10.5 10.5H22.2C23.5 10.5 24 11.4 23.7 12.6L20.8 22.8C20.4 23.9 19.6 24.5 18.4 24.5H10.5V19.3H16.9L17.6 16.2H10.5V10.5Z"
            fill="#2B74FF"
          />
        </svg>
        <span
          className="inline-flex items-start text-[16px] font-bold tracking-tight sm:text-[18px]"
          style={{ color: "rgb(43, 116, 255)" }}
        >
          GoodFirms
          <sup className="ml-0.5 text-[8px] font-bold leading-none mt-1">®</sup>
        </span>
      </div>

      <span className="h-8 w-px shrink-0 bg-slate-200 sm:h-9" aria-hidden="true" />

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className="text-[15px] font-extrabold tracking-tight text-slate-900 sm:text-[17px]">
            4.8/5
          </span>
          <ReviewStars />
        </div>
        <span className="mt-1 whitespace-nowrap text-[11px] font-semibold text-slate-700 sm:text-[12px]">
          Verified Company Profile
        </span>
      </div>
    </div>
  );
}

export function TransferredSoftreeHero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const q = gsap.utils.selector(containerRef);
      const reduced = prefersReducedMotion();
      const cinematicEase = EASE.drawer;

      const mm = gsap.matchMedia();

      // Desktop/Wide screens: Run the full cinematic pinning scroll animation
      mm.add("(min-width: 1024px)", () => {
        /* ── Deterministic initial state (scroll timeline owns the full lifecycle) ── */
        gsap.set(q(".mask-expander"), { scale: 0, transformOrigin: "50% 88%" });
        gsap.set(q(".card-inner-bg"), { opacity: 0 });
        gsap.set(q(".card-ui"), { opacity: 0 });
        gsap.set(q(".mask-wrapper"), { scale: 1.08 });
        gsap.set(q(".center-card"), { scale: 1.08 });
        gsap.set(q(".hero-title"), { opacity: 1, y: 0, scale: 1 });
        gsap.set(q(".hero-sub"), { opacity: 1, y: 0 });
        gsap.set(q(".hero-btn"), { opacity: 1, y: 0, scale: 1 });
        gsap.set(q(".hero-text-cluster"), { autoAlpha: 1, pointerEvents: "auto" });
        gsap.set(q(".hero-scrim"), { opacity: 1 });
        gsap.set(q(".salary-text-cluster"), { autoAlpha: 0, y: 20, pointerEvents: "none" });
        gsap.set(q(".left-card"), { xPercent: 0, opacity: 0, scale: 0.94, visibility: "hidden" });
        gsap.set(q(".right-card"), { xPercent: 0, opacity: 0, scale: 0.94, visibility: "hidden" });

        if (reduced) {
          gsap.set(q(".mask-expander"), { scale: 16 });
          gsap.set(q(".card-inner-bg"), { opacity: 1 });
          gsap.set(q(".card-ui"), { opacity: 1 });
          gsap.set(q(".center-card"), { scale: 1 });
          gsap.set(q(".left-card"), { xPercent: -108, opacity: 1, scale: 1, visibility: "visible" });
          gsap.set(q(".right-card"), { xPercent: 108, opacity: 1, scale: 1, visibility: "visible" });
          gsap.set(q(".hero-text-cluster"), { autoAlpha: 0, pointerEvents: "none" });
          gsap.set(q(".hero-scrim"), { opacity: 0 });
          gsap.set(q(".salary-text-cluster"), { autoAlpha: 1, y: 0, pointerEvents: "auto" });
          return;
        }

        /* One scrub timeline ── every tween is fromTo so scroll-back mirrors forward */
        const tl = gsap.timeline({
          defaults: { ease: "none", force3D: true },
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=55%",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        const T = 1;

        /* Phase A — cream wash rises over the subject (mask layer above figure) */
        tl.fromTo(
          q(".mask-expander"),
          { scale: 0 },
          { scale: 16, duration: T, ease: cinematicEase },
          0,
        );
        tl.fromTo(
          q(".hero-scrim"),
          { opacity: 1 },
          { opacity: 0, duration: T * 0.55, ease: cinematicEase },
          0.08,
        );
        tl.fromTo(
          q(".mask-wrapper"),
          { scale: 1.08 },
          { scale: 1, duration: T * 0.45, ease: cinematicEase },
          0,
        );
        tl.fromTo(
          q(".center-card"),
          { scale: 1.08 },
          { scale: 1, duration: T * 0.45, ease: cinematicEase },
          0,
        );
        tl.fromTo(q(".card-inner-bg"), { opacity: 0 }, { opacity: 1, duration: T * 0.5, ease: cinematicEase }, 0.12);
        tl.fromTo(q(".card-ui"), { opacity: 0 }, { opacity: 1, duration: T * 0.45, ease: cinematicEase }, 0.18);

        /* Phase B — hero copy exits before pillar copy enters (clean scroll-back) */
        tl.fromTo(
          q(".hero-title"),
          { opacity: 1, y: 0, scale: 1 },
          { opacity: 0, y: -22, scale: 0.98, duration: T * 0.32, ease: cinematicEase },
          0.14,
        );
        tl.fromTo(
          q(".hero-sub"),
          { opacity: 1, y: 0 },
          { opacity: 0, y: -14, duration: T * 0.28, ease: cinematicEase },
          0.17,
        );
        tl.fromTo(
          q(".hero-btn"),
          { opacity: 1, y: 0, scale: 1 },
          { opacity: 0, y: -10, scale: 0.98, duration: T * 0.24, ease: cinematicEase },
          0.19,
        );
        tl.fromTo(
          q(".hero-text-cluster"),
          { autoAlpha: 1, pointerEvents: "auto" },
          { autoAlpha: 0, pointerEvents: "none", duration: T * 0.12, ease: cinematicEase },
          0.36,
        );

        /* Phase C — pillar headline (after hero is mostly gone on reverse) */
        tl.fromTo(
          q(".salary-text-cluster"),
          { autoAlpha: 0, y: 20, pointerEvents: "none" },
          { autoAlpha: 1, y: 0, pointerEvents: "auto", duration: T * 0.38, ease: cinematicEase },
          0.4,
        );

        /* Phase D — side cards peel out */
        tl.fromTo(
          q(".left-card"),
          { xPercent: 0, opacity: 0, scale: 0.94, visibility: "hidden" },
          { xPercent: -108, opacity: 1, scale: 1, visibility: "visible", duration: T * 0.55, ease: cinematicEase },
          0.48,
        );
        tl.fromTo(
          q(".right-card"),
          { xPercent: 0, opacity: 0, scale: 0.94, visibility: "hidden" },
          { xPercent: 108, opacity: 1, scale: 1, visibility: "visible", duration: T * 0.55, ease: cinematicEase },
          0.48,
        );
      });

      // Mobile/Tablet/Small screens (< 1024px): Standard responsive hero layout, turn off animations
      mm.add("(max-width: 1023px)", () => {
        gsap.set(q(".mask-expander"), { scale: 0 }); // Hide cream wash to keep dark office background
        gsap.set(q(".mask-wrapper"), { scale: 1 });
        gsap.set(q(".hero-title"), { opacity: 1, y: 0, scale: 1 });
        gsap.set(q(".hero-sub"), { opacity: 1, y: 0 });
        gsap.set(q(".hero-btn"), { opacity: 1, y: 0, scale: 1 });
        gsap.set(q(".hero-text-cluster"), { autoAlpha: 1, pointerEvents: "auto" });
        gsap.set(q(".hero-scrim"), { opacity: 0.45 });

        // Ensure cards have no animation or left-over translations/scales on mobile and tablet
        gsap.set(q(".left-card, .right-card, .center-card"), {
          xPercent: 0,
          yPercent: 0,
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          visibility: "visible",
          clearProps: "transform,opacity,visibility"
        });
        gsap.set(q(".card-inner-bg"), {
          opacity: 1,
          clearProps: "opacity"
        });
        gsap.set(q(".card-ui"), {
          opacity: 1,
          clearProps: "opacity"
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      data-section="hero"
      data-theme-section="dark"
      aria-label="Hero"
      className="relative h-auto lg:min-h-[100dvh] w-full shrink-0 bg-[#1a2a3a] lg:bg-[#fafaf9] flex flex-col"
    >
      <div className="relative lg:sticky lg:top-0 h-auto lg:h-[100dvh] w-full overflow-visible lg:overflow-hidden flex flex-col items-center">
        {/* ================= 1. BACKGROUND ================= */}
        <div className="absolute inset-0 z-0 bg-[#1a2a3a]">
          <Image
            src={ASSET_BG}
            alt="Office background"
            fill
            priority
            className="object-cover origin-bottom"
            style={{ objectPosition: "20% 100%" }}
          />
          <div
            className="hero-scrim pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a1628]/42 via-[#0a1628]/08 to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1628]/45 via-transparent to-transparent"
            aria-hidden
          />
          <div
            className="global-subject pointer-events-none absolute hidden lg:block"
            style={{
              left: SUBJECT_LEFT,
              bottom: SUBJECT_BOTTOM,
              width: SUBJECT_WIDTH,
              height: SUBJECT_HEIGHT,
            }}
          >
            <Image
              src={ASSET_SUBJECT}
              alt="Softree VR Expert"
              fill
              priority
              className="object-contain object-bottom"
              draggable={false}
            />
          </div>
        </div>

        {/* ================= 2. MASK (above subject — covers figure on scroll) ================= */}
        <div className="hero-mask-layer absolute inset-0 z-[8] pointer-events-none overflow-hidden hidden lg:block">
          <div
            className="mask-wrapper absolute -translate-x-1/2"
            style={{
              left: MASK_ANCHOR.left,
              bottom: MASK_ANCHOR.bottom,
              width: MASK_ANCHOR.width,
              height: MASK_ANCHOR.height,
              willChange: "transform",
            }}
          >
            <div
              className="mask-expander absolute inset-0 pointer-events-none rounded-[40%_40%_36%_36%]"
              style={{
                backgroundColor: SURFACE_LIGHT,
                transformOrigin: "50% 88%",
                willChange: "transform",
                transform: "scale(0)",
              }}
            />
          </div>
        </div>

        {/* ================= 3. HERO TEXT ================= */}
        <div className="hero-text-cluster relative lg:absolute lg:inset-0 z-20 flex flex-col justify-center pt-[max(88px,11vh)] pb-[6vh] lg:pt-[clamp(96px,12vh,124px)] lg:pb-[clamp(2rem,6vh,5rem)] px-6 lg:px-[clamp(1.5rem,5vw,4.5rem)] pointer-events-none w-full">
          <div className="w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="hero-text-content w-full max-w-[24rem] xl:max-w-[27rem] 2xl:max-w-[32rem] text-left pointer-events-auto">
              <div className="hero-eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: ACCENT }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                </svg>
                <span className="typo-caption text-white/75">
                  Global Delivery. Local Commitment.
                </span>
              </div>

              <h1
                className="hero-title typo-title text-balance text-white"
                style={{ willChange: "transform, opacity" }}
              >
                Your Offshore <br className="hidden sm:inline" />Engineering <br className="hidden sm:inline" />Partner<span style={{ color: ACCENT }}>.</span>
              </h1>

              <p className="hero-sub typo-description mt-6 max-w-[21rem] xl:max-w-[25rem] text-pretty text-white/75">
                Scalable teams. Microsoft experts. AI-powered solutions. Delivered
                for global impact.
              </p>

              {/* CTAs — hyper-glass effect */}
              <style
                dangerouslySetInnerHTML={{
                  __html: `
              @keyframes hero-glare {
                0% { left: -100%; }
                15% { left: 200%; }
                100% { left: 200%; }
              }
              @media (prefers-reduced-motion: reduce) {
                .hero-glass-primary::after,
                .hero-glass-secondary::after { animation: none !important; }
                .hero-glass-primary:hover,
                .hero-glass-secondary:hover { transform: none !important; }
              }
              .hero-glass-primary::before {
                content: "";
                position: absolute;
                inset: 0;
                border-radius: inherit;
                background: linear-gradient(135deg, rgba(255, 180, 120, 0.5) 0%, transparent 40%, transparent 60%, rgba(255, 255, 255, 0.2) 100%);
                mix-blend-mode: screen;
                pointer-events: none;
              }
              .hero-glass-primary::after {
                content: "";
                position: absolute;
                top: 0; left: -100%;
                width: 50%; height: 100%;
                background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.14) 50%, transparent 100%);
                transform: skewX(-20deg);
                animation: hero-glare 8s infinite ease-in-out;
                pointer-events: none;
              }
              .hero-glass-primary {
                transition: transform 220ms cubic-bezier(0.32, 0.72, 0, 1), box-shadow 220ms cubic-bezier(0.32, 0.72, 0, 1);
              }
              .hero-glass-primary:hover {
                transform: scale(1.03);
                box-shadow:
                  0 20px 50px 0 rgba(255, 88, 18, 0.45),
                  0 8px 24px 0 rgba(0, 0, 0, 0.28),
                  inset 0 1px 4px 0 rgba(255, 255, 255, 0.5),
                  inset 0 -1px 3px 0 rgba(0, 0, 0, 0.15);
              }
              .hero-glass-primary:focus-visible {
                outline: 2px solid rgba(255, 255, 255, 0.85);
                outline-offset: 3px;
              }
              .hero-glass-secondary::before {
                content: "";
                position: absolute;
                inset: 0;
                border-radius: inherit;
                background: linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, transparent 50%, rgba(255, 255, 255, 0.08) 100%);
                mix-blend-mode: screen;
                pointer-events: none;
              }
              .hero-glass-secondary::after {
                content: "";
                position: absolute;
                top: 0; left: -100%;
                width: 50%; height: 100%;
                background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%);
                transform: skewX(-20deg);
                animation: hero-glare 6s infinite ease-in-out;
                animation-delay: 1.5s;
                pointer-events: none;
              }
              .hero-glass-secondary:hover {
                transform: scale(1.05) !important;
                border-color: rgba(255, 255, 255, 0.3) !important;
                background: linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.65) 100%) !important;
              }

              /* Pillar cards responsiveness & height-aware containment */
              .hero-pillar-card {
                width: 100%;
                max-width: 400px;
                height: 440px;
                display: flex;
                flex-direction: column;
              }

              @media (min-width: 1024px) {
                .hero-pillar-card {
                  /* Full-sized agency cards, gracefully bounded by viewport height */
                  width: clamp(280px, min(28vw, 46vh), 420px);
                  max-width: none;
                  height: clamp(400px, min(35vw, 60vh), 560px);
                }
              }

              @media (min-width: 1024px) and (max-height: 640px) {
                .hero-pillar-card {
                  width: clamp(240px, min(24vw, 40vh), 320px);
                  height: clamp(340px, 50vh, 420px);
                }
              }

              /* Safe horizontal containment to prevent hero text from touching the center card */
              @media (min-width: 1024px) {
                .hero-text-cluster {
                  justify-content: safe center;
                }
                .hero-text-content {
                  max-width: min(24.5rem, calc(50vw - clamp(140px, 14vw, 210px) - clamp(1.5rem, 5vw, 4.5rem) - 1.5rem)) !important;
                }
              }

              @media (min-width: 1280px) {
                .hero-text-content {
                  max-width: min(27rem, calc(50vw - clamp(140px, 14vw, 210px) - clamp(1.5rem, 5vw, 4.5rem) - 1.5rem)) !important;
                }
              }

              @media (min-width: 1536px) {
                .hero-text-content {
                  max-width: 32rem !important;
                }
              }

              @media (min-width: 1024px) and (max-height: 850px) {
                .hero-text-cluster {
                  padding-top: max(96px, 12vh) !important;
                  padding-bottom: clamp(1.5rem, 4vh, 2.75rem) !important;
                }
                .hero-eyebrow {
                  margin-bottom: 1rem !important;
                }
                .hero-title {
                  font-size: clamp(2.5rem, 4.2vw, 3.65rem) !important;
                  line-height: 1.06 !important;
                }
                .hero-sub {
                  margin-top: 1rem !important;
                  font-size: 0.95rem !important;
                  line-height: 1.5 !important;
                }
                .hero-btn {
                  margin-top: 1.5rem !important;
                }
              }

              @media (min-width: 1024px) and (max-height: 720px) {
                .hero-text-cluster {
                  padding-top: 92px !important;
                  padding-bottom: 1.25rem !important;
                }
                .hero-eyebrow {
                  margin-bottom: 0.75rem !important;
                }
                .hero-title {
                  font-size: clamp(2.15rem, 3.6vw, 2.85rem) !important;
                  line-height: 1.08 !important;
                }
                .hero-sub {
                  margin-top: 0.75rem !important;
                  font-size: 0.875rem !important;
                  line-height: 1.45 !important;
                }
                .hero-btn {
                  margin-top: 1.25rem !important;
                }
              }

              /* Pillar text cluster padding and sizing — balanced spacing to cards */
              .salary-text-cluster-wrapper {
                padding-top: clamp(5.5rem, 11vh, 7.5rem);
              }

              @media (min-width: 1024px) and (max-height: 640px) {
                .salary-text-cluster-wrapper {
                  padding-top: clamp(4.5rem, 9vh, 5.25rem);
                }
              }

              .pillar-headline {
                font-size: clamp(2rem, 3.4vw, 3.75rem);
                line-height: 1.08;
                letter-spacing: -0.03em;
              }

              @media (min-width: 1024px) and (max-height: 640px) {
                .pillar-headline {
                  font-size: clamp(1.65rem, 2.4vw, 2.5rem);
                  line-height: 1.1;
                }
              }

              .pillar-subhead {
                font-size: clamp(0.875rem, 1.05vw, 1.125rem);
                line-height: 1.6;
                margin-top: 0.875rem;
              }

              @media (min-width: 1024px) and (max-height: 640px) {
                .pillar-subhead {
                  font-size: clamp(0.8rem, 0.9vw, 0.95rem);
                  line-height: 1.45;
                  margin-top: 0.5rem;
                }
              }

              /* Pillar card content layout & typography - auto-adjusts smoothly to all screen & viewport sizes */
              .pillar-card-content {
                padding: clamp(0.75rem, 1.25vw, 1.5rem);
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
              }

              @media (min-width: 1024px) and (max-height: 800px) {
                .pillar-card-content {
                  padding: clamp(0.75rem, 1vw, 1.25rem) clamp(0.85rem, 1.1vw, 1.35rem);
                }
              }

              .pillar-card-eyebrow {
                font-size: clamp(10px, 0.75vw, 11px);
                letter-spacing: 0.08em;
              }

              .pillar-card-heading {
                font-size: clamp(1rem, 1.15vw, 1.25rem);
                line-height: 1.22;
                margin-top: clamp(0.2rem, 0.35vw, 0.35rem);
              }

              .pillar-card-desc {
                font-size: clamp(0.75rem, 0.8vw, 0.8125rem);
                line-height: 1.45;
                margin-top: clamp(0.25rem, 0.4vw, 0.4rem);
              }

              .pillar-card-cta {
                font-size: clamp(0.75rem, 0.8vw, 0.8125rem);
                margin-top: clamp(0.5rem, 0.8vw, 0.85rem);
              }
            `,
                }}
              />
              <div
                className="hero-btn mt-7 flex flex-wrap items-center gap-4 relative z-10"
                style={{ willChange: "transform, opacity" }}
              >
                <ClutchReviewBadge />
              </div>
            </div>

            <div
              className="hero-btn pointer-events-auto relative z-10 lg:shrink-0"
              style={{ willChange: "transform, opacity" }}
            >
              <GoodFirmsReviewBadge />
            </div>
          </div>
        </div>

        {/* ================= 4. PILLAR TEXT (light surface) ================= */}
        <div
          className="salary-text-cluster salary-text-cluster-wrapper absolute inset-0 z-20 flex flex-col items-center pointer-events-none invisible opacity-0 hidden lg:flex"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="max-w-2xl px-6 text-center pointer-events-auto">
            <h2 className="pillar-headline typo-heading-1 text-balance text-[#0a0a1a]">
              Three pillars. <span style={{ color: ACCENT }}>One engineering team.</span>
            </h2>
            <p className="pillar-subhead typo-description mx-auto text-pretty text-[#0a0a1a]/65">
              From Microsoft solutions to intelligent AI systems and modern engineering, we help businesses{" "}
              <strong className="font-bold text-[#0a0a1a]">build, automate, modernize, and scale.</strong>
            </p>
          </div>
        </div>

        {/* ================= 5. VISUAL CLUSTER (cards & frame) ================= */}
        <div className="relative lg:absolute lg:inset-x-0 lg:bottom-0 z-30 flex flex-col lg:flex-row items-center lg:items-end justify-center gap-6 lg:gap-0 px-6 pb-16 lg:pb-0 w-full pointer-events-none">
          {/* Mobile / Tablet Pillar Heading (Visible < 1024px) */}
          <div className="lg:hidden w-full max-w-xl text-center px-2 pt-8 pb-4 pointer-events-auto">
            <h2 className="typo-heading-2 text-white">
              Three pillars. <span style={{ color: ACCENT }}>One engineering team.</span>
            </h2>
            <p className="typo-body-sm mt-2.5 text-white/70">
              From Microsoft solutions to intelligent AI systems and modern engineering, we help businesses{" "}
              <strong className="font-semibold text-white">build, automate, modernize, and scale.</strong>
            </p>
          </div>

          {/* Left Card — MICROSOFT & DATA */}
          <div
            className="left-card hero-pillar-card relative lg:absolute rounded-2xl overflow-hidden z-[2] order-1 lg:order-none pointer-events-auto lg:invisible lg:opacity-0"
            style={{
              background: "#070d18",
              border: "1.5px solid rgba(255,255,255,0.2)",
              borderTopColor: "rgba(255,255,255,0.4)",
              boxShadow:
                "0 25px 50px rgba(0,0,0,0.3), 0 10px 20px rgba(0,0,0,0.2)",
              willChange: "transform, opacity",
            }}
          >
            {/* Card inner — Upper Visual (58%) & Background */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#070d18] flex flex-col justify-between">
              {/* Upper 58% dedicated to the 3D Glowing Particle Torus Knot */}
              <div className="relative w-full h-[58%] overflow-hidden">
                <MicrosoftParticleTorusVisual />
              </div>
              {/* Lower subtle dark gradient background behind content */}
              <div className="w-full h-[42%] bg-gradient-to-t from-[#070d18] via-[#070d18]/90 to-transparent" />
            </div>

            {/* Card UI — Positioned in the lower 42% area matching Center and Right Cards */}
            <div className="absolute inset-x-0 bottom-0 z-[5] pointer-events-none">
              <div className="pillar-card-content items-start text-left">
                <p className="pillar-card-eyebrow tracking-wider uppercase font-semibold text-[#FF5812]">
                  MICROSOFT & DATA
                </p>
                <p className="pillar-card-heading text-white font-bold leading-snug">
                  Cloud, data and enterprise solutions
                </p>
                <p className="pillar-card-desc text-white/70">
                  Unlock the power of Microsoft technologies to modernize and grow your business.
                </p>
                <Link
                  href="/services/offshore-power-platform-development"
                  className="pillar-card-cta inline-flex items-center gap-1.5 self-start text-[#FF5812] hover:text-[#ff783e] font-semibold transition-colors duration-150 pointer-events-auto"
                >
                  Explore Microsoft solutions <span className="text-[11px]">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Center Card (The Frame!) — AI & AUTOMATION */}
          <div
            className="center-card hero-pillar-card relative origin-bottom z-[3] rounded-2xl order-2 lg:order-none pointer-events-auto"
            style={{ willChange: "transform" }}
          >
            {/* Card inner — Upper Globe Visual & Background */}
            <div
              className="card-inner-bg absolute inset-0 rounded-2xl overflow-hidden bg-[#070d18] flex flex-col justify-between opacity-100 lg:opacity-0"
              style={{ willChange: "opacity" }}
            >
              {/* Upper 58% dedicated to the particle globe */}
              <div className="relative w-full h-[58%] overflow-hidden">
                <ParticleSphereCard />
              </div>
              {/* Lower subtle dark gradient background behind content */}
              <div className="w-full h-[42%] bg-gradient-to-t from-[#070d18] via-[#070d18]/90 to-transparent" />
            </div>

            {/* Border Frame — visible from the start */}
            <div
              className="frame-border absolute inset-0 z-[4] rounded-2xl pointer-events-none"
              style={{
                border: "4px solid white",
                boxShadow:
                  "0 25px 50px rgba(0,0,0,0.18), 0 10px 20px rgba(0,0,0,0.1)",
              }}
            />

            {/* Card UI — Positioned in the lower 42% area matching Image 2 */}
            <div
              className="card-ui absolute inset-x-0 bottom-0 z-[5] opacity-100 lg:opacity-0 pointer-events-none"
              style={{ willChange: "opacity" }}
            >
              <div className="pillar-card-content items-start text-left">
                <p className="pillar-card-eyebrow tracking-wider uppercase font-semibold text-[#FF5812]">
                  AI & AUTOMATION
                </p>
                <p className="pillar-card-heading text-white font-bold leading-snug">
                  AI systems that streamline operations
                </p>
                <p className="pillar-card-desc text-white/70">
                  Design and deploy AI agents, automate workflows and turn your data into action.
                </p>
                <Link
                  href="/services/ai-development-services"
                  className="pillar-card-cta inline-flex items-center gap-1.5 self-start text-[#FF5812] hover:text-[#ff783e] font-semibold transition-colors duration-150 pointer-events-auto"
                >
                  Explore AI solutions <span className="text-[11px]">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Card — MODERN ENGINEERING */}
          <div
            className="right-card hero-pillar-card relative lg:absolute rounded-2xl overflow-hidden z-[2] order-3 lg:order-none pointer-events-auto lg:invisible lg:opacity-0"
            style={{
              background: "#070d18",
              border: "1.5px solid rgba(255,255,255,0.2)",
              borderTopColor: "rgba(255,255,255,0.4)",
              boxShadow:
                "0 25px 50px rgba(0,0,0,0.3), 0 10px 20px rgba(0,0,0,0.2)",
              willChange: "transform, opacity",
            }}
          >
            {/* Card inner — Upper Visual (58%) & Background */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#070d18] flex flex-col justify-between">
              {/* Upper 58% dedicated to the adapted Hero visual */}
              <div className="relative w-full h-[58%] overflow-hidden">
                <ModernEngineeringHeroCardVisual />
              </div>
              {/* Lower subtle dark gradient background behind content */}
              <div className="w-full h-[42%] bg-gradient-to-t from-[#070d18] via-[#070d18]/90 to-transparent" />
            </div>

            {/* Card UI — Positioned in the lower 42% area matching Center Card */}
            <div className="absolute inset-x-0 bottom-0 z-[5] pointer-events-none">
              <div className="pillar-card-content items-start text-left">
                <p className="pillar-card-eyebrow tracking-wider uppercase font-semibold text-[#FF5812]">
                  DATA ANALYTICS
                </p>
                <p className="pillar-card-heading text-white font-bold leading-snug">
                  Data analytics built for scale and performance
                </p>
                <p className="pillar-card-desc text-white/70">
                  Turn high-volume data into actionable business insights with scalable pipelines.
                </p>
                <Link
                  href="/services/microsoft-fabric-development-services"
                  className="pillar-card-cta inline-flex items-center gap-1.5 self-start text-[#FF5812] hover:text-[#ff783e] font-semibold transition-colors duration-150 pointer-events-auto"
                >
                  Explore data analytics <span className="text-[11px]">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export default TransferredSoftreeHero;
