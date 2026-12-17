"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FlowButton } from "@/components/ui/flow-button";

export type TiltStackCard = {
  title: string;
  /** Small line above/opposite the number, e.g. "SharePoint Online". */
  kicker?: string;
  description: string;
  image?: string;
  alt?: string;
  /** Custom background node (e.g. AnimatedGradient) rendered instead of an image. */
  bgComponent?: React.ReactNode;
  /** CSS gradient fallback behind bgComponent. */
  fallbackBackground?: string;
  /** Short chips under the copy. */
  tags?: string[];
  /** Big figure on the right. */
  price?: string;
  priceNote?: string;
  cta?: string;
  href?: string;
  /** Tint for the chip dots and the button. */
  accent?: string;
};

export type TiltStackScrollProps = {
  cards: TiltStackCard[];
  eyebrow?: string;
  heading?: string;
  /** Hide the built-in eyebrow/heading header (e.g. when rendered above the track). */
  hideHeader?: boolean;
  /** Show the 01 / 08 counter and progress rail above the deck. */
  showProgress?: boolean;
  /** Height of the sticky stage. */
  height?: string;
  /** Scroll distance per card. */
  stepHeight?: string;
  /** Limit WebGL bgComponent mounting to cards near activeIndex to respect WebGL context limits. */
  virtualizeBackgrounds?: boolean;
  /** Settle on the nearest card when scrolling stops. */
  snap?: boolean;
  /** Render card CTAs using FlowButton instead of the default anchor pill. */
  useFlowButton?: boolean;
  className?: string;
};

// #region pose
export const clamp = (v: number, a: number, b: number) =>
  v < a ? a : v > b ? b : v;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export type Pose = {
  y: number;
  scale: number;
  rx: number;
  rz: number;
  shade: number;
  opacity: number;
};

export function pose(p: number, i: number, reduced: boolean): Pose {
  const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1);
  const depth = clamp(p - i, 0, 3);
  if (reduced)
    return {
      y: 0,
      scale: 1,
      rx: 0,
      rz: 0,
      shade: Math.min(depth, 1) * 0.4,
      opacity: enter >= 1 ? 1 : enter,
    };
  const e = easeOut(enter);
  return {
    y: (1 - e) * 112 - depth * 3.8,
    scale: (1 - depth * 0.045) * (0.93 + 0.07 * e),
    rx: (1 - e) * 12 - depth * 3.2,
    rz: (1 - e) * (i % 2 ? 2.8 : -2.8),
    shade: Math.min(depth, 2) * 0.25,
    opacity: depth > 2.5 ? clamp((3 - depth) / 0.5, 0, 1) : 1,
  };
}

export const toTransform = (q: Pose) =>
  "translate3d(0," +
  q.y.toFixed(3) +
  "%,0) perspective(1400px) rotateX(" +
  q.rx.toFixed(3) +
  "deg) rotateZ(" +
  q.rz.toFixed(3) +
  "deg) scale(" +
  q.scale.toFixed(4) +
  ")";

export const pad2 = (n: number) => (n < 10 ? "0" : "") + n;
// #endregion

const SERIF =
  '"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif';
const MONO = 'ui-monospace,"SF Mono","Cascadia Mono",Menlo,Consolas,monospace';

