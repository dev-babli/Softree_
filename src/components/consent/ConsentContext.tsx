"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import posthog from "posthog-js";

export const CONSENT_STORAGE_KEY = "softree_cookie_consent_v1";
export const CONSENT_COOKIE_NAME = "softree_cookie_consent";
export const CONSENT_POLICY_VERSION = "1.0";

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  timestamp: string;
  policyVersion: string;
}

interface ConsentContextValue {
  isReady: boolean;
  hasConsented: boolean;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  isPreferencesOpen: boolean;
  isBannerDismissed: boolean;
  confirmationMessage: { title: string; subtitle: string } | null;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (prefs: {
    analytics: boolean;
    functional: boolean;
    marketing: boolean;
  }) => void;
  openPreferences: () => void;
  closePreferences: () => void;
  dismissBanner: () => void;
  clearConfirmation: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

function writeConsentCookie(prefs: {
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
}) {
  if (typeof document === "undefined") return;
  const maxAge = 60 * 60 * 24 * 180; // 180 days
  const value = encodeURIComponent(
    JSON.stringify({ ...prefs, v: CONSENT_POLICY_VERSION })
  );
  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function applyGtagConsent(prefs: { analytics: boolean; marketing: boolean }) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function (...args: unknown[]) {
      window.dataLayer.push(args);
    };
  window.gtag = gtag;

  gtag("consent", "update", {
    analytics_storage: prefs.analytics ? "granted" : "denied",
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing ? "granted" : "denied",
  });
}

function applyPostHogConsent(analytics: boolean) {
  if (typeof window === "undefined") return;
  try {
    if (analytics) {
      posthog.opt_in_capturing();
    } else {
      posthog.opt_out_capturing();
    }
  } catch {
    // PostHog may not be initialized if NEXT_PUBLIC_POSTHOG_KEY is unset
  }
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [hasConsented, setHasConsented] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [functional, setFunctional] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);
  const [confirmationMessage, setConfirmationMessage] = useState<{
    title: string;
    subtitle: string;
  } | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ConsentPreferences;
        if (typeof parsed.analytics === "boolean") {
          const nextFunctional = Boolean(parsed.functional);
          const nextMarketing = Boolean(parsed.marketing);
          setAnalytics(parsed.analytics);
          setFunctional(nextFunctional);
          setMarketing(nextMarketing);
          setHasConsented(true);
          applyGtagConsent({ analytics: parsed.analytics, marketing: nextMarketing });
          applyPostHogConsent(parsed.analytics);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setIsReady(true);
    }
  }, []);

  const persistConsent = useCallback(
    (prefs: { analytics: boolean; functional: boolean; marketing: boolean }) => {
      const record: ConsentPreferences = {
        necessary: true,
        analytics: prefs.analytics,
        functional: prefs.functional,
        marketing: prefs.marketing,
        timestamp: new Date().toISOString(),
        policyVersion: CONSENT_POLICY_VERSION,
      };

      try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage errors
      }

      writeConsentCookie(prefs);
      applyGtagConsent({ analytics: prefs.analytics, marketing: prefs.marketing });
      applyPostHogConsent(prefs.analytics);

      setAnalytics(prefs.analytics);
      setFunctional(prefs.functional);
      setMarketing(prefs.marketing);
      setHasConsented(true);
      setIsPreferencesOpen(false);
    },
    []
  );

  const acceptAll = useCallback(() => {
    persistConsent({ analytics: true, functional: true, marketing: true });
    setConfirmationMessage({
      title: "Cookies Accepted",
      subtitle: "Thank you! Your cookie preferences have been saved.",
    });
  }, [persistConsent]);

  const rejectOptional = useCallback(() => {
    persistConsent({ analytics: false, functional: false, marketing: false });
    setConfirmationMessage({
      title: "Optional Cookies Rejected",
      subtitle: "Only necessary cookies will be used. You can change your preferences anytime.",
    });
  }, [persistConsent]);

  const savePreferences = useCallback(
    (prefs: { analytics: boolean; functional: boolean; marketing: boolean }) => {
      persistConsent(prefs);
      setConfirmationMessage({
        title: "Preferences Saved",
        subtitle:
          prefs.analytics || prefs.functional || prefs.marketing
            ? "Your cookie preferences have been updated."
            : "Only necessary cookies will be used. You can change your preferences anytime.",
      });
    },
    [persistConsent]
  );

  const openPreferences = useCallback(() => {
    setIsPreferencesOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setIsPreferencesOpen(false);
  }, []);

  const dismissBanner = useCallback(() => {
    setIsBannerDismissed(true);
  }, []);

  const clearConfirmation = useCallback(() => {
    setConfirmationMessage(null);
  }, []);

  return (
    <ConsentContext.Provider
      value={{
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
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }
  return ctx;
}

/** Non-throwing hook for shared components like Footer that may render outside ConsentProvider. */
export function useOptionalConsent() {
  return useContext(ConsentContext);
}
