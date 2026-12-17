'use client'

import { ChevronDown, ChevronUp } from 'lucide-react'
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

/** Interactive sticky "On this page" card with crafted hamburger toggle and sequential scroll tracking. */
export default function BlogTocCard({ items }: { items: BlogTocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '')
  const [isOpen, setIsOpen] = useState(true)
  const clickLockUntilRef = useRef<number>(0)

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
      if (Date.now() < clickLockUntilRef.current) return

      const elements = resolveElements()
      if (elements.length === 0) return

      // Pick the last heading in page order whose top has passed the reading threshold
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
  const progressPct = Math.round(((activeIndex + 1) / items.length) * 100)

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      {/* Header with Crafted Hamburger Icon Badge & Toggle */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="blog-toc-nav"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-50/70"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#ff5a2c] to-[#e63b14] text-white shadow-[0_2px_8px_rgba(255,70,30,0.28)] ring-1 ring-[#ff461e]/20 transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_4px_12px_rgba(255,70,30,0.34)]">
            <TocHamburgerIcon isOpen={isOpen} />
          </span>
          <div className="min-w-0">
            <h2 className="text-[15px] font-bold tracking-tight text-[#0f172a]">
              On this page
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-slate-600">
            {activeIndex + 1}/{items.length}
          </span>
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-md border transition-colors ${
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

      {/* Subtle reading-sequence progress hairline */}
      <div className="h-[2px] w-full bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-[#ff461e] to-[#ff7849] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {isOpen && (
        <nav id="blog-toc-nav" aria-label="Table of contents" className="p-2.5">
          <ul className="space-y-0.5">
            {items.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      const target = document.getElementById(item.id)
                      if (!target) return
                      e.preventDefault()
                      clickLockUntilRef.current = Date.now() + 700
                      setActiveId(item.id)
                      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      if (typeof window !== 'undefined') {
                        window.history.replaceState(null, '', `#${item.id}`)
                      }
                    }}
                    className={`block rounded-r-md border-l-2 py-2 pl-3 pr-2.5 text-[14px] leading-snug transition-colors ${
                      isActive
                        ? 'border-[#ff461e] bg-[#fff4ee] font-semibold text-[#0f172a]'
                        : 'border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 hover:text-[#0f172a]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </div>
  )
}
