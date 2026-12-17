"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type NeuformMode = "dark" | "light";
type NeuformModePreference = NeuformMode | "auto";

export type GatewayFlowProps = {
  mode?: NeuformModePreference;
  speed?: number;
  size?: number;
  gap?: number;
  length?: number;
  density?: number;
  strokeWidth?: number;
  opacity?: number;
  hue?: number;
  saturation?: number;
  brightness?: number;
  className?: string;
  style?: CSSProperties;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function scaleCount(base: number, density: number, minimum = 1) {
  return Math.max(minimum, Math.round(base * density));
}

export default function GatewayFlow({
  mode = "dark",
  speed = 1,
  size = 1,
  density = 1,
  opacity = 1,
  hue = 0,
  saturation = 1,
  brightness = 1,
  className = "",
  style,
}: GatewayFlowProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const safeSpeed = clamp(speed, 0, 5);
  const safeSize = clamp(size, 0.25, 4);
  const safeDensity = clamp(density, 0.2, 4);
  const safeOpacity = clamp(opacity, 0, 1);
  const safeHue = clamp(hue, -180, 180);
  const safeSaturation = clamp(saturation, 0, 3);
  const safeBrightness = clamp(brightness, 0.25, 2.5);
  const isLight = mode === "light";

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const numPaths = scaleCount(80, safeDensity, 12);
    const strokeColor = isLight
      ? "rgba(26, 31, 42, 0.4)"
      : "rgba(255, 255, 255, 0.35)";
    const particleColor = isLight
      ? "rgba(26, 31, 42, 0.75)"
      : "rgba(255, 255, 255, 0.7)";
    const lineWidth = Number((1.2 * safeSize).toFixed(2));

    let width = 0;
    let height = 0;
    let rafId = 0;

    type Particle = { t: number; speed: number };
    type PathItem = { isLeft: boolean; startY: number; particles: Particle[] };

    const paths: PathItem[] = Array.from({ length: numPaths }, (_, i) => ({
      isLeft: i % 2 === 0,
      startY: 0,
      particles: [
        {
          t: Math.random(),
          speed: 0.0015 + Math.random() * 0.002,
        },
      ],
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (let i = 0; i < numPaths; i++) {
        paths[i].startY = (i / numPaths) * height * 1.4 - height * 0.2;
      }
    };

    const getBezierPoint = (
      t: number,
      p0: { x: number; y: number },
      p1: { x: number; y: number },
      p2: { x: number; y: number },
      p3: { x: number; y: number }
    ) => {
      const u = 1 - t;
      return {
        x:
          u ** 3 * p0.x +
          3 * u ** 2 * t * p1.x +
          3 * u * t ** 2 * p2.x +
          t ** 3 * p3.x,
        y:
          u ** 3 * p0.y +
          3 * u ** 2 * t * p1.y +
          3 * u * t ** 2 * p2.y +
          t ** 3 * p3.y,
      };
    };

    const render = () => {
      if (width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);
        const centerX = width / 2;
        const centerY = height / 2;

        for (let i = 0; i < paths.length; i++) {
          const path = paths[i];
          const p0 = { x: path.isLeft ? 0 : width, y: path.startY };
          const p1 = {
            x: path.isLeft ? centerX * 0.5 : width - centerX * 0.5,
            y: path.startY,
          };
          const p2 = {
            x: path.isLeft ? centerX * 0.8 : width - centerX * 0.8,
            y: centerY,
          };
          const p3 = { x: centerX, y: centerY };

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = lineWidth;
          ctx.setLineDash([1, 4]);
          ctx.stroke();
          ctx.setLineDash([]);

          for (let j = 0; j < path.particles.length; j++) {
            const p = path.particles[j];
            p.t += p.speed * safeSpeed;
            if (p.t > 1) {
              p.t = 0;
              path.startY += (Math.random() - 0.5) * 10;
            }

            const pos = getBezierPoint(p.t, p0, p1, p2, p3);
            ctx.fillStyle = particleColor;
            ctx.fillRect(pos.x - 1.5, pos.y - 1.5, 3, 3);
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    resize();
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(container);
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [isLight, safeDensity, safeSize, safeSpeed]);

  const filter =
    safeHue === 0 && safeSaturation === 1 && safeBrightness === 1
      ? undefined
      : `hue-rotate(${safeHue}deg) saturate(${safeSaturation}) brightness(${safeBrightness})`;

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        background: isLight ? "#FAF8F4" : "#000000",
        opacity: safeOpacity,
        filter,
        ...style,
      }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
