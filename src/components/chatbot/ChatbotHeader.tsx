"use client";

import React from "react";
import { X } from "lucide-react";

interface ChatbotHeaderProps {
  onClose: () => void;
}

export default function ChatbotHeader({ onClose }: ChatbotHeaderProps) {
  return (
    <div className="relative w-full bg-[#FF5414] text-white px-4 py-4 rounded-t-[20px] sm:rounded-t-[24px] flex items-center justify-between shadow-xs select-none">
      {/* Left: Softree Logo Circle + Brand Text */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Softree Logo Emblem inside white circular badge with green online dot */}
        <div className="relative w-11 h-11 rounded-full bg-white flex items-center justify-center p-1.5 shadow-sm shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/softree-logo-symbol.png"
            alt="Softree Technology"
            className="w-full h-full object-contain"
          />
          {/* Green online badge on bottom right of the logo circle */}
          <span
            className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"
            title="Online"
          />
        </div>

        {/* Vertical Divider */}
        <div className="h-7 w-[1.5px] bg-white/30 shrink-0" aria-hidden="true" />

        {/* Softree Technology Wordmark */}
        <div className="flex flex-col justify-center shrink-0">
          <span className="text-[14px] font-black tracking-wider text-white uppercase leading-none font-sans">
            SOFTREE
          </span>
          <span className="text-[10.5px] font-bold tracking-[0.18em] text-white/95 uppercase leading-none mt-1 font-sans">
            TECHNOLOGY
          </span>
        </div>
      </div>

      {/* Floating Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 active:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-all duration-150 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="w-4 h-4 stroke-[2.5]" />
      </button>
    </div>
  );
}
