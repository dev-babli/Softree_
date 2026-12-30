"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface CyberTickBadgeProps {
  variant?: "solid-orange" | "solid-white" | "emerald" | "warm-amber";
  size?: "sm" | "md";
  className?: string;
}

/**
 * Crisp circular/rounded badge checkmark designed for dark, orange-red, and light surfaces.
 */
export function CyberTickBadge({
  variant = "solid-orange",
  size = "md",
  className,
}: CyberTickBadgeProps) {
  const sizeClasses =
    size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";

  const toneClasses =
    variant === "solid-white"
      ? "bg-white text-[#D93510] ring-1 ring-white/40 shadow-[0_2px_8px_rgba(0,0,0,0.22)]"
      : variant === "warm-amber"
        ? "bg-[#FF8A3D]/25 text-[#FFB38A] ring-1 ring-[#FF9442]/50 shadow-[0_0_12px_rgba(255,138,61,0.3)]"
        : variant === "emerald"
          ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/45 shadow-[0_0_12px_rgba(16,185,129,0.25)]"
          : "bg-[#FF5812] text-white ring-2 ring-[#FF5812]/20 shadow-[0_4px_12px_-2px_rgba(255,88,18,0.48)]";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        sizeClasses,
        toneClasses,
        className
      )}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className={size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3"}
      >
        <path
          d="M3.5 8.2L6.6 11.3L12.5 4.8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default CyberTickBadge;
