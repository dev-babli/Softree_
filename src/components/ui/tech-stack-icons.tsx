"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TechStackIconItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  category?: string;
}

export interface TechStackIconsGridProps {
  items: TechStackIconItem[];
  className?: string;
  compactLabels?: boolean;
}

/**
 * Minimalist shadcn-style icon tile grid (`21st.dev/@shadcn/components/icons`)
 * with crisp monochrome brand marks and subtle Softree orange hover elevation.
 */
export function TechStackIconsGrid({
  items,
  className,
  compactLabels = false,
}: TechStackIconsGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6",
        className
      )}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className={cn(
            "group flex aspect-square flex-col items-center justify-center rounded-2xl border border-neutral-200/90 bg-white text-center shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5812]/50 hover:shadow-[0_12px_28px_-12px_rgba(255,88,18,0.28)]",
            compactLabels ? "gap-2 p-3" : "gap-3 p-4"
          )}
        >
          <div
            className={cn(
              "flex items-center justify-center text-neutral-900 transition-colors duration-200 group-hover:text-[#FF5812]",
              compactLabels ? "h-8 w-8 sm:h-9 sm:w-9" : "h-10 w-10"
            )}
          >
            {item.icon}
          </div>
          <span
            className={cn(
              "font-mono font-medium tracking-tight text-neutral-500 transition-colors duration-200 group-hover:text-neutral-900",
              compactLabels ? "text-[10.5px] leading-tight" : "text-[11.5px]"
            )}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default TechStackIconsGrid;
