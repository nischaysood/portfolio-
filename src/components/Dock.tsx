import React, { useRef } from 'react';
import gsap from 'gsap';
import { PORTFOLIO_CONFIG, type AppId } from '../data/portfolio';
import { useWindowStore } from '../store/useWindowStore';

interface DockItem {
  id: AppId;
  label: string;
  icon: React.ReactNode;
}

const FinderDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <defs>
      <linearGradient id="finderLeft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
      <linearGradient id="finderRight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#finderRight)" />
    <path d="M0 14C0 6.268 6.268 0 14 0H34L28 36H34L30 64H14C6.268 64 0 57.732 0 50V14Z" fill="url(#finderLeft)" />
    {/* Eyes */}
    <rect x="19" y="20" width="4" height="8" rx="2" fill="#0f172a" />
    <rect x="41" y="20" width="4" height="8" rx="2" fill="#0f172a" />
    {/* Smile */}
    <path d="M16 40C22 48 42 48 48 40" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

const SafariDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <defs>
      <linearGradient id="safariBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="#f8fafc" />
    <circle cx="32" cy="32" r="26" fill="url(#safariBg)" />
    <circle cx="32" cy="32" r="22" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="2 4" />
    {/* Compass Needle */}
    <polygon points="32,32 45,17 36,36" fill="#ef4444" />
    <polygon points="32,32 19,47 28,28" fill="#f8fafc" />
    <circle cx="32" cy="32" r="2.5" fill="#0f172a" />
  </svg>
);

const NotesDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <rect width="64" height="64" rx="14" fill="#fefce8" />
    <path d="M0 14C0 6.268 6.268 0 14 0H50C57.732 0 64 6.268 64 14V20H0V14Z" fill="#facc15" />
    <line x1="0" y1="22" x2="64" y2="22" stroke="#cbd5e1" strokeWidth="1.5" />
    <line x1="10" y1="32" x2="54" y2="32" stroke="#e2e8f0" strokeWidth="2" />
    <line x1="10" y1="42" x2="54" y2="42" stroke="#e2e8f0" strokeWidth="2" />
    <line x1="10" y1="52" x2="40" y2="52" stroke="#e2e8f0" strokeWidth="2" />
  </svg>
);

const TerminalDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <defs>
      <linearGradient id="termBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3f3f46" />
        <stop offset="100%" stopColor="#09090b" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#termBg)" />
    <rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
    <path d="M16 22L28 31L16 40" fill="none" stroke="#4ade80" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="32" y1="41" x2="48" y2="41" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
);

const PhotoBoothDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <defs>
      <linearGradient id="pbBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="50%" stopColor="#e11d48" />
        <stop offset="100%" stopColor="#9f1239" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#pbBg)" />
    <circle cx="32" cy="34" r="16" fill="#0f172a" stroke="#f8fafc" strokeWidth="3" />
    <circle cx="32" cy="34" r="10" fill="#1e293b" />
    <circle cx="32" cy="34" r="5" fill="#38bdf8" opacity="0.85" />
    <circle cx="28" cy="30" r="2.2" fill="#ffffff" opacity="0.8" />
    <circle cx="48" cy="16" r="3" fill="#fde047" />
  </svg>
);

const ResumeDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <defs>
      <linearGradient id="resBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#34d399" />
        <stop offset="100%" stopColor="#0f766e" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#resBg)" />
    <rect x="16" y="12" width="32" height="40" rx="5" fill="#ffffff" />
    <line x1="22" y1="22" x2="42" y2="22" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
    <line x1="22" y1="30" x2="42" y2="30" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="22" y1="37" x2="42" y2="37" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="22" y1="44" x2="34" y2="44" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const MailDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <defs>
      <linearGradient id="mailBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#4f46e5" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#mailBg)" />
    <rect x="12" y="18" width="40" height="28" rx="4" fill="#ffffff" />
    <path d="M13 20L32 34L51 20" fill="none" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PhotosDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <rect width="64" height="64" rx="14" fill="#ffffff" />
    <ellipse cx="32" cy="18" rx="6.5" ry="11" fill="#fb923c" opacity="0.9" />
    <ellipse cx="42" cy="22" rx="6.5" ry="11" transform="rotate(45 42 22)" fill="#facc15" opacity="0.9" />
    <ellipse cx="46" cy="32" rx="6.5" ry="11" transform="rotate(90 46 32)" fill="#4ade80" opacity="0.9" />
    <ellipse cx="42" cy="42" rx="6.5" ry="11" transform="rotate(135 42 42)" fill="#2dd4bf" opacity="0.9" />
    <ellipse cx="32" cy="46" rx="6.5" ry="11" fill="#38bdf8" opacity="0.9" />
    <ellipse cx="22" cy="42" rx="6.5" ry="11" transform="rotate(45 22 42)" fill="#818cf8" opacity="0.9" />
    <ellipse cx="18" cy="32" rx="6.5" ry="11" transform="rotate(90 18 32)" fill="#c084fc" opacity="0.9" />
    <ellipse cx="22" cy="22" rx="6.5" ry="11" transform="rotate(135 22 22)" fill="#fb7185" opacity="0.9" />
  </svg>
);

const LeetCodeDockIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full">
    <defs>
      <linearGradient id="lcBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#27272a" />
        <stop offset="100%" stopColor="#09090b" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#lcBg)" />
    <path
      d="M36 16L21 31C19 33 19 36 21 38L36 53"
      fill="none"
      stroke="#f8fafc"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M27 25L36 16"
      fill="none"
      stroke="#f59e0b"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <line
      x1="28"
      y1="35"
      x2="47"
      y2="35"
      stroke="#f59e0b"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

const DOCK_ITEMS: DockItem[] = [
  { id: 'finder', label: 'Finder (Projects)', icon: <FinderDockIcon /> },
  { id: 'safari', label: 'Safari (Demos)', icon: <SafariDockIcon /> },
  { id: 'gallery', label: 'Photos', icon: <PhotosDockIcon /> },
  { id: 'photos', label: 'Photo Booth', icon: <PhotoBoothDockIcon /> },
  { id: 'notes', label: 'Notes (About Me)', icon: <NotesDockIcon /> },
  { id: 'terminal', label: 'Terminal', icon: <TerminalDockIcon /> },
  { id: 'resume', label: 'Resume.pdf', icon: <ResumeDockIcon /> },
  { id: 'contact', label: 'Mail (Contact)', icon: <MailDockIcon /> },
];

