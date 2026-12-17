"use client";

import React from "react";
import GatewayFlow from "@/components/ui/gateway-flow";
import { Activity } from "lucide-react";
import { motion } from "framer-motion";
import TrustStrip from "@/components/sections/TrustStrip";
import { typography } from "@/lib/typography";

export default function HealthcareMobileAppHero() {
  return (
    <section className="relative w-full min-h-[100svh] overflow-hidden bg-black flex flex-col pt-[92px] md:pt-[96px]">
      {/* Background Effect: Orange filtered GatewayFlow */}
      <GatewayFlow
        className="absolute inset-0 w-full h-full z-0 opacity-80 pointer-events-none"
        density={1.5}
        speed={1.2}
        style={{ filter: "sepia(1) saturate(8) hue-rotate(-15deg)" }}
      />

      {/* Overlay Content */}
      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-[2cm] flex-1 flex flex-col items-center justify-center text-center pt-4 sm:pt-6 pb-6 sm:pb-8">
        {/* Badge / Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 sm:mb-5 max-w-full"
        >
          <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6B2C] shrink-0" />
          <span className={`${typography.caption.default} text-[#FF6B2C] truncate`}>
            HEALTHCARE MOBILE APP DEVELOPMENT
          </span>
        </motion.div>

        {/* Main Heading (3-row layout) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`${typography.title} text-white tracking-tight leading-[1.15] max-w-6xl mb-3 sm:mb-4`}
        >
          <h1 className="block">
            Healthcare Mobile App Development<br className="hidden md:block" />
            Services for Connected
          </h1>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500 mt-1">
            Healthcare Experiences
          </span>
        </motion.div>

        {/* Subtitle description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-4xl flex flex-col items-center space-y-4"
        >
          <p className={`${typography.description.default} text-white`}>
            Build healthcare mobile applications that help organizations connect patients,
            healthcare providers and operational teams. Softree Technology develops tailored mobile
            solutions for appointment management, digital consultations, patient engagement and
            integrated healthcare workflows, aligned with your existing systems and business
            requirements.
          </p>
        </motion.div>
      </div>

      {/* Trust Strip anchored to bottom */}
      <div className="relative w-full z-20 pb-5 sm:pb-6 mt-auto">
        <TrustStrip theme="dark" />
      </div>
    </section>
  );
}
