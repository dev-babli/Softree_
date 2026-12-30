"use client";

import React from "react";
import TrustStrip from "@/components/sections/TrustStrip";

const SPACELIFT_HERO_CSS = `
@font-face {
  font-family: "SpaceliftNunito";
  src: url("https://assets.21st.dev/42nd/studio/d46c2da3082e217fa6a0457881b4b60b820974d9deb1f4a0fef9f886026d51c5/assets/nunito-sans-v11-latin-regular.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: "SpaceliftNunito";
  src: url("https://assets.21st.dev/42nd/studio/d46c2da3082e217fa6a0457881b4b60b820974d9deb1f4a0fef9f886026d51c5/assets/nunito-sans-v11-latin-600.woff2") format("woff2");
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: "SpaceliftNunito";
  src: url("https://assets.21st.dev/42nd/studio/d46c2da3082e217fa6a0457881b4b60b820974d9deb1f4a0fef9f886026d51c5/assets/nunito-sans-v11-latin-700.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
}
@font-face {
  font-family: "SpaceliftNunito";
  src: url("https://assets.21st.dev/42nd/studio/d46c2da3082e217fa6a0457881b4b60b820974d9deb1f4a0fef9f886026d51c5/assets/nunito-sans-v11-latin-800.woff2") format("woff2");
  font-weight: 800;
  font-display: swap;
}

.spacelift-hero-root {
  isolation: isolate;
  position: relative;
  width: 100%;
  overflow: hidden;
  font-family: "SpaceliftNunito", sans-serif;
  color: #ffffff;
  background:
    radial-gradient(ellipse 40% 60% at 50% 42%, rgba(255, 107, 0, 0.14), transparent 72%),
    radial-gradient(ellipse 35% 70% at -5% 85%, rgba(255, 107, 0, 0.12), transparent 100%),
    #0a0807;
  padding-top: 76px;
}

.spacelift-hero-root .sl-grid-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.22;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 70% 65% at 50% 45%, #000 10%, transparent 82%);
  mask-image: radial-gradient(ellipse 70% 65% at 50% 45%, #000 10%, transparent 82%);
}

.spacelift-hero-root .sl-shell {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1520px;
  margin: 0 auto;
  padding: 0 24px 12px;
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.65fr) minmax(0, 0.78fr);
  align-items: center;
  gap: 12px;
}

/* LEFT COLUMN: Eyebrow + Heading */
.spacelift-hero-root .sl-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 3;
}

.spacelift-hero-root .sl-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #FF8A3D;
  background: rgba(255, 107, 0, 0.10);
  border: 1px solid rgba(255, 107, 0, 0.42);
  border-radius: 9999px;
  padding: 6px 15px;
  backdrop-filter: blur(8px);
}

.spacelift-hero-root .sl-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background: #FF6B00;
  box-shadow: 0 0 10px #FF6B00;
}

.spacelift-hero-root .sl-headline {
  margin: 0;
  color: #ffffff;
}

.spacelift-hero-root .sl-headline h1 {
  font-size: clamp(36px, 3.6vw, 56px);
  line-height: 1.08;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0;
  color: #ffffff;
}

.spacelift-hero-root .sl-accent {
  display: block;
  margin-top: 8px;
  font-size: clamp(22px, 2.05vw, 31px);
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.01em;
  background: linear-gradient(90deg, #FF6B00 0%, #FFB07C 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* CENTER COLUMN: Looping Track Diagram */
.spacelift-hero-root .sl-center {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-width: 0;
}

.spacelift-hero-root .sl-center svg {
  width: 100%;
  max-width: 760px;
  height: auto;
  display: block;
  overflow: visible;
}

/* RIGHT COLUMN: Description + Platform Pills */
.spacelift-hero-root .sl-right {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-left: 20px;
  border-left: 1px solid rgba(255, 107, 0, 0.35);
  z-index: 3;
}

.spacelift-hero-root .sl-right p {
  font-size: 16px;
  line-height: 1.72;
  color: #cbd5e1;
  margin: 0;
}

.spacelift-hero-root .sl-platforms {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.spacelift-hero-root .sl-platform-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: #e2e8f0;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 9999px;
  padding: 4px 12px 4px 5px;
  white-space: nowrap;
  transition: border-color 0.2s, background 0.2s;
}

.spacelift-hero-root .sl-platform-chip:hover {
  border-color: rgba(255, 107, 0, 0.55);
  background: rgba(255, 107, 0, 0.08);
}

.spacelift-hero-root .sl-chip-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 9999px;
  background: #ffffff;
  flex-shrink: 0;
  overflow: hidden;
}

.spacelift-hero-root .sl-chip-icon img {
  width: 14px;
  height: 14px;
  object-fit: contain;
  display: block;
}

/* Animations */
@keyframes sl-flow {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: -44;
  }
}

@keyframes sl-pill-float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes sl-orbit-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes sl-dot-pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.65);
    opacity: 0.08;
  }
}

.spacelift-hero-root .sl-flow-dash {
  animation: sl-flow 2.8s linear infinite;
}

.spacelift-hero-root .sl-orbit-ring {
  transform-origin: 430px 260px;
  animation: sl-orbit-spin 36s linear infinite;
}

.spacelift-hero-root .sl-ring-sheen {
  transform-origin: 430px 260px;
  animation: sl-orbit-spin 9s linear infinite;
}

.spacelift-hero-root .sl-node-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: sl-dot-pulse 2.6s ease-in-out infinite;
}

.spacelift-hero-root .sl-pill-float-1 { animation: sl-pill-float 4.8s ease-in-out infinite; }
.spacelift-hero-root .sl-pill-float-2 { animation: sl-pill-float 5.4s ease-in-out -1.4s infinite; }
.spacelift-hero-root .sl-pill-float-3 { animation: sl-pill-float 5.1s ease-in-out -2.6s infinite; }
.spacelift-hero-root .sl-pill-float-4 { animation: sl-pill-float 5.6s ease-in-out -0.9s infinite; }
.spacelift-hero-root .sl-pill-float-5 { animation: sl-pill-float 4.9s ease-in-out -3.2s infinite; }

@media (prefers-reduced-motion: reduce) {
  .spacelift-hero-root .sl-flow-dash,
  .spacelift-hero-root .sl-orbit-ring,
  .spacelift-hero-root .sl-ring-sheen,
  .spacelift-hero-root .sl-node-pulse,
  .spacelift-hero-root .sl-pill-float-1,
  .spacelift-hero-root .sl-pill-float-2,
  .spacelift-hero-root .sl-pill-float-3,
  .spacelift-hero-root .sl-pill-float-4,
  .spacelift-hero-root .sl-pill-float-5 {
    animation: none;
  }
}

/* Tablet & Mobile */
@media (max-width: 1100px) {
  .spacelift-hero-root {
    padding-top: 84px;
  }
  .spacelift-hero-root .sl-shell {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 16px 20px 20px;
    text-align: center;
  }
  .spacelift-hero-root .sl-left {
    align-items: center;
  }
  .spacelift-hero-root .sl-center svg {
    max-width: 520px;
  }
  .spacelift-hero-root .sl-right {
    border-left: none;
    padding-left: 0;
    align-items: center;
    max-width: 600px;
    margin: 0 auto;
  }
  .spacelift-hero-root .sl-platforms {
    justify-content: center;
  }
}
`;