const CSS =
  ".tss-track{position:relative;width:100%}" +
  ".tss-stage{position:sticky;top:80px;display:flex;flex-direction:column;justify-content:flex-start;overflow:hidden;background:#ffffff;color:#0f172a;box-sizing:border-box;padding:10px 0 8px}" +
  ".tss-inner{display:flex;flex-direction:column;width:100%;height:100%;max-width:1600px;margin:0 auto;padding:0 16px;box-sizing:border-box}" +
  "@media (min-width:640px){.tss-inner{padding:0 24px}}" +
  "@media (min-width:768px){.tss-inner{padding:0 32px}}" +
  "@media (min-width:1024px){.tss-inner{padding:0 48px}}" +
  ".tss-head{position:relative;z-index:20;flex:none;width:100%;margin:0 auto 12px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px}" +
  ".tss-head--compact{margin:0 auto 6px;justify-content:flex-end}" +
  ".tss-eyebrow{font:500 11px/1 " +
  MONO +
  ";letter-spacing:.2em;text-transform:uppercase;color:#64748b;margin:0 0 12px}" +
  ".tss-h{font:400 clamp(30px,5.2vw,58px)/.98 " +
  SERIF +
  ";letter-spacing:-.02em;margin:0;max-width:16ch}" +
  ".tss-h span{display:inline-block}" +
  ".tss-count{flex:none;font:500 12px/1 " +
  MONO +
  ";letter-spacing:.12em;color:#64748b;display:flex;align-items:center;gap:12px}" +
  ".tss-count b{font-weight:600;color:#0f172a;font-size:20px;letter-spacing:0}" +
  ".tss-rail{width:110px;height:3px;border-radius:3px;background:#e2e8f0;overflow:hidden}" +
  ".tss-rail i{display:block;height:100%;width:100%;background:#FF6B2C;transform-origin:0 50%;transform:scaleX(0)}" +
  ".tss-deck{position:relative;flex:1;min-height:0;width:100%;margin:clamp(32px,4.5vh,42px) auto 0}" +
  ".tss-card{position:absolute;inset:0;border-radius:28px;overflow:hidden;transform-origin:50% 0;will-change:transform,opacity;backface-visibility:hidden;background:#0c0c0e;color:#fff;border:1px solid rgba(255,255,255,0.14);box-shadow:none}" +
  ".tss-card>img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;transform:scale(1.06)}" +
  ".tss-card::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(6,7,12,.14) 0%,rgba(6,7,12,.28) 48%,rgba(6,7,12,.72) 100%);pointer-events:none}" +
  ".tss-shade{position:absolute;inset:0;z-index:4;background:#05060a;opacity:0;pointer-events:none}" +
  ".tss-body{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(24px,3.6vw,48px)}" +
  ".tss-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}" +
  ".tss-num{font:600 clamp(52px,8vw,96px)/.85 var(--font-sans,system-ui,sans-serif);letter-spacing:-.04em;color:rgba(255,255,255,.9);font-variant-numeric:tabular-nums}" +
  ".tss-kick{font:500 11px/1 " +
  MONO +
  ";letter-spacing:.18em;text-transform:uppercase;padding:9px 14px;border-radius:999px;background:rgba(0,0,0,.38);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);white-space:nowrap;color:rgba(255,255,255,.9)}" +
  ".tss-bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:28px}" +
  ".tss-copy{max-width:660px}" +
  ".tss-title{font:700 clamp(28px,4vw,50px)/1.05 var(--font-sans,system-ui,sans-serif);letter-spacing:-.02em;margin:0 0 14px}" +
  ".tss-desc{font:400 clamp(15px,1.35vw,18px)/1.6 var(--font-sans,system-ui,sans-serif);color:rgba(255,255,255,.85);margin:0 0 20px}" +
  ".tss-tags{display:flex;flex-wrap:wrap;gap:10px;margin:0;padding:0;list-style:none}" +
  ".tss-tags li{display:flex;align-items:center;gap:8px;font:500 13px/1 var(--font-sans,system-ui,sans-serif);padding:9px 14px;border-radius:999px;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(8px);color:rgba(255,255,255,.95)}" +
  ".tss-tags li::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--tss-accent)}" +
  ".tss-buy{flex:none;text-align:right}" +
  ".tss-price{font:400 clamp(28px,3.4vw,44px)/1 " +
  SERIF +
  ";letter-spacing:-.02em}" +
  ".tss-note{display:block;font:500 11px/1 " +
  MONO +
  ";letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.6);margin:8px 0 16px}" +
  ".tss-cta{display:inline-flex;align-items:center;gap:10px;font:600 14px/1 ui-sans-serif,system-ui,sans-serif;color:#ffffff;background:var(--tss-accent);padding:14px 20px;border-radius:999px;text-decoration:none;border:0;cursor:pointer;" +
  "box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 10px 24px -10px var(--tss-accent);transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}" +
  ".tss-cta:hover{transform:translateY(-2px) scale(1.03)}" +
  ".tss-cta:active{transform:scale(.97)}" +
  ".tss-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}" +
  ".tss-cta svg{transition:transform .35s cubic-bezier(.34,1.56,.64,1)}" +
  ".tss-cta:hover svg{transform:translateX(3px)}" +
  "@media (max-width:640px){.tss-stage{top:72px;padding:10px 0 20px}.tss-bottom{flex-direction:column;align-items:flex-start;gap:18px}.tss-buy{text-align:left;display:flex;align-items:center;gap:16px;width:100%;justify-content:space-between}.tss-note{margin:6px 0 0}" +
  ".tss-card::before{background:linear-gradient(0deg,rgba(6,7,12,.92) 0%,rgba(6,7,12,.6) 55%,rgba(6,7,12,.15) 100%)}.tss-head{flex-direction:column;align-items:flex-start;gap:10px}.tss-card{border-radius:24px}}" +
  "@media (prefers-reduced-motion:reduce){.tss-cta,.tss-cta svg{transition:none}}";

