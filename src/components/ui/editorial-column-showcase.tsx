"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { FlowButton } from "@/components/ui/flow-button";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export interface ShowcaseSection {
  id: string;
  indexLabel?: string;
  labelTop: string;
  labelBottom: string;
  description: string;
  expandedCategory?: string;
  expandedTitle?: string;
  expandedParagraphs?: string[];
  bulletTitle?: string;
  bullets?: string[];
  expandedCtaLabel?: string;
  expandedCtaHref?: string;
  backgroundImage?: string;
  thumbnailImage?: string;
  background?: React.ReactNode;
  thumbnailNode?: React.ReactNode;
  icon?: React.ReactNode;
  objectPosition?: string;
}

export interface EditorialColumnShowcaseProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  brandName?: string;
  taglineTop?: string;
  taglineBottom?: string;
  headlineTop?: string;
  headlineBottom?: string;
  ctaLabel?: string;
  scrollHintLabel?: string;
  overviewLabel?: string;
  sections?: ShowcaseSection[];
  stageBackground?: React.ReactNode;
  activeId?: string | null;
  defaultActiveId?: string | null;
  onActiveChange?: (id: string | null) => void;
  showCustomCursor?: boolean;
  showTopChrome?: boolean;
  showIdleDescriptions?: boolean;
  showPreviewBubble?: boolean;
  aspectClassName?: string;
  theme?: "auto" | "light" | "dark";
}

export const DEFAULT_SHOWCASE_SECTIONS: ShowcaseSection[] = [
  {
    id: "approach",
    indexLabel: "01",
    labelTop: "OUR",
    labelBottom: "APPROACH",
    description:
      "Driven by a quiet dedication to refining how people experience seating, our studio approach balances sculptural geometry, tactile materiality, and ergonomic poise.",
    backgroundImage:
      "https://cdn.21st.dev/assets/mirror/59/5992522a468bf3b82319f7fb4d691568a55f6febeb3730c158597f18c6d03587.jpg",
    thumbnailImage:
      "https://cdn.21st.dev/assets/mirror/83/836372d0883f6df4c0b8fedba7f959167c22fe08be74fa731d8e62d493765dba.jpg",
    objectPosition: "center center",
  },
  {
    id: "technology",
    indexLabel: "02",
    labelTop: "OUR",
    labelBottom: "TECHNOLOGY",
    description:
      "Guided by the belief that precision engineering elevates everyday comfort, we continually develop bentwood and composite joinery for timeless silhouettes.",
    backgroundImage:
      "https://cdn.21st.dev/assets/mirror/8c/8c3ccac0a744435c2c81d98309f25e7309c19f1ea03604b4aefc13255e587643.jpg",
    thumbnailImage:
      "https://cdn.21st.dev/assets/mirror/16/161e348dcc16aa9080720ac4f7cc72484e89c6dc3d4143320418b6d3d984583a.jpg",
    objectPosition: "center 55%",
  },
  {
    id: "story",
    indexLabel: "03",
    labelTop: "OUR",
    labelBottom: "STORY",
    description:
      "Founded by a collective of industrial designers, craftspeople, and architects united by a single ambition: turning functional seating into calm sculptural objects.",
    backgroundImage:
      "https://cdn.21st.dev/assets/mirror/f9/f9a12b11c425a05d1f47747926aa033d1e699f1015237bd431dd1f5d267e6878.jpg",
    thumbnailImage:
      "https://cdn.21st.dev/assets/mirror/9d/9d6371ed350c58e807169055f8b42cf666d299768ed8c8ad8594605d63b33222.jpg",
    objectPosition: "center center",
  },
  {
    id: "design-team",
    indexLabel: "04",
    labelTop: "OUR",
    labelBottom: "DESIGN TEAM",
    description:
      "Brought together by a shared respect for proportion and craft, our studio team shapes every detail from initial hand sketches to finished gallery pieces.",
    backgroundImage:
      "https://cdn.21st.dev/assets/mirror/16/1621d1ce310feffcec118a94e4047029aed3d9769d49d6910da372e8ccc210b1.jpg",
    thumbnailImage:
      "https://cdn.21st.dev/assets/mirror/46/46da3fc2173e200731c80449102f57e81bf2c59adc7317042cdf50f2eb0f5666.jpg",
    objectPosition: "center 45%",
  },
];

