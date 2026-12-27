"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FlowButton } from "@/components/ui/flow-button";
import { Search, Code2, Network, ShieldCheck, Rocket } from "lucide-react";

/* =========================================================
 * 1. FAN CARD STACK COMPONENT
 * ========================================================= */
function cn(...classes: Array<string | undefined | null | false>) {
  return classes.filter(Boolean).join(" ");
}

type FanCardStackItem = {
  id: string | number;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  imageSrc?: string;
  [key: string]: any;
};

type FanCardStackProps<T extends FanCardStackItem> = {
  items: T[];
  initialIndex?: number;
  maxVisible?: number;
  cardWidth?: number;
  cardHeight?: number;
  overlap?: number;
  spreadDeg?: number;
  perspectivePx?: number;
  depthPx?: number;
  tiltXDeg?: number;
  activeLiftPx?: number;
  activeScale?: number;
  inactiveScale?: number;
  springStiffness?: number;
  springDamping?: number;
  loop?: boolean;
  autoAdvance?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;
  showDots?: boolean;
  className?: string;
  onChangeIndex?: (index: number, item: T) => void;
  renderCard?: (item: T, state: { active: boolean }) => React.ReactNode;
};

function wrapIndex(n: number, len: number) {
  if (len <= 0) return 0;
  return ((n % len) + len) % len;
}

