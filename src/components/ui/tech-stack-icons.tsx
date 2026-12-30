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
}

/**
 * Minimalist shadcn-style icon tile grid (`21st.dev/@shadcn/components/icons`)
 * with crisp monochrome brand marks and subtle Softree orange hover elevation.
 */
export function TechStackIconsGrid({ items, className }: TechStackIconsGridProps) {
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
          className="group flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border border-neutral-200/90 bg-white p-4 text-center shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5812]/50 hover:shadow-[0_12px_28px_-12px_rgba(255,88,18,0.28)]"
        >
          <div className="flex h-10 w-10 items-center justify-center text-neutral-900 transition-colors duration-200 group-hover:text-[#FF5812]">
            {item.icon}
          </div>
          <span className="font-mono text-[11.5px] font-medium tracking-tight text-neutral-500 transition-colors duration-200 group-hover:text-neutral-900">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default TechStackIconsGrid;
