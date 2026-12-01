"use client";

import { Cookie } from "lucide-react";
import { useConsent } from "./ConsentContext";

export function OpenCookieSettingsButton() {
  const { openPreferences } = useConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className="inline-flex items-center gap-2 rounded-lg bg-[#E31E24] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c8181d] focus:outline-none focus:ring-2 focus:ring-[#E31E24]/40"
    >
      <Cookie className="h-4 w-4" aria-hidden="true" />
      <span>Open Cookie Settings</span>
    </button>
  );
}