export function ETLProcessOptimizationHero() {
  return (
    <section className="spacelift-hero-root" aria-label="ETL Process Optimization Hero">
      <style>{SPACELIFT_HERO_CSS}</style>
      <div className="sl-grid-bg" aria-hidden="true" />

      <div className="sl-shell">
        {/* LEFT: Eyebrow + Heading */}
        <div className="sl-left">
          <span className="sl-eyebrow">
            <span className="sl-eyebrow-dot" aria-hidden="true" />
            DATA ENGINEERING SERVICES
          </span>

          <div className="sl-headline">
            <h1>ETL Process Optimization</h1>
            <span className="sl-accent">
              Services for Faster, More Reliable Data Pipelines
            </span>
          </div>
        </div>

        {/* CENTER: Softree-Branded ETL Looping Diagram */}
        <div className="sl-center" aria-hidden="true">
          <svg
            viewBox="0 52 700 515"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="sl-ring-ambient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#FF4500" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#FF4500" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="sl-donut-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFE0C2" />
                <stop offset="32%" stopColor="#FF9442" />
                <stop offset="70%" stopColor="#FF6B00" />
                <stop offset="100%" stopColor="#C82D09" />
              </linearGradient>

              <linearGradient id="sl-track-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
                <stop offset="50%" stopColor="rgba(255,107,0,0.08)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
              </linearGradient>

              <radialGradient id="sl-core-fill" cx="50%" cy="38%" r="65%">
                <stop offset="0%" stopColor="#28150c" />
                <stop offset="100%" stopColor="#0f0907" />
              </radialGradient>

              <linearGradient id="sl-pill-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a1911" />
                <stop offset="60%" stopColor="#140c08" />
                <stop offset="100%" stopColor="#0c0705" />
              </linearGradient>

              <linearGradient id="sl-pill-border" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFB07C" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#FF6B00" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FF4500" stopOpacity="0.24" />
              </linearGradient>

              <linearGradient id="sl-track-fade-x" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="18%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="sl-track-fade-y" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="82%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="97%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <mask id="sl-track-mask">
                <rect x="0" y="0" width="700" height="580" fill="url(#sl-track-fade-x)" />
              </mask>
              <mask id="sl-track-mask-y">
                <rect x="0" y="0" width="700" height="580" fill="url(#sl-track-fade-y)" />
              </mask>

              <filter id="sl-ring-blur" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="24" />
              </filter>

              <filter id="sl-pill-shadow" x="-30%" y="-40%" width="160%" height="200%">
                <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000000" floodOpacity="0.65" />
                <feDropShadow dx="0" dy="2" stdDeviation="6" floodColor="#FF6B00" floodOpacity="0.2" />
              </filter>

              <filter id="sl-bead-glow" x="-150%" y="-150%" width="400%" height="400%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <linearGradient id="sl-sheen-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFF2E5" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>

              <path
                id="sl-main-track-path"
                d="M 10 385 L 210 385 C 275 385 275 320 275 260 A 155 155 0 1 1 560 355 C 520 415 470 420 445 450 C 430 468 430 495 430 515 L 430 562"
              />
            </defs>

            {/* Ambient glow behind ring */}
            <circle cx="430" cy="260" r="220" fill="url(#sl-ring-ambient)" filter="url(#sl-ring-blur)" />

            {/* Curved looping ETL track */}
            <g mask="url(#sl-track-mask-y)">
              <g mask="url(#sl-track-mask)">
                <path
                  d="M 10 385 L 210 385 C 275 385 275 320 275 260 A 155 155 0 1 1 560 355 C 520 415 470 420 445 450 C 430 468 430 495 430 515 L 430 562"
                  stroke="rgba(255, 122, 47, 0.16)"
                  strokeWidth="58"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 10 385 L 210 385 C 275 385 275 320 275 260 A 155 155 0 1 1 560 355 C 520 415 470 420 445 450 C 430 468 430 495 430 515 L 430 562"
                  stroke="url(#sl-track-fill)"
                  strokeWidth="54"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  className="sl-flow-dash"
                  d="M 10 385 L 210 385 C 275 385 275 320 275 260 A 155 155 0 1 1 560 355 C 520 415 470 420 445 450 C 430 468 430 495 430 515 L 430 562"
                  stroke="rgba(255, 196, 150, 0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="10 12"
                  fill="none"
                />
                {/* Traveling glowing data packets along the ETL track */}
                <circle r="4" fill="#FFF3E6" filter="url(#sl-bead-glow)">
                  <animateMotion dur="5.8s" repeatCount="indefinite">
                    <mpath href="#sl-main-track-path" />
                  </animateMotion>
                </circle>
                <circle r="3.2" fill="#FF9442" filter="url(#sl-bead-glow)">
                  <animateMotion dur="5.8s" begin="-2.9s" repeatCount="indefinite">
                    <mpath href="#sl-main-track-path" />
                  </animateMotion>
                </circle>
              </g>
            </g>

            {/* Glowing central orange donut ring */}
            <circle
              cx="430"
              cy="260"
              r="116"
              stroke="url(#sl-donut-grad)"
              strokeWidth="42"
              fill="none"
            />
            {/* Slow specular highlight sweep arc on the ring */}
            <circle
              className="sl-ring-sheen"
              cx="430"
              cy="260"
              r="116"
              stroke="url(#sl-sheen-grad)"
              strokeWidth="42"
              strokeDasharray="95 635"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
            {/* Machined outer & inner bevel rings */}
            <circle
              cx="430"
              cy="260"
              r="137"
              stroke="rgba(255, 224, 198, 0.4)"
              strokeWidth="1.2"
              fill="none"
            />
            <circle
              cx="430"
              cy="260"
              r="95.5"
              stroke="rgba(255, 224, 198, 0.25)"
              strokeWidth="1"
              fill="none"
            />
            {/* Slow subtle rotating dashed inner orbit */}
            <circle
              className="sl-orbit-ring"
              cx="430"
              cy="260"
              r="86"
              stroke="rgba(255, 148, 66, 0.32)"
              strokeWidth="1"
              strokeDasharray="4 7"
              fill="none"
            />
            {/* Inner core disc */}
            <circle
              cx="430"
              cy="260"
              r="95"
              fill="url(#sl-core-fill)"
              stroke="rgba(255, 107, 0, 0.4)"
              strokeWidth="1.2"
            />

            {/* Center 3x2 Crisp White Badges with Official ETL Logos */}
            <g transform="translate(430 260)">
              {/* Row 1 */}
              {/* Microsoft Fabric */}
              <g transform="translate(-69 -45)">
                <rect x="0" y="0" width="40" height="40" rx="11" fill="#ffffff" stroke="rgba(255,148,66,0.35)" strokeWidth="1.2" />
                <image href="/logo/microsoft-fabric.svg" x="6" y="6" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
              </g>
              {/* Microsoft Azure */}
              <g transform="translate(-20 -45)">
                <rect x="0" y="0" width="40" height="40" rx="11" fill="#ffffff" stroke="rgba(255,148,66,0.35)" strokeWidth="1.2" />
                <image href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" x="6" y="6" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
              </g>
              {/* SQL Server */}
              <g transform="translate(29 -45)">
                <rect x="0" y="0" width="40" height="40" rx="11" fill="#ffffff" stroke="rgba(255,148,66,0.35)" strokeWidth="1.2" />
                <image href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg" x="6" y="6" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
              </g>

              {/* Row 2 */}
              {/* Apache Spark */}
              <g transform="translate(-69 5)">
                <rect x="0" y="0" width="40" height="40" rx="11" fill="#ffffff" stroke="rgba(255,148,66,0.35)" strokeWidth="1.2" />
                <image href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachespark/apachespark-original.svg" x="6" y="6" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
              </g>
              {/* Apache Airflow */}
              <g transform="translate(-20 5)">
                <rect x="0" y="0" width="40" height="40" rx="11" fill="#ffffff" stroke="rgba(255,148,66,0.35)" strokeWidth="1.2" />
                <image href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apacheairflow/apacheairflow-original.svg" x="6" y="6" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
              </g>
              {/* PostgreSQL */}
              <g transform="translate(29 5)">
                <rect x="0" y="0" width="40" height="40" rx="11" fill="#ffffff" stroke="rgba(255,148,66,0.35)" strokeWidth="1.2" />
                <image href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" x="6" y="6" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>

            {/* ===== LEFT 3 FLOATING CALLOUTS ===== */}
            <g>
              <path d="M 218 128 L 242 128 L 288 186" stroke="rgba(255, 224, 198, 0.72)" strokeWidth="1.4" fill="none" />
              <circle className="sl-node-pulse" cx="288" cy="186" r="10" fill="#FF6B00" />
              <circle cx="288" cy="186" r="5" fill="#FF9442" />
              <g className="sl-pill-float-1" filter="url(#sl-pill-shadow)">
                <rect x="64" y="108" width="154" height="40" rx="20" fill="url(#sl-pill-bg)" stroke="url(#sl-pill-border)" strokeWidth="1.25" />
                <line x1="92" y1="109.5" x2="190" y2="109.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeLinecap="round" />
                <circle cx="84" cy="128" r="3.5" fill="#FF6B00" />
                <text x="147" y="133" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="SpaceliftNunito, sans-serif">
                  Orchestration
                </text>
              </g>
            </g>

            <g>
              <path d="M 206 218 L 230 218 L 274 268" stroke="rgba(255, 224, 198, 0.72)" strokeWidth="1.4" fill="none" />
              <circle className="sl-node-pulse" cx="274" cy="268" r="10" fill="#FF6B00" style={{ animationDelay: "0.5s" }} />
              <circle cx="274" cy="268" r="5" fill="#FF9442" />
              <g className="sl-pill-float-2" filter="url(#sl-pill-shadow)">
                <rect x="64" y="198" width="142" height="40" rx="20" fill="url(#sl-pill-bg)" stroke="url(#sl-pill-border)" strokeWidth="1.25" />
                <line x1="90" y1="199.5" x2="180" y2="199.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeLinecap="round" />
                <circle cx="84" cy="218" r="3.5" fill="#FF6B00" />
                <text x="142" y="223" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="SpaceliftNunito, sans-serif">
                  ETL Pipelines
                </text>
              </g>
            </g>

            <g>
              <path d="M 218 308 L 240 308 L 266 346" stroke="rgba(255, 224, 198, 0.72)" strokeWidth="1.4" fill="none" />
              <circle className="sl-node-pulse" cx="266" cy="346" r="10" fill="#FF6B00" style={{ animationDelay: "1s" }} />
              <circle cx="266" cy="346" r="5" fill="#FF9442" />
              <g className="sl-pill-float-3" filter="url(#sl-pill-shadow)">
                <rect x="72" y="288" width="146" height="40" rx="20" fill="url(#sl-pill-bg)" stroke="url(#sl-pill-border)" strokeWidth="1.25" />
                <line x1="98" y1="289.5" x2="192" y2="289.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeLinecap="round" />
                <circle cx="92" cy="308" r="3.5" fill="#FF6B00" />
                <text x="152" y="313" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="SpaceliftNunito, sans-serif">
                  Data Quality
                </text>
              </g>
            </g>

            {/* ===== RIGHT 2 FLOATING CALLOUTS ===== */}
            <g>
              <path d="M 508 468 L 486 468 L 444 452" stroke="rgba(255, 224, 198, 0.72)" strokeWidth="1.4" fill="none" />
              <circle className="sl-node-pulse" cx="444" cy="452" r="10" fill="#FF6B00" style={{ animationDelay: "1.5s" }} />
              <circle cx="444" cy="452" r="5" fill="#FF9442" />
              <g className="sl-pill-float-4" filter="url(#sl-pill-shadow)">
                <rect x="508" y="448" width="138" height="40" rx="20" fill="url(#sl-pill-bg)" stroke="url(#sl-pill-border)" strokeWidth="1.25" />
                <line x1="534" y1="449.5" x2="620" y2="449.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeLinecap="round" />
                <circle cx="528" cy="468" r="3.5" fill="#FF6B00" />
                <text x="584" y="473" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="SpaceliftNunito, sans-serif">
                  Monitoring
                </text>
              </g>
            </g>

            <g>
              <path d="M 500 528 L 478 528 L 430 518" stroke="rgba(255, 224, 198, 0.72)" strokeWidth="1.4" fill="none" />
              <circle className="sl-node-pulse" cx="430" cy="518" r="10" fill="#FF6B00" style={{ animationDelay: "2s" }} />
              <circle cx="430" cy="518" r="5" fill="#FF9442" />
              <g className="sl-pill-float-5" filter="url(#sl-pill-shadow)">
                <rect x="500" y="508" width="144" height="40" rx="20" fill="url(#sl-pill-bg)" stroke="url(#sl-pill-border)" strokeWidth="1.25" />
                <line x1="526" y1="509.5" x2="618" y2="509.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeLinecap="round" />
                <circle cx="520" cy="528" r="3.5" fill="#FF6B00" />
                <text x="579" y="533" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="SpaceliftNunito, sans-serif">
                  Cost Control
                </text>
              </g>
            </g>
          </svg>
        </div>

        {/* RIGHT: Description + Platform Chips */}
        <div className="sl-right">
          <p>
            Turn slow data workflows into fast, scalable, and reliable pipelines.
            Softree optimizes ETL processes, removes bottlenecks, and modernizes
            enterprise data integration across Microsoft Fabric, Azure, and AWS.
          </p>
          <div className="sl-platforms">
            <span className="sl-platform-chip">
              <span className="sl-chip-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo/microsoft-fabric.svg" alt="Microsoft Fabric logo" />
              </span>
              Microsoft Fabric
            </span>
            <span className="sl-platform-chip">
              <span className="sl-chip-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" alt="Microsoft Azure logo" />
              </span>
              Azure
            </span>
            <span className="sl-platform-chip">
              <span className="sl-chip-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo/aws.svg" alt="AWS logo" />
              </span>
              AWS
            </span>
            <span className="sl-platform-chip">
              <span className="sl-chip-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachespark/apachespark-original.svg" alt="Apache Spark logo" />
              </span>
              Apache Spark
            </span>
            <span className="sl-platform-chip">
              <span className="sl-chip-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apacheairflow/apacheairflow-original.svg" alt="Apache Airflow logo" />
              </span>
              Apache Airflow
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-20 w-full shrink-0 pb-8 pt-2">
        <TrustStrip theme="dark" className="!mt-0 gap-5" />
      </div>
    </section>
  );
}

export default ETLProcessOptimizationHero;
