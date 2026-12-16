"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Link2 } from "lucide-react"

type CopyLinkButtonProps = {
  url: string
}

/** Copies the given article URL to the clipboard with a fallback for non-secure contexts. */
export default function CopyLinkButton({ url }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleCopy = async () => {
    const targetUrl =
      url || (typeof window !== "undefined" ? window.location.href : "")
    if (!targetUrl) return

    let didCopy = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(targetUrl)
        didCopy = true
      }
    } catch {
      didCopy = false
    }

    if (!didCopy && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea")
        textarea.value = targetUrl
        textarea.setAttribute("readonly", "")
        textarea.style.position = "fixed"
        textarea.style.opacity = "0"
        textarea.style.pointerEvents = "none"
        document.body.appendChild(textarea)
        textarea.select()
        didCopy = document.execCommand("copy")
        document.body.removeChild(textarea)
      } catch {
        didCopy = false
      }
    }

    if (didCopy) {
      setCopied(true)
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Link copied" : "Copy Link"}
      title={copied ? "Copied!" : "Copy link"}
      className={
        copied
          ? "relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-emerald-600 bg-emerald-600 text-white shadow-sm transition-all"
          : "relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-[#f8faff] text-zinc-700 shadow-sm transition-all hover:scale-105 hover:border-[#ff461e] hover:bg-[#ff461e] hover:text-white"
      }
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" aria-hidden />
      ) : (
        <Link2 className="h-3.5 w-3.5" aria-hidden />
      )}
      {copied && (
        <span
          role="status"
          className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold text-white shadow-md"
        >
          Copied!
        </span>
      )}
    </button>
  )
}
