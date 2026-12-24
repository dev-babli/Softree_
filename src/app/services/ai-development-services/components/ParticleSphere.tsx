"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
uniform float uTime;
uniform vec3 uMouse;
attribute float size;
varying float vDistance;

void main() {
  vec3 pos = position;
  
  // Convert position to world space to match un-rotated mouse
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  
  // Center of globe in world space
  vec4 center = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  
  // Globe radius in world space (base radius 1.75 * scale)
  float currentScale = length(modelMatrix[0].xyz);
  float actualRadius = 1.75 * currentScale;
  
  // Calculate distance from mouse to globe center
  float mouseDistFromCenter = distance(uMouse.xy, center.xy);
  
  // Fade out the effect when the mouse leaves the globe
  float hoverStrength = 1.0 - smoothstep(actualRadius * 0.95, actualRadius * 1.1, mouseDistFromCenter);
  
  // Calculate distance to mouse in 2D space (screen plane) using world coordinates
  float dist = distance(worldPos.xy, uMouse.xy);
  
  // Repulsion effect (bulge outwards from sphere center)
  float maxDist = 1.2; // Radius of effect
  if (dist < maxDist && hoverStrength > 0.0) {
    float force = (maxDist - dist) / maxDist; // 0 to 1
    
    // Push outwards from the center of the sphere
    vec3 outwardDir = normalize(pos);
    
    // Apply smooth easing to the force
    force = smoothstep(0.0, 1.0, force);
    
    // Normal expand (not too much), masked by whether mouse is on globe
    pos += outwardDir * force * 0.28 * hoverStrength; 
  }

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  
  // Size attenuation
  gl_PointSize = size * (300.0 / -mvPosition.z);
  
  // Pass distance for color fading, pushing it out of range if mouse is not on globe
  vDistance = mix(10.0, dist, hoverStrength);
}
`;

const fragmentShader = `
varying float vDistance;

void main() {
  // Circular particle
  vec2 xy = gl_PointCoord.xy - vec2(0.5);
  float ll = length(xy);
  if (ll > 0.5) discard;
  
  // Soft edge
  float alpha = (0.5 - ll) * 2.0;
  
  // Base vibrant Softree orange with golden highlight
  vec3 baseOrange = vec3(1.0, 0.42, 0.05);
  vec3 warmGold = vec3(1.0, 0.78, 0.25);
  
  float highlight = smoothstep(1.5, 0.2, vDistance);
  vec3 color = mix(baseOrange, warmGold, highlight * 0.55);
  
  gl_FragColor = vec4(color, alpha * 0.85);
}
`;

const auroraVertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const auroraFragmentShader = `
uniform float uTime;
varying vec2 vUv;

