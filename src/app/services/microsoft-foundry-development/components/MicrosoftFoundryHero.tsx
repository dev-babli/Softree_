"use client";

import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import TrustStrip from "@/components/sections/TrustStrip";
import { typography } from "@/lib/typography";

function stripeDelay(i: number, n: number, period = 4.2): number {
  if (n <= 0) return 0;
  return -((i / n) * period * 1.5) % period;
}

const STRIPE_CSS =
  ".mf-stripes{position:absolute;inset:0;display:flex}" +
  ".mf-col{position:relative;flex:1;overflow:hidden;border-right:1px solid rgba(255,255,255,0.06);transition:background-color .6s}" +
  ".mf-col::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent,rgba(255,255,255,0.03) 60%,rgba(255,107,0,0.10));opacity:.85}" +
  ".mf-col>i{position:absolute;left:0;right:0;top:-60%;height:60%;background:linear-gradient(180deg,transparent,rgba(255,107,0,0.22) 45%,rgba(255,107,0,0.72) 78%,#FF6B00 84%,transparent 100%);filter:blur(7px);opacity:.55;animation:mf-pulse 4.2s cubic-bezier(.45,0,.25,1) infinite;will-change:transform}" +
  ".mf-col:hover{background-color:rgba(255,107,0,0.09);transition:background-color .15s}" +
  ".mf-col:hover>i{opacity:.95}" +
  ".mf-shade{position:absolute;inset:0;pointer-events:none;background:radial-gradient(70% 55% at 50% 42%,rgba(5,5,5,0.58),transparent 75%),linear-gradient(0deg,rgba(5,5,5,0.92),transparent 48%)}" +
  ".mf-lamp{position:absolute;left:-10%;right:-10%;bottom:-38%;height:70%;pointer-events:none;border-radius:50%;background:radial-gradient(closest-side,rgba(255,107,0,0.26),transparent);filter:blur(12px);animation:mf-breathe 7s ease-in-out infinite}" +
  ".mf-grain{position:absolute;inset:0;pointer-events:none;opacity:.16;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}" +
  "@keyframes mf-pulse{0%{transform:translateY(0)}100%{transform:translateY(270%)}}" +
  "@keyframes mf-breathe{0%,100%{opacity:.75;transform:scaleX(1)}50%{opacity:1;transform:scaleX(1.06)}}" +
  "@media (prefers-reduced-motion:reduce){.mf-col>i,.mf-lamp{animation:none}}";

const STRIPE_COUNT = 16;

export default function MicrosoftFoundryHero() {
  const textControls = useAnimation();

  useEffect(() => {
    textControls.start((i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.035 + 0.25,
        duration: 0.7,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    }));
  }, [textControls]);

  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-gradient-to-b from-[#160b04] via-[#080504] to-[#050505] pt-20 lg:pt-24 pb-0">
      <style>{STRIPE_CSS}</style>

      {/* Full-bleed Pulsing Vertical Stripe Background */}
      <div className="mf-stripes pointer-events-auto" aria-hidden="true">
        {Array.from({ length: STRIPE_COUNT }, (_, i) => (
          <span className="mf-col" key={i}>
            <i style={{ animationDelay: `${stripeDelay(i, STRIPE_COUNT)}s` }} />
          </span>
        ))}
      </div>
      <div className="mf-lamp" aria-hidden="true" />
      <div className="mf-shade" aria-hidden="true" />
      <div className="mf-grain" aria-hidden="true" />

      {/* Centered Hero Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-10 pt-4 sm:pt-6 pb-6 sm:pb-8 flex flex-col items-center text-center pointer-events-none">
        {/* Eyebrow Pill */}
        <motion.div
          custom={0}
          initial={{ opacity: 0, y: 15 }}
          animate={textControls}
          className={`mb-3.5 sm:mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-5 py-2 ${typography.caption.default} font-bold tracking-widest text-[#FF6B00] backdrop-blur-md shadow-[0_0_15px_rgba(255,107,0,0.15)] w-fit uppercase`}
        >
          <span className="h-2 w-2 rounded-full bg-[#FF6B00] shadow-[0_0_8px_#FF6B00] animate-pulse" />
          <span>MICROSOFT FOUNDRY DEVELOPMENT EXPERTISE</span>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08] max-w-4xl"
          style={{ textShadow: "0 0 35px rgba(255, 107, 0, 0.25)" }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
            Microsoft Foundry Development Services
          </h1>
          <span className="block mt-1 text-[#FF6B00] drop-shadow-[0_0_25px_rgba(255,107,0,0.4)]">
            for AI Agents
          </span>
        </motion.div>

        {/* Subtitle Description */}
        <motion.p
          custom={4}
          initial={{ opacity: 0, y: 20 }}
          animate={textControls}
          className={`mt-3.5 sm:mt-4 ${typography.description.default} text-slate-300 max-w-2xl leading-relaxed`}
        >
          Build, integrate, evaluate, and operate enterprise AI agents with Microsoft AI Foundry. Softree Technology helps organizations connect AI agents with enterprise data, tools, APIs and business systems through secure orchestration, integration, governance and deployment.
        </motion.p>
      </div>

      {/* Bottom Trust Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="relative w-full z-20 shrink-0 mt-0 pb-6"
      >
        <TrustStrip theme="dark" className="!mt-0" />
      </motion.div>
    </section>
  );
}
