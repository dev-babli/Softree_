"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, CheckCircle2, X, ShieldCheck, BarChart3, SlidersHorizontal, Megaphone } from "lucide-react";
import { useConsent } from "./ConsentContext";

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

  const [draftAnalytics, setDraftAnalytics] = useState(analytics);
  const [draftFunctional, setDraftFunctional] = useState(functional);
  const [draftMarketing, setDraftMarketing] = useState(marketing);

  useEffect(() => {
    setDraftAnalytics(analytics);
    setDraftFunctional(functional);
    setDraftMarketing(marketing);
  }, [analytics, functional, marketing, isPreferencesOpen]);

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

  if (!isReady) return null;

  return (
    <>
      {/* 1. First-Visit Full-Width Responsive Cookie Banner */}
      {!hasConsented && !isBannerDismissed && !isPreferencesOpen && (
        <aside
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[90] w-full border-t border-gray-200 bg-white px-4 py-4 sm:px-6 sm:py-5 lg:px-10 text-[#333333] shadow-[0_-12px_40px_rgba(10,15,60,0.12)]"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5 pr-8 lg:pr-4">
              <div className="mt-0.5 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#FF5812]/10 text-[#FF5812]">
                <Cookie className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm sm:text-base font-semibold text-[#0A0F3C]">
                  We use cookies
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#333333]/85">
                  We use cookies to enhance your browsing experience, analyze website traffic,
                  and improve our services. You can accept all cookies, reject optional
                  cookies, or customize your preferences.{" "}
                  <Link
                    href="/cookie-policy"
                    className="font-medium text-[#FF5812] underline underline-offset-2 hover:text-[#e0480a]"
                  >
                    Read our Cookie Policy.
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-lg bg-[#FF5812] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#e0480a] focus:outline-none focus:ring-2 focus:ring-[#FF5812]/40"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={rejectOptional}
                className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A0F3C] transition-colors hover:bg-[#F5F6FA] focus:outline-none focus:ring-2 focus:ring-[#0A0F3C]/20"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={openPreferences}
                className="rounded-lg border border-gray-300 bg-[#F5F6FA] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A0F3C] transition-colors hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0A0F3C]/20"
              >
                Customize
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={dismissBanner}
            aria-label="Dismiss cookie banner"
            className="absolute right-3 top-3 sm:right-5 sm:top-4 rounded-md p-1 text-gray-400 transition-colors hover:bg-[#F5F6FA] hover:text-[#0A0F3C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </aside>
      )}

      {/* 2. Confirmation Toast */}
      {confirmationMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[95] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl border border-gray-200 bg-white px-6 py-4 text-center shadow-[0_18px_50px_rgba(10,15,60,0.18)]"
        >
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-[#0A0F3C]">{confirmationMessage.title}</p>
          <p className="mt-0.5 text-xs text-[#333333]/80">{confirmationMessage.subtitle}</p>
        </div>
      )}

      {/* 3. Minimal Floating Badge (after consent choice) */}
      {hasConsented && !isPreferencesOpen && (
        <button
          type="button"
          onClick={openPreferences}
          aria-label="Open Cookie Settings"
          className="fixed bottom-4 right-4 z-[85] inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A0F3C] shadow-[0_6px_20px_rgba(10,15,60,0.14)] transition-all hover:border-[#FF5812]/50 hover:bg-[#F5F6FA] focus:outline-none focus:ring-2 focus:ring-[#FF5812]/30"
        >
          <Cookie className="h-3.5 w-3.5 text-[#FF5812]" aria-hidden="true" />
          <span>Cookie Settings</span>
        </button>
      )}

      {/* 4. Cookie Preferences Modal (4 Categories) */}
      {isPreferencesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4 backdrop-blur-[2px]"
        >
          <div className="max-h-[92vh] w-full sm:max-w-xl overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 text-[#333333] shadow-[0_24px_64px_rgba(10,15,60,0.25)]">
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <h2
                  id="cookie-preferences-title"
                  className="text-lg font-semibold text-[#0A0F3C]"
                >
                  Cookie Preferences
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#333333]/80">
                  Choose which cookies you want to allow. You can change this at any time.
                </p>
              </div>
              <button
                type="button"
                onClick={closePreferences}
                aria-label="Close Cookie Preferences"
                className="rounded-md p-1.5 text-gray-400 transition-colors hover:bg-[#F5F6FA] hover:text-[#0A0F3C]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {/* 1. Strictly Necessary */}
              <div className="flex items-start justify-between gap-4 rounded-xl border border-gray-200 bg-[#F5F6FA] p-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#0A0F3C]" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#0A0F3C]">
                      Strictly Necessary
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#333333]/80">
                    Required for the website to function properly.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0A0F3C] border border-gray-200">
                  Always on
                </span>
              </div>

              {/* 2. Analytics */}
              <div className="flex items-start justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4">
                <div className="space-y-1">
                  <label
                    htmlFor="cookie-analytics-toggle"
                    className="flex items-center gap-2 text-sm font-semibold text-[#0A0F3C] cursor-pointer"
                  >
                    <BarChart3 className="h-4 w-4 text-[#FF5812]" aria-hidden="true" />
                    <span>Analytics</span>
                  </label>
                  <p className="text-xs leading-relaxed text-[#333333]/80">
                    Helps us understand how visitors use our website (Google Analytics 4 &amp; Google Tag Manager).
                  </p>
                </div>
                <button
                  id="cookie-analytics-toggle"
                  type="button"
                  role="switch"
                  aria-checked={draftAnalytics}
                  onClick={() => setDraftAnalytics((prev) => !prev)}
                  className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5812]/40 ${
                    draftAnalytics ? "bg-[#FF5812]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      draftAnalytics ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {/* 3. Functional */}
              <div className="flex items-start justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4">
                <div className="space-y-1">
                  <label
                    htmlFor="cookie-functional-toggle"
                    className="flex items-center gap-2 text-sm font-semibold text-[#0A0F3C] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-[#FF5812]" aria-hidden="true" />
                    <span>Functional</span>
                  </label>
                  <p className="text-xs leading-relaxed text-[#333333]/80">
                    Remembers your preferences (e.g., language, settings).
                  </p>
                </div>
                <button
                  id="cookie-functional-toggle"
                  type="button"
                  role="switch"
                  aria-checked={draftFunctional}
                  onClick={() => setDraftFunctional((prev) => !prev)}
                  className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5812]/40 ${
                    draftFunctional ? "bg-[#FF5812]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      draftFunctional ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {/* 4. Marketing */}
              <div className="flex items-start justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4">
                <div className="space-y-1">
                  <label
                    htmlFor="cookie-marketing-toggle"
                    className="flex items-center gap-2 text-sm font-semibold text-[#0A0F3C] cursor-pointer"
                  >
                    <Megaphone className="h-4 w-4 text-[#FF5812]" aria-hidden="true" />
                    <span>Marketing</span>
                  </label>
                  <p className="text-xs leading-relaxed text-[#333333]/80">
                    Used to measure campaign performance and show relevant content.
                  </p>
                </div>
                <button
                  id="cookie-marketing-toggle"
                  type="button"
                  role="switch"
                  aria-checked={draftMarketing}
                  onClick={() => setDraftMarketing((prev) => !prev)}
                  className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5812]/40 ${
                    draftMarketing ? "bg-[#FF5812]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      draftMarketing ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 border-t border-gray-100 pt-4">
              <button
                type="button"
                onClick={closePreferences}
                className="w-full sm:w-auto rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A0F3C] transition-colors hover:bg-[#F5F6FA]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() =>
                  savePreferences({
                    analytics: draftAnalytics,
                    functional: draftFunctional,
                    marketing: draftMarketing,
                  })
                }
                className="w-full sm:w-auto rounded-lg bg-[#FF5812] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#e0480a] focus:outline-none focus:ring-2 focus:ring-[#FF5812]/40"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
