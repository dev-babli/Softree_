"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

interface GlobeLocation {
  name: string;
  lat: number;
  lon: number;
}

type RelayLeg = [number, number];

interface Point3D {
  x: number;
  y: number;
  z: number;
  xPercent: number;
  yPercent: number;
  visibleScale: number;
}

interface PinStyle {
  visible: boolean;
  opacity: number;
  leftPercent: number;
  topPercent: number;
}

// 13 Countries as requested
const LOCATIONS_13: GlobeLocation[] = [
  { name: "USA", lat: 39.82, lon: -98.57 },
  { name: "UK", lat: 51.51, lon: -0.13 },
  { name: "Canada", lat: 56.13, lon: -106.34 },
  { name: "Netherlands", lat: 52.37, lon: 4.89 },
  { name: "Lithuania", lat: 54.69, lon: 25.28 },
  { name: "Germany", lat: 51.16, lon: 10.45 },
  { name: "UAE", lat: 25.20, lon: 55.27 },
  { name: "India", lat: 28.61, lon: 77.20 },
  { name: "Vietnam", lat: 21.02, lon: 105.83 },
  { name: "Singapore", lat: 1.35, lon: 103.81 },
  { name: "South Korea", lat: 37.56, lon: 126.97 },
  { name: "Japan", lat: 35.68, lon: 139.69 },
  { name: "Australia", lat: -33.86, lon: 151.20 },
];

const LEGS_13: RelayLeg[] = [
  [0, 2],  // USA -> Canada
  [2, 1],  // Canada -> UK
  [1, 3],  // UK -> Netherlands
  [3, 4],  // Netherlands -> Lithuania
  [4, 5],  // Lithuania -> Germany
  [5, 6],  // Germany -> UAE
  [6, 7],  // UAE -> India
  [7, 8],  // India -> Vietnam
  [8, 9],  // Vietnam -> Singapore
  [9, 12], // Singapore -> Australia
  [12, 10], // Australia -> South Korea
  [10, 11], // South Korea -> Japan
  [11, 0], // Japan -> USA
  [0, 1],  // USA -> UK
];