// Simplex 2D noise
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = vUv;
  
  // Map x from -1 to 1
  float x = uv.x * 2.0 - 1.0;
  float y = uv.y;
  
  // Create upward curving flare shape (parabolic)
  float curve = y - 0.2 - (x * x * 0.5);
  // Intensity is highest at the bottom and center, fade out as it enters the globe
  float baseShape = 1.0 - smoothstep(-0.2, 0.7, curve);
  
  // Fanning and curving out effect for the noise coordinates
  // As Y increases, the streaks will visually bend outwards like radiating fire
  float fanX = x * (1.0 - pow(y, 1.2) * 0.7); 
  
  // Vertical flowing radiating streaks - SLOWED DOWN
  float n1 = snoise(vec2(fanX * 5.0, y * 2.5 - uTime * 0.15));
  float n2 = snoise(vec2(fanX * 10.0, y * 4.0 - uTime * 0.25));
  float streaks = (n1 * 0.7 + n2 * 0.3) * 0.5 + 0.5;
  
  // Emphasize the streaks
  streaks = smoothstep(0.2, 0.8, streaks);
  
  // Combine shape and streaks
  float intensity = baseShape * baseShape * (0.2 + 0.8 * streaks);
  
  // Fade out sharply at the very bottom edge so it doesn't clip
  intensity *= smoothstep(0.0, 0.1, y);
  // Soft top fade - fade out completely before reaching the center of the globe
  // The bottom of the globe is around y=0.5, so we fade out right after it enters the globe
  intensity *= smoothstep(0.7, 0.4, y);
  
  // Slightly wider horizontal fade
  intensity *= smoothstep(1.0, 0.4, abs(x));
  
  // Color mapping: Radiant Orange in center, Fiery Amber/Red-Orange on flanks
  float isFlank = smoothstep(0.1, 0.7, abs(x));
  
  vec3 colorCenter = vec3(1.0, 0.42, 0.05); // Luminous Softree orange
  vec3 colorFlank = vec3(1.0, 0.18, 0.02); // Deep fiery red-orange
  
  vec3 color = mix(colorCenter, colorFlank, isFlank);
  
  // Add a bright golden-amber core at the very bottom center
  float core = smoothstep(0.6, 1.0, intensity) * (1.0 - isFlank);
  color += vec3(1.0, 0.82, 0.45) * core;
  
  // Make it more transparent/soft (less solid)
  float alpha = intensity * 0.7;
  
  gl_FragColor = vec4(color, alpha);
}
`;

function AuroraBackground({ scale = 1.0, radius = 1.75 }: { scale?: number; radius?: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.needsUpdate = true;
    }
  }, []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  const uniforms = useMemo(() => ({
    uTime: { value: 0 }
  }), []);

  return (
    <mesh position={[0, -radius * scale, -5]} scale={[scale, scale, 1]}>
      {/* Increased width and placed firmly behind the sphere (z=-5) */}
      <planeGeometry args={[14, 6, 32, 32]} />
      <shaderMaterial
        key="aurora-shader-orange-v5"
        ref={materialRef}
        vertexShader={auroraVertexShader}
        fragmentShader={auroraFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function ShaderParticles({ count = 150000, radius = 1.75, scale = 1.0 }: { count?: number; radius?: number; scale?: number }) {
  const points = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { pointer, viewport } = useThree();
  const mousePos = useRef(new THREE.Vector3(0, 0, 0));

  const [positions, sizes] = useMemo(() => {
    const p = new Float32Array(count * 3);
    const s = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Golden ratio spiral for even spherical distribution
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      
      const r = radius * (0.95 + Math.random() * 0.05);

      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
      
      s[i] = Math.random() * 0.03 + 0.01;
    }
    return [p, s];
  }, [count, radius]);

  useFrame((state, delta) => {
    if (points.current) {
      // Spin from left to right purely horizontally
      points.current.rotation.y += delta * 0.08;
    }
    
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      
      // Convert pointer to 3D space
      const x = (pointer.x * viewport.width) / 2;
      const y = (pointer.y * viewport.height) / 2;
      
      // Interpolate mouse position for smooth movement
      mousePos.current.x += (x - mousePos.current.x) * 0.1;
      mousePos.current.y += (y - mousePos.current.y) * 0.1;
      // Bring mouse slightly forward so it pushes the front of the sphere
      mousePos.current.z = 2.0; 
      
      // Pass the un-rotated world-space mouse directly to the shader
      materialRef.current.uniforms.uMouse.value.copy(mousePos.current);
    }
  });

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector3() }
  }), []);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.needsUpdate = true;
    }
  }, []);

  return (
    <points ref={points} scale={[scale, scale, scale]} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        key="particle-shader-orange-v5"
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export interface ParticleSphereProps {
  radius?: number;
  maxDesktopRatio?: number;
  className?: string;
}

function SphereScene({
  radius = 1.75,
  maxDesktopRatio = 0.26,
}: {
  radius?: number;
  maxDesktopRatio?: number;
}) {
  const { viewport, size } = useThree();
  const isThreeColumn = size.width >= 1024;

  const scale = useMemo(() => {
    const targetDiameter = radius * 2;
    // On tablet landscape / laptop / desktop (Canvas width >= 1024px, matching Tailwind `lg:`):
    // Ensure globe diameter does NOT exceed maxDesktopRatio of viewport width (default 26%)
    // This strictly ensures zero overlap with the left and right text columns!
    if (isThreeColumn) {
      const maxAllowedWidth = viewport.width * maxDesktopRatio;
      if (targetDiameter > maxAllowedWidth) {
        return maxAllowedWidth / targetDiameter;
      }
      return 1.0;
    }

    // On mobile / stacked tablet (< 1024px), scale down so sphere takes ~75% of width
    if (viewport.width < targetDiameter * 1.15) {
      return (viewport.width * 0.75) / targetDiameter;
    }
    return 1.0;
  }, [viewport.width, radius, maxDesktopRatio, isThreeColumn]);

  const positionY = useMemo(() => {
    if (!isThreeColumn) {
      return 0.1;
    }
    return 0;
  }, [isThreeColumn]);

  return (
    <group position={[0, positionY, 0]}>
      {/* Layer 2: Aurora */}
      <AuroraBackground scale={scale} radius={radius} />
      {/* Layer 3: Particle Sphere */}
      <ShaderParticles count={150000} radius={radius} scale={scale} />
    </group>
  );
}

export default function ParticleSphere({
  radius = 1.75,
  maxDesktopRatio = 0.26,
  className = "",
}: ParticleSphereProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className={`absolute inset-0 w-full h-full bg-[#050505] ${className}`} />;
  }

  return (
    <div className={`absolute inset-0 w-full h-full ${className}`}>
      <Canvas 
        key="orange-canvas-remount-v5"
        camera={{ position: [0, 0, 5], fov: 60 }} 
        dpr={[1, 2]}
        style={{ pointerEvents: "auto" }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#000000", 3, 10]} />
        <SphereScene radius={radius} maxDesktopRatio={maxDesktopRatio} />
      </Canvas>
    </div>
  );
}
