"use client"

import * as React from "react"
import { useEffect, useRef } from "react"

// Scroll Expand Gallery by Cycloto · https://cycloto.com
// Extended for Softree with delta-time GPU easing, rich 3-band UI cards,
// and interactive stage scrubbing.
// License: MIT · https://github.com/khanmohammadimran/cycloto-components

export interface ScrollExpandHighlight {
  label: string
  detail: string
}

export interface ScrollExpandStat {
  value: string
  label: string
}

export interface ScrollExpandSlide {
  /** Small eyebrow label shown above the slide title (optional). */
  badge?: string
  /** The big text on the slide. */
  title?: string
  /** Supporting subtitle shown below the title (optional). */
  subtitle?: string
  /** Optional capability/technology pills rendered cleanly under the subtitle. */
  items?: string[]
  /** Optional structured right-column architectural details to enrich wide slides. */
  highlights?: ScrollExpandHighlight[]
  /** Optional key metric/stats shown in the right-column architecture card. */
  stats?: ScrollExpandStat[]
  /** Optional card status chip label for the right-column architecture panel. */
  panelTitle?: string
  /** Optional CSS background color or gradient when rendering gradient/shade cards instead of photos/videos. */
  bg?: string
  /** Its own title colour (optional). */
  titleColor?: string
  /** Image link. With a video, it is the video's cover while it loads. */
  image?: string
  /** Video link (mp4 or webm). Plays muted on a loop. */
  video?: string
  /** Describes the image or video for screen readers. */
  alt?: string
}

export interface ScrollExpandGalleryProps {
  /** The slides, in order. Leave empty to show the demo slides. */
  slides?: ScrollExpandSlide[]
  /** "scroll": the section pins while you scroll. "auto": slides grow in on a timer and loop. */
  mode?: "scroll" | "auto"
  /** How big the card is when it first appears, in % (0 = grows from a point). */
  startSize?: number
  /** Rounded corners of the growing card, in px. They flatten as it fills the frame. */
  cardRadius?: number
  /** The photo starts this much zoomed in (%) and settles as the card grows. */
  zoom?: number
  /** Scrolling for each slide, in vh (scroll mode). */
  scrollPerSlide?: number
  /** Share of each scroll step where the slide rests, in % (scroll mode). */
  hold?: number
  /** How softly the cards follow the scroll, 0–95 (scroll mode). */
  smoothing?: number
  /** Seconds each slide stays before the next grows in (auto mode). */
  interval?: number
  /** Seconds one card takes to grow (auto mode). */
  growTime?: number
  /** Height of the section in vh (auto mode). */
  height?: number
  /** Dark layer over the media so the title reads well, in %. */
  darken?: number
  /** Space around the media frame, in px. */
  padding?: number
  /** Extra top padding in px when sticky under a fixed header (scroll mode). */
  topOffset?: number
  /** Custom CSS height for the sticky viewport frame in scroll mode (defaults to "100svh"). */
  frameHeight?: string
  /** Top sticky offset in px when frameHeight is smaller than the viewport (defaults to 0). */
  stickyTop?: number
  /** Rounded corners of the media frame, in px. */
  radius?: number
  /** Title size on wide screens, in px. */
  titleSize?: number
  /** Title size on a 390px phone, in % of titleSize (it grows to full size at 1200px). */
  phoneTitle?: number
  /** Default title colour. */
  titleColor?: string
  /** Font family of the titles. */
  titleFont?: string
  /** Font weight of the titles. */
  titleWeight?: number
  /** Letter spacing of the titles. */
  letterSpacing?: string
  /** Page colour around the frame. */
  background?: string
  /** Show bottom slide index indicator pills inside the frame. */
  showProgress?: boolean
  className?: string
}

const IMG = "https://framerusercontent.com/images/"

