import React, { useRef } from 'react';
import gsap from 'gsap';
import { FileText, StickyNote, Terminal } from 'lucide-react';
import { PORTFOLIO_CONFIG, type AppId } from '../data/portfolio';
import { useWindowStore, type WallpaperId } from '../store/useWindowStore';

interface WallpaperPalette {
  bg: string;
  wave1Start: string;
  wave1End: string;
  wave2Start: string;
  wave2End: string;
  highlight: string;
}

const WALLPAPER_PALETTES: Record<WallpaperId, { dark: WallpaperPalette; light: WallpaperPalette }> = {
  sequoia: {
    dark: {
      bg: '#090d24',
      wave1Start: '#4f46e5',
      wave1End: '#1d4ed8',
      wave2Start: '#1e3a8a',
      wave2End: '#0f172a',
      highlight: '#93c5fd',
    },
    light: {
      bg: '#dbeafe',
      wave1Start: '#818cf8',
      wave1End: '#60a5fa',
      wave2Start: '#c4b5fd',
      wave2End: '#fbcfe8',
      highlight: '#ffffff',
    },
  },
  sonoma: {
    dark: {
      bg: '#06131c',
      wave1Start: '#0d9488',
      wave1End: '#0284c7',
      wave2Start: '#115e59',
      wave2End: '#090d16',
      highlight: '#5eead4',
    },
    light: {
      bg: '#ecfeff',
      wave1Start: '#5eead4',
      wave1End: '#38bdf8',
      wave2Start: '#a7f3d0',
      wave2End: '#e0e7ff',
      highlight: '#ffffff',
    },
  },
  aurora: {
    dark: {
      bg: '#0b0a1d',
      wave1Start: '#7c3aed',
      wave1End: '#059669',
      wave2Start: '#312e81',
      wave2End: '#090d16',
      highlight: '#a78bfa',
    },
    light: {
      bg: '#f5f3ff',
      wave1Start: '#a78bfa',
      wave1End: '#6ee7b7',
      wave2Start: '#f0abfc',
      wave2End: '#bae6fd',
      highlight: '#ffffff',
    },
  },
  midnight: {
    dark: {
      bg: '#06070a',
      wave1Start: '#3f3f46',
      wave1End: '#18181b',
      wave2Start: '#27272a',
      wave2End: '#09090b',
      highlight: '#a1a1aa',
    },
    light: {
      bg: '#f1f5f9',
      wave1Start: '#cbd5e1',
      wave1End: '#94a3b8',
      wave2Start: '#e2e8f0',
      wave2End: '#cbd5e1',
      highlight: '#ffffff',
    },
  },
};

const RIGHT_SHORTCUTS: {
  id: AppId;
  label: string;
  icon: React.ReactNode;
  tint: string;
}[] = [
  {
    id: 'notes',
    label: 'About Me.md',
    icon: <StickyNote className="h-7 w-7 text-amber-300" strokeWidth={1.7} />,
    tint: 'bg-amber-500/20',
  },
  {
    id: 'resume',
    label: 'Resume.pdf',
    icon: <FileText className="h-7 w-7 text-emerald-300" strokeWidth={1.7} />,
    tint: 'bg-emerald-500/20',
  },
  {
    id: 'terminal',
    label: 'Terminal.app',
    icon: <Terminal className="h-7 w-7 text-slate-100" strokeWidth={1.7} />,
    tint: 'bg-slate-900/50',
  },
];

const MacFolderIcon: React.FC = () => (
  <svg viewBox="0 0 64 52" className="h-12 w-14 drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]">
    <defs>
      <linearGradient id="macFolderBack" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
      <linearGradient id="macFolderFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7dd3fc" />
        <stop offset="45%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0284c7" />
      </linearGradient>
    </defs>
    {/* Tab */}
    <path
      d="M4 8C4 4.686 6.686 2 10 2H22.5C24.4 2 26.2 2.9 27.3 4.4L30 8H54C57.314 8 60 10.686 60 14V18H4V8Z"
      fill="url(#macFolderBack)"
    />
    {/* Front Body */}
    <rect x="2" y="12" width="60" height="38" rx="6" fill="url(#macFolderFront)" />
    {/* Glossy Top Highlight */}
    <rect x="3" y="13" width="58" height="2" rx="1" fill="rgba(255,255,255,0.45)" />
  </svg>
);

