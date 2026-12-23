"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface BarsWaveProps {
  barCount?: number;
  minHeight?: number;
  maxHeight?: number;
  fillColor?: string;
  borderColor?: string;
  barOpacity?: number;
  animationDuration?: number;
  variant?: "filled" | "outlined" | "gradient" | "red-orange" | "red-orange-glass";
  className?: string;
  barClassName?: string;
  children?: React.ReactNode;
}

export function BarsWave({
  barCount = 18,
  minHeight = 8,
  maxHeight = 48,
  fillColor,
  borderColor,
  barOpacity = 1,
  animationDuration = 2.8,
  variant = "gradient",
  className,
  barClassName,
  children,
}: BarsWaveProps) {
  const halfCount = Math.ceil(barCount / 2);

  const [barAnimations] = useState(() => {
    const pseudoRandom = (seed: number) => {
      const x = Math.sin(seed + 1) * 10000;
      return x - Math.floor(x);
    };

    return Array.from({ length: halfCount }, (_, i) => {
      const h1 = pseudoRandom(i * 4) * (maxHeight - minHeight) + minHeight;
      const h2 = pseudoRandom(i * 4 + 1) * (maxHeight - minHeight) + minHeight;
      const h3 = pseudoRandom(i * 4 + 2) * (maxHeight - minHeight) + minHeight;
      const h4 = pseudoRandom(i * 4 + 3) * (maxHeight - minHeight) + minHeight;

      return {
        id: i,
        heights: [h1, h2, h3, h4, h1],
        delay: (i / halfCount) * 0.8 + pseudoRandom(i * 10) * 0.4,
        duration: animationDuration + (i % 3) * 0.4,
      };
    });
  });

  const allBars = useMemo(() => {
    const leftBars = barAnimations.map((bar, i) => ({
      ...bar,
      id: `left-${i}`,
      position: i,
    }));

    const rightBars = [...barAnimations].reverse().map((bar, i) => ({
      ...bar,
      id: `right-${i}`,
      position: halfCount + i,
    }));

    return [...leftBars, ...rightBars].slice(0, barCount);
  }, [barAnimations, halfCount, barCount]);

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 flex items-end justify-between gap-1 sm:gap-2 px-2 sm:px-6 pointer-events-none">
        {allBars.map((bar, idx) => (
          <motion.div
            key={bar.id}
            className={cn(
              "relative w-full overflow-hidden rounded-t-xl transition-colors",
              (variant === "gradient" || variant === "red-orange") &&
                "bg-gradient-to-t from-[#B91C1C]/40 via-[#FF5812]/55 to-[#FFA066]/90 border-t-2 border-[#FFD0B0] shadow-[0_-4px_25px_rgba(255,88,18,0.5),0_0_15px_rgba(185,28,28,0.4)]",
              variant === "red-orange-glass" &&
                cn(
                  "backdrop-blur-md border-x border-white/15 border-t-2 border-t-[#ffb894]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_-8px_30px_rgba(255,70,30,0.42),0_0_18px_rgba(220,38,38,0.28)]",
                  idx % 2 === 0
                    ? "bg-gradient-to-b from-[#ff6b3d]/55 via-[#ff461e]/40 to-[#b91c1c]/30"
                    : "bg-gradient-to-b from-[#ff461e]/55 via-[#dc2626]/42 to-[#7f1d1d]/30"
                ),
              variant === "filled" &&
                !fillColor &&
                "bg-gradient-to-t from-[#B91C1C]/30 via-[#FF5812]/45 to-[#FFA066]/70 border-t-2 border-[#FFA066] shadow-[0_0_20px_rgba(255,88,18,0.35)]",
              variant === "outlined" &&
                !borderColor &&
                "bg-transparent border-2 border-[#FF5812]/40 hover:border-[#FF5812]/80",
              barClassName
            )}
            style={{
              ...(fillColor &&
                variant === "filled" && { backgroundColor: fillColor }),
              ...(borderColor &&
                variant === "outlined" && { borderColor: borderColor }),
              opacity: barOpacity,
            }}
            initial={{ height: `${bar.heights[0]}%` }}
            animate={{
              height: bar.heights.map((h) => `${h}%`),
            }}
            transition={{
              duration: bar.duration,
              delay: bar.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {variant === "red-orange-glass" && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 via-white/5 to-transparent"
              />
            )}
          </motion.div>
        ))}
      </div>

      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
}

export default BarsWave;
