'use client';

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useId,
  type ReactElement,
} from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Zap } from 'lucide-react';
import TrustStrip from '@/components/sections/TrustStrip';
import { typography } from '@/lib/typography';

/* -------------------------------------------------------------------------- */
/*                                Utility: cn                                 */
/* -------------------------------------------------------------------------- */

function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export interface NetworkNodeItem {
  id: string;
  name: string;
  symbol: string;
  badge: string;
  capability: string;
  layer: string;
  color: string;
  accentBg: string;
  icon: (props: { className?: string }) => ReactElement;
  position: {
    top: number;
    left: number;
  };
  description: string;
}

/* -------------------------------------------------------------------------- */
/*                            Technology SVG Icons                            */
/* -------------------------------------------------------------------------- */

function OpenAiIcon({ className = 'w-6 h-6' }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" style={{ color: '#10A37F' }}>
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

function LangGraphIcon({ className = 'w-6 h-6' }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="2.5" fill="#38BDF8" fillOpacity="0.2" />
      <circle cx="18" cy="6" r="2.5" fill="#38BDF8" fillOpacity="0.2" />
      <circle cx="12" cy="18" r="2.5" fill="#38BDF8" fillOpacity="0.2" />
      <path d="M8.5 6h7" />
      <path d="M7.2 8.2L10.8 15.8" />
      <path d="M16.8 8.2L13.2 15.8" />
    </svg>
  );
}

function AnthropicIcon({ className = 'w-6 h-6' }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" style={{ color: '#D97757' }}>
      <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017L3.674 20H0L6.57 3.52zm4.132 9.959L8.453 7.687 6.205 13.48h4.496z" />
    </svg>
  );
}

function AzureAiIcon({ className = 'w-6 h-6' }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M13.05 4.24L6.56 18.05L2.02 18.05L7.02 9.21L13.05 4.24Z" fill="#0078D4" />
      <path d="M14.12 5.47L11.27 12.16L16.53 18.05L21.98 18.05L14.12 5.47Z" fill="#50E6FF" />
    </svg>
  );
}

function CrewAiIcon({ className = 'w-6 h-6' }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="3" fill="#F59E0B" fillOpacity="0.2" />
      <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
      <circle cx="5" cy="10" r="2" />
      <circle cx="19" cy="10" r="2" />
    </svg>
  );
}

function GeminiIcon({ className = 'w-6 h-6' }: { className?: string }): ReactElement {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="50%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12.3 7.3 16.7 11.7 22 12C16.7 12.3 12.3 16.7 12 22C11.7 16.7 7.3 12.3 2 12C7.3 11.7 11.7 7.3 12 2Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                           AI App Tech Nodes                                */
/* -------------------------------------------------------------------------- */

const TECH_NODES: NetworkNodeItem[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    symbol: 'GPT',
    badge: 'LLM Engine',
    capability: 'Tool Calling',
    layer: 'Reasoning',
    color: '#10A37F',
    accentBg: 'rgba(16, 163, 127, 0.12)',
    icon: OpenAiIcon,
    position: { left: 18, top: 25 },
    description: 'Core reasoning, structured outputs, and parallel function calling for AI apps.',
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    symbol: 'LG',
    badge: 'Orchestration',
    capability: 'Stateful Graphs',
    layer: 'Control',
    color: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    icon: LangGraphIcon,
    position: { left: 12, top: 50 },
    description: 'Cyclic LLM workflows with shared state and human-in-the-loop controls.',
  },
  {
    id: 'anthropic',
    name: 'Anthropic Claude',
    symbol: 'CLAUDE',
    badge: 'Reasoning LLM',
    capability: '200K Context',
    layer: 'Planning',
    color: '#D97757',
    accentBg: 'rgba(217, 119, 87, 0.12)',
    icon: AnthropicIcon,
    position: { left: 20, top: 75 },
    description: 'Complex multi-step planning, code synthesis, and API tool execution.',
  },
  {
    id: 'azure',
    name: 'Azure AI',
    symbol: 'AZURE',
    badge: 'Cloud AI',
    capability: 'Enterprise RAG',
    layer: 'Security',
    color: '#0078D4',
    accentBg: 'rgba(0, 120, 212, 0.12)',
    icon: AzureAiIcon,
    position: { left: 82, top: 25 },
    description: 'Enterprise knowledge retrieval, identity governance, and cloud AI hosting.',
  },
  {
    id: 'crewai',
    name: 'CrewAI',
    symbol: 'CREW',
    badge: 'Agent Roles',
    capability: 'Task Delegation',
    layer: 'Swarm',
    color: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    icon: CrewAiIcon,
    position: { left: 88, top: 50 },
    description: 'Role-based AI agent teams collaborating across application workflows.',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    symbol: 'GEMINI',
    badge: 'Multimodal',
    capability: 'Long Context',
    layer: 'Synthesis',
    color: '#4285F4',
    accentBg: 'rgba(66, 133, 244, 0.12)',
    icon: GeminiIcon,
    position: { left: 80, top: 75 },
    description: 'Multimodal reasoning across documents, codebases, and enterprise data.',
  },
];

