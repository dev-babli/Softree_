"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  Calendar,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Minimize2,
  Trash2,
  Video,
  X,
} from "lucide-react";
import { DEFAULT_CALENDLY_URL, openCalendlyPopup } from "./calendly-loader";

const STORAGE_KEY = "softree_scheduled_meeting_v1";

type SavedCalendlyBooking = {
  id: string;
  bookedAt: string;
  eventUri?: string;
  inviteeUri?: string;
  eventName?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
  joinUrl?: string;
  rescheduleUrl?: string;
  cancelUrl?: string;
  inviteeEmail?: string;
  apiConfigured?: boolean;
  emailSent?: boolean;
};

function formatUtcCompact(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function formatDateTimeLabel(iso?: string): string | null {
  if (!iso) return null;
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return null;
  return dt.toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatMeetingTime(startTime?: string, endTime?: string): string | null {
  if (!startTime) return null;
  const start = new Date(startTime);
  if (Number.isNaN(start.getTime())) return null;
  const datePart = start.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const startPart = start.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
  if (endTime) {
    const end = new Date(endTime);
    if (!Number.isNaN(end.getTime())) {
      const endPart = end.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
      });
      return `${datePart} · ${startPart} – ${endPart}`;
    }
  }
  return `${datePart} · ${startPart}`;
}

function buildGoogleCalendarUrl(booking: SavedCalendlyBooking): string {
  const start = booking.startTime ? new Date(booking.startTime) : new Date(Date.now() + 24 * 60 * 60 * 1000);
  const end = booking.endTime
    ? new Date(booking.endTime)
    : new Date(start.getTime() + 30 * 60 * 1000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: booking.eventName || "Consultation with Softree Technology",
    dates: `${formatUtcCompact(start)}/${formatUtcCompact(end)}`,
    details: booking.joinUrl
      ? `Join Microsoft Teams Meeting: ${booking.joinUrl}`
      : "Consultation with Softree Technology. Check your Calendly email invitation for the Microsoft Teams link.",
  });
  if (booking.joinUrl) {
    params.set("location", booking.joinUrl);
  }
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function buildGmailComposeUrl(booking: SavedCalendlyBooking): string {
  const title = booking.eventName || "Consultation with Softree Technology";
  const timeText = formatMeetingTime(booking.startTime, booking.endTime);
  const bodyLines = [
    `Meeting: ${title}`,
    ...(timeText ? [`Time: ${timeText}`] : []),
    ...(booking.joinUrl ? [`Join Microsoft Teams: ${booking.joinUrl}`] : []),
    ...(booking.rescheduleUrl ? [`Reschedule: ${booking.rescheduleUrl}`] : []),
  ];
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    su: `Meeting Link: ${title}`,
    body: bodyLines.join("\n\n"),
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

const GMAIL_CALENDLY_SEARCH_URL = "https://mail.google.com/mail/u/0/#search/calendly";

const storeListeners = new Set<() => void>();
let cachedRawBooking: string | null | undefined;
let cachedParsedBooking: SavedCalendlyBooking | null = null;

function subscribeBookingStore(listener: () => void): () => void {
  storeListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedRawBooking = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    storeListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function isBookingExpired(booking: SavedCalendlyBooking): boolean {
  if (booking.status === "canceled") return true;
  const now = Date.now();
  if (booking.endTime) {
    const endMs = new Date(booking.endTime).getTime();
    if (!Number.isNaN(endMs) && now >= endMs + 2 * 60 * 60 * 1000) {
      return true;
    }
  }
  const bookedMs = new Date(booking.bookedAt).getTime();
  if (!Number.isNaN(bookedMs) && !booking.endTime && now >= bookedMs + 24 * 60 * 60 * 1000) {
    return true;
  }
  return false;
}

function getBookingSnapshot(): SavedCalendlyBooking | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRawBooking) {
      if (cachedParsedBooking && isBookingExpired(cachedParsedBooking)) {
        window.localStorage.removeItem(STORAGE_KEY);
        cachedRawBooking = null;
        cachedParsedBooking = null;
        return null;
      }
      return cachedParsedBooking;
    }
    cachedRawBooking = raw;
    if (!raw) {
      cachedParsedBooking = null;
      return null;
    }
    const parsed = JSON.parse(raw) as SavedCalendlyBooking;
    if (!parsed?.id || isBookingExpired(parsed)) {
      window.localStorage.removeItem(STORAGE_KEY);
      cachedRawBooking = null;
      cachedParsedBooking = null;
      return null;
    }
    cachedParsedBooking = parsed;
    return parsed;
  } catch {
    return null;
  }
}

function getServerBookingSnapshot(): SavedCalendlyBooking | null {
  return null;
}