const LANDMASK_B64 = [
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADf//8AAf///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAB////D//////n/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gf/x////////wAAAAAbgAAB4AAAAAAPwAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAf//8A///////+AAAAB/ngAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAcH3Hv/5////////8AAAAA/gAAAAAAAAAAAAD4AAAAAAAAAAAA",
  "AAAAAAAAAAcIAAQP/AH///////+AAAAAPCAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAADwDAc+f+AP///////4AAAAAAAAAAAAAB4AAAAB/8AAAAAAAAAAA",
  "AAAAAAAAAAH9wc374AAAf/////8AAAAAAAAAAAAH4AAAA////AAAB/gAAAAAAAAAAAAAAAAwAAA/QAAAH/////8AAAAAAAAAAAAOAAAAP///wAAAAAAAAAAA",
  "AAAAAAAAAP8AYe+c3AAAD/////4AAAAAAAAAAAA4AAAH////++HgAOAAAAAAAAAAAAAAAfv+4+w/4gAAB/////wAAAAAAAAAAADwAHgH///////4AfgAAAAA",
  "gAAAAAAAAPf/4O4//9AAB/////wAAAAAAAAAAADwAPb////////4m//gAAAAAAAf+AAAAAA/+A8f//4AB////8gAAAAAAA/gAAAAAfv/////////////8AAA",
  "AAB///+H//H/+PeDwf+AA3////AAAAAAA//4AAAA8fv///////////////P8gAf////////A4CPz4H8AAP///wAAAAAAD///wADH/n3/////////////////",
  "8AD////////////34Z/wA///4AAAAAAAP///+M////n/////////////////+4E/////////////gD/8Af//gAAAAAAAf//5+P////f/////////////////",
  "fw/////////////6AD8YAf/wAAf8AAAA/8f+D///////////////////////AgEf///////////zw7/AAP/gAAP4AAAB/4/+f//////////////////////8",
  "AMAf//////////+DIA/gAH/gAAAAAAAH/z/////////////////////////+AAH///////////8AwgOAAD+AAAAAAAA//H/////////////////////////6",
  "AAP///////////wAA/AAAB+AAAAAAAB/+H//////////////////////nP+AAAH//z////////wAA/wAAAOAAAAAAAB//D/////////////////////+A/4A",
  "AAA/zAD///////gAA/4wAAAAAAAAAAB//Ab///////////////////+eDgAAAAABwAA///////4AA/94AAAAAAAAAYA5+A///////////////////4AAHAAA",
  "AAAAAAADcAAD//////4AAf/8AAAAAAAAA8AC+C///////////////////wAAfgAAAAAMAAAA///////wAf/8AAAAAAAAA4AO8H///////////////////AAA/gAA",
  "AABgAAAA///////8A///AAAAAAAAA8ANwH//////////////////8AAB/AAAAAEAAAAAf///////z///4AAAAAAAHOAEDv//////////////////+AAA+AAA",
  "AAAAAAABH///////x///8AAAAAAAHHAf/////////////////////6AA8AAAAAAAAAAAD///////x///8AAAAAAAGPz//////////////////////6AAwAAA",
  "AAAAAAAAD///////9///6AAAAAAAAPj//////////////////////6AAQAAAAAAAAAAAC///////////MAAAAAAAAYf//////////////////////7AAAAAA",
  "AAAAAAAABv////////+MNAAAAAAAAD///////////////////////zAAAAAAAAAAAAAAAH////////7gfgAAAAAAAf///////////////////////yAAAAAA",
  "AAAAAAAAAL/////////gCgAAAAAAAH///////////////////////iAAAAAAAAAAAAAAAP/////////pAAAAAAAAAD/////uP/x//////////////DAAAAAA",
  "AAAAAAAAAP/////////+AAAAAAAAAB//v//Gf/B/////////////+AAAAAAAAAAAAAAAAP////////8wAAAAAAAAAB//H/+AP+P/////////////8CAAAAAA",
  "AAAAAAAAAP////////wAAAAAAAAADj/jz/8AD/H/////////////4HgAAAAAAAAAAAAAAP////////gAAAAAAAAAH/4Bw/8AA/B////////////+APAAAAAA",
  "AAAAAAAAAP////////gAAAAAAAAAH/wA8f8Ph/g////////////8AAAAAAAAAAAAAAAAAP///////8AAAAAAAAAAH/gMHfJ///x///////////v4AMAAAAAA",
  "AAAAAAAAAP///////8AAAAAAAAAAH/AMCOP///h//////////+JwAMAAAAAAAAAAAAAAAH///////4AAAAAAAAAAH/AAAHH///g//////////8BwAIAAAAAA",
  "AAAAAAAAAH///////wAAAAAAAAAAH+AAYGH///w//////////+w4A4AAAAAAAAAAAAAAAD///////wAAAAAAAAAAAgf+ACBs//////////////g4D4AAAAAA",
  "AAAAAAAAAB///////wAAAAAAAAAAAj/+AAAA//////////////AYf4AAAAAAAAAAAAAAAA///////gAAAAAAAAAAB//8AAAA//////////////Ah2AAAAAAA",
  "AAAAAAAAAAP/////+AAAAAAAAAAAD//+AAAB//////////////gDwAAAAAAAAAAAAAAAAAH/////8AAAAAAAAAAAH///4GAB//////////////gDAAAAAAAA",
  "AAAAAAAAAAG/////4AAAAAAAAAAAP///8P4h//////////////wCAAAAAAAAAAAAAAAAAACf////4AAAAAAAAAAAP////v////////////////gAAAAAAAAA",
  "AAAAAAAAAABP//hgYAAAAAAAAAAAP//////3//P///////////wAAAAAAAAAAAAAAAAAAAAv//AAYAAAAAAAAAAAf//////9//H///////////wAAAAAAAAA",
  "AAAAAAAAAAB3/+AAcAAAAAAAAAAB///////4//h///////////gAAAAAAAAAAAAAAAAAAAAR/+AANAAAAAAAAAAD///////8//wH//////////AAAAAAAAAA",
  "AAAAAAAAAAAJ/+AAEAAAAAAAAAAH///////+f/0B/////////+AAAAAAAAAAAAAAAAAAAAAI/8AAAAAAAAAAAAAH///////+f/44Af///////+QAAAAAAAAA",
  "AAAAAAAAAAAAf8AAAAAAAAAAAAAP////////H//+AP///////4gAAAAAAAAAAAAAAAAAAAAAP8AAuAAAAAAAAAAP////////H///AD///v///ggAAAAAAAAA",
  "AAAAAAAAAAAAH+AABgAAAAAAAAAf////////n//+AD//4P//YAAAAAAAAAAAAAAAAAAAAAAAP+A4AYAAAAAAAAAP////////j//+AAf/4H/+AAAAAAAAAAAA",
  "AAAAgAAAAAAAH/B4ABwAAAAAAAAP////////h//8AAf/gD/8YAAAAAAAAAAAAAAAAAAAAAAAD/nwAD9AAAAAAAAP////////x//4AAf/AD/8QAAAAAAAAAAA",
  "AAAAAAAAAAAAAf/wAAAAAAAAAAAP////////4//gAAf+AD/+AAwAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAf////////4f+AAAf8AD//AAwAAAAAAAAA",
  "AAAAAAAAAAAAAAH/AAAAAAAAAAAf////////8f8AAAPwAAP/gAwAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAf////////+fgAAAPwAAP/gAwAAAAAAAAA",
  "AAAAAAAAAAAAAAA/AAAAAAAAAAAf/////////eAAAAHwAAP/gAMAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAf/////////gAAAAHwAAM/gACAAAAAAAAA",
  "AAAAAAAAAAAAAAADABAAAAAAAAAP/////////gYAAADwAAEfgAJAAAAAAAAAAAAAAAAAAAAAAAADgPfKAAAAAAAH/////////34AAADwAAIOABAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAyPf+AAAAAAAD//////////4AAADoAAIEACBAAAAAAAAAAAAAAAAAAAAAAAAA8///AAAAAAAB//////////wAAABIAAMAAAFAAAAAAAAA",
  "AAAAAAAAAAAAAAAAE///gAAAAAAB//////////wAAAAMAAEAAALgAAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAf/////////gAAAAMAADAAMCAAAAAAAAA",
  "AAAAAAAAAAAAAAAAA////gAAAAAAP/B///////gAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAACAA///////AAAAAAAAxgA+AAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAf///4AAAAAAAAAD/////+AAAAAAAAZgB4AAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAAAAAAAAD/////8AAAAAAAAMwH8AAAAAAAAAA",
  "AAAAAAAAAAAAAAAAB////8AAAAAAAAAH/////4AAAAAAAAHQf8AIAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAH/////gAAAAAAAAHgf88IAAAAAAAA",
  "AAAAAAAAAAAAAAAAD////+AAAAAAAAAH/////AAAAAAAAADwf8AAgAAAAAAAAAAAAAAAAAAAAAAAH/////4AAAAAAAAH/////AAAAAAAAABwP5wBwAAAAAAA",
  "AAAAAAAAAAAAAAAAH/////6AAAAAAAAD////+AAAAAAAAAB8P5wATwAAAAAAAAAAAAAAAAAAAAAAD//////4AAAAAAAB////8AAAAAAAAAA8AxQif+AAAAAA",
  "AAAAAAAAAAAAAAAAH//////8AAAAAAAB////4AAAAAAAAAAcAAIAD/gAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////4AAAAAAAAAAMAAIAI/ywAAAA",
  "AAAAAAAAAAAAAAAAH///////gAAAAAAA////4AAAAAAAAAADgAAAI/8BAAAAAAAAAAAAAAAAAAAAD///////gAAAAAAAf///4AAAAAAAAAAB+AAAA/4AIAAA",
  "AAAAAAAAAAAAAAAAB///////gAAAAAAAf///4AAAAAAAAAAAAmogAOMAAAAAAAAAAAAAAAAAAAAAB///////AAAAAAAAf///8AAAAAAAAAAAABCAAAGADAAA",
  "AAAAAAAAAAAAAAAAA///////AAAAAAAAf///8AAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAP///8AAAAAAAAAAAAAAAgCAAAAAA",
  "AAAAAAAAAAAAAAAAAf/////8AAAAAAAAf///+AQAAAAAAAAAAAAB+CAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAAf///+AQAAAAAAAAAAAAD8DAAAAAA",
  "AAAAAAAAAAAAAAAAAP/////4AAAAAAAA////+AwAAAAAAAAAAAA38DgAAAAAAAAAAAAAAAAAAAAAAH/////4AAAAAAAA////8BwAAAAAAAAAAAD/8DgAAAAA",
  "AAAAAAAAAAAAAAAAAB/////4AAAAAAAA////8PwAAAAAAAAAAAD//HwAABABAAAAAAAAAAAAAAAAAAf////4AAAAAAAA////wPgAAAAAAAAAAAP//3wAAAAC",
  "AAAAAAAAAAAAAAAAAAP////wAAAAAAAA////APgAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgAAAAAAAAAAAf///4AAAAA",
  "AAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgAAAAAAAAAAD////+AAIAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAP//+AfAAAAAAAAAAAf////+AAEAA",
  "AAAAAAAAAAAAAAAAAAP////AAAAAAAAAP///AfAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAP//+APAAAAAAAAAAA//////gAAAA",
  "AAAAAAAAAAAAAAAAAAf///gAAAAAAAAAH//+AOAAAAAAAAAAB//////wAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AEAAAAAAAAAAA//////4AAAA",
  "AAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAH//4AAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAH//4AAAAAAAAAAAAA//////4AAAA",
  "AAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAD//wAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAA",
  "AAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAA//AAAAAAAAAAAAAAP/////4AAAA",
  "AAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAA/+AAAAAAAAAAAAAAP/AP//wAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAA/4AAAAAAAAAAAAAAf8AG//gAAAA",
  "AAAAAAAAAAAAAAAAAA//3AAAAAAAAAAAAYAAAAAAAAAAAAAAAOAAF//gAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAABA",
  "AAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAgAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAQ",
  "AAAAAAAAAAAAAAAAAB//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABYAAAAcAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4",
  "AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAADQ",
  "AAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAHAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAOA",
  "AAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4A",
  "AAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAA",
  "AAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAH4AAAAAAB4HgAD8AAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAA//AAAD//////////wAAAAA",
  "AAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAf///4Af///////////AAAAAAAAAAAAAAAAAAAAAAAz4AAAAAAAAAAAAAAAPz////8B/////////////wAAA",
  "AAAAAAAAAAAAAAAAAA78AAAAAAAAAAA8/8///////wf/////////////+AAAAAAAAAAAAAAAAAAAAH9+AAAAAAAAZ////////////w////////////////4A",
  "AAAAAAAAAAAAAAAAAAB+AAAAAAAB//////////////////////////////4AAAAAAAAABmAAB8f+HB/+AAAAAAAP//////////////////////////////gA",
  "AAAAAAAP/c/oAf/////4AAAAAAAP/////////////////////////////8AAAAAAAD/////////////gAAAAAAB//////////////////////////////wAA",
  "AAAAAD////////////wAAAAAAP///////////////////////////////wAAAAAD/////////////4AAAAAAD////////////////////////////////wAA",
  "AADh/////////////AAAAB8A/////////////////////////////////+AAAAA4Af///////////gAAAH+AA///////////////////////////////+AAA",
  "AAAAAH///////////+A/A/wAA///////////////////////////////8AAAAAAAf//////////////gAAAf////////////////////////////////+AAA",
  "AAAAH///////////////h////////////////////////////////////wAAAAAAP/////////////////////////////////////////////////////gA",
  "+/gAAH/////////////////////////////////////////////////////8/////v//////////////////////////////////////////////////////",
  "////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////",
  "////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////",
].join("");