/* -------------------------------------------------------------------------- */
/*                        Component: Starfield Canvas                         */
/* -------------------------------------------------------------------------- */

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
  speed: number;
  layer: number;
}

function StarfieldCanvas({
  starCount = 120,
  interactive = true,
}: {
  starCount?: number;
  interactive?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    const stars: Star[] = Array.from({ length: starCount }, () => {
      const baseAlpha = 0.2 + Math.random() * 0.7;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.5 + Math.random() * 1.5,
        alpha: baseAlpha,
        baseAlpha,
        speed: 0.005 + Math.random() * 0.02,
        layer: 1 + Math.floor(Math.random() * 3),
      };
    });

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      const targetOffsetX = interactive ? mouseRef.current.x * 20 : 0;
      const targetOffsetY = interactive ? mouseRef.current.y * 20 : 0;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.alpha =
          star.baseAlpha + Math.sin(time * star.speed * 100 + i) * (star.baseAlpha * 0.4);

        const offsetX = targetOffsetX / star.layer;
        const offsetY = targetOffsetY / star.layer;

        ctx.beginPath();
        ctx.arc(star.x + offsetX, star.y + offsetY, star.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.08, Math.min(1, star.alpha))})`;
        if (star.radius > 1.2) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const halfW = width / 2;
      const halfH = height / 2;
      mouseRef.current = {
        x: (e.clientX - halfW) / halfW,
        y: (e.clientY - halfH) / halfH,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [starCount, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-60 transition-opacity duration-300"
      aria-hidden="true"
    />
  );
}

/* -------------------------------------------------------------------------- */
/*                       Component: Central Squircle Icon Hub                 */
/* -------------------------------------------------------------------------- */

function SquircleHub({ isHoveredByNode }: { isHoveredByNode?: boolean }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setTilt({
      x: ((y - centerY) / centerY) * -10,
      y: ((x - centerX) / centerX) * 12,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <div
      className="relative flex items-center justify-center p-2 z-20"
      style={{ perspective: '800px' }}
    >
      {/* Outer ambient orange-red glow */}
      <div
        className={cn(
          'absolute -inset-10 rounded-full bg-[#FF5812]/35 blur-3xl transition-[transform,opacity] duration-300 pointer-events-none',
          isHoveredByNode ? 'scale-125 opacity-95 blur-[50px]' : 'scale-100 opacity-70'
        )}
      />

      {/* Main Squircle Container */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className={cn(
          'relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-[24px] sm:rounded-[28px] cursor-pointer select-none',
          'bg-gradient-to-b from-[#FF7A1A] via-[#FF5812] to-[#D92D20]',
          'shadow-[0_16px_50px_rgba(255,88,18,0.5)] border border-[#FF9A52]/60',
          'transition-[box-shadow,transform] duration-200 active:scale-95'
        )}
      >
        {/* Subtle top edge highlight */}
        <div className="absolute inset-x-4 top-1.5 h-[2px] rounded-full bg-white/50 blur-[0.5px]" />

        {/* Center Iconic Solid Black Lightning Bolt */}
        <div className="relative flex items-center justify-center">
          <Zap
            className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 fill-neutral-950 text-neutral-950 drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]"
            strokeWidth={1.5}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                     Component: SVG Circuit Board Traces                    */
/* -------------------------------------------------------------------------- */

function CircuitBoardTraces({ activeNodeId }: { activeNodeId: string | null }) {
  const glowId = useId();

  const traces = [
    {
      id: 'openai',
      path: 'M 180 130 L 300 130 L 370 200 L 415 200 L 445 230',
      color: '#10A37F',
      pulseSpeed: '2.8s',
      pulseBegin: '0s',
    },
    {
      id: 'langgraph',
      path: 'M 120 260 L 260 260 L 290 290 L 370 290 L 400 260 L 445 260',
      color: '#38BDF8',
      pulseSpeed: '3.2s',
      pulseBegin: '0.5s',
    },
    {
      id: 'anthropic',
      path: 'M 200 390 L 310 390 L 370 330 L 415 330 L 445 290',
      color: '#D97757',
      pulseSpeed: '3.0s',
      pulseBegin: '1.0s',
    },
    {
      id: 'azure',
      path: 'M 820 130 L 700 130 L 630 200 L 585 200 L 555 230',
      color: '#0078D4',
      pulseSpeed: '2.7s',
      pulseBegin: '0.2s',
    },
    {
      id: 'crewai',
      path: 'M 880 260 L 740 260 L 710 290 L 630 290 L 600 260 L 555 260',
      color: '#F59E0B',
      pulseSpeed: '3.4s',
      pulseBegin: '0.8s',
    },
    {
      id: 'gemini',
      path: 'M 800 390 L 690 390 L 630 330 L 585 330 L 555 290',
      color: '#4285F4',
      pulseSpeed: '3.1s',
      pulseBegin: '1.4s',
    },
  ];

  const solderVias = [
    { x: 300, y: 130 },
    { x: 370, y: 200 },
    { x: 415, y: 200 },
    { x: 260, y: 260 },
    { x: 290, y: 290 },
    { x: 370, y: 290 },
    { x: 400, y: 260 },
    { x: 310, y: 390 },
    { x: 370, y: 330 },
    { x: 415, y: 330 },

    { x: 700, y: 130 },
    { x: 630, y: 200 },
    { x: 585, y: 200 },
    { x: 740, y: 260 },
    { x: 710, y: 290 },
    { x: 630, y: 290 },
    { x: 600, y: 260 },
    { x: 690, y: 390 },
    { x: 630, y: 330 },
    { x: 585, y: 330 },
  ];

  return (
    <svg
      viewBox="0 0 1000 520"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Decorative Hardware Solder Vias */}
      <g fill="none">
        {solderVias.map((via, idx) => (
          <g key={idx}>
            <circle cx={via.x} cy={via.y} r="4.5" fill="#0C0D12" stroke="#2B2F3D" strokeWidth="1.5" />
            <circle cx={via.x} cy={via.y} r="1.75" fill="#F59E0B" fillOpacity="0.7" />
          </g>
        ))}
      </g>

      {/* Primary PCB Traces */}
      {traces.map((trace) => {
        const isActive = activeNodeId === trace.id;
        return (
          <g key={trace.id}>
            <path
              d={trace.path}
              fill="none"
              stroke="#1C1F2B"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={trace.path}
              fill="none"
              stroke={isActive ? trace.color : 'rgba(245, 158, 11, 0.28)'}
              strokeWidth={isActive ? '2' : '1.5'}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors duration-200"
            />
            <path
              d={trace.path}
              fill="none"
              stroke={isActive ? trace.color : '#F59E0B'}
              strokeWidth={isActive ? '3' : '2'}
              strokeDasharray="45 280"
              strokeLinecap="round"
              filter={`url(#${glowId})`}
            >
              <animate
                attributeName="stroke-dashoffset"
                values="325; 0"
                dur={isActive ? '1.6s' : trace.pulseSpeed}
                begin={trace.pulseBegin}
                repeatCount="indefinite"
              />
            </path>
            <circle r={isActive ? '4' : '3'} fill="#FFFFFF" filter={`url(#${glowId})`}>
              <animateMotion
                path={trace.path}
                dur={isActive ? '1.6s' : trace.pulseSpeed}
                begin={trace.pulseBegin}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        );
      })}

      {/* Golden Hardware Terminal Pins on Left and Right of Squircle */}
      <g fill="#F59E0B">
        <rect
          x="440"
          y="227"
          width="5"
          height="6"
          rx="1"
          fill={activeNodeId === 'openai' ? '#10A37F' : '#F59E0B'}
          filter={`url(#${glowId})`}
          className="transition-colors duration-200"
        />
        <rect
          x="440"
          y="257"
          width="5"
          height="6"
          rx="1"
          fill={activeNodeId === 'langgraph' ? '#38BDF8' : '#F59E0B'}
          filter={`url(#${glowId})`}
          className="transition-colors duration-200"
        />
        <rect
          x="440"
          y="287"
          width="5"
          height="6"
          rx="1"
          fill={activeNodeId === 'anthropic' ? '#D97757' : '#F59E0B'}
          filter={`url(#${glowId})`}
          className="transition-colors duration-200"
        />

        <rect
          x="555"
          y="227"
          width="5"
          height="6"
          rx="1"
          fill={activeNodeId === 'azure' ? '#0078D4' : '#F59E0B'}
          filter={`url(#${glowId})`}
          className="transition-colors duration-200"
        />
        <rect
          x="555"
          y="257"
          width="5"
          height="6"
          rx="1"
          fill={activeNodeId === 'crewai' ? '#F59E0B' : '#F59E0B'}
          filter={`url(#${glowId})`}
          className="transition-colors duration-200"
        />
        <rect
          x="555"
          y="287"
          width="5"
          height="6"
          rx="1"
          fill={activeNodeId === 'gemini' ? '#4285F4' : '#F59E0B'}
          filter={`url(#${glowId})`}
          className="transition-colors duration-200"
        />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                       Component: Floating Network Node                     */