function FormeraLogoMark({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.5 1.5C11.15 1.5 13.4 3.05 14 5.25C14.6 3.05 16.85 1.5 19.5 1.5C23.09 1.5 26 4.41 26 8C26 11.15 23.75 13.78 20.76 14.37C20.92 14.88 21 15.43 21 16C21 19.59 17.87 22.5 14 22.5C10.13 22.5 7 19.59 7 16C7 15.43 7.08 14.88 7.24 14.37C4.25 13.78 2 11.15 2 8C2 4.41 4.91 1.5 8.5 1.5ZM14 14.4C15.93 14.4 17.5 12.83 17.5 10.9C17.5 8.97 15.93 7.4 14 7.4C12.07 7.4 10.5 8.97 10.5 10.9C10.5 12.83 12.07 14.4 14 14.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function DiagonalArrowIcon({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M3.5 3.5L12.5 12.5M12.5 12.5V5.2M12.5 12.5H5.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function AsteriskCursorSvg({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g fill="currentColor">
        <rect x="12.1" y="2.5" width="3.8" height="23" rx="0.4" />
        <rect
          x="12.1"
          y="2.5"
          width="3.8"
          height="23"
          rx="0.4"
          transform="rotate(60 14 14)"
        />
        <rect
          x="12.1"
          y="2.5"
          width="3.8"
          height="23"
          rx="0.4"
          transform="rotate(120 14 14)"
        />
      </g>
    </svg>
  );
}

export const EditorialColumnShowcase = React.forwardRef<
  HTMLElement,
  EditorialColumnShowcaseProps
>(function EditorialColumnShowcase(
  {
    brandName = "Formera",
    taglineTop = "Where Form",
    taglineBottom = "Meets Quiet Craft",
    headlineTop = "SCULPTING COMFORT",
    headlineBottom = "WITH EVERY CURVE",
    ctaLabel = "EXPLORE COLLECTION",
    scrollHintLabel = "Scroll down to explore",
    overviewLabel = "All Highlights",
    sections = DEFAULT_SHOWCASE_SECTIONS,
    stageBackground,
    activeId: controlledActiveId,
    defaultActiveId = null,
    onActiveChange,
    showCustomCursor = true,
    showTopChrome = true,
    showIdleDescriptions = false,
    showPreviewBubble = true,
    aspectClassName = "aspect-[648/407]",
    theme = "auto",
    className,
    ...rest
  },
  forwardedRef
) {
  const prefersReducedMotion = useReducedMotion();
  const rawId = React.useId();
  const scopeId = React.useMemo(() => rawId.replace(/:/g, ""), [rawId]);

  const [mounted, setMounted] = React.useState(false);
  const [uncontrolledActiveId, setUncontrolledActiveId] = React.useState<string | null>(
    defaultActiveId
  );
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [leavingId, setLeavingId] = React.useState<string | null>(null);
  const [cursorPos, setCursorPos] = React.useState({ x: -100, y: -100, visible: false });
  const [cursorPressed, setCursorPressed] = React.useState(false);

  const stageRef = React.useRef<HTMLElement | null>(null);
  const leaveTimerRef = React.useRef<number | null>(null);

  const setMergedRef = React.useCallback(
    (node: HTMLElement | null) => {
      stageRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [forwardedRef]
  );

  const activeId =
    controlledActiveId !== undefined ? controlledActiveId : uncontrolledActiveId;

  const updateActiveId = React.useCallback(
    (nextId: string | null) => {
      if (controlledActiveId === undefined) {
        setUncontrolledActiveId(nextId);
      }
      onActiveChange?.(nextId);
    },
    [controlledActiveId, onActiveChange]
  );

  React.useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  React.useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const safeSections = sections.length > 0 ? sections : DEFAULT_SHOWCASE_SECTIONS;
  const colCount = safeSections.length;
  const activeIndex = safeSections.findIndex((s) => s.id === activeId);
  const activeSection = activeIndex >= 0 ? safeSections[activeIndex] : null;
  const isExpanded = activeSection !== null;

  const getNextSectionId = React.useCallback(
    (currentIdx: number) => safeSections[(currentIdx + 1) % colCount].id,
    [safeSections, colCount]
  );

  const handleColumnEnter = React.useCallback(
    (id: string) => {
      if (isExpanded) return;
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
      if (hoveredId && hoveredId !== id) {
        setLeavingId(hoveredId);
        leaveTimerRef.current = window.setTimeout(() => {
          setLeavingId(null);
        }, 620);
      }
      setHoveredId(id);
    },
    [isExpanded, hoveredId]
  );

  const handleGridLeave = React.useCallback(() => {
    if (isExpanded) return;
    if (hoveredId) {
      setLeavingId(hoveredId);
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
      leaveTimerRef.current = window.setTimeout(() => {
        setLeavingId(null);
      }, 620);
    }
    setHoveredId(null);
  }, [isExpanded, hoveredId]);

  const handleSelectSection = React.useCallback(
    (id: string) => {
      updateActiveId(id);
      setHoveredId(id);
      setLeavingId(null);
    },
    [updateActiveId]
  );

  const handleCollapse = React.useCallback(() => {
    updateActiveId(null);
  }, [updateActiveId]);

  const handleExploreClick = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!activeSection) {
        handleSelectSection(safeSections[0].id);
      } else {
        handleSelectSection(getNextSectionId(activeIndex));
      }
    },
    [activeSection, activeIndex, safeSections, handleSelectSection, getNextSectionId]
  );

  const handleNextStory = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (activeIndex >= 0) {
        handleSelectSection(getNextSectionId(activeIndex));
      }
    },
    [activeIndex, handleSelectSection, getNextSectionId]
  );

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isExpanded) return;
      if (e.key === "Escape") {
        updateActiveId(null);
      } else if (e.key === "ArrowRight") {
        handleSelectSection(getNextSectionId(activeIndex));
      } else if (e.key === "ArrowLeft") {
        const prevIdx = (activeIndex + colCount - 1) % colCount;
        handleSelectSection(safeSections[prevIdx].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    isExpanded,
    activeIndex,
    colCount,
    safeSections,
    updateActiveId,
    handleSelectSection,
    getNextSectionId,
  ]);

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!showCustomCursor || e.pointerType !== "mouse" || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      setCursorPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        visible: true,
      });
    },
    [showCustomCursor]
  );

  const handlePointerLeave = React.useCallback(() => {
    setCursorPos((prev) => ({ ...prev, visible: false }));
    setCursorPressed(false);
    handleGridLeave();
  }, [handleGridLeave]);

  const getClipPath = (idx: number, id: string): string => {
    const colWidth = 100 / colCount;
    const leftPct = idx * colWidth;
    const rightPct = (colCount - 1 - idx) * colWidth;

    if (activeId === id) {
      return "inset(0% 0% 0% 0%)";
    }
    if (activeId && activeId !== id) {
      return `inset(100% ${rightPct}% 0% ${leftPct}%)`;
    }
    if (hoveredId === id) {
      return `inset(0% ${rightPct}% 0% ${leftPct}%)`;
    }
    if (leavingId === id) {
      return `inset(0% ${rightPct}% 100% ${leftPct}%)`;
    }
    return `inset(100% ${rightPct}% 0% ${leftPct}%)`;
  };

  const hasStageBg = Boolean(stageBackground);

  const themeSurfaceClasses =
    theme === "dark"
      ? "bg-zinc-950 text-zinc-50"
      : theme === "light"
      ? "bg-white text-zinc-950"
      : "bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50";

  const dividerClasses = hasStageBg
    ? "bg-white/20"
    : theme === "dark"
    ? "bg-zinc-800"
    : theme === "light"
    ? "bg-zinc-200"
    : "bg-zinc-200 dark:bg-zinc-800";

  const pillIdleClasses =
    theme === "dark"
      ? "border-zinc-300 text-zinc-50 hover:bg-zinc-50 hover:border-zinc-50 hover:text-zinc-950"
      : theme === "light"
      ? "border-zinc-800 text-zinc-950 hover:bg-zinc-950 hover:border-zinc-950 hover:text-white"
      : "border-zinc-800 text-zinc-950 hover:bg-zinc-950 hover:border-zinc-950 hover:text-white dark:border-zinc-300 dark:text-zinc-50 dark:hover:bg-zinc-50 dark:hover:border-zinc-50 dark:hover:text-zinc-950";

  const titleIdleClasses = hasStageBg
    ? "text-white"
    : theme === "dark"
    ? "text-zinc-100"
    : theme === "light"
    ? "text-zinc-950"
    : "text-zinc-950 dark:text-zinc-100";

  const cursorColorClasses = hasStageBg
    ? "text-white"
    : theme === "dark"
    ? "text-zinc-100"
    : theme === "light"
    ? "text-zinc-950"
    : "text-zinc-950 dark:text-zinc-100";

  const dur = prefersReducedMotion ? "0.01ms" : undefined;

  return (
    <section
      ref={setMergedRef}
      data-scope={scopeId}
      className={cn(
        "relative w-full overflow-hidden select-none",
        aspectClassName,
        themeSurfaceClasses,
        showCustomCursor && "md:cursor-none",
        className
      )}
      style={{ containerType: "inline-size" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={() => setCursorPressed(true)}
      onPointerUp={() => setCursorPressed(false)}
      aria-label={`${brandName} interactive architectural showcase`}
      {...rest}
    >
      {/* Shared Continuous Gradient / Shader Stage Backdrop (e.g. WavyBrandBackground) */}
      {stageBackground && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {stageBackground}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/35" />
        </div>
      )}

      {/* Full-bleed Clipped Curtain Reveal Layers */}
      {safeSections.map((section, idx) => {
        const isActive = activeId === section.id;
        const isHovered = !isExpanded && hoveredId === section.id;
        return (
          <div
            key={section.id}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path]",
              isActive ? "z-[3]" : isHovered ? "z-[2]" : "z-[1]"
            )}
            style={{
              clipPath: getClipPath(idx, section.id),
              transition: `clip-path ${dur ?? "720ms"} cubic-bezier(0.76, 0, 0.24, 1)`,
            }}
          >
            {section.background ? (
              section.background
            ) : section.backgroundImage ? (
              <img
                src={section.backgroundImage}
                alt=""
                className="block h-full w-full object-cover"
                style={{
                  objectPosition: section.objectPosition ?? "center center",
                  transform: isActive ? "scale(1)" : "scale(1.03)",
                  transition: `transform ${dur ?? "900ms"} cubic-bezier(0.22, 1, 0.36, 1)`,
                }}
              />
            ) : (
              <div
                className={cn(
                  "h-full w-full transition-colors duration-500",
                  isActive
                    ? "bg-gradient-to-br from-black/70 via-[#FF5812]/25 to-black/80 backdrop-blur-[2px]"
                    : "bg-gradient-to-b from-[#FF6B2C]/20 via-black/15 to-black/55"
                )}
              />
            )}
          </div>
        );
      })}

      {/* Editorial Legibility Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,16,14,0.28) 0%, rgba(16,16,14,0.12) 45%, rgba(16,16,14,0.68) 100%)",
          opacity: isExpanded ? 1 : 0,
          transition: `opacity ${dur ?? "550ms"} ease`,
        }}
      />

      {/* Vertical Grid Dividers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          opacity: isExpanded ? 0 : 1,
          transition: `opacity ${dur ?? "420ms"} ease`,
        }}
      >
        {safeSections.slice(1).map((section, i) => (
          <div
            key={section.id}
            className={cn("absolute top-0 bottom-0 w-px", dividerClasses)}
            style={{ left: `${((i + 1) * 100) / colCount}%` }}
          />
        ))}
      </div>

      {/* 4 Interactive Column Hit Areas */}
      {!isExpanded && (
        <div
          className="absolute inset-0 z-[10] grid"
          style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
          role="list"
        >
          {safeSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onMouseEnter={() => handleColumnEnter(section.id)}
              onFocus={() => handleColumnEnter(section.id)}
              onClick={() => handleSelectSection(section.id)}
              aria-label={`${section.labelTop} ${section.labelBottom}`}
              className={cn(
                "relative h-full w-full border-0 bg-transparent text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80",
                showCustomCursor ? "cursor-inherit" : "cursor-pointer"
              )}
            />
          ))}
        </div>
      )}

      {/* Expanded Backdrop Click-to-Collapse */}
      {isExpanded && (
        <button
          type="button"
          onClick={handleCollapse}
          aria-label="Return to column overview"
          className={cn(
            "absolute inset-0 z-[18] border-0 bg-transparent p-0",
            showCustomCursor ? "cursor-inherit" : "cursor-pointer"
          )}
        />
      )}

      {/* Optional Top Chrome Overlay (only when showTopChrome = true) */}
      {showTopChrome && (
        <header
          className={cn(
            "pointer-events-none absolute inset-0 z-[20] transition-colors duration-500",
            isExpanded && "text-white"
          )}
        >
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={handleCollapse}
            aria-label={`${brandName} overview`}
            className="pointer-events-auto absolute inline-flex cursor-inherit items-center border-0 bg-transparent p-0 text-current"
            style={{
              left: "2.78%",
              top: "4.18%",
              gap: "0.72cqw",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(6px)",
              transition: `opacity ${dur ?? "600ms"} ease 80ms, transform ${
                dur ?? "600ms"
              } cubic-bezier(0.22, 1, 0.36, 1) 80ms`,
            }}
          >
            <FormeraLogoMark
              className="shrink-0"
              style={{ width: "2.15cqw", height: "1.85cqw" }}
            />
            <span
              style={{
                fontSize: "1.46cqw",
                fontWeight: 400,
                letterSpacing: "-0.005em",
                lineHeight: 1,
              }}
            >
              {brandName}
            </span>
          </button>

          {/* Tagline */}
          <p
            className="absolute m-0"
            style={{
              left: "27.01%",
              top: "4.18%",
              fontSize: "1.32cqw",
              fontWeight: 400,
              lineHeight: 1.28,
              letterSpacing: "-0.005em",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(6px)",
              transition: `opacity ${dur ?? "600ms"} ease 140ms, transform ${
                dur ?? "600ms"
              } cubic-bezier(0.22, 1, 0.36, 1) 140ms`,
            }}
          >
            {taglineTop}
            <br />
            {taglineBottom}
          </p>

          {/* Hero Headline */}
          <div className="absolute" style={{ left: "52.78%", top: "5.41%", width: "44%" }}>
            <h2
              className="m-0 uppercase"
              style={{
                fontSize: "3.92cqw",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "0.015em",
              }}
            >
              <span className="block overflow-hidden">
                <span
                  className="block"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateY(0)" : "translateY(24%)",
                    transition: `opacity ${dur ?? "700ms"} ease 120ms, transform ${
                      dur ?? "750ms"
                    } cubic-bezier(0.22, 1, 0.36, 1) 120ms`,
                  }}
                >
                  {headlineTop}
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="block"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateY(0)" : "translateY(24%)",
                    transition: `opacity ${dur ?? "700ms"} ease 240ms, transform ${
                      dur ?? "750ms"
                    } cubic-bezier(0.22, 1, 0.36, 1) 240ms`,
                  }}
                >
                  {headlineBottom}
                </span>
              </span>
            </h2>
          </div>

          {/* Pill CTA Button */}
          <button
            type="button"
            onClick={handleExploreClick}
            className={cn(
              "pointer-events-auto absolute inline-flex cursor-inherit items-center justify-center whitespace-nowrap rounded-full border uppercase transition-colors duration-300",
              isExpanded
                ? "border-white bg-white text-zinc-950 hover:border-zinc-200 hover:bg-zinc-200"
                : cn("bg-transparent", pillIdleClasses)
            )}
            style={{
              left: "52.62%",
              top: "23.59%",
              height: "2.95cqw",
              minWidth: "14.55cqw",
              padding: "0 1.45cqw",
              fontSize: "0.98cqw",
              fontWeight: 400,
              letterSpacing: "0.035em",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "scaleX(1)" : "scaleX(0.45)",
              transformOrigin: "left center",
              transition: `background-color 350ms ease, border-color 350ms ease, color 350ms ease, opacity ${
                dur ?? "550ms"
              } ease 320ms, transform ${dur ?? "650ms"} cubic-bezier(0.22, 1, 0.36, 1) 320ms`,
            }}
          >
            {ctaLabel}
          </button>
        </header>
      )}

      {/* Expanded Minimal Top Controls (when showTopChrome = false) */}
      {!showTopChrome && isExpanded && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[25] flex items-center justify-between px-[2.78%] pt-[3.2%]">
          <button
            type="button"
            onClick={handleCollapse}
            className={cn(
              "pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-[#FF6B2C] hover:bg-black/65",
              showCustomCursor ? "cursor-inherit" : "cursor-pointer"
            )}
          >
            <span>←</span>
            <span>{overviewLabel}</span>
          </button>
          <span className="rounded-full border border-white/15 bg-black/45 px-3.5 py-1 text-xs font-bold text-white/85 backdrop-blur-md">
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span className="text-white/40">/</span>{" "}
            {String(colCount).padStart(2, "0")}
          </span>
        </div>
      )}

      {/* Idle 4-Column Cards Content */}
      <div className="pointer-events-none absolute inset-0 z-[15]" aria-hidden={isExpanded}>
        {safeSections.map((section, idx) => {
          const isColHovered = hoveredId === section.id;
          return (
            <div
              key={section.id}
              className={cn(
                "absolute flex flex-col justify-between p-[2.4cqw]",
                titleIdleClasses
              )}
              style={{
                left: `${(idx * 100) / colCount}%`,
                top: 0,
                width: `${100 / colCount}%`,
                height: "100%",
                opacity: mounted && !isExpanded ? 1 : 0,
                transform: mounted && !isExpanded ? "translateY(0)" : "translateY(14px)",
                transition: `opacity ${dur ?? "500ms"} ease ${
                  isExpanded ? 0 : 120 + idx * 60
                }ms, transform ${dur ?? "620ms"} cubic-bezier(0.22, 1, 0.36, 1) ${
                  isExpanded ? 0 : 120 + idx * 60
                }ms`,
              }}
            >
              {/* Top Row: Index Badge + Icon */}
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold backdrop-blur-md transition-colors duration-300",
                    isColHovered
                      ? "border-[#FF6B2C] bg-[#FF6B2C] text-white"
                      : "border-white/25 bg-black/45 text-white/90"
                  )}
                >
                  {section.indexLabel ?? String(idx + 1).padStart(2, "0")}
                </span>
                {section.icon && (
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300",
                      isColHovered
                        ? "border-[#FF6B2C]/70 bg-[#FF6B2C]/25 text-white scale-105"
                        : "border-white/20 bg-black/40 text-[#FF6B2C]"
                    )}
                  >
                    {section.icon}
                  </div>
                )}
              </div>

              {/* Bottom Title (+ optional Description) */}
              <div className="mt-auto">
                <div
                  className="uppercase tracking-tight"
                  style={{
                    fontSize: showTopChrome ? "2.68cqw" : "1.85cqw",
                    fontWeight: 700,
                    lineHeight: 1.15,
                  }}
                >
                  <div className="text-white/75 text-[0.72em] font-semibold tracking-wider mb-0.5">
                    {section.labelTop}
                  </div>
                  <div className="text-white">{section.labelBottom}</div>
                </div>

                {showIdleDescriptions && (
                  <p
                    className={cn(
                      "mt-3 text-white/85 leading-relaxed transition-opacity duration-300",
                      isColHovered ? "opacity-100" : "opacity-85"
                    )}
                    style={{ fontSize: "clamp(12px, 0.98cqw, 15px)" }}
                  >
                    {section.description}
                  </p>
                )}

                <div
                  className={cn(
                    "mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white/90 transition-all duration-300",
                    isColHovered ? "translate-x-1 opacity-100 text-white" : "opacity-80"
                  )}
                >
                  <span>Expand view</span>
                  <DiagonalArrowIcon className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Rich Story View OR Standard Minimal Expanded View */}
      {activeSection && (activeSection.expandedTitle || activeSection.bullets) ? (
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-0 z-[22] flex flex-col justify-end px-[2.78%] pb-[3.2%] pt-16"
          style={{
            opacity: isExpanded ? 1 : 0,
            transform: isExpanded ? "translateY(0)" : "translateY(16px)",
            transition: `opacity ${dur ?? "550ms"} ease 140ms, transform ${
              dur ?? "650ms"
            } cubic-bezier(0.22, 1, 0.36, 1) 140ms`,
          }}
        >
          <div className="grid grid-cols-12 gap-6 lg:gap-10 items-end w-full">
            {/* Left: Category, Heading, Two Paragraphs & CTA */}
            <div
              className={cn(
                "flex flex-col items-start",
                activeSection.bullets && activeSection.bullets.length > 0
                  ? "col-span-7"
                  : "col-span-8"
              )}
            >
              {activeSection.expandedCategory && (
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-md mb-4">
                  <span className="h-2 w-2 rounded-full bg-[#FF6B2C] animate-pulse" />
                  <span>{activeSection.expandedCategory}</span>
                </div>
              )}

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight mb-3 drop-shadow-sm">
                {activeSection.expandedTitle ??
                  `${activeSection.labelTop} ${activeSection.labelBottom}`}
              </h3>

              <div className="space-y-3 text-sm lg:text-[15px] leading-relaxed text-white/90 max-w-2xl">
                {activeSection.expandedParagraphs &&
                activeSection.expandedParagraphs.length > 0 ? (
                  activeSection.expandedParagraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))
                ) : (
                  <p>{activeSection.description}</p>
                )}
              </div>

              {activeSection.expandedCtaLabel && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    "mt-6",
                    isExpanded ? "pointer-events-auto" : "pointer-events-none"
                  )}
                >
                  <FlowButton
                    href={activeSection.expandedCtaHref ?? "/contact"}
                    text={activeSection.expandedCtaLabel}
                    variant="orange-filled"
                  />
                </div>
              )}
            </div>

            {/* Right: Core Expertise Frosted Box & Next Capability */}
            <div
              className={cn(
                "flex flex-col items-end justify-end gap-5",
                activeSection.bullets && activeSection.bullets.length > 0
                  ? "col-span-5"
                  : "col-span-4"
              )}
            >
              {activeSection.bullets && activeSection.bullets.length > 0 && (
                <div
                  className={cn(
                    "w-full rounded-2xl border border-white/15 bg-black/50 backdrop-blur-md p-5 lg:p-6 shadow-2xl",
                    isExpanded ? "pointer-events-auto" : "pointer-events-none"
                  )}
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B2C]">
                      {activeSection.bulletTitle ?? "Core Expertise"}
                    </span>
                    <div className="h-px flex-1 bg-white/15" />
                  </div>
                  <ul className="divide-y divide-white/10">
                    {activeSection.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="h-2 w-2 rounded-full bg-[#FF6B2C] shadow-[0_0_8px_rgba(255,107,44,0.85)] shrink-0" />
                          <span className="text-sm lg:text-[15px] font-medium text-white/95">
                            {bullet}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-bold text-white/40 shrink-0">
                          {String(bIdx + 1).padStart(2, "0")}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={handleNextStory}
                tabIndex={isExpanded ? 0 : -1}
                className={cn(
                  "group inline-flex items-center gap-2 border-0 bg-transparent p-0 text-sm font-medium text-white/95 hover:text-[#FF6B2C] transition-colors",
                  isExpanded ? "pointer-events-auto" : "pointer-events-none",
                  showCustomCursor ? "cursor-inherit" : "cursor-pointer"
                )}
              >
                <span>{scrollHintLabel}</span>
                <DiagonalArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Expanded Active Title (Bottom-Left) */}
          <div
            aria-live="polite"
            className="pointer-events-none absolute z-[22] max-w-[44%] uppercase text-white"
            style={{
              left: "2.78%",
              bottom: "7.5%",
              fontSize: showTopChrome ? "3.02cqw" : "2.65cqw",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.01em",
              opacity: isExpanded ? 1 : 0,
              transform: isExpanded ? "translateY(0)" : "translateY(16px)",
              transition: `opacity ${dur ?? "550ms"} ease 160ms, transform ${
                dur ?? "650ms"
              } cubic-bezier(0.22, 1, 0.36, 1) 160ms`,
            }}
          >
            {activeSection && (
              <>
                <div className="text-[0.55em] font-semibold tracking-wider text-[#FF6B2C] mb-1">
                  {activeSection.labelTop}
                </div>
                <div>{activeSection.labelBottom}</div>
              </>
            )}
          </div>

          {/* Expanded Narrative Description (Center-Bottom) */}
          <p
            className="pointer-events-none absolute z-[22] m-0 text-white/95"
            style={{
              left: "49%",
              bottom: "8.5%",
              width: "28%",
              fontSize: "clamp(14px, 1.2cqw, 18px)",
              fontWeight: 400,
              lineHeight: 1.5,
              opacity: isExpanded ? 1 : 0,
              transform: isExpanded ? "translateY(0)" : "translateY(14px)",
              transition: `opacity ${dur ?? "550ms"} ease 220ms, transform ${
                dur ?? "650ms"
              } cubic-bezier(0.22, 1, 0.36, 1) 220ms`,
            }}
          >
            {activeSection ? activeSection.description : ""}
          </p>

          {/* Optional Circular Preview Bubble */}
          {showPreviewBubble && (
            <button
              type="button"
              onClick={handleNextStory}
              tabIndex={isExpanded ? 0 : -1}
              aria-label={
                activeSection
                  ? `Next capability: ${safeSections[(activeIndex + 1) % colCount].labelTop} ${
                      safeSections[(activeIndex + 1) % colCount].labelBottom
                    }`
                  : "Next capability"
              }
              className={cn(
                "group absolute z-[25] rounded-full border-0 bg-transparent p-0",
                showCustomCursor ? "cursor-inherit" : "cursor-pointer",
                isExpanded ? "pointer-events-auto" : "pointer-events-none"
              )}
              style={{
                left: "70%",
                top: "26%",
                width: "15.5cqw",
                height: "15.5cqw",
                opacity: isExpanded ? 1 : 0,
                transform: isExpanded ? "scale(1)" : "scale(0.76)",
                transition: `opacity ${dur ?? "520ms"} ease 180ms, transform ${
                  dur ?? "680ms"
                } cubic-bezier(0.22, 1, 0.36, 1) 180ms`,
              }}
            >
              <div className="h-full w-full overflow-hidden rounded-full border border-white/25 bg-black/50 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex items-center justify-center">
                {activeSection?.thumbnailNode ? (
                  activeSection.thumbnailNode
                ) : activeSection?.thumbnailImage ? (
                  <img
                    src={activeSection.thumbnailImage}
                    alt={`${activeSection.labelTop} ${activeSection.labelBottom} preview`}
                    className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : activeSection?.icon ? (
                  <div className="flex flex-col items-center justify-center gap-2 text-white transition-transform duration-500 group-hover:scale-110">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF6B2C]/20 border border-[#FF6B2C]/50 text-[#FF6B2C]">
                      {activeSection.icon}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-white/80">
                      {activeSection.indexLabel}
                    </span>
                  </div>
                ) : null}
              </div>
              <span
                aria-hidden="true"
                className="absolute right-[2%] bottom-[2%] flex items-center justify-center rounded-full bg-white text-zinc-950 shadow-md transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:scale-105"
                style={{ width: "3.8cqw", height: "3.8cqw" }}
              >
                <DiagonalArrowIcon style={{ width: "1.4cqw", height: "1.4cqw" }} />
              </span>
            </button>
          )}

          {/* Expanded Next Button (Bottom-Right) */}
          <button
            type="button"
            onClick={handleNextStory}
            tabIndex={isExpanded ? 0 : -1}
            className={cn(
              "group absolute z-[25] inline-flex items-center border-0 bg-transparent p-0 text-white/95 hover:text-[#FF6B2C] transition-colors",
              showCustomCursor ? "cursor-inherit" : "cursor-pointer",
              isExpanded ? "pointer-events-auto" : "pointer-events-none"
            )}
            style={{
              right: "2.78%",
              bottom: "8.5%",
              gap: "0.45cqw",
              fontSize: "clamp(13px, 1.1cqw, 16px)",
              fontWeight: 500,
              opacity: isExpanded ? 1 : 0,
              transform: isExpanded ? "translateY(0)" : "translateY(10px)",
              transition: `opacity ${dur ?? "500ms"} ease 260ms, transform ${
                dur ?? "600ms"
              } cubic-bezier(0.22, 1, 0.36, 1) 260ms`,
            }}
          >
            <span>{scrollHintLabel}</span>
            <DiagonalArrowIcon
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              style={{ width: "1cqw", height: "1cqw" }}
            />
          </button>
        </>
      )}

      {/* Custom Geometric Asterisk Cursor */}
      {showCustomCursor && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-0 left-0 z-[50] hidden will-change-transform md:block",
            isExpanded ? "text-white" : cursorColorClasses
          )}
          style={{
            width: "2.6cqw",
            height: "2.6cqw",
            opacity: cursorPos.visible ? 1 : 0,
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`,
            transition: "opacity 180ms ease",
          }}
        >
          <div
            className="h-full w-full"
            style={{
              transform: cursorPressed
                ? "scale(0.84) rotate(60deg)"
                : hoveredId || isExpanded
                ? "scale(1.04) rotate(30deg)"
                : "scale(1) rotate(0deg)",
              transition: `transform ${dur ?? "280ms"} cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
          >
            <AsteriskCursorSvg className="h-full w-full" />
          </div>
        </div>
      )}
    </section>
  );
});

export const component = EditorialColumnShowcase;
export const Component = EditorialColumnShowcase;
export default EditorialColumnShowcase;