export default function TiltStackCards({
  cards,
  eyebrow = "Capabilities",
  heading = "Key capabilities",
  hideHeader = false,
  showProgress = true,
  height = "100svh",
  stepHeight = "56svh",
  virtualizeBackgrounds = true,
  snap = false,
  useFlowButton = false,
  className = "",
}: TiltStackScrollProps) {
  const track = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const els = useRef<(HTMLElement | null)[]>([]);
  const shades = useRef<(HTMLDivElement | null)[]>([]);
  const count = useRef<HTMLElement | null>(null);
  const rail = useRef<HTMLElement | null>(null);
  const headWords = useRef<HTMLHeadingElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const n = cards.length;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;
    let last = -1;
    let p = 0;
    let targetP = 0;
    let rafId: number | null = null;

    const paint = () => {
      for (let i = 0; i < n; i++) {
        const el = els.current[i];
        if (!el) continue;
        const q = pose(p, i, reduced);
        el.style.transform = toTransform(q);
        el.style.opacity = String(q.opacity);
        const sh = shades.current[i];
        if (sh) sh.style.opacity = String(q.shade);
      }
      const idx = Math.round(p);
      if (idx !== last) {
        last = idx;
        setActiveIndex(idx);
        if (count.current) {
          count.current.textContent = pad2(idx + 1);
        }
      }
      if (rail.current) {
        rail.current.style.transform =
          "scaleX(" + (n > 1 ? p / (n - 1) : 1).toFixed(4) + ")";
      }
    };

    const tick = () => {
      const diff = targetP - p;
      if (Math.abs(diff) < 0.0008 || reduced) {
        p = targetP;
        paint();
        rafId = null;
        return;
      }
      p += diff * 0.14;
      paint();
      rafId = requestAnimationFrame(tick);
    };

    const schedulePaint = () => {
      if (reduced) {
        p = targetP;
        paint();
        return;
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: "top 80px",
      end: () =>
        "+=" +
        Math.max(
          (track.current?.offsetHeight ?? 0) -
            (stageRef.current?.offsetHeight ?? 0),
          1
        ),
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        targetP = self.progress * Math.max(n - 1, 0);
        schedulePaint();
      },
      snap:
        snap && !reduced && n > 1
          ? {
              snapTo: 1 / (n - 1),
              duration: { min: 0.25, max: 0.7 },
              delay: 0.08,
              ease: "power2.inOut",
            }
          : undefined,
    });
    targetP = trigger.progress * Math.max(n - 1, 0);
    p = targetP;
    paint();

    const ctx = gsap.context(() => {
      if (reduced) return;
      const words = headWords.current
        ? headWords.current.querySelectorAll(".tss-w")
        : [];
      if (words.length > 0) {
        gsap.from(words, {
          yPercent: 110,
          opacity: 0,
          rotate: 4,
          duration: 1.0,
          stagger: 0.05,
          ease: "expo.out",
        });
      }
    });

    const on = () => {
      reduced = mq.matches;
      p = targetP;
      paint();
    };
    mq.addEventListener("change", on);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      mq.removeEventListener("change", on);
      trigger.kill();
      ctx.revert();
    };
  }, [n, snap]);

  return (
    <div
      ref={track}
      className={"tss-track " + className}
      style={{ height: `calc(${height} + ${stepHeight} * ${Math.max(n - 1, 0)})` }}
    >
      <style>{CSS}</style>
      <section
        ref={stageRef}
        className="tss-stage"
        style={{ height }}
        aria-roledescription="carousel"
        aria-label={heading}
      >
        <div className="tss-inner">
          {(!hideHeader || showProgress) && (
            <header className={hideHeader ? "tss-head tss-head--compact" : "tss-head"}>
              {!hideHeader && (
                <div>
                  <p className="tss-eyebrow">{eyebrow}</p>
                  <h2 className="tss-h" ref={headWords}>
                    {heading.split(" ").map((w, i) => (
                      <span key={i} style={{ overflow: "hidden", paddingBottom: 4 }}>
                        <span className="tss-w">{w}</span>
                        {"\u00a0"}
                      </span>
                    ))}
                  </h2>
                </div>
              )}
              {showProgress && (
                <div className="tss-count" aria-hidden="true">
                  <b ref={count}>01</b> / {pad2(n)}
                  <span className="tss-rail">
                    <i ref={rail} />
                  </span>
                </div>
              )}
            </header>
          )}

          <div className="tss-deck">
            {cards.map((c, i) => {
              const shouldMountBg =
                !virtualizeBackgrounds ||
                (i >= activeIndex - 2 && i <= activeIndex + 1);
              return (
                <article
                  key={c.title + i}
                  className="tss-card"
                  ref={(el) => {
                    els.current[i] = el;
                  }}
                  style={{
                    zIndex: i + 1,
                    ["--tss-accent" as string]: c.accent ?? "#FF6B2C",
                    background:
                      c.fallbackBackground ??
                      "linear-gradient(135deg, #050505 0%, #3b1303 50%, #050505 100%)",
                  }}
                  aria-roledescription="slide"
                  aria-label={pad2(i + 1) + " of " + pad2(n) + ": " + c.title}
                >
                  {c.bgComponent && shouldMountBg && (
                    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                      {c.bgComponent}
                    </div>
                  )}
                  {c.image && (
                    <img
                      src={c.image}
                      alt={c.alt ?? ""}
                      draggable={false}
                      loading={i < 2 ? "eager" : "lazy"}
                    />
                  )}
                  <div className="tss-body">
                    <div className="tss-top">
                      <span className="tss-num">{pad2(i + 1)}</span>
                      {c.kicker && <span className="tss-kick">{c.kicker}</span>}
                    </div>
                    <div className="tss-bottom">
                      <div className="tss-copy">
                        <h3 className="tss-title">{c.title}</h3>
                        <p className="tss-desc">{c.description}</p>
                        {c.tags && c.tags.length > 0 && (
                          <ul className="tss-tags">
                            {c.tags.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                      {(c.price || c.cta) && (
                        <div className="tss-buy">
                          {c.price && (
                            <div>
                              <div className="tss-price">{c.price}</div>
                              {c.priceNote && (
                                <span className="tss-note">{c.priceNote}</span>
                              )}
                            </div>
                          )}
                          {useFlowButton ? (
                            <FlowButton
                              href={c.href ?? "#"}
                              text={c.cta ?? "Learn more"}
                              variant="white-filled"
                              className="px-6 py-2.5 typo-button-sm w-fit shadow-lg shrink-0"
                            />
                          ) : (
                            <a
                              className="tss-cta"
                              href={c.href ?? "#"}
                              onClick={c.href ? undefined : (e) => e.preventDefault()}
                            >
                              {c.cta ?? "Learn more"}
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                                aria-hidden="true"
                              >
                                <path
                                  d="M2 7h10M8 3l4 4-4 4"
                                  stroke="currentColor"
                                  strokeWidth="1.7"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    className="tss-shade"
                    ref={(el) => {
                      shades.current[i] = el;
                    }}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