const LANDMASK_W = 360;
const LANDMASK_H = 180;

function base64ToBytes(b64: string): Uint8Array {
  const binary =
    typeof atob === "function"
      ? atob(b64)
      : Buffer.from(b64, "base64").toString("binary");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

let landBits: Uint8Array | null = null;
function getLandBits(): Uint8Array {
  if (!landBits) landBits = base64ToBytes(LANDMASK_B64);
  return landBits;
}

function isLand(lat: number, lon: number): boolean {
  const bits = getLandBits();
  let col = Math.floor(lon + 180 + 28);
  col = col % LANDMASK_W;
  if (col < 0) col += LANDMASK_W;
  let row = Math.floor(90 - lat);
  if (row < 0) row = 0;
  if (row >= LANDMASK_H) row = LANDMASK_H - 1;
  const idx = row * LANDMASK_W + col;
  const byte = bits[idx >> 3];
  return ((byte >> (7 - (idx % 8))) & 1) === 1;
}

function buildDots(): { lat: number; lon: number }[] {
  const dots: { lat: number; lon: number }[] = [];
  const latStep = 1.6;
  for (let lat = -89; lat <= 89; lat += latStep) {
    const circumferenceFactor = Math.max(Math.cos((lat * Math.PI) / 180), 0.05);
    const lonStep = Math.min(1.6 / circumferenceFactor, 6);
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (isLand(lat, lon)) dots.push({ lat, lon });
    }
  }
  return dots;
}