function useTextHoverAnimation(baseWeight: number, maxWeight: number, maxScale: number) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const spans = container.querySelectorAll<HTMLSpanElement>('[data-char]');
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    spans.forEach((span) => {
      const rect = span.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(mouseX - cx, mouseY - cy);
      const radius = 140;
      const intensity = Math.max(0, 1 - dist / radius);
      const eased = Math.pow(intensity, 1.5);

      gsap.to(span, {
        fontWeight: Math.round(baseWeight + (maxWeight - baseWeight) * eased),
        scale: 1 + (maxScale - 1) * eased,
        y: -6 * eased,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  const handleMouseLeave = () => {
    const container = containerRef.current;
    if (!container) return;
    const spans = container.querySelectorAll<HTMLSpanElement>('[data-char]');
    gsap.to(spans, {
      fontWeight: baseWeight,
      scale: 1,
      y: 0,
      duration: 0.45,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  return { containerRef, handleMouseMove, handleMouseLeave };
}

export const Desktop: React.FC = () => {
  const theme = useWindowStore((s) => s.theme);
  const wallpaper = useWindowStore((s) => s.wallpaper);
  const openWindow = useWindowStore((s) => s.openWindow);
  const openProjectInFinder = useWindowStore((s) => s.openProjectInFinder);

  const palette = WALLPAPER_PALETTES[wallpaper][theme];
  const subtitleChars = `Hey, I'm ${PORTFOLIO_CONFIG.profile.firstName}! welcome to my`.split('');
  const titleChars = 'portfolio.'.split('');

  const subtitleAnim = useTextHoverAnimation(250, 750, 1.12);
  const titleAnim = useTextHoverAnimation(450, 900, 1.18);

  return (
    <div
      style={{ backgroundColor: palette.bg }}
      className="fixed inset-0 overflow-hidden transition-colors duration-700"
    >
      {/* Flowing macOS Silk Wave SVG Wallpaper */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="wpGlow1" cx="22%" cy="22%" r="65%">
            <stop offset="0%" stopColor={palette.wave1Start} stopOpacity="0.9" />
            <stop offset="55%" stopColor={palette.wave1End} stopOpacity="0.55" />
            <stop offset="100%" stopColor={palette.bg} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wpRibbon1" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.wave2End} stopOpacity="0.95" />
            <stop offset="48%" stopColor={palette.wave1End} stopOpacity="0.85" />
            <stop offset="100%" stopColor={palette.wave1Start} stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="wpRibbon2" x1="15%" y1="90%" x2="85%" y2="10%">
            <stop offset="0%" stopColor={palette.bg} stopOpacity="0.92" />
            <stop offset="55%" stopColor={palette.wave2Start} stopOpacity="0.88" />
            <stop offset="100%" stopColor={palette.wave1Start} stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="wpEdge" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.highlight} stopOpacity="0.05" />
            <stop offset="50%" stopColor={palette.highlight} stopOpacity="0.7" />
            <stop offset="100%" stopColor={palette.highlight} stopOpacity="0.1" />
          </linearGradient>
          <filter id="wpBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
        </defs>

        <rect width="1920" height="1080" fill={palette.bg} />
        <rect width="1920" height="1080" fill="url(#wpGlow1)" />

        {/* Sweeping Diagonal Silk Fold */}
        <path
          d="M -120 1140 C 320 760, 760 420, 1340 -60 L 1980 -60 L 1980 1140 Z"
          fill="url(#wpRibbon1)"
        />
        {/* Crisp Specular Light Ridge */}
        <path
          d="M -100 1120 C 340 740, 780 410, 1350 -50"
          fill="none"
          stroke="url(#wpEdge)"
          strokeWidth="6"
          filter="url(#wpBlur)"
          opacity="0.85"
        />
        <path
          d="M -100 1120 C 340 740, 780 410, 1350 -50"
          fill="none"
          stroke={palette.highlight}
          strokeWidth="2.2"
          opacity="0.55"
        />

        {/* Secondary Overlapping Silk Wave */}
        <path
          d="M 180 1140 C 640 820, 1080 540, 1980 260 L 1980 1140 Z"
          fill="url(#wpRibbon2)"
        />
        <path
          d="M 960 1140 C 1220 920, 1520 700, 1980 480 L 1980 1140 Z"
          fill={palette.wave2End}
          opacity="0.65"
        />
      </svg>

      {/* Interactive Center Hero Typography */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
        <div
          ref={subtitleAnim.containerRef}
          onMouseMove={subtitleAnim.handleMouseMove}
          onMouseLeave={subtitleAnim.handleMouseLeave}
          style={{ fontFamily: "'Georama', sans-serif" }}
          className="pointer-events-auto flex flex-wrap justify-center text-lg font-extralight tracking-wide text-slate-900/90 sm:text-2xl md:text-3xl dark:text-white/90"
        >
          {subtitleChars.map((char, i) => (
            <span
              key={i}
              data-char
              className="inline-block origin-bottom cursor-default will-change-transform"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>

        <div
          ref={titleAnim.containerRef}
          onMouseMove={titleAnim.handleMouseMove}
          onMouseLeave={titleAnim.handleMouseLeave}
          onClick={() => openWindow('finder')}
          title="Click to open Projects"
          style={{ fontFamily: "'Georama', sans-serif" }}
          className="pointer-events-auto mt-1 flex cursor-pointer flex-wrap justify-center text-6xl italic font-normal tracking-tight text-slate-950 drop-shadow-[0_10px_30px_rgba(0,0,0,0.2)] sm:text-8xl md:text-[7.5rem] dark:text-white dark:drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
        >
          {titleChars.map((char, i) => (
            <span
              key={i}
              data-char
              className="inline-block origin-bottom will-change-transform"
            >
              {char}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openWindow('notes')}
          className="mac-glass pointer-events-auto mt-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-800 shadow-sm transition hover:scale-105 dark:text-slate-100"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span>
            {PORTFOLIO_CONFIG.profile.role} · {PORTFOLIO_CONFIG.profile.availability}
          </span>
        </button>
      </div>

      {/* Left Desktop Project Folders (macOS style) */}
      <div className="absolute top-14 left-5 z-20 hidden grid-flow-col grid-rows-4 gap-x-4 gap-y-3 sm:grid">
        {PORTFOLIO_CONFIG.projects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => openProjectInFinder(project.id)}
            className="group relative flex w-24 flex-col items-center gap-1 rounded-xl p-2 transition hover:bg-white/15"
          >
            {project.featured && (
              <span className="absolute top-1.5 right-2.5 z-10 rounded-full bg-pink-500 px-1.5 py-0.5 text-[9px] font-bold text-white shadow-md">
                ★
              </span>
            )}
            <div className="transition-transform duration-200 group-hover:scale-105">
              <MacFolderIcon />
            </div>
            <span className="line-clamp-2 text-center text-[11px] leading-tight font-medium text-slate-900 drop-shadow-[0_1px_2px_rgba(255,255,255,0.6)] dark:text-white dark:drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
              {project.name}
            </span>
          </button>
        ))}
      </div>

      {/* Right Desktop Quick Shortcuts */}
      <div className="absolute top-14 right-4 z-20 hidden flex-col gap-3 sm:flex">
        {RIGHT_SHORTCUTS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openWindow(item.id)}
            className="group flex w-22 flex-col items-center gap-1.5 rounded-xl p-2 transition hover:bg-white/20 dark:hover:bg-white/10"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.tint} shadow-sm ring-1 ring-white/25 backdrop-blur-md transition-transform group-hover:scale-105`}
            >
              {item.icon}
            </div>
            <span className="rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-900 drop-shadow-sm dark:text-white">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