export const Dock: React.FC = () => {
  const windows = useWindowStore((s) => s.windows);
  const openWindow = useWindowStore((s) => s.openWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const activeApp = useWindowStore((s) => s.activeApp);

  const dockRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    const mouseX = e.clientX;
    iconRefs.current.forEach((btn) => {
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const distance = Math.abs(mouseX - center);
      const maxDist = 135;
      const intensity = Math.max(0, 1 - distance / maxDist);
      const eased = Math.pow(intensity, 1.6);
      const scale = 1 + 0.34 * eased;
      const y = -9 * eased;

      gsap.to(btn, {
        scale,
        y,
        duration: 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  const handleMouseLeave = () => {
    iconRefs.current.forEach((btn) => {
      if (!btn) return;
      gsap.to(btn, {
        scale: 1,
        y: 0,
        duration: 0.35,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });
  };

  const handleAppClick = (id: AppId, index: number) => {
    const win = windows[id];
    const btn = iconRefs.current[index];
    if (btn) {
      gsap.fromTo(
        btn,
        { y: -12 },
        { y: 0, duration: 0.45, ease: 'bounce.out' }
      );
    }

    if (win.isOpen && !win.isMinimized && activeApp === id) {
      minimizeWindow(id);
    } else {
      openWindow(id);
    }
  };

  return (
    <div className="pointer-events-none fixed right-0 bottom-3.5 left-0 z-[9998] flex justify-center px-2.5">
      <div
        ref={dockRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="mac-dock mac-scroll pointer-events-auto flex max-w-full items-center gap-2 overflow-x-auto rounded-[22px] px-3 pt-2.5 pb-2 sm:gap-3.5 sm:overflow-visible sm:px-4"
      >
        {DOCK_ITEMS.map((item, idx) => {
          const win = windows[item.id];
          const isOpen = win?.isOpen;
          return (
            <div key={item.id} className="group relative flex shrink-0 flex-col items-center">
              <span className="mac-glass pointer-events-none absolute -top-11 hidden rounded-lg px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-slate-900 opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block dark:text-slate-100">
                {item.label}
              </span>

              <button
                ref={(el) => {
                  iconRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleAppClick(item.id, idx)}
                aria-label={item.label}
                className="h-10 w-10 origin-bottom overflow-hidden rounded-[12px] shadow-[0_6px_16px_rgba(0,0,0,0.35)] transition-shadow hover:shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:h-[50px] sm:w-[50px] sm:rounded-[13px]"
              >
                {item.icon}
              </button>

              <span
                className={`mt-1.5 h-1 w-1 rounded-full transition-opacity ${
                  isOpen ? 'bg-slate-800 opacity-90 dark:bg-white' : 'opacity-0'
                }`}
              />
            </div>
          );
        })}

        <div className="mx-0.5 mb-2.5 h-8 w-px shrink-0 bg-black/15 sm:h-9 dark:bg-white/20" />

        <div className="group relative flex shrink-0 flex-col items-center">
          <span className="mac-glass pointer-events-none absolute -top-11 hidden rounded-lg px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-slate-900 opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block dark:text-slate-100">
            LeetCode (@{PORTFOLIO_CONFIG.socials.leetcodeUsername})
          </span>
          <a
            ref={(el) => {
              iconRefs.current[DOCK_ITEMS.length] = el as unknown as HTMLButtonElement | null;
            }}
            href={PORTFOLIO_CONFIG.socials.leetcode}
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode Profile"
            className="h-10 w-10 origin-bottom overflow-hidden rounded-[12px] shadow-[0_6px_16px_rgba(0,0,0,0.35)] transition-shadow hover:shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:h-[50px] sm:w-[50px] sm:rounded-[13px]"
          >
            <LeetCodeDockIcon />
          </a>
          <span className="mt-1.5 h-1 w-1 opacity-0" />
        </div>

        <div className="group relative flex shrink-0 flex-col items-center">
          <span className="mac-glass pointer-events-none absolute -top-11 hidden rounded-lg px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-slate-900 opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block dark:text-slate-100">
            LinkedIn
          </span>
          <a
            ref={(el) => {
              iconRefs.current[DOCK_ITEMS.length + 1] = el as unknown as HTMLButtonElement | null;
            }}
            href={PORTFOLIO_CONFIG.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-10 w-10 origin-bottom items-center justify-center rounded-[12px] bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-[0_6px_16px_rgba(0,0,0,0.35)] ring-1 ring-white/25 transition-shadow hover:shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:h-[50px] sm:w-[50px] sm:rounded-[13px]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current sm:h-6 sm:w-6" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
          <span className="mt-1.5 h-1 w-1 opacity-0" />
        </div>

        <div className="group relative flex shrink-0 flex-col items-center">
          <span className="mac-glass pointer-events-none absolute -top-11 hidden rounded-lg px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-slate-900 opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block dark:text-slate-100">
            GitHub Profile
          </span>
          <a
            ref={(el) => {
              iconRefs.current[DOCK_ITEMS.length + 2] = el as unknown as HTMLButtonElement | null;
            }}
            href={PORTFOLIO_CONFIG.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="flex h-10 w-10 origin-bottom items-center justify-center rounded-[12px] bg-gradient-to-br from-slate-800 to-slate-950 text-white shadow-[0_6px_16px_rgba(0,0,0,0.35)] ring-1 ring-white/25 transition-shadow hover:shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:h-[50px] sm:w-[50px] sm:rounded-[13px]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current sm:h-6 sm:w-6" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.97 10.97 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <span className="mt-1.5 h-1 w-1 opacity-0" />
        </div>
      </div>
    </div>
  );
};