const DOTS = buildDots();

export function HeroOrangeGlobe({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const dimsRef = useRef({ W: 0, H: 0, R: 0 });
  const rotationRef = useRef(0);
  const autoSpeedRef = useRef(0.012);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const dragVelRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const focusRafRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [pinStyles, setPinStyles] = useState<PinStyle[]>(() =>
    LOCATIONS_13.map(() => ({ visible: false, opacity: 0, leftPercent: 50, topPercent: 50 }))
  );

  const project = useCallback((lat: number, lon: number): Point3D => {
    const { W, H, R } = dimsRef.current;
    const phi = ((90 - lat) * Math.PI) / 180;
    const theta = (lon * Math.PI) / 180 + rotationRef.current;

    const x3 = Math.sin(phi) * Math.sin(theta);
    const y3 = Math.cos(phi);
    const z3 = Math.sin(phi) * Math.cos(theta);

    // 1. Tilt X (forward/back) for optimal 3D perspective
    const tiltX = (15 * Math.PI) / 180;
    const y3_x = y3 * Math.cos(tiltX) - z3 * Math.sin(tiltX);
    const z3_x = y3 * Math.sin(tiltX) + z3 * Math.cos(tiltX);

    // 2. Tilt Z (left/right) Earth's natural tilt
    const tiltZ = (-23.5 * Math.PI) / 180;
    const x3_z = x3 * Math.cos(tiltZ) - y3_x * Math.sin(tiltZ);
    const y3_z = x3 * Math.sin(tiltZ) + y3_x * Math.cos(tiltZ);

    return {
      x: W / 2 + x3_z * R,
      y: H / 2 - y3_z * R,
      z: z3_x,
      xPercent: 50 + x3_z * 44, // 44% is R / W
      yPercent: 50 - y3_z * 44,
      visibleScale: (z3_x + 1) / 2,
    };
  }, []);

  const resize = useCallback(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const rect = wrap.getBoundingClientRect();
    const w = wrap.clientWidth || rect.width;
    const h = wrap.clientHeight || rect.height;
    if (w === 0 || h === 0) return;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * DPR;
    canvas.height = h * DPR;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctxRef.current = ctx;
    dimsRef.current = {
      W: w,
      H: h,
      R: Math.min(w, h) * 0.44, // 44% radius leaves plenty of margin for badges
    };
  }, []);

  const drawGlobe = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const { W, H, R } = dimsRef.current;

    ctx.clearRect(0, 0, W, H);

    // 1. Sphere background with warm core Softree Orange glow
    const sphereGrad = ctx.createRadialGradient(
      W / 2 - R * 0.25,
      H / 2 - R * 0.25,
      0,
      W / 2,
      H / 2,
      R
    );
    sphereGrad.addColorStop(0, "rgba(255, 107, 0, 0.18)"); // bright warm orange core
    sphereGrad.addColorStop(0.55, "rgba(255, 88, 18, 0.06)");
    sphereGrad.addColorStop(1, "rgba(10, 8, 6, 0.75)");

    ctx.beginPath();
    ctx.arc(W / 2, H / 2, R, 0, Math.PI * 2);
    ctx.fillStyle = sphereGrad;
    ctx.fill();

    // Subtle orange sphere edge outline
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, R, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 107, 0, 0.32)";
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // 2. Longitude meridians
    ctx.strokeStyle = "rgba(255, 107, 0, 0.06)";
    for (let lo = -150; lo <= 180; lo += 30) {
      ctx.beginPath();
      let started = false;
      for (let l = -89; l <= 89; l += 3) {
        const p = project(l, lo);
        if (p.z < -0.05) {
          started = false;
          continue;
        }
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // 3. Glowing Softree Orange Landmass Dots
    for (const d of DOTS) {
      const p = project(d.lat, d.lon);
      if (p.z < -0.1) continue;
      const alpha = 0.35 + p.visibleScale * 0.65;
      const size = 1.4 + p.visibleScale * 1.4;
      ctx.fillStyle = `rgba(255, 107, 0, ${alpha.toFixed(2)})`; // Softree vibrant orange #FF6B00
      ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
    }

    // 4. Shooting Star Relay Arcs between countries
    const now = performance.now() / 1000;
    LEGS_13.forEach(([aIdx, bIdx], i) => {
      const a = LOCATIONS_13[aIdx];
      const b = LOCATIONS_13[bIdx];
      if (!a || !b) return;
      const pa = project(a.lat, a.lon);
      const pb = project(b.lat, b.lon);
      if (pa.z < 0.05 || pb.z < 0.05) return;

      const mx = (pa.x + pb.x) / 2;
      const my = (pa.y + pb.y) / 2;
      const dx = pb.x - pa.x;
      const dy = pb.y - pa.y;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = -dy / dist;
      const ny = dx / dist;
      const bulge = Math.min(dist * 0.35, 60);
      const cx = mx - nx * bulge;
      const cy = my - ny * bulge - bulge * 0.3;

      const loopDuration = 1.7;
      const t = (now * 0.45 + i * 0.15) % loopDuration;
      const headT = Math.min(t, 1);
      const tailT = Math.max(0, t - 0.7);

      if (tailT >= 1) return;

      const steps = 30;
      for (let j = 0; j < steps; j++) {
        const fraction1 = j / steps;
        const fraction2 = (j + 1) / steps;
        const t1 = headT - fraction1 * (headT - tailT);
        const t2 = headT - fraction2 * (headT - tailT);
        if (t1 <= 0 && t2 <= 0) break;

        const st1 = Math.max(0, t1);
        const st2 = Math.max(0, t2);
        const omt1 = 1 - st1;
        const x1 = omt1 * omt1 * pa.x + 2 * omt1 * st1 * cx + st1 * st1 * pb.x;
        const y1 = omt1 * omt1 * pa.y + 2 * omt1 * st1 * cy + st1 * st1 * pb.y;
        const omt2 = 1 - st2;
        const x2 = omt2 * omt2 * pa.x + 2 * omt2 * st2 * cx + st2 * st2 * pb.x;
        const y2 = omt2 * omt2 * pa.y + 2 * omt2 * st2 * cy + st2 * st2 * pb.y;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        const alpha = Math.max(0, 1 - fraction1);
        const thickness = Math.max(0.2, 2.5 - fraction1 * 2.3);
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = thickness;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Small leading comet head dot
      if (headT > 0 && headT < 1) {
        const omt = 1 - headT;
        const tx = omt * omt * pa.x + 2 * omt * headT * cx + headT * headT * pb.x;
        const ty = omt * omt * pa.y + 2 * omt * headT * cy + headT * headT * pb.y;
        ctx.beginPath();
        ctx.arc(tx, ty, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
      }
    });
  }, [project]);

  const updatePinStyles = useCallback(() => {
    setPinStyles(
      LOCATIONS_13.map((loc) => {
        const p = project(loc.lat, loc.lon);
        // Only visible on front hemisphere (z >= 0.30), smoothly fading out before reaching silhouette edge
        const opacity = Math.max(0, Math.min(1, (p.z - 0.30) / 0.20));
        return {
          visible: opacity > 0.05,
          opacity: Number(opacity.toFixed(2)),
          leftPercent: Number(p.xPercent.toFixed(2)),
          topPercent: Number((p.yPercent - 3).toFixed(2)),
        };
      })
    );
  }, [project]);

  useEffect(() => {
    resize();
    const wrap = wrapRef.current;
    let ro: ResizeObserver | null = null;
    if (wrap && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        resize();
      });
      ro.observe(wrap);
    }
    window.addEventListener("resize", resize);

    function tick() {
      if (!draggingRef.current) {
        rotationRef.current += autoSpeedRef.current + dragVelRef.current;
        dragVelRef.current *= 0.92;
      }
      drawGlobe();
      updatePinStyles();
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (focusRafRef.current) cancelAnimationFrame(focusRafRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [drawGlobe, updatePinStyles, resize]);

  const focusLocation = useCallback((index: number) => {
    const nextIndex = (index + LOCATIONS_13.length) % LOCATIONS_13.length;
    setActiveIndex(nextIndex);
    const target = (-LOCATIONS_13[nextIndex].lon * Math.PI) / 180;

    let diff = target - (rotationRef.current % (Math.PI * 2));
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const start = rotationRef.current;
    const goal = rotationRef.current + diff;
    const duration = 700;
    const t0 = performance.now();

    if (focusRafRef.current) cancelAnimationFrame(focusRafRef.current);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    autoSpeedRef.current = 0;

    function step(now: number) {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      rotationRef.current = start + (goal - start) * eased;
      if (t < 1) {
        focusRafRef.current = requestAnimationFrame(step);
      } else {
        focusRafRef.current = null;
        resumeTimerRef.current = setTimeout(() => {
          autoSpeedRef.current = 0.012;
        }, 1500);
      }
    }
    focusRafRef.current = requestAnimationFrame(step);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = true;
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    rotationRef.current += dx * 0.005;
    dragVelRef.current = dx * 0.0006;
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className={`flex flex-col items-center w-full ${className}`}>
      <div
        ref={wrapRef}
        className="relative select-none aspect-square w-full flex items-center justify-center"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="w-full h-full block cursor-grab active:cursor-grabbing touch-none relative z-10"
          style={{ aspectRatio: "1 / 1" }}
        />

        {/* 13 Country Pin Labels */}
        {LOCATIONS_13.map((loc, i) => {
          const style = pinStyles[i];
          if (!style || !style.visible) return null;
          const isActive = i === activeIndex;
          return (
            <div
              key={loc.name}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full transition-opacity duration-150 z-20"
              style={{
                left: `${style.leftPercent}%`,
                top: `${style.topPercent}%`,
                opacity: style.opacity,
              }}
            >
              {/* Pill Container with Location Pin Icon matching reference */}
              <div
                className={`relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border shadow-[0_4px_16px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-colors duration-200 ${
                  isActive
                    ? "bg-[#f2ede7] border-[#f2ede7]"
                    : "bg-[#141210]/95 border-[#FF5812]/45"
                }`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="#FF5812" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 shrink-0">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" fill="#FF5812" />
                </svg>
                <span
                  className={`text-[11px] sm:text-[12px] font-bold tracking-wide whitespace-nowrap ${
                    isActive ? "text-[#141311]" : "text-white"
                  }`}
                >
                  {loc.name}
                </span>

                {/* Stem line down to globe surface */}
                <span
                  className={`absolute left-1/2 -bottom-3.5 w-[1px] h-3.5 -translate-x-1/2 ${
                    isActive ? "bg-[#FF6B00]" : "bg-white/40"
                  }`}
                  aria-hidden="true"
                />

                {/* Surface pin anchor dot */}
                <span
                  className={`absolute left-1/2 -bottom-4 w-2 h-2 rounded-full border -translate-x-1/2 translate-y-1/2 ${
                    isActive
                      ? "border-[#FF6B00] bg-[#FF6B00]"
                      : "border-white/60 bg-[#FF6B00]"
                  }`}
                  aria-hidden="true"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Countries served & switcher bar */}
      <div className="w-full mt-2 border-t border-white/[0.08] pt-3 flex items-center justify-between gap-4">
        <div className="text-[#f2ede7] text-[14px] sm:text-[15px] font-semibold whitespace-nowrap">
          13+ countries served
        </div>
        <div className="flex items-center gap-2 sm:gap-2.5 bg-[#141311] px-2 py-[3px] rounded-full border border-white/[0.08] whitespace-nowrap">
          <button
            type="button"
            aria-label="Previous location"
            onClick={() => focusLocation(activeIndex - 1)}
            className="bg-transparent border-none text-[#f2ede7] hover:bg-[#2a2620] cursor-pointer w-7 h-7 flex items-center justify-center rounded-full text-base transition-colors"
          >
            &#8249;
          </button>
          <div className="min-w-[100px] sm:min-w-[120px] text-center text-white text-[14px] sm:text-[15px] font-bold">
            {LOCATIONS_13[activeIndex]?.name}
          </div>
          <button
            type="button"
            aria-label="Next location"
            onClick={() => focusLocation(activeIndex + 1)}
            className="bg-transparent border-none text-[#f2ede7] hover:bg-[#2a2620] cursor-pointer w-7 h-7 flex items-center justify-center rounded-full text-base transition-colors"
          >
            &#8250;
          </button>
        </div>
      </div>
    </div>
  );
}

export default HeroOrangeGlobe;