export const DEMO_SLIDES: ScrollExpandSlide[] = [
  {
    title: "In Motion",
    image: IMG + "kgphIFUcKJfOR7Q1JyHdvc6a0Ws.png",
    alt: "Man in white walking barefoot with motion blur on a blue background",
  },
  {
    title: "Color Waves",
    video:
      "https://cdn.21st.dev/assets/mirror/c1/c19c01b98b4c18787a269545e7a8db6f1fb55584bbe462af925c8afa986a5299.mp4",
    alt: "Slowly moving waves of orange, pink and teal",
  },
  {
    title: "City Rush",
    image: IMG + "ziG9v1Bdn9OMqWNCE8KgYqTyo.png",
    alt: "Car speeding down a sunlit city street with motion blur",
  },
  {
    title: "Still Water",
    titleColor: "#FFFFFF",
    image: IMG + "4eEegpJVerCyJvoU9S3QeKHCV4.png",
    alt: "Black and white reeds swaying in a calm lake",
  },
]

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

const fill: React.CSSProperties = { position: "absolute", inset: 0 }
const mediaStyle: React.CSSProperties = {
  ...fill,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
  maxWidth: "none",
  userSelect: "none",
  pointerEvents: "none",
}

type WebkitClipStyle = CSSStyleDeclaration & { webkitClipPath?: string }

