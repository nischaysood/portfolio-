import React, { useEffect, useState } from 'react';
import { BatteryCharging, Moon, Palette, Search, Sun, Wifi } from 'lucide-react';
import { PORTFOLIO_CONFIG, type AppId } from '../data/portfolio';
import { useWindowStore, type WallpaperId } from '../store/useWindowStore';

interface MenuBarProps {
  onOpenSpotlight: () => void;
}

const APP_DISPLAY_NAMES: Record<AppId, string> = {
  finder: 'Finder',
  notes: 'Notes',
  terminal: 'Terminal',
  safari: 'Safari',
  photos: 'Photo Booth',
  gallery: 'Photos',
  leetcode: 'LeetCode',
  contact: 'Mail',
  resume: 'Preview',
};

const WALLPAPERS: { id: WallpaperId; label: string }[] = [
  { id: 'sequoia', label: 'Sequoia Mesh' },
  { id: 'sonoma', label: 'Sonoma Horizon' },
  { id: 'aurora', label: 'Northern Aurora' },
  { id: 'midnight', label: 'Midnight Studio' },
];

export const MenuBar: React.FC<MenuBarProps> = ({ onOpenSpotlight }) => {
  const activeApp = useWindowStore((s) => s.activeApp);
  const theme = useWindowStore((s) => s.theme);
  const wallpaper = useWindowStore((s) => s.wallpaper);
  const openWindow = useWindowStore((s) => s.openWindow);
  const toggleTheme = useWindowStore((s) => s.toggleTheme);
  const setWallpaper = useWindowStore((s) => s.setWallpaper);
  const closeAllWindows = useWindowStore((s) => s.closeAllWindows);

  const [now, setNow] = useState(() => new Date());
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const cycleWallpaper = () => {
    const idx = WALLPAPERS.findIndex((w) => w.id === wallpaper);
    const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length];
    setWallpaper(next.id);
  };

  return (
    <nav
      aria-label="macOS Menu Bar"
      className="mac-menubar fixed top-0 right-0 left-0 z-[9999] flex h-8 items-center justify-between px-3 text-xs font-medium text-slate-900 dark:text-slate-100"
    >
      {/* Left: Apple Menu + App Name + Quick Links */}
      <div className="relative flex items-center gap-3">
        <button
          type="button"
          onClick={() => setAppleMenuOpen((v) => !v)}
          aria-label="System Menu"
          className="flex h-6 w-7 items-center justify-center rounded-md transition hover:bg-black/10 dark:hover:bg-white/15"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
          </svg>
        </button>

        {appleMenuOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setAppleMenuOpen(false)}
            />
            <div className="mac-glass mac-window-shadow absolute top-7 left-0 z-20 w-56 rounded-xl p-1.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  openWindow('notes');
                  setAppleMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition hover:bg-blue-500 hover:text-white"
              >
                <span>About {PORTFOLIO_CONFIG.profile.firstName}</span>
                <span className="opacity-60">Notes</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  cycleWallpaper();
                  setAppleMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition hover:bg-blue-500 hover:text-white"
              >
                <span>Next Wallpaper</span>
                <span className="opacity-60 capitalize">{wallpaper}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  setAppleMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition hover:bg-blue-500 hover:text-white"
              >
                <span>Switch Appearance</span>
                <span className="opacity-60 capitalize">{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
              <div className="my-1 h-px bg-black/10 dark:bg-white/10" />
              <button
                type="button"
                onClick={() => {
                  closeAllWindows();
                  setAppleMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-rose-600 transition hover:bg-rose-500 hover:text-white dark:text-rose-400"
              >
                <span>Close All Windows</span>
              </button>
            </div>
          </>
        )}

        <span className="font-semibold tracking-tight">
          {activeApp ? APP_DISPLAY_NAMES[activeApp] : PORTFOLIO_CONFIG.profile.fullName}
        </span>

        <div className="hidden items-center gap-1 sm:flex">
          {(
            [
              ['finder', 'Projects'],
              ['notes', 'About'],
              ['resume', 'Resume'],
              ['contact', 'Contact'],
            ] as [AppId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => openWindow(id)}
              className="rounded-md px-2 py-0.5 text-slate-700 transition hover:bg-black/10 dark:text-slate-200 dark:hover:bg-white/15"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Right: System Controls + Theme Toggle + Clock */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={cycleWallpaper}
          title={`Wallpaper: ${wallpaper} (click to switch)`}
          className="hidden items-center gap-1 rounded-md px-2 py-0.5 transition hover:bg-black/10 sm:flex dark:hover:bg-white/15"
        >
          <Palette className="h-3.5 w-3.5" />
          <span className="capitalize opacity-80">{wallpaper}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="flex items-center gap-1 rounded-md px-2 py-0.5 transition hover:bg-black/10 dark:hover:bg-white/15"
        >
          {theme === 'dark' ? (
            <Sun className="h-3.5 w-3.5 text-amber-300" />
          ) : (
            <Moon className="h-3.5 w-3.5 text-indigo-600" />
          )}
          <span className="hidden sm:inline capitalize">{theme}</span>
        </button>

        <button
          type="button"
          onClick={onOpenSpotlight}
          title="Spotlight Search (⌘K)"
          aria-label="Spotlight Search"
          className="flex items-center justify-center rounded-md px-1.5 py-0.5 transition hover:bg-black/10 dark:hover:bg-white/15"
        >
          <Search className="h-3.5 w-3.5" />
        </button>

        <div className="hidden items-center gap-2 opacity-80 md:flex">
          <Wifi className="h-3.5 w-3.5" />
          <BatteryCharging className="h-4 w-4" />
        </div>

        <span className="pl-1 tabular-nums">
          {formattedDate} &nbsp;{formattedTime}
        </span>
      </div>
    </nav>
  );
};
