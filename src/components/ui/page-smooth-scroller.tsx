"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface PageSmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: Parameters<Lenis["scrollTo"]>[1]
  ) => void;
}

const PageSmoothScrollContext = createContext<PageSmoothScrollContextValue>({
  scrollTo: () => {},
});

/**
 * Access imperative smooth scrolling from child components (falls back to native scroll).
 */
export function usePageSmoothScroll() {
  return useContext(PageSmoothScrollContext);
}

interface PageSmoothScrollerProps {
  children: ReactNode;
}

/**
 * Whole-page physics-damped Lenis smooth scroller (`lerp` + native `autoRaf`).
 * Uses continuous exponential damping instead of duration-based curves so rapid wheel
 * or trackpad bursts never plateau or stall mid-page, and syncs ScrollTrigger updates.
 */
export default function PageSmoothScroller({ children }: PageSmoothScrollerProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    try {
      gsap.registerPlugin(ScrollTrigger);
    } catch {
      // Safe fallback if already registered
    }

    let lenis: Lenis;
    try {
      lenis = new Lenis({
        lerp: 0.1,
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        autoRaf: true,
        anchors: { offset: -96 },
      });
    } catch {
      return;
    }

    lenisRef.current = lenis;
    document.documentElement.classList.add("lenis", "lenis-smooth");

    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    const refreshBounds = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    const t1 = window.setTimeout(refreshBounds, 250);
    const t2 = window.setTimeout(refreshBounds, 900);
    window.addEventListener("load", refreshBounds);
    document.fonts?.ready.then(refreshBounds).catch(() => {});

    const onReducedMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.off("scroll", onScroll);
        lenis.destroy();
        document.documentElement.classList.remove("lenis", "lenis-smooth", "lenis-scrolling");
        lenisRef.current = null;
      }
    };
    mediaQuery.addEventListener("change", onReducedMotionChange);

    return () => {
      mediaQuery.removeEventListener("change", onReducedMotionChange);
      window.removeEventListener("load", refreshBounds);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      document.documentElement.classList.remove("lenis", "lenis-smooth", "lenis-scrolling");
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: Parameters<Lenis["scrollTo"]>[1]
    ) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -96, ...options });
        return;
      }
      if (typeof window === "undefined") return;
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  return (
    <PageSmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </PageSmoothScrollContext.Provider>
  );
}
