"use client";

import React from "react";
import ChatbotHeader from "./ChatbotHeader";
import ChatbotMenuItem from "./ChatbotMenuItem";

interface ChatbotMenuProps {
  onClose: () => void;
  onSelectOption: (view: "chat" | "callback") => void;
}

export default function ChatbotMenu({
  onClose,
  onSelectOption,
}: ChatbotMenuProps) {
  return (
    <div className="relative w-full max-w-[380px] bg-white rounded-[20px] sm:rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.18)] border border-slate-200/90 overflow-visible select-none text-slate-900">
      {/* ── HEADER ── */}
      <ChatbotHeader onClose={onClose} />

      {/* ── 6 MENU OPTIONS ── */}
      <div className="py-1">
        {/* Option 1: Live AI Support */}
        <ChatbotMenuItem
          title="Live AI Support"
          description="Chat with our AI assistant"
          onClick={() => onSelectOption("chat")}
          icon={
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
                <path
                  d="M16 4C9.37 4 4 8.7 4 14.5C4 17.65 5.56 20.47 8.02 22.38C7.54 24.36 6.38 26.06 6.32 26.15C6.12 26.43 6.13 26.8 6.35 27.06C6.57 27.32 6.93 27.42 7.25 27.31C9.9 26.36 12.18 24.96 13.56 24.01C14.35 24.18 15.16 24.28 16 24.28C22.63 24.28 28 19.58 28 13.78C28 7.98 22.63 4 16 4Z"
                  stroke="#FF6B2C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="11.5" cy="14" r="1.3" fill="#FF6B2C" />
                <circle cx="16" cy="14" r="1.3" fill="#FF6B2C" />
                <circle cx="20.5" cy="14" r="1.3" fill="#FF6B2C" />
              </svg>
              {/* Online indicator on bottom right of the icon */}
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
            </div>
          }
        />

        {/* Option 2: Request a Callback */}
        <ChatbotMenuItem
          title="Request a Callback"
          description="Share your details and we'll call you back"
          onClick={() => onSelectOption("callback")}
          icon={
            <div className="w-8 h-8 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 text-[#FF6B2C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                <path d="M7 19v1a2 2 0 0 0 2 2h2" />
              </svg>
            </div>
          }
        />

        {/* Option 3: LinkedIn */}
        <ChatbotMenuItem
          title="LinkedIn"
          description="Connect with us on LinkedIn"
          href="https://www.linkedin.com/company/softree-technology-pvt-ltd/"
          external={true}
          icon={
            <div className="w-8 h-8 rounded-full bg-[#0A66C2] flex items-center justify-center shadow-xs">
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-white" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.9 0-1.63.73-1.63 1.63s.73 1.63 1.63 1.63c.9 0 1.63-.73 1.63-1.63s-.73-1.63-1.63-1.63Z" />
              </svg>
            </div>
          }
        />

        {/* Option 6: Talk to Our Team */}
        <ChatbotMenuItem
          title="Talk to Our Team"
          description="Get in touch with our experts"
          href="/contact"
          isLast={true}
          icon={
            <div className="w-8 h-8 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 text-[#FF6B2C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
          }
        />
      </div>

      {/* ── FOOTER ── */}
      <div className="border-t border-slate-100 py-3 px-4 text-center">
        <p className="text-[12px] text-slate-500 font-medium">
          Powered by{" "}
          <span className="text-[#FF5812] font-bold">Softree Technology</span>
        </p>
      </div>

      {/* ── DOWNWARD SPEECH BUBBLE POINTER ── */}
      <div className="chatbot-pointer" aria-hidden="true" />
    </div>
  );
}