/* -------------------------------------------------------------------------- */

function NetworkNodePill({
  node,
  isActive,
  onHover,
  onClick,
}: {
  node: NetworkNodeItem;
  isActive: boolean;
  onHover: (active: boolean) => void;
  onClick?: () => void;
}) {
  const Icon = node.icon;
  const openBelow = node.position.top <= 35;
  const isLeftSide = node.position.left < 50;

  return (
    <div
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={onClick}
      style={{
        left: `${node.position.left}%`,
        top: `${node.position.top}%`,
      }}
      className={cn(
        'absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer select-none',
        'backdrop-blur-md border shadow-lg group',
        isActive
          ? 'z-40 border-amber-400 bg-neutral-900/90 shadow-[0_0_24px_rgba(245,158,11,0.4)] ring-2 ring-amber-400/40 active:scale-95'
          : 'z-20 border-white/10 bg-neutral-900/70 hover:border-white/30 hover:bg-neutral-800/80 active:scale-95'
      )}
    >
      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />

      {/* Hover Tooltip Card */}
      <div
        className={cn(
          'pointer-events-none absolute w-52 rounded-xl border border-white/10 bg-neutral-950/95 p-3 text-xs shadow-2xl backdrop-blur-xl transition-[opacity,transform] duration-200 z-50',
          openBelow ? 'top-full mt-3' : 'bottom-full mb-3',
          isLeftSide
            ? 'left-0 sm:left-1/2 sm:-translate-x-1/2'
            : 'right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2',
          isActive
            ? 'opacity-100 translate-y-0'
            : cn('opacity-0 pointer-events-none', openBelow ? '-translate-y-2' : 'translate-y-2')
        )}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-2">
          <div className="flex items-center gap-1.5">
            <Icon className="h-4 w-4" />
            <span className="font-bold text-white">{node.name}</span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {node.badge}
          </span>
        </div>

        <p className="text-[11px] text-zinc-400 leading-relaxed mb-2">
          {node.description}
        </p>

        <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono bg-neutral-900/80 p-2 rounded-lg border border-white/5">
          <div>
            <span className="text-zinc-500 block">LAYER</span>
            <span className="text-zinc-200 font-semibold">{node.layer}</span>
          </div>
          <div>
            <span className="text-zinc-500 block">ROLE</span>
            <span className="text-amber-400 font-semibold">{node.capability}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Main Component                               */
/* -------------------------------------------------------------------------- */

export const AIAppDevelopmentHero: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const handleNodeHover = (nodeId: string, active: boolean) => {
    setActiveNodeId(active ? nodeId : null);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#0A0B0E] text-white flex flex-col justify-between selection:bg-amber-400 selection:text-neutral-950 font-sans pt-20 sm:pt-22 lg:pt-24 pb-8 sm:pb-10">
      {/* Background Starfield Canvas */}
      <StarfieldCanvas starCount={120} interactive={true} />

      {/* Atmospheric ambient glows */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-72 sm:h-80 rounded-full bg-[#FF5812]/5 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#0A0B0E] to-transparent z-10"
        aria-hidden="true"
      />

      {/* Main Hero Content Area */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 sm:px-6 pt-2 flex-1 flex flex-col items-center justify-center text-center">
        {/* Eyebrow Label */}
        <div className="mb-3 sm:mb-4 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 sm:px-4 py-1.5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#FF6B00] shadow-[0_0_10px_2px_rgba(255,107,0,0.6)] shrink-0" />
            <span className={`${typography.caption.default} font-bold tracking-[0.12em] sm:tracking-[0.15em] text-[#FF6B00] uppercase`}>
              AI APP DEVELOPMENT SERVICES
            </span>
          </div>
        </div>

        {/* Clean, High-Contrast Headline */}
        <div className="max-w-4xl mx-auto mb-3">
          <h1 className="text-3xl sm:text-5xl md:text-[54px] lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
            AI App Development
          </h1>
          <span className="mt-1 block text-3xl sm:text-5xl md:text-[54px] lg:text-6xl font-bold tracking-tight text-[#FF6B00] leading-[1.12]">
            Services to Build Intelligent Business Applications
          </span>
        </div>

        {/* Crisp Subtitle */}
        <p className="max-w-2xl lg:max-w-3xl mx-auto text-base sm:text-lg text-zinc-300/90 leading-relaxed mb-2 md:mb-0 font-normal">
          Softree builds custom AI applications using generative AI, LLMs, AI agents, RAG, and
          intelligent automation—from web and mobile apps to scalable enterprise platforms.
        </p>

        {/* Central Visual Hub: Perfectly Aligned Circuit Traces & Squircle Hub */}
        <div className="relative w-full max-w-5xl h-[270px] sm:h-[350px] md:h-[380px] lg:h-[420px] flex items-center justify-center mt-2 md:-mt-2 select-none">
          {/* High-Precision SVG Circuit Traces layer */}
          <CircuitBoardTraces activeNodeId={activeNodeId} />

          {/* 6 Floating Technology Nodes */}
          {TECH_NODES.map((node) => (
            <NetworkNodePill
              key={node.id}
              node={node}
              isActive={activeNodeId === node.id}
              onHover={(active) => handleNodeHover(node.id, active)}
              onClick={() => setActiveNodeId((prev) => (prev === node.id ? null : node.id))}
            />
          ))}

          {/* Central Processor Visual: Squircle Hub */}
          <SquircleHub isHoveredByNode={activeNodeId !== null} />
        </div>
      </div>

      {/* TrustStrip at the bottom */}
      <div className="w-full relative z-20 -mt-2 md:-mt-6">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <TrustStrip theme="dark" className="!mt-0" />
        </div>
      </div>
    </section>
  );
};

export default AIAppDevelopmentHero;
