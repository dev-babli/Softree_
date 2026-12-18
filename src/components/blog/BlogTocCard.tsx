'use client'

import { ArrowUp, ChevronDown, ChevronUp, MessageCircleQuestion, Target } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export type BlogTocItem = {
  id: string
  label: string
}

const STICKY_TRIGGER_OFFSET = 165

/** Crafted 3-bar modern staggered hamburger icon for the "On this page" header. */
function TocHamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M3.5 5.75H16.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="transition-all duration-200"
      />
      <path
        d={isOpen ? 'M3.5 10H12.5' : 'M3.5 10H16.5'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="transition-all duration-200"
      />
      <path
        d={isOpen ? 'M3.5 14.25H14.5' : 'M3.5 14.25H16.5'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="transition-all duration-200"
      />
    </svg>
  )
}

/** Interactive sticky "On this page" card showing every headline with progressive timeline rail and quick navigation. */
export default function BlogTocCard({ items }: { items: BlogTocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '')
  const [isOpen, setIsOpen] = useState(true)
  const isClickLockedRef = useRef<boolean>(false)
  const clickUnlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (clickUnlockTimerRef.current) {
        clearTimeout(clickUnlockTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (items.length === 0) return

    const resolveElements = () =>
      items
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => Boolean(el))
        .sort(
          (a, b) =>
            a.getBoundingClientRect().top +
            window.scrollY -
            (b.getBoundingClientRect().top + window.scrollY),
        )

    let rafId: number | null = null

    const updateActiveHeading = () => {
      rafId = null
      if (isClickLockedRef.current) return

      const elements = resolveElements()
      if (elements.length === 0) return

      let currentId = elements[0].id
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= STICKY_TRIGGER_OFFSET) {
          currentId = el.id
        } else {
          break
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        currentId = elements[elements.length - 1].id
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId))
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateActiveHeading)
    }

    updateActiveHeading()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [items])

  if (items.length === 0) return null

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId),
  )
  const takeawayItem = items.find((item) => item.id === 'key-takeaway')
  const faqItem = items.find((item) => item.id === 'faqs')

  const jumpToId = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    isClickLockedRef.current = true
    if (clickUnlockTimerRef.current) {
      clearTimeout(clickUnlockTimerRef.current)
    }
    clickUnlockTimerRef.current = setTimeout(() => {
      isClickLockedRef.current = false
    }, 700)
    setActiveId(id)
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_34px_-16px_rgba(15,23,42,0.14)]">
      {/* Header */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="blog-toc-nav"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex w-full cursor-pointer items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-b from-slate-50/80 to-white px-4 py-3.5 text-left transition-colors hover:from-[#fff6f2]/85 hover:to-white"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5a2c] to-[#e63b14] text-white shadow-[0_4px_12px_rgba(255,70,30,0.28)] ring-1 ring-[#ff461e]/20 transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_6px_16px_rgba(255,70,30,0.34)]">
            <TocHamburgerIcon isOpen={isOpen} />
          </span>
          <h2 className="text-[14.5px] font-bold tracking-tight text-[#0f172a]">
            On this page
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-slate-600">
            {activeIndex + 1}/{items.length}
          </span>
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-all duration-200 ${
              isOpen
                ? 'border-[#ffd8c7] bg-[#fff4ee] text-[#ff461e]'
                : 'border-slate-200 bg-white text-slate-500 group-hover:border-slate-300 group-hover:text-[#0f172a]'
            }`}
            aria-hidden
          >
            {isOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </span>
        </div>
      </button>

      {isOpen && (
        <>
          <nav
            id="blog-toc-nav"
            aria-label="Table of contents"
            className="px-3 py-3"
          >
            <ul className="relative space-y-0.5 pl-3.5 before:absolute before:top-3 before:bottom-3 before:left-[6px] before:w-[1.5px] before:rounded-full before:bg-slate-200/80">
              {items.map((item, idx) => {
                const isActive = activeId === item.id
                const isCompleted = idx < activeIndex
                return (
                  <li key={item.id} className="relative">
                    {/* Completed orange connector trail between steps */}
                    {isCompleted ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 -bottom-2 -left-[8px] w-[1.5px] bg-gradient-to-b from-[#ff8a65] to-[#ff6b42]"
                      />
                    ) : null}

                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 -left-[12px] -translate-y-1/2 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'h-2.5 w-2.5 bg-[#ff461e] ring-4 ring-[#ff461e]/20'
                          : isCompleted
                            ? 'h-2 w-2 bg-[#ff6b42]'
                            : 'h-1.5 w-1.5 bg-slate-300'
                      }`}
                    />

                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        jumpToId(item.id)
                      }}
                      className={`group flex items-center justify-between gap-2.5 rounded-xl px-2.5 py-1.5 text-[13.5px] leading-snug transition-all duration-150 ${
                        isActive
                          ? 'bg-gradient-to-r from-[#fff3ed] via-[#fff7f3] to-white font-semibold text-[#0f172a] shadow-[0_2px_10px_-4px_rgba(255,70,30,0.22)] ring-1 ring-inset ring-[#ff461e]/25'
                          : isCompleted
                            ? 'font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0f172a]'
                            : 'font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0f172a]'
                      }`}
                    >
                      <span className="min-w-0 flex-1">{item.label}</span>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums transition-all ${
                          isActive
                            ? 'bg-[#ff461e] text-white shadow-sm'
                            : isCompleted
                              ? 'text-[#ff7849]'
                              : 'text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Quick Jump Footer */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-slate-100 bg-slate-50/80 px-3 py-2">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-semibold text-slate-600 transition-colors hover:bg-white hover:text-[#ff461e] hover:shadow-sm"
            >
              <ArrowUp className="h-3 w-3" aria-hidden />
              <span>Top</span>
            </button>

            <div className="flex items-center gap-1">
              {takeawayItem ? (
                <button
                  type="button"
                  onClick={() => jumpToId(takeawayItem.id)}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-semibold text-slate-600 transition-colors hover:bg-white hover:text-[#ff461e] hover:shadow-sm"
                >
                  <Target className="h-3 w-3 text-[#ff461e]" aria-hidden />
                  <span>Takeaway</span>
                </button>
              ) : null}
              {faqItem ? (
                <button
                  type="button"
                  onClick={() => jumpToId(faqItem.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#fff0ea] px-2 py-1 text-[11.5px] font-semibold text-[#ff461e] transition-colors hover:bg-[#ffe3d6]"
                >
                  <MessageCircleQuestion className="h-3 w-3" aria-hidden />
                  <span>FAQs</span>
                </button>
              ) : null}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
