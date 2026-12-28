'use client'

import { useEffect, useState } from 'react'

/** Sleek top reading progress bar tracking scroll depth across long technical blog articles. */
export default function BlogReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId: number | null = null

    const updateProgress = () => {
      rafId = null
      const article = document.getElementById('blog-article-content')
      if (!article) {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        )
        const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
        setProgress(pct)
        return
      }

      const rect = article.getBoundingClientRect()
      const articleTop = rect.top + window.scrollY
      const articleBottom = articleTop + rect.height - window.innerHeight * 0.55
      const span = Math.max(1, articleBottom - articleTop)
      const pct = Math.min(
        100,
        Math.max(0, ((window.scrollY - articleTop + 120) / span) * 100),
      )
      setProgress(pct)
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#ff461e] via-[#ff6b3d] to-[#ff9b75] shadow-[0_0_10px_rgba(255,70,30,0.45)] transition-[width] duration-75 ease-out"
        style={{ width: `${progress.toFixed(2)}%` }}
      />
    </div>
  )
}