export default function ScrollExpandGallery({
  slides,
  mode = "scroll",
  startSize = 0,
  cardRadius = 12,
  zoom = 0,
  scrollPerSlide = 90,
  hold = 15,
  smoothing = 50,
  interval = 3,
  growTime = 1.2,
  height = 100,
  darken = 22,
  padding = 12,
  topOffset = 0,
  frameHeight,
  stickyTop = 0,
  radius = 14,
  titleSize = 112,
  phoneTitle = 45,
  titleColor = "#F4F2EE",
  titleFont = "inherit",
  titleWeight = 500,
  letterSpacing = "-0.045em",
  background = "#0B0B0C",
  showProgress = false,
  className,
}: ScrollExpandGalleryProps) {
  const list = (slides || []).filter((s) => s && (s.image || s.video || s.bg))
  const items = list.length ? list : DEMO_SLIDES
  const n = items.length
  const auto = mode === "auto"
  const useGpuCardDeck = items.some(
    (s) => Boolean(s.bg) || Boolean(s.highlights && s.highlights.length > 0),
  )
  const mediaKey = items
    .map((s) => (s.image || "") + "|" + (s.video || "") + "|" + (s.bg || ""))
    .join(",")

  const rootRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([])
  const contentRefs = useRef<(HTMLDivElement | null)[]>([])
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([])
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([])

  const scrollToSlide = (idx: number) => {
    if (auto || !rootRef.current || !stickyRef.current) return
    const rect = rootRef.current.getBoundingClientRect()
    const sectionTop = window.scrollY + rect.top
    const travel = Math.max(1, rootRef.current.offsetHeight - stickyRef.current.offsetHeight)
    const pTarget = n > 1 ? idx / (n - 1) : 0
    const dest = sectionTop - stickyTop + pTarget * travel
    window.scrollTo({ top: dest, behavior: "smooth" })
  }

  useEffect(() => {
    const root = rootRef.current
    const box = boxRef.current
    if (!root || !box) return
    const layers = layerRefs.current.slice(0, n)
    const medias = mediaRefs.current.slice(0, n)
    const contents = contentRefs.current.slice(0, n)
    const titles = titleRefs.current.slice(0, n)
    const videos = videoRefs.current.slice(0, n)
    const dots = dotRefs.current.slice(0, n)

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduce = mq.matches
    const onMq = () => {
      reduce = mq.matches
    }
    mq.addEventListener?.("change", onMq)

    let visible = false
    let active = 0
    let autoIndex = 0
    let autoT = 0
    let raf = 0
    let autoRaf = 0
    let autoTimer: ReturnType<typeof setTimeout> | 0 = 0
    let cur = -1
    let target = 0
    let lastTime = 0
    let growStart = 0
    let growDur = 0

    const updateProgressDots = (activeIndex: number) => {
      dots.forEach((dot, i) => {
        if (!dot) return
        const isActive = i === activeIndex
        dot.style.width = isActive ? "28px" : "8px"
        dot.style.opacity = isActive ? "1" : "0.45"
        dot.style.background = isActive ? "#ffffff" : "rgba(255,255,255,0.6)"
      })
    }

    // Legacy clip-path reveal for pure media slides
    const growMedia = (i: number, t: number) => {
      const layer = layers[i]
      if (!layer) return
      let v: string
      if (t <= 0) v = "inset(50% 50% 50% 50%)"
      else if (t >= 1) v = "none"
      else {
        const s0 = clamp(startSize, 0, 95) / 100
        const edge = ((1 - (s0 + (1 - s0) * t)) * 50).toFixed(3) + "%"
        const r = (cardRadius * (1 - t)).toFixed(2) + "px"
        v = `inset(${edge} ${edge} ${edge} ${edge} round ${r})`
      }
      layer.style.clipPath = v
      ;(layer.style as WebkitClipStyle).webkitClipPath = v
      const z = reduce ? 0 : zoom / 100
      const m = medias[i]
      if (m) m.style.transform = z && t < 1 ? `scale(${(1 + (1 - t) * z).toFixed(4)})` : ""
    }

    const updateVideos = () => {
      for (let i = 0; i < n; i++) {
        const v = videos[i]
        if (!v) continue
        const c = autoIndex % n
        const near = auto ? i === c || i === (c + 1) % n : Math.abs(i - active) <= 1
        if (near && visible) {
          const pr = v.play()
          if (pr && pr.catch) pr.catch(() => undefined)
        } else if (!v.paused) {
          v.pause()
        }
      }
    }

    const sizeTitles = () => {
      const w = box.getBoundingClientRect().width || 1200
      const fit = clamp((w - 390) / 810, 0, 1)
      const m = phoneTitle / 100
      const size = Math.max(26, titleSize * (m + (1 - m) * fit))
      titles.forEach((t) => {
        if (t) t.style.fontSize = size + "px"
      })
    }

    const applyScroll = (p: number) => {
      const pos = p * (n - 1)
      const h = clamp(hold / 100, 0, 0.9)

      if (useGpuCardDeck) {
        // Pure GPU-composited smooth transform + crossfade deck (no clip-path repaints or floating center box)
        for (let i = 0; i < n; i++) {
          const layer = layers[i]
          const content = contents[i]
          if (!layer) continue

          if (reduce) {
            const isCurrent = Math.round(pos) === i
            layer.style.opacity = isCurrent ? "1" : "0"
            layer.style.transform = "translate3d(0,0,0) scale(1)"
            layer.style.pointerEvents = isCurrent ? "auto" : "none"
            if (content) {
              content.style.opacity = isCurrent ? "1" : "0"
              content.style.transform = "translate3d(0,0,0)"
            }
            continue
          }

          let enterT = 1
          if (i > 0) {
            const rawEnter = clamp((pos - (i - 1) - h / 2) / (1 - h), 0, 1)
            enterT = easeInOutCubic(rawEnter)
          }

          let exitT = 0
          if (i < n - 1) {
            const rawExit = clamp((pos - i - h / 2) / (1 - h), 0, 1)
            exitT = easeInOutCubic(rawExit)
          }

          const visibility = enterT * (1 - exitT)
          const isInteractive = visibility > 0.55

          // Incoming card glides smoothly up/scales cleanly into full frame while outgoing gently recedes
          const enterY = i > 0 ? (1 - enterT) * 28 : 0
          const exitY = -exitT * 16
          const scale = (0.96 + 0.04 * enterT) * (1 - 0.025 * exitT)

          layer.style.clipPath = "none"
          ;(layer.style as WebkitClipStyle).webkitClipPath = "none"
          layer.style.opacity = clamp(enterT, 0, 1).toFixed(4)
          layer.style.transform = `translate3d(0, ${(enterY + exitY).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
          layer.style.pointerEvents = isInteractive ? "auto" : "none"

          if (content) {
            const contentAlpha =
              i === 0
                ? clamp(1 - exitT * 1.45, 0, 1)
                : clamp((enterT - 0.12) / 0.72, 0, 1) * clamp(1 - exitT * 1.45, 0, 1)
            const contentLift = (1 - easeOutQuart(enterT)) * 14 - exitT * 10
            content.style.opacity = contentAlpha.toFixed(4)
            content.style.transform = `translate3d(0, ${contentLift.toFixed(2)}px, 0)`
          }
        }
      } else {
        const tValues: number[] = [1]
        for (let i = 1; i < n; i++) {
          const rawT = clamp((pos - (i - 1) - h / 2) / (1 - h), 0, 1)
          const t = reduce ? rawT : easeInOutCubic(rawT)
          tValues.push(t)
          growMedia(i, t)
        }

        for (let i = 0; i < n; i++) {
          const content = contents[i]
          if (!content) continue
          const enterOpacity = i === 0 ? 1 : clamp((tValues[i] - 0.3) / 0.45, 0, 1)
          const nextT = i < n - 1 ? tValues[i + 1] : 0
          const exitOpacity = i < n - 1 ? clamp(1 - nextT / 0.3, 0, 1) : 1
          const finalOpacity = enterOpacity * exitOpacity
          content.style.opacity = finalOpacity.toFixed(3)
          content.style.transform =
            i > 0 && tValues[i] < 1
              ? `translate3d(0, ${((1 - enterOpacity) * 14).toFixed(1)}px, 0) scale(${(0.96 + enterOpacity * 0.04).toFixed(4)})`
              : "translate3d(0, 0, 0) scale(1)"
        }
      }

      const a = Math.round(pos)
      if (a !== active) {
        active = a
        updateVideos()
        updateProgressDots(a)
      }
    }

    // Frame-rate independent exponential smoothing for 60Hz/120Hz/144Hz butter smoothness
    const tick = (now: number) => {
      raf = 0
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60
      lastTime = now

      const sm = clamp(smoothing, 0, 95) / 100
      if (reduce || sm <= 0) {
        cur = target
      } else {
        // Higher smoothing -> gentler lambda (smooth inertia without jump)
        const lambda = 4 + (1 - sm) * 18
        const alpha = 1 - Math.exp(-lambda * dt)
        cur = cur < 0 ? target : cur + (target - cur) * alpha
      }

      if (Math.abs(target - cur) < 0.00015) {
        cur = target
      }

      applyScroll(cur)
      if (cur !== target) {
        raf = requestAnimationFrame(tick)
      } else {
        lastTime = 0
      }
    }

    const onScroll = () => {
      if (auto) return
      const r = root.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const stickyH = stickyRef.current?.offsetHeight || vh
      const travel = Math.max(1, r.height - stickyH)
      target = clamp((stickyTop - r.top) / travel, 0, 1)
      if (!raf) {
        lastTime = 0
        raf = requestAnimationFrame(tick)
      }
    }

    const showAuto = () => {
      const c = autoIndex % n
      const nx = (c + 1) % n
      layers.forEach((l, i) => {
        if (!l) return
        l.style.visibility = i === c || (i === nx && n > 1) ? "visible" : "hidden"
        l.style.zIndex = String(i === c ? 1 : i === nx ? 2 : 0)
        if (!useGpuCardDeck) {
          if (i === c) growMedia(i, 1)
          else if (i === nx) growMedia(i, easeInOutCubic(autoT))
        } else {
          l.style.opacity = i === c ? "1" : i === nx ? String(easeInOutCubic(autoT)) : "0"
        }
      })
      updateVideos()
      updateProgressDots(c)
    }

    const playRef: { current: (() => void) | null } = { current: null }

    const autoStart = () => {
      if (autoTimer || autoRaf || n < 2) return
      if (autoT > 0) {
        playRef.current?.()
        return
      }
      autoTimer = setTimeout(() => {
        autoTimer = 0
        playRef.current?.()
      }, Math.max(interval, 0.5) * 1000)
    }

    const autoFrame = (now: number) => {
      autoRaf = 0
      const t = growDur ? clamp((now - growStart) / growDur, 0, 1) : 1
      autoT = t
      const nx = (autoIndex + 1) % n
      const eased = easeInOutCubic(t)
      if (useGpuCardDeck) {
        const nxLayer = layers[nx]
        if (nxLayer) nxLayer.style.opacity = eased.toFixed(4)
      } else {
        growMedia(nx, eased)
      }
      const prevContent = contents[autoIndex % n]
      const nextContent = contents[nx]
      if (prevContent) prevContent.style.opacity = clamp(1 - eased / 0.35, 0, 1).toFixed(3)
      if (nextContent) nextContent.style.opacity = clamp((eased - 0.25) / 0.5, 0, 1).toFixed(3)
      if (t < 1) {
        autoRaf = requestAnimationFrame(autoFrame)
        return
      }
      autoIndex = nx
      autoT = 0
      showAuto()
      if (visible) autoStart()
    }

    playRef.current = () => {
      growDur = reduce ? 0 : Math.max(growTime, 0.1) * 1000
      growStart = performance.now() - autoT * growDur
      autoRaf = requestAnimationFrame(autoFrame)
    }

    const autoStop = () => {
      if (autoTimer) clearTimeout(autoTimer)
      if (autoRaf) cancelAnimationFrame(autoRaf)
      autoTimer = 0
      autoRaf = 0
    }

    layers.forEach((l, i) => {
      if (!l) return
      l.style.visibility = ""
      l.style.zIndex = String(i + 1)
      if (!useGpuCardDeck) {
        growMedia(i, i === 0 ? 1 : 0)
      } else {
        l.style.opacity = i === 0 ? "1" : "0"
      }
    })
    updateProgressDots(0)
    if (auto) showAuto()
    sizeTitles()

    const ro = new ResizeObserver(sizeTitles)
    ro.observe(box)
    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting
      if (auto) {
        if (visible) autoStart()
        else autoStop()
      }
      updateVideos()
    })
    io.observe(root)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    onScroll()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      mq.removeEventListener?.("change", onMq)
      ro.disconnect()
      io.disconnect()
      if (raf) cancelAnimationFrame(raf)
      autoStop()
      videos.forEach((v) => v && !v.paused && v.pause())
    }
  }, [
    n,
    mediaKey,
    auto,
    useGpuCardDeck,
    startSize,
    cardRadius,
    zoom,
    hold,
    smoothing,
    interval,
    growTime,
    titleSize,
    phoneTitle,
    stickyTop,
  ])

  const resolvedFrameHeight = frameHeight || "100svh"
  const sectionHeight = auto
    ? `${Math.max(height, 20)}vh`
    : `calc(${resolvedFrameHeight} + ${(n - 1) * Math.max(scrollPerSlide, 10)}vh)`

  const effectivePaddingTop = auto ? padding : Math.max(padding, topOffset)

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label="Scroll expand gallery"
      className={className}
      style={{ position: "relative", width: "100%", height: sectionHeight, background }}
    >
      <div
        ref={stickyRef}
        style={{
          position: auto ? "absolute" : "sticky",
          top: auto ? 0 : stickyTop,
          left: 0,
          width: "100%",
          height: auto ? "100%" : resolvedFrameHeight,
          paddingLeft: padding,
          paddingRight: padding,
          paddingBottom: padding,
          paddingTop: effectivePaddingTop,
          boxSizing: "border-box",
        }}
      >
        <div
          ref={boxRef}
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            overflow: "hidden",
            borderRadius: radius,
            background: "#2d0b04",
            isolation: "isolate",
          }}
        >
          {items.map((s, i) => {
            const alt = s.alt || s.title || `Slide ${i + 1}`
            const hasRichPanel = Boolean(
              (s.highlights && s.highlights.length > 0) ||
                (s.stats && s.stats.length > 0),
            )
            return (
              <div
                key={i}
                ref={(el) => {
                  layerRefs.current[i] = el
                }}
                style={{
                  ...fill,
                  overflow: "hidden",
                  zIndex: i + 1,
                  borderRadius: radius,
                  willChange: "transform, opacity",
                  transformOrigin: "50% 50%",
                  clipPath:
                    useGpuCardDeck || i === 0
                      ? undefined
                      : "inset(50% 50% 50% 50%)",
                }}
              >
                <div
                  ref={(el) => {
                    mediaRefs.current[i] = el
                  }}
                  style={{ ...fill, transformOrigin: "50% 50%" }}
                >
                  {s.video ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el
                      }}
                      src={s.video}
                      poster={s.image}
                      muted
                      loop
                      playsInline
                      preload={i < 2 ? "auto" : "metadata"}
                      aria-label={alt}
                      style={mediaStyle}
                    />
                  ) : s.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={s.image}
                      alt={alt}
                      draggable={false}
                      loading={i < 3 ? "eager" : "lazy"}
                      style={mediaStyle}
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      style={{
                        ...fill,
                        background:
                          s.bg ||
                          "linear-gradient(135deg, #ff512f 0%, #dd2476 100%)",
                      }}
                    >
                      <div
                        style={{
                          ...fill,
                          opacity: 0.14,
                          backgroundImage:
                            "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
                          backgroundSize: "56px 56px",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          right: "-10%",
                          bottom: "-18%",
                          width: "480px",
                          height: "480px",
                          borderRadius: "9999px",
                          border: "1px solid rgba(255,255,255,0.16)",
                          boxShadow: "inset 0 0 80px rgba(255,255,255,0.08)",
                        }}
                      />
                    </div>
                  )}
                </div>

                {darken > 0 && (s.image || s.video) && (
                  <div
                    style={{
                      ...fill,
                      background: `linear-gradient(180deg, rgba(8,12,24,${(darken / 100) * 0.78}) 0%, rgba(8,12,24,${Math.min(0.86, (darken / 100) * 1.15)}) 100%)`,
                      pointerEvents: "none",
                    }}
                  />
                )}

                {(s.title || s.badge || s.subtitle || (s.items && s.items.length > 0)) ? (
                  <div
                    ref={(el) => {
                      contentRefs.current[i] = el
                    }}
                    style={{ willChange: "transform, opacity" }}
                    className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 py-6 sm:px-10 sm:py-7 md:px-12 lg:px-14"
                  >
                    {hasRichPanel ? (
                      <>
                        {/* Top Architecture Header Strip */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3.5 text-left">
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-white">
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            {s.badge || `Layer 0${i + 1}`}
                          </div>
                          <div className="hidden md:flex items-center gap-2 text-[11px] font-semibold tracking-wider text-white/80 uppercase">
                            <span>Microsoft Fabric Blueprint</span>
                            <span aria-hidden="true">·</span>
                            <span className="rounded-full border border-white/20 bg-white/15 px-2.5 py-0.5 text-white tabular-nums">
                              Step 0{i + 1} / 0{n}
                            </span>
                          </div>
                        </div>

                        {/* Middle Main 2-Column Showcase */}
                        <div className="my-auto grid w-full items-center gap-6 py-4 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
                          {/* Left Editorial Content */}
                          <div className="text-left">
                            {s.title ? (
                              <h2
                                ref={(el) => {
                                  titleRefs.current[i] = el
                                }}
                                style={{
                                  margin: 0,
                                  textAlign: "left",
                                  whiteSpace: "pre-line",
                                  lineHeight: 1.04,
                                  color: s.titleColor || titleColor,
                                  fontFamily: titleFont,
                                  fontWeight: titleWeight,
                                  letterSpacing,
                                  fontSize: titleSize,
                                  textShadow: "0 8px 28px rgba(0, 0, 0, 0.22)",
                                }}
                              >
                                {s.title}
                              </h2>
                            ) : null}

                            {s.subtitle ? (
                              <p className="mt-3.5 max-w-xl text-sm sm:text-base font-medium leading-relaxed text-white/95">
                                {s.subtitle}
                              </p>
                            ) : null}

                            {s.items && s.items.length > 0 ? (
                              <div className="mt-4 flex flex-wrap gap-2">
                                {s.items.map((pill) => (
                                  <span
                                    key={pill}
                                    className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-xs sm:text-[12.5px] font-semibold text-white"
                                  >
                                    {pill}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </div>

                          {/* Right Architectural Layer Card */}
                          <div className="hidden sm:block rounded-2xl border border-white/25 bg-black/30 p-4 sm:p-5 text-left text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.4)]">
                            <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-2.5">
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-orange-100">
                                {s.panelTitle || "Architecture Highlights"}
                              </span>
                              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold tabular-nums text-white">
                                0{i + 1} / 0{n}
                              </span>
                            </div>

                            {s.highlights && s.highlights.length > 0 ? (
                              <div className="space-y-2.5">
                                {s.highlights.map((hl, idx) => (
                                  <div
                                    key={hl.label}
                                    className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/[0.08] px-3.5 py-2.5"
                                  >
                                    <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-white text-[10.5px] font-extrabold text-[#c22b0c]">
                                      0{idx + 1}
                                    </span>
                                    <div className="min-w-0">
                                      <div className="text-[13.5px] font-bold text-white leading-snug">
                                        {hl.label}
                                      </div>
                                      <div className="mt-0.5 text-[12px] leading-snug text-white/80">
                                        {hl.detail}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : null}

                            {s.stats && s.stats.length > 0 ? (
                              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/15 pt-3">
                                {s.stats.map((st) => (
                                  <div
                                    key={st.label}
                                    className="rounded-xl border border-white/15 bg-black/25 px-3 py-2"
                                  >
                                    <div className="text-sm sm:text-base font-extrabold tracking-tight text-white">
                                      {st.value}
                                    </div>
                                    <div className="text-[11px] font-medium text-orange-100/85">
                                      {st.label}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        </div>

                        {/* Interactive Bottom Layer Progression Rail */}
                        <div className="pointer-events-auto grid grid-cols-2 sm:grid-cols-4 gap-2 border-t border-white/15 pt-3 text-left">
                          {items.map((stepSlide, stepIdx) => {
                            const isCurrent = stepIdx === i
                            const shortLabel = (
                              stepSlide.badge || `0${stepIdx + 1}`
                            ).replace(/^\d+\s*[—-]\s*/, "")
                            return (
                              <button
                                key={stepIdx}
                                type="button"
                                onClick={() => scrollToSlide(stepIdx)}
                                className={`flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold transition-all duration-200 ${
                                  isCurrent
                                    ? "bg-white text-[#b91c1c] shadow-sm"
                                    : stepIdx < i
                                      ? "bg-white/20 text-white hover:bg-white/30"
                                      : "bg-black/25 text-white/75 hover:bg-black/35 hover:text-white"
                                }`}
                              >
                                <span className="font-extrabold tabular-nums">
                                  0{stepIdx + 1}
                                </span>
                                <span className="truncate uppercase tracking-wider">
                                  {shortLabel}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </>
                    ) : (
                      <div className="my-auto flex flex-col items-center justify-center gap-4 text-center">
                        {s.badge ? (
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-orange-200">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5812]" />
                            {s.badge}
                          </span>
                        ) : null}

                        {s.title ? (
                          <h2
                            ref={(el) => {
                              titleRefs.current[i] = el
                            }}
                            style={{
                              margin: 0,
                              textAlign: "center",
                              whiteSpace: "pre-line",
                              lineHeight: 1.02,
                              color: s.titleColor || titleColor,
                              fontFamily: titleFont,
                              fontWeight: titleWeight,
                              letterSpacing,
                              fontSize: titleSize,
                              textShadow: "0 8px 32px rgba(0, 0, 0, 0.38)",
                            }}
                          >
                            {s.title}
                          </h2>
                        ) : null}

                        {s.subtitle ? (
                          <p className="max-w-2xl text-center text-sm sm:text-base md:text-lg font-medium leading-relaxed text-white/90">
                            {s.subtitle}
                          </p>
                        ) : null}

                        {s.items && s.items.length > 0 ? (
                          <div className="mt-1 flex max-w-2xl flex-wrap items-center justify-center gap-2">
                            {s.items.map((pill) => (
                              <span
                                key={pill}
                                className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold text-white"
                              >
                                {pill}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            )
          })}

          {showProgress && n > 1 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-5 bottom-5 left-5 z-30 flex items-center justify-between gap-4"
            >
              <span className="rounded-full border border-white/25 bg-black/35 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-white/90 uppercase">
                {auto ? "Auto Showcase" : "Scroll to Expand Layers"}
              </span>
              <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-2">
                {items.map((_, idx) => (
                  <span
                    key={idx}
                    ref={(el) => {
                      dotRefs.current[idx] = el
                    }}
                    className="block h-2 rounded-full transition-all duration-300"
                    style={{
                      width: idx === 0 ? "28px" : "8px",
                      opacity: idx === 0 ? 1 : 0.45,
                      background: idx === 0 ? "#ffffff" : "rgba(255,255,255,0.6)",
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