function subscribeCalendlyOverlay(listener: () => void): () => void {
  const observer = new MutationObserver(listener);
  observer.observe(document.body, { childList: true });
  return () => observer.disconnect();
}

function getCalendlyOverlaySnapshot(): boolean {
  return Boolean(document.querySelector(".calendly-overlay"));
}

function getServerOverlaySnapshot(): boolean {
  return false;
}

export default function CalendlyBookingManager() {
  const pathname = usePathname();
  const booking = useSyncExternalStore(
    subscribeBookingStore,
    getBookingSnapshot,
    getServerBookingSnapshot,
  );
  const overlayOpen = useSyncExternalStore(
    subscribeCalendlyOverlay,
    getCalendlyOverlaySnapshot,
    getServerOverlaySnapshot,
  );
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const checkedBookingIdsRef = useRef<Set<string>>(new Set());

  const persistBooking = useCallback((next: SavedCalendlyBooking | null) => {
    try {
      if (next) {
        const serialized = JSON.stringify(next);
        window.localStorage.setItem(STORAGE_KEY, serialized);
        cachedRawBooking = serialized;
        cachedParsedBooking = next;
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
        cachedRawBooking = null;
        cachedParsedBooking = null;
      }
    } catch {
      cachedRawBooking = undefined;
      cachedParsedBooking = next;
    }
    storeListeners.forEach((l) => l());
  }, []);

  useEffect(() => {
    const onMessage = async (event: MessageEvent) => {
      if (!event.origin.includes("calendly.com")) return;
      const data = event.data as {
        event?: string;
        payload?: { event?: { uri?: string }; invitee?: { uri?: string } };
      } | null;
      if (!data || data.event !== "calendly.event_scheduled") return;

      const eventUri = data.payload?.event?.uri;
      const inviteeUri = data.payload?.invitee?.uri;
      const initial: SavedCalendlyBooking = {
        id: `mtg_${Date.now().toString(36)}`,
        bookedAt: new Date().toISOString(),
        eventUri,
        inviteeUri,
        eventName: "Consultation with Softree Technology",
      };
      persistBooking(initial);
      setExpanded(false);

      if (eventUri) {
        try {
          const res = await fetch("/api/calendly/booking", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ eventUri, inviteeUri }),
          });
          if (res.ok) {
            const json = (await res.json()) as {
              ok?: boolean;
              apiConfigured?: boolean;
              emailSent?: boolean;
              booking?: Partial<SavedCalendlyBooking>;
            };
            if (json.ok && json.booking) {
              persistBooking({
                ...initial,
                ...json.booking,
                apiConfigured: json.apiConfigured,
                emailSent: json.emailSent,
              });
            }
          }
        } catch {
          // Non-fatal: basic saved booking remains persisted in localStorage
        }
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [persistBooking]);

  // Periodically expire past bookings and check Calendly cancellation status once per booking
  useEffect(() => {
    if (!booking) return;

    const timer = window.setInterval(() => {
      if (isBookingExpired(booking)) {
        persistBooking(null);
      }
    }, 60 * 1000);

    let cancelled = false;
    const shouldVerifyRemote =
      Boolean(booking.eventUri && booking.apiConfigured) &&
      !checkedBookingIdsRef.current.has(booking.id);

    if (shouldVerifyRemote) {
      checkedBookingIdsRef.current.add(booking.id);
      fetch("/api/calendly/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventUri: booking.eventUri,
          inviteeUri: booking.inviteeUri,
          checkOnly: true,
        }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then(
          (
            json: {
              ok?: boolean;
              booking?: Partial<SavedCalendlyBooking>;
            } | null,
          ) => {
            if (cancelled || !json?.ok || !json.booking) return;
            if (json.booking.status === "canceled") {
              persistBooking(null);
            } else if (
              json.booking.startTime !== booking.startTime ||
              json.booking.endTime !== booking.endTime ||
              json.booking.joinUrl !== booking.joinUrl
            ) {
              persistBooking({ ...booking, ...json.booking });
            }
          },
        )
        .catch(() => undefined);
    }

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [booking, persistBooking]);

  if (!booking || overlayOpen || pathname?.startsWith("/studio")) {
    return null;
  }

  const formattedTime = formatMeetingTime(booking.startTime, booking.endTime);
  const bookedOnLabel = formatDateTimeLabel(booking.bookedAt);
  const googleCalUrl = buildGoogleCalendarUrl(booking);
  const gmailComposeUrl = buildGmailComposeUrl(booking);

  const handleCopy = async () => {
    const summaryText = booking.joinUrl
      ? `${booking.eventName || "Softree Consultation"}${formattedTime ? ` (${formattedTime})` : ""}\nJoin Teams: ${booking.joinUrl}`
      : `${booking.eventName || "Softree Consultation"}${bookedOnLabel ? ` — Booked on ${bookedOnLabel}` : ""}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-[999999] max-w-[calc(100vw-2rem)] sm:bottom-5 sm:left-5">
      {!expanded ? (
        <div className="inline-flex items-center overflow-hidden rounded-full border border-[#ff6b3d]/45 bg-[#0f172a]/95 text-white shadow-[0_14px_34px_-10px_rgba(15,23,42,0.5)] backdrop-blur-md transition-all hover:border-[#ff5812]">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex items-center gap-2.5 py-2.5 pl-4 pr-2.5 text-left transition-colors hover:bg-[#162038]"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <Video className="h-4 w-4 text-[#ff7a45]" aria-hidden />
            <span className="text-[12.5px] font-semibold">
              {booking.joinUrl ? "Meeting Ready · Join" : "Call Scheduled"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => persistBooking(null)}
            title="Dismiss saved meeting"
            aria-label="Dismiss saved meeting pill"
            className="mr-1.5 flex h-7 w-7 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      ) : (
        <div className="w-[348px] max-w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-[#0f172a] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.38)]">
          {/* Header */}
          <div className="flex items-center justify-between bg-[linear-gradient(135deg,#ff461e_0%,#d93510_65%,#941f06_100%)] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-200" aria-hidden />
              <span className="text-[13px] font-bold tracking-tight">
                {booking.joinUrl ? "Meeting Ready to Join" : "Call Scheduled"}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setExpanded(false)}
                title="Minimize"
                aria-label="Minimize scheduled meeting card"
                className="rounded-lg p-1 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Minimize2 className="h-3.5 w-3.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => persistBooking(null)}
                title="Dismiss saved meeting"
                aria-label="Remove saved meeting"
                className="rounded-lg p-1 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-3.5 p-4">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
              <div className="text-[13.5px] font-bold leading-snug text-[#0f172a]">
                {booking.eventName || "Consultation with Softree"}
              </div>
              {formattedTime ? (
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-white px-2 py-0.5 text-[11.5px] font-semibold text-[#334155] ring-1 ring-slate-200/80">
                  <Calendar className="h-3 w-3 text-[#ff461e]" aria-hidden />
                  <span>{formattedTime}</span>
                </div>
              ) : bookedOnLabel ? (
                <div className="mt-1 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-slate-600">
                  <CalendarClock className="h-3.5 w-3.5 text-[#ff461e]" aria-hidden />
                  <span>Booked {bookedOnLabel}</span>
                </div>
              ) : null}
              {booking.inviteeEmail ? (
                <div className="mt-1 text-[11px] text-slate-500">
                  Sent to {booking.inviteeEmail}
                </div>
              ) : null}
            </div>

            {booking.joinUrl ? (
              <div className="space-y-2">
                <a
                  href={booking.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff461e] px-3.5 py-2.5 text-[13px] font-bold text-white shadow-xs transition-colors hover:bg-[#d93510]"
                >
                  <Video className="h-4 w-4" aria-hidden />
                  <span>Join Microsoft Teams</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-2 text-[11px] font-semibold text-[#334155] hover:bg-slate-50"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? "Copied" : "Copy Link"}</span>
                  </button>
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-2 text-[11px] font-semibold text-[#334155] hover:bg-slate-50"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#ff461e]" aria-hidden />
                    <span>Gmail</span>
                  </a>
                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-2 text-[11px] font-semibold text-[#334155] hover:bg-slate-50"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#ff461e]" aria-hidden />
                    <span>Google Cal</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <a
                  href={GMAIL_CALENDLY_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff461e] px-3.5 py-2.5 text-[12.5px] font-bold text-white shadow-xs transition-colors hover:bg-[#d93510]"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  <span>Open Invite in Gmail</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
                <div className="grid grid-cols-2 gap-1.5">
                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11.5px] font-semibold text-[#334155] hover:bg-slate-50"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#ff461e]" aria-hidden />
                    <span>Google Cal</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11.5px] font-semibold text-[#334155] hover:bg-slate-50"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? "Copied" : "Copy Summary"}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px]">
              {booking.rescheduleUrl ? (
                <a
                  href={booking.rescheduleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#ff461e] hover:underline"
                >
                  Reschedule booking →
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => void openCalendlyPopup(DEFAULT_CALENDLY_URL)}
                  className="font-semibold text-[#ff461e] hover:underline"
                >
                  Book another time →
                </button>
              )}
              <button
                type="button"
                onClick={() => persistBooking(null)}
                className="font-medium text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
