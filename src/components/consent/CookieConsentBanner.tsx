"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CheckCircle2,
  Cookie,
  Lock,
  Megaphone,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useConsent } from "./ConsentContext";

type ToggleCategory = {
  id: string;
  key: "analytics" | "functional" | "marketing";
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

const OPTIONAL_CATEGORIES: ToggleCategory[] = [
  {
    id: "cookie-analytics-toggle",
    key: "analytics",
    title: "Analytics",
    description:
      "Helps us understand how visitors use our website (Google Analytics 4 & Google Tag Manager).",
    icon: BarChart3,
  },
  {
    id: "cookie-functional-toggle",
    key: "functional",
    title: "Functional",
    description: "Remembers your preferences (e.g., language, UI settings).",
    icon: SlidersHorizontal,
  },
  {
    id: "cookie-marketing-toggle",
    key: "marketing",
    title: "Marketing",
    description:
      "Used to measure campaign performance and show relevant content.",
    icon: Megaphone,
  },
];

function CookiePreferencesDialog({
  initialAnalytics,
  initialFunctional,
  initialMarketing,
  onSave,
  onAcceptAll,
  onRejectOptional,
  onClose,
}: {
  initialAnalytics: boolean;
  initialFunctional: boolean;
  initialMarketing: boolean;
  onSave: (prefs: {
    analytics: boolean;
    functional: boolean;
    marketing: boolean;
  }) => void;
  onAcceptAll: () => void;
  onRejectOptional: () => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState({
    analytics: initialAnalytics,
    functional: initialFunctional,
    marketing: initialMarketing,
  });

  const activeCount =
    1 +
    Number(draft.analytics) +
    Number(draft.functional) +
    Number(draft.marketing);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[#04070E]/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div className="w-full rounded-t-[26px] bg-gradient-to-br from-[#FF7336]/55 via-white/20 to-[#3B82F6]/40 p-[1.5px] shadow-[0_32px_90px_-18px_rgba(4,7,14,0.85)] sm:max-w-xl sm:rounded-[26px]">
        <div className="relative max-h-[90dvh] overflow-y-auto rounded-t-[24.5px] bg-gradient-to-b from-[#0E1424] via-[#0B0F1A] to-[#080B13] p-5 text-white sm:rounded-[24.5px] sm:p-6">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#FF8C5A]/65 to-transparent"
          />

          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF5812]/35 bg-gradient-to-br from-[#FF6B2B] to-[#D93800] text-white shadow-[0_8px_20px_-6px_rgba(255,88,18,0.55)]">
                <Cookie className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="cookie-preferences-title"
                    className="text-lg font-extrabold tracking-tight text-white"
                  >
                    Privacy &amp; Cookie Settings
                  </h2>
                  <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-300">
                    {activeCount}/4 active
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-300">
                  Manage your consent preferences below.{" "}
                  <Link
                    href="/cookie-policy"
                    onClick={onClose}
                    className="font-semibold text-[#FF8C5A] underline decoration-[#FF8C5A]/50 underline-offset-2 hover:text-[#FF5812]"
                  >
                    Read Cookie Policy
                  </Link>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Cookie Preferences"
              className="cursor-pointer rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-slate-400 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          {/* Categories */}
          <div className="mt-4 space-y-2.5">
            {/* 1. Strictly Necessary */}
            <div className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 sm:p-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-white">
                    Strictly Necessary
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  Required for core site security, navigation, and consent state.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Always on
              </span>
            </div>

            {/* 2–4. Optional Toggles */}
            {OPTIONAL_CATEGORIES.map((item) => {
              const Icon = item.icon;
              const enabled = draft[item.key];
              return (
                <div
                  key={item.key}
                  className={`flex items-start justify-between gap-4 rounded-2xl border p-3.5 transition-colors sm:p-4 ${
                    enabled
                      ? "border-[#FF5812]/40 bg-[#FF5812]/[0.07]"
                      : "border-white/10 bg-white/[0.025]"
                  }`}
                >
                  <div className="space-y-1">
                    <label
                      htmlFor={item.id}
                      className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-white"
                    >
                      <Icon
                        className={`h-4 w-4 transition-colors ${
                          enabled ? "text-[#FF7A45]" : "text-slate-400"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </label>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                  <button
                    id={item.id}
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        [item.key]: !prev[item.key],
                      }))
                    }
                    className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/50 ${
                      enabled
                        ? "border-[#FF7A45]/60 bg-gradient-to-r from-[#FF7336] to-[#E03E00]"
                        : "border-white/15 bg-white/15"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                        enabled ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Responsive Action Footer */}
          <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <button
                type="button"
                onClick={onRejectOptional}
                className="cursor-pointer rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] hover:text-white"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={onAcceptAll}
                className="cursor-pointer rounded-xl border border-[#FF5812]/35 bg-[#FF5812]/10 px-3.5 py-2 text-xs font-semibold text-[#FF9466] transition-colors hover:bg-[#FF5812]/20"
              >
                Enable All
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-white/15 bg-transparent px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => onSave(draft)}
                className="cursor-pointer rounded-xl bg-gradient-to-r from-[#FF7336] to-[#E03E00] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_8px_22px_-6px_rgba(255,88,18,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-6px_rgba(255,88,18,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/50"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CookieConsentBanner() {
  const {
    isReady,
    hasConsented,
    analytics,
    functional,
    marketing,
    isPreferencesOpen,
    isBannerDismissed,
    confirmationMessage,
    acceptAll,
    rejectOptional,
    savePreferences,
    openPreferences,
    closePreferences,
    dismissBanner,
    clearConfirmation,
  } = useConsent();

  const pathname = usePathname();

  useEffect(() => {
    if (!confirmationMessage) return;
    const timer = setTimeout(() => {
      clearConfirmation();
    }, 2600);
    return () => clearTimeout(timer);
  }, [confirmationMessage, clearConfirmation]);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePreferences();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPreferencesOpen, closePreferences]);

  if (!isReady || pathname?.startsWith("/studio")) return null;

  const hasOptionalConsent = analytics || functional || marketing;

  return (
    <>
      {/* 1. First-Visit Responsive Floating Cookie Dock */}
      {!hasConsented && !isBannerDismissed && !isPreferencesOpen && (
        <div className="fixed inset-x-3 bottom-3 z-[90] mx-auto rounded-2xl bg-gradient-to-br from-[#FF7336]/55 via-white/20 to-[#3B82F6]/40 p-[1.5px] shadow-[0_24px_64px_-16px_rgba(11,15,25,0.65)] sm:inset-x-6 sm:bottom-5 lg:left-6 lg:right-6 lg:max-w-5xl">
          <aside
            role="region"
            aria-label="Cookie consent"
            className="relative max-h-[85dvh] overflow-y-auto rounded-[14.5px] bg-[#0B0F19]/95 p-4 text-white backdrop-blur-xl sm:p-5"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FF8C5A]/60 to-transparent"
            />
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
              <div className="flex items-start gap-3.5 pr-7 lg:pr-2">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF5812]/35 bg-gradient-to-br from-[#FF6B2B] to-[#D93800] text-white shadow-[0_8px_20px_-6px_rgba(255,88,18,0.55)]">
                  <Cookie className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#FF5812]"
                      aria-hidden="true"
                    />
                    <h2 className="text-sm sm:text-base font-bold tracking-tight text-white">
                      We value your privacy
                    </h2>
                  </div>
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-slate-300">
                    We use cookies to enhance browsing, analyze traffic, and
                    improve our services.{" "}
                    <Link
                      href="/cookie-policy"
                      className="font-semibold text-[#FF8C5A] underline decoration-[#FF8C5A]/50 underline-offset-2 transition-colors hover:text-[#FF5812]"
                    >
                      Cookie Policy
                    </Link>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center shrink-0">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="col-span-2 cursor-pointer rounded-xl bg-gradient-to-r from-[#FF7336] to-[#E03E00] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_8px_22px_-6px_rgba(255,88,18,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(255,88,18,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/60 sm:col-span-1"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="cursor-pointer rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="cursor-pointer rounded-xl border border-white/15 bg-transparent px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 transition-colors hover:border-[#FF5812]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/40"
                >
                  Customize
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={dismissBanner}
              aria-label="Dismiss cookie banner"
              className="absolute right-3 top-3 cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white sm:right-4 sm:top-4"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </aside>
        </div>
      )}

      {/* 2. Confirmation Toast */}
      {confirmationMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 z-[95] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl border border-white/15 bg-[#0B0F19]/95 px-5 py-4 text-center text-white shadow-[0_20px_54px_rgba(10,15,60,0.4)] backdrop-blur-xl"
        >
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-white">
            {confirmationMessage.title}
          </p>
          <p className="mt-0.5 text-xs text-slate-300">
            {confirmationMessage.subtitle}
          </p>
        </div>
      )}

      {/* 3. Compact Dark-Glass Cookie Pill (shows short "Cookies" text at rest, z-30 below nav/drawers, hidden on /studio) */}
      {hasConsented && !isPreferencesOpen && (
        <div className="group fixed bottom-4 right-4 z-30 flex flex-col items-end sm:bottom-5 sm:right-5">
          <div
            aria-hidden="true"
            className="pointer-events-none mb-2 hidden translate-y-1 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0B0F19]/95 px-3 py-1 text-[11px] font-medium text-slate-200 opacity-0 shadow-[0_10px_28px_rgba(11,15,25,0.45)] backdrop-blur-xl transition-all duration-200 sm:inline-flex sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                hasOptionalConsent ? "bg-emerald-400" : "bg-[#FF5812]"
              }`}
            />
            <span>Manage Cookie Preferences</span>
          </div>

          <div className="rounded-full bg-gradient-to-br from-[#FF7336]/75 via-white/25 to-[#3B82F6]/50 p-[1.5px] shadow-[0_14px_36px_-8px_rgba(11,15,25,0.55)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_40px_-8px_rgba(255,88,18,0.45)]">
            <button
              type="button"
              onClick={openPreferences}
              aria-label="Open Cookie Settings"
              className="relative inline-flex h-8.5 cursor-pointer items-center gap-1.5 rounded-full bg-[#0B0F19]/95 pl-2 pr-3 text-xs font-semibold text-white backdrop-blur-xl transition-colors hover:bg-[#0B0F19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5812]/60"
            >
              <span className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5812]/15 text-[#FF7A45]">
                <Cookie className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="tracking-wide text-[11px] font-semibold text-white">
                Cookie Settings
              </span>
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  hasOptionalConsent ? "bg-emerald-400" : "bg-[#FF5812]"
                }`}
              />
            </button>
          </div>
        </div>
      )}

      {/* 4. Dark-Glass Cookie Preferences Modal */}
      {isPreferencesOpen && (
        <CookiePreferencesDialog
          initialAnalytics={analytics}
          initialFunctional={functional}
          initialMarketing={marketing}
          onSave={savePreferences}
          onAcceptAll={acceptAll}
          onRejectOptional={rejectOptional}
          onClose={closePreferences}
        />
      )}
    </>
  );
}
