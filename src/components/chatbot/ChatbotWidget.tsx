"use client";

import React, { useState, useEffect, useRef } from "react";
import ChatbotLauncher from "./ChatbotLauncher";
import ChatbotMenu from "./ChatbotMenu";
import ChatbotConversation from "./ChatbotConversation";
import ChatbotCallbackForm from "./ChatbotCallbackForm";
import "./chatbot.css";

export default function ChatbotWidget() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeView, setActiveView] = useState<"menu" | "chat" | "callback">("menu");
  const containerRef = useRef<HTMLDivElement>(null);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle escape key and outside clicks to close widget
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setActiveView("menu");
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setActiveView("menu");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  if (!mounted) return null;

  const handleToggle = () => {
    if (!isOpen) {
      setActiveView("menu");
      setIsOpen(true);
    } else {
      setIsOpen(false);
      setActiveView("menu");
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setActiveView("menu");
  };

  return (
    <aside
      ref={containerRef}
      aria-label="Softree Technology AI Assistant Widget"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] flex flex-col items-end pointer-events-auto"
    >
      {/* ── POPUP PANEL ── */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Softree AI Assistant"
          className="mb-3.5 w-[calc(100vw-32px)] xs:w-[360px] sm:w-[380px] max-w-[380px] chatbot-panel-animate origin-bottom-right"
        >
          {activeView === "menu" && (
            <ChatbotMenu
              onClose={handleClose}
              onSelectOption={(view) => setActiveView(view)}
            />
          )}

          {activeView === "chat" && (
            <ChatbotConversation
              onBack={() => setActiveView("menu")}
              onClose={handleClose}
            />
          )}

          {activeView === "callback" && (
            <ChatbotCallbackForm
              onBack={() => setActiveView("menu")}
              onClose={handleClose}
            />
          )}
        </div>
      )}

      {/* ── FLOATING LAUNCHER BUTTON ── */}
      <ChatbotLauncher isOpen={isOpen} onClick={handleToggle} />
    </aside>
  );
}