function signedOffset(i: number, active: number, len: number, loop: boolean) {
  const raw = i - active;
  if (!loop || len <= 1) return raw;
  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

function FanCardStack<T extends FanCardStackItem>({
  items,
  initialIndex = 0,
  maxVisible = 7,
  cardWidth = 520,
  cardHeight = 320,
  overlap = 0.48,
  spreadDeg = 48,
  perspectivePx = 1100,
  depthPx = 140,
  tiltXDeg = 12,
  activeLiftPx = 22,
  activeScale = 1.03,
  inactiveScale = 0.94,
  springStiffness = 280,
  springDamping = 28,
  loop = true,
  autoAdvance = false,
  intervalMs = 2800,
  pauseOnHover = true,
  showDots = true,
  className,
  onChangeIndex,
  renderCard,
}: FanCardStackProps<T>) {
  const reduceMotion = useReducedMotion();
  const len = items.length;

  const [active, setActive] = React.useState(() => wrapIndex(initialIndex, len));
  const [hovering, setHovering] = React.useState(false);
  const stackContainerRef = React.useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = React.useState<number>(cardWidth);

  React.useEffect(() => {
    const el = stackContainerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const updateWidth = () => {
      if (el.clientWidth > 0) setContainerWidth(el.clientWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    setActive((a) => wrapIndex(a, len));
  }, [len]);

  React.useEffect(() => {
    if (!len) return;
    onChangeIndex?.(active, items[active]!);
  }, [active]);

  const isCompact = containerWidth < 640;
  const effectiveCardWidth = Math.min(cardWidth, Math.max(260, isCompact ? containerWidth : containerWidth - 24));
  const effectiveCardHeight = isCompact ? Math.max(cardHeight, 390) : cardHeight;
  const effectiveMaxVisible = isCompact ? Math.min(3, maxVisible) : maxVisible;
  const maxOffset = Math.max(0, Math.floor(effectiveMaxVisible / 2));
  const cardSpacing = isCompact
    ? Math.max(12, Math.round(effectiveCardWidth * 0.08))
    : Math.max(10, Math.round(effectiveCardWidth * (1 - overlap)));
  const effectiveSpreadDeg = isCompact ? 12 : spreadDeg;
  const stepDeg = maxOffset > 0 ? effectiveSpreadDeg / maxOffset : 0;
  const effectiveActiveScale = isCompact ? 1 : activeScale;
  const effectiveLift = isCompact ? 10 : activeLiftPx;

  const canGoPrev = loop || active > 0;
  const canGoNext = loop || active < len - 1;

  const prev = React.useCallback(() => {
    if (!len || !canGoPrev) return;
    setActive((a) => wrapIndex(a - 1, len));
  }, [canGoPrev, len]);

  const next = React.useCallback(() => {
    if (!len || !canGoNext) return;
    setActive((a) => wrapIndex(a + 1, len));
  }, [canGoNext, len]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  React.useEffect(() => {
    if (!autoAdvance || reduceMotion || !len || (pauseOnHover && hovering)) return;
    const id = window.setInterval(() => {
      if (loop || active < len - 1) next();
    }, Math.max(700, intervalMs));
    return () => window.clearInterval(id);
  }, [autoAdvance, intervalMs, hovering, pauseOnHover, reduceMotion, len, loop, active, next]);

  if (!len) return null;

  return (
    <div
      className={cn("w-full", className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        ref={stackContainerRef}
        className="relative w-full focus:outline-none"
        style={{ height: Math.max(380, effectiveCardHeight + (isCompact ? 48 : 80)) }}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div
          className="absolute inset-0 flex items-end justify-center"
          style={{ perspective: `${perspectivePx}px` }}
        >
          <AnimatePresence initial={false}>
            {items.map((item, i) => {
              const off = signedOffset(i, active, len, loop);
              const abs = Math.abs(off);
              const visible = abs <= maxOffset;

              if (!visible) return null;

              const rotateZ = off * stepDeg;
              const x = off * cardSpacing;
              const y = abs * 10;
              const z = -abs * depthPx;

              const isActive = off === 0;
              const scale = isActive ? effectiveActiveScale : inactiveScale;
              const lift = isActive ? -effectiveLift : 0;
              const rotateX = isActive ? 0 : tiltXDeg;
              const zIndex = 100 - abs;

              const dragProps = isActive
                ? {
                    drag: "x" as const,
                    dragConstraints: { left: 0, right: 0 },
                    dragElastic: 0.18,
                    onDragEnd: (_e: any, info: { offset: { x: number }; velocity: { x: number } }) => {
                      if (reduceMotion) return;
                      const travel = info.offset.x;
                      const v = info.velocity.x;
                      const threshold = Math.min(160, effectiveCardWidth * 0.22);
                      if (travel > threshold || v > 650) prev();
                      else if (travel < -threshold || v < -650) next();
                    },
                  }
                : {};

              return (
                <motion.div
                  key={item.id}
                  className={cn(
                    "absolute bottom-0 rounded-2xl overflow-hidden shadow-xl",
                    "will-change-transform select-none",
                    isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                  )}
                  style={{
                    width: effectiveCardWidth,
                    maxWidth: "100%",
                    height: effectiveCardHeight,
                    zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  initial={reduceMotion ? false : { opacity: 0, y: y + 40, x, rotateZ, rotateX, scale }}
                  animate={{ opacity: 1, x, y: y + lift, rotateZ, rotateX, scale }}
                  transition={{ type: "spring", stiffness: springStiffness, damping: springDamping }}
                  onClick={() => setActive(i)}
                  {...dragProps}
                >
                  <div
                    className="h-full w-full"
                    style={{ transform: `translateZ(${z}px)`, transformStyle: "preserve-3d" }}
                  >
                    {renderCard ? (
                      renderCard(item, { active: isActive })
                    ) : (
                      <DefaultFanCard item={item} active={isActive} />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {showDots && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-2">
            {items.map((it, idx) => (
              <button
                key={it.id}
                onClick={() => setActive(idx)}
                className={cn(
                  "h-2 w-2 rounded-full transition",
                  idx === active ? "bg-[#FF5812]" : "bg-[#0a0a1a]/20 hover:bg-[#0a0a1a]/40"
                )}
                aria-label={`Go to ${it.title}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DefaultFanCard({ item, active }: { item: FanCardStackItem; active: boolean }) {
  return (
    <div className="relative h-full w-full group">
      {/* image */}
      <div className="absolute inset-0">
        {item.imageSrc ? (
          <img
            src={item.imageSrc}
            alt={item.title}
            className="h-full w-full object-cover"
            draggable={false}
            loading="eager"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-secondary text-sm text-muted-foreground">
            No image
          </div>
        )}
      </div>

      {/* subtle gradient overlay at bottom for text readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Icon at top left */}
      {item.icon && (
        <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-black/50 backdrop-blur-md border border-white/10 shadow-lg transition-transform duration-300 group-hover:scale-110">
          {item.icon}
        </div>
      )}

      {/* content */}
      <div className="relative z-10 flex h-full flex-col justify-end px-4 pb-6 pt-16 sm:px-6 sm:pb-8">
        <div className={cn(
          "text-lg sm:text-xl font-bold leading-snug transition-colors duration-300",
          active ? "text-white group-hover:text-[#FF8A4C]" : "text-white"
        )}>
          {item.title}
        </div>
        {item.description ? (
          <div className="mt-2 flex flex-col gap-1 text-[13.5px] sm:text-[15px] leading-snug text-white/90 whitespace-pre-wrap">
            {item.description}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* =========================================================
 * 2. LANGCHAIN HOW WE WORK SECTION
 * ========================================================= */
const CARDS = [
  {
    id: "01",
    title: "01 — DISCOVER & ARCHITECT",
    description: "We analyze your enterprise workflows, document corpora, and LLM requirements. Our AI architects design a robust LangChain and LangGraph architecture—selecting vector stores, embedding models, retrieval strategies, and tool-calling boundaries with a structured implementation roadmap.",
    icon: <Search className="w-6 h-6 text-[#FF5812]" />,
    imageSrc: "https://cdn.21st.dev/assets/mirror/1c/1c40e9d2fc325643f20991f6c4361c803b8d0ad690ad1e7529c7377151a282eb.jpg",
  },
  {
    id: "02",
    title: "02 — BUILD & ORCHESTRATE",
    description: "Our certified AI engineers build custom LCEL prompt chains, RAG retrieval pipelines, autonomous LangGraph state machines, and streaming endpoints with deterministic Pydantic output parsing and strict token budgeting.",
    icon: <Code2 className="w-6 h-6 text-[#FF5812]" />,
    imageSrc: "https://cdn.21st.dev/assets/mirror/ba/baa07e4ac6f0a4420a74083de7959083153be3dbfa7732dc26378fb69c1bf2eb.jpg",
  },
  {
    id: "03",
    title: "03 — INTEGRATE & CONNECT",
    description: "We connect your LangChain applications with enterprise databases, vector indexes (Pinecone, Qdrant, Azure AI Search), APIs, CRMs, ERPs, and SSO identity systems under strict multi-tenant Role-Based Access Control (RBAC).",
    icon: <Network className="w-6 h-6 text-[#FF5812]" />,
    imageSrc: "https://cdn.21st.dev/assets/mirror/80/80e27ca27a44306f03e4708cb8a7d622e480996fdb40955ecbe735109c62ca69.jpg",
  },
  {
    id: "04",
    title: "04 — EVALUATE & GUARD",
    description: "We establish LangSmith tracing, automated hallucination detection, ground-truth benchmarking, and NeMo guardrails to ensure 100% safe, citation-grounded responses and protect against prompt injection.",
    icon: <ShieldCheck className="w-6 h-6 text-[#FF5812]" />,
    imageSrc: "https://cdn.21st.dev/assets/mirror/5c/5c9f812d112ce28b3524a9bc44bc65ad85da3958f45492845ba060af904cb189.jpg",
  },
  {
    id: "05",
    title: "05 — DEPLOY & OPTIMIZE",
    description: "We deploy production-grade containerized microservices on AWS, Azure, or GCP with semantic caching (Redis), latency optimization, multi-LLM fallback routing, and 24/7 telemetry monitoring.",
    icon: <Rocket className="w-6 h-6 text-[#FF5812]" />,
    imageSrc: "https://cdn.21st.dev/assets/mirror/37/37ea3835df0f51289154b990eb4d61b95b3ad63d4bf71cd79554cc56f2f134a8.jpg",
  },
];

export const LangChainHowWeWork = () => {
  return (
    <section className="relative w-full bg-white pt-12 pb-12 md:pt-16 md:pb-16 border-t border-[#0a0a1a]/[0.06] overflow-hidden">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-10">
        
        {/* Section Header */}
        <div className="mb-10 md:mb-16 flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF5812]/20 bg-[#FF5812]/5 px-3 py-1 typo-caption text-[#FF5812]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5812]"></span>
            HOW WE WORK
          </span>
          <h2 className="typo-heading-2 tracking-[-0.03em] text-[#0a0a1a]">
            From Requirement to <span className="text-[#FF6B2C]">Production AI</span>
          </h2>
          <p className="mt-6 max-w-2xl text-pretty typo-description text-[#0a0a1a]/70 font-medium">
            We work with your team from initial requirements and LangChain architecture through development, integration, LangSmith evaluation, deployment, and ongoing optimization to deliver reliable, production-ready AI solutions.
          </p>
        </div>

        {/* Card Stack Content */}
        <div className="mx-auto max-w-4xl w-full">
          <FanCardStack 
            items={CARDS} 
            autoAdvance={true}
            intervalMs={4000}
            cardWidth={520}
            cardHeight={360}
          />
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16 flex flex-col items-center text-center border-t border-[#0a0a1a]/[0.06] pt-10 md:pt-12">
          <h3 className="typo-heading-4 tracking-tight text-[#0a0a1a] max-w-4xl">
            Whatever you're building, modernizing, or scaling with LangChain, we're ready to work alongside you.
          </h3>
          <FlowButton href="/contact" text="Explore How We Work" className="mt-8" />
        </div>

      </div>
    </section>
  );
};

export default LangChainHowWeWork;
