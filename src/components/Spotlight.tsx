import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Compass,
  FileText,
  Folder,
  Globe,
  Mail,
  Palette,
  Search,
  StickyNote,
  SunMoon,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type AppId } from '../data/portfolio';
import { useWindowStore } from '../store/useWindowStore';

interface SpotlightProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: 'Project' | 'App' | 'Action' | 'Skill';
  icon: React.ReactNode;
  onSelect: () => void;
}

export const Spotlight: React.FC<SpotlightProps> = ({ isOpen, onClose }) => {
  const openWindow = useWindowStore((s) => s.openWindow);
  const openProjectInFinder = useWindowStore((s) => s.openProjectInFinder);
  const toggleTheme = useWindowStore((s) => s.toggleTheme);
  const wallpaper = useWindowStore((s) => s.wallpaper);
  const setWallpaper = useWindowStore((s) => s.setWallpaper);

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const entries = useMemo<SearchEntry[]>(() => {
    const appEntries: { id: AppId; title: string; subtitle: string; icon: React.ReactNode }[] = [
      { id: 'finder', title: 'Finder', subtitle: 'Browse projects & case studies', icon: <Folder className="h-4 w-4 text-sky-500" /> },
      { id: 'safari', title: 'Safari', subtitle: 'Live demos & web apps', icon: <Compass className="h-4 w-4 text-blue-500" /> },
      { id: 'photos', title: 'Photo Booth', subtitle: 'Camera, filters & snapshots', icon: <Camera className="h-4 w-4 text-rose-500" /> },
      { id: 'notes', title: 'Notes', subtitle: 'About Me, Experience & Tech Stack', icon: <StickyNote className="h-4 w-4 text-amber-500" /> },
      { id: 'terminal', title: 'Terminal', subtitle: 'Interactive zsh portfolio CLI', icon: <Terminal className="h-4 w-4 text-emerald-500" /> },
      { id: 'resume', title: 'Resume.pdf', subtitle: 'View & download AI/SDE resume', icon: <FileText className="h-4 w-4 text-teal-500" /> },
      { id: 'contact', title: 'Mail', subtitle: 'Send a message or copy email', icon: <Mail className="h-4 w-4 text-indigo-500" /> },
    ];

    const projectEntries: SearchEntry[] = PORTFOLIO_CONFIG.projects.map((p) => ({
      id: `proj-${p.id}`,
      title: p.name,
      subtitle: `${p.category} · ${p.tagline}`,
      category: 'Project',
      icon: <Folder className="h-4 w-4" style={{ color: p.accentColor }} />,
      onSelect: () => {
        openProjectInFinder(p.id);
        onClose();
      },
    }));

    const skillEntries: SearchEntry[] = PORTFOLIO_CONFIG.skills.flatMap((group) =>
      group.items.map((skill) => ({
        id: `skill-${skill}`,
        title: skill,
        subtitle: `Skill · ${group.group}`,
        category: 'Skill',
        icon: <StickyNote className="h-4 w-4 text-amber-500" />,
        onSelect: () => {
          openWindow('notes');
          onClose();
        },
      }))
    );

    const actionEntries: SearchEntry[] = [
      {
        id: 'act-theme',
        title: 'Toggle Light / Dark Appearance',
        subtitle: 'Switch macOS theme',
        category: 'Action',
        icon: <SunMoon className="h-4 w-4 text-amber-400" />,
        onSelect: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-wallpaper',
        title: 'Next Desktop Wallpaper',
        subtitle: `Current: ${wallpaper}`,
        category: 'Action',
        icon: <Palette className="h-4 w-4 text-purple-400" />,
        onSelect: () => {
          const order = ['sequoia', 'sonoma', 'aurora', 'midnight'] as const;
          const next = order[(order.indexOf(wallpaper) + 1) % order.length];
          setWallpaper(next);
          onClose();
        },
      },
      {
        id: 'act-github',
        title: 'Open GitHub Profile',
        subtitle: PORTFOLIO_CONFIG.socials.github,
        category: 'Action',
        icon: <Globe className="h-4 w-4 text-slate-400" />,
        onSelect: () => {
          window.open(PORTFOLIO_CONFIG.socials.github, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-leetcode',
        title: 'Open LeetCode Profile',
        subtitle: PORTFOLIO_CONFIG.socials.leetcode,
        category: 'Action',
        icon: <Globe className="h-4 w-4 text-amber-500" />,
        onSelect: () => {
          window.open(PORTFOLIO_CONFIG.socials.leetcode, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        title: 'Open LinkedIn Profile',
        subtitle: PORTFOLIO_CONFIG.socials.linkedin,
        category: 'Action',
        icon: <Globe className="h-4 w-4 text-sky-500" />,
        onSelect: () => {
          window.open(PORTFOLIO_CONFIG.socials.linkedin, '_blank', 'noreferrer');
          onClose();
        },
      },
    ];

    return [
      ...projectEntries,
      ...appEntries.map((a) => ({
        id: `app-${a.id}`,
        title: a.title,
        subtitle: a.subtitle,
        category: 'App' as const,
        icon: a.icon,
        onSelect: () => {
          openWindow(a.id);
          onClose();
        },
      })),
      ...actionEntries,
      ...skillEntries,
    ];
  }, [onClose, openProjectInFinder, openWindow, setWallpaper, toggleTheme, wallpaper]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 8);
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [entries, query]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      results[selectedIndex].onSelect();
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[10000] flex items-start justify-center bg-black/30 px-4 pt-24 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="mac-glass mac-window-shadow w-full max-w-lg overflow-hidden rounded-2xl ring-1 ring-black/10 dark:ring-white/20"
      >
        <div className="flex items-center gap-3 border-b border-black/8 px-4 py-3 dark:border-white/10">
          <Search className="h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Spotlight Search — projects, apps, skills, actions..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white"
          />
          <kbd className="hidden rounded-md bg-black/5 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 sm:inline dark:bg-white/10 dark:text-slate-400">
            ESC
          </kbd>
        </div>

        <div className="mac-scroll max-h-80 overflow-auto p-2">
          {results.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.onSelect}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition ${
                    active
                      ? 'bg-blue-500 text-white'
                      : 'text-slate-800 hover:bg-black/5 dark:text-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        active ? 'bg-white/20' : 'bg-black/5 dark:bg-white/10'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{item.title}</div>
                      <div
                        className={`truncate text-[11px] ${
                          active ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`ml-2 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-black/5 text-slate-500 dark:bg-white/10 dark:text-slate-400'
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
