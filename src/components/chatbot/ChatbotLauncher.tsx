"use client";

import React, { useState, useEffect } from "react";

interface ChatbotLauncherProps {
  isOpen: boolean;
  onClick: () => void;
}

const MENU_ICONS = [
  {
    id: "softree",
    name: "Softree Technology",
    icon: (
      <div className="relative w-6 h-6 rounded-full bg-white flex items-center justify-center p-0.5 shadow-xs shrink-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo/softree-logo-symbol.png"
          alt="Softree Technology"
          className="w-full h-full object-contain"
        />
      </div>
    ),
  },
  {
    id: "live-ai",
    name: "Live AI Support",
    icon: (
      <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="w-5.5 h-5.5" fill="none">
          <path
            d="M16 4C9.37 4 4 8.7 4 14.5C4 17.65 5.56 20.47 8.02 22.38C7.54 24.36 6.38 26.06 6.32 26.15C6.12 26.43 6.13 26.8 6.35 27.06C6.57 27.32 6.93 27.42 7.25 27.31C9.9 26.36 12.18 24.96 13.56 24.01C14.35 24.18 15.16 24.28 16 24.28C22.63 24.28 28 19.58 28 13.78C28 7.98 22.63 4 16 4Z"
            stroke="#ffffff"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11.5" cy="14" r="1.3" fill="#ffffff" />
          <circle cx="16" cy="14" r="1.3" fill="#ffffff" />
          <circle cx="20.5" cy="14" r="1.3" fill="#ffffff" />
        </svg>
      </div>
    ),
  },
  {
    id: "callback",
    name: "Request a Callback",
    icon: (
      <div className="w-6 h-6 flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 24 24"
          className="w-5.5 h-5.5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          <path d="M7 19v1a2 2 0 0 0 2 2h2" />
        </svg>
      </div>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: (
      <div className="w-6 h-6 rounded-full bg-[#0A66C2] flex items-center justify-center shadow-xs shrink-0 border border-white/20">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.9 0-1.63.73-1.63 1.63s.73 1.63 1.63 1.63c.9 0 1.63-.73 1.63-1.63s-.73-1.63-1.63-1.63Z" />
        </svg>
      </div>
    ),
  },
  {
    id: "team",
    name: "Talk to Our Team",
    icon: (
      <div className="w-6 h-6 flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 24 24"
          className="w-5.5 h-5.5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      </div>
    ),
  },
];

export default function ChatbotLauncher({
  isOpen,
  onClick,
}: ChatbotLauncherProps) {
  const [hasEntered, setHasEntered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [iconIndex, setIconIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Trigger smooth entrance sequence matching Kanerika behaviour
  useEffect(() => {
    // 1. Initial entrance as a compact circle
    const entranceTimer = setTimeout(() => {
      setHasEntered(true);
    }, 150);

    // 2. Smoothly expand horizontally into the pill
    const expandTimer = setTimeout(() => {
      setIsExpanded(true);
    }, 750);

    return () => {
      clearTimeout(entranceTimer);
      clearTimeout(expandTimer);
    };
  }, []);

  // Periodic icon cycling through the 5 specified logos
  useEffect(() => {
    if (isOpen || isHovered || !isExpanded) return;

    const interval = setInterval(() => {
      setIconIndex((prev) => (prev + 1) % MENU_ICONS.length);
    }, 3200);

    return () => clearInterval(interval);
  }, [isOpen, isHovered, isExpanded]);

  const currentIcon = MENU_ICONS[iconIndex];

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={isOpen ? "Close AI Assistant" : `Open AI Assistant - ${currentIcon.name} (Let's Talk)`}
      aria-expanded={isOpen}
      className={`group relative flex items-center rounded-full bg-[#FF5414] hover:bg-[#e0480e] text-white font-bold text-[15px] sm:text-[16px] shadow-[0_10px_25px_rgba(255,84,20,0.38)] hover:shadow-[0_14px_30px_rgba(255,84,20,0.5)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-95 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF5414] ${
        !hasEntered ? "opacity-0 scale-75 translate-y-4" : "opacity-100 scale-100 translate-y-0"
      } ${
        isExpanded
          ? "h-12 sm:h-[50px] px-5 sm:px-6 py-3.5"
          : "h-12 w-12 sm:h-[50px] sm:w-[50px] p-0 justify-center"
      }`}
      style={{
        willChange: "transform, width, max-width, opacity",
      }}
    >
      {/* ── BUTTON SHADES (Concentric pulse rings matching 2nd screenshot) ── */}
      {!isOpen && isExpanded && (
        <>
          <span className="chatbot-shade-ring chatbot-shade-1" aria-hidden="true" />
          <span className="chatbot-shade-ring chatbot-shade-2" aria-hidden="true" />
        </>
      )}

      {/* Icon slot with smooth animation matching menu items */}
      <span className="relative z-10 w-6 h-6 flex items-center justify-center shrink-0">
        {isOpen ? (
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-white stroke-white fill-none stroke-[2.5] chatbot-icon-animate shrink-0"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <span key={currentIcon.id} className="chatbot-icon-animate flex items-center justify-center">
            {currentIcon.icon}
          </span>
        )}
      </span>

      {/* Morphing "Let's Talk" text label that smoothly unfurls */}
      <span
        className={`relative z-10 leading-none tracking-tight whitespace-nowrap overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isExpanded
            ? "max-w-[120px] opacity-100 ml-2 sm:ml-2.5"
            : "max-w-0 opacity-0 ml-0 pointer-events-none"
        }`}
      >
        Let&apos;s Talk
      </span>
    </button>
  );
}
