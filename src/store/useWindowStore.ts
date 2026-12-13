import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { AppId } from '../data/portfolio';

export type ThemeMode = 'dark' | 'light';
export type WallpaperId = 'sequoia' | 'sonoma' | 'aurora' | 'midnight';

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

interface WindowStore {
  windows: Record<AppId, WindowState>;
  activeApp: AppId | null;
  highestZIndex: number;
  theme: ThemeMode;
  wallpaper: WallpaperId;
  selectedProjectId: string | null;

  openWindow: (id: AppId) => void;
  openProjectInFinder: (projectId: string) => void;
  setSelectedProjectId: (projectId: string | null) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  toggleMaximizeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  updateWindowPosition: (id: AppId, x: number, y: number) => void;
  updateWindowSize: (id: AppId, width: number, height: number) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setWallpaper: (wallpaper: WallpaperId) => void;
  closeAllWindows: () => void;
}

const INITIAL_WINDOWS: Record<AppId, WindowState> = {
  finder: {
    id: 'finder',
    title: 'Finder — Projects',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 12,
    position: { x: 90, y: 68 },
    size: { width: 820, height: 520 },
  },
  notes: {
    id: 'notes',
    title: 'Notes — About Me',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 160, y: 92 },
    size: { width: 760, height: 500 },
  },
  terminal: {
    id: 'terminal',
    title: 'Terminal — zsh',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 220, y: 110 },
    size: { width: 700, height: 440 },
  },
  safari: {
    id: 'safari',
    title: 'Safari — Writing & Demos',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 130, y: 78 },
    size: { width: 860, height: 540 },
  },
  photos: {
    id: 'photos',
    title: 'Photo Booth',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 190, y: 84 },
    size: { width: 780, height: 510 },
  },
  gallery: {
    id: 'gallery',
    title: 'Photos',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 165, y: 76 },
    size: { width: 760, height: 520 },
  },
  leetcode: {
    id: 'leetcode',
    title: 'LeetCode — Profile',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 210, y: 88 },
    size: { width: 740, height: 500 },
  },
  contact: {
    id: 'contact',
    title: 'Mail — Contact',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 240, y: 96 },
    size: { width: 680, height: 480 },
  },
  resume: {
    id: 'resume',
    title: 'Preview — Resume.pdf',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 200, y: 64 },
    size: { width: 760, height: 560 },
  },
};

export const useWindowStore = create<WindowStore>()(
  immer((set) => ({
    windows: INITIAL_WINDOWS,
    activeApp: null,
    highestZIndex: 12,
    theme: 'dark',
    wallpaper: 'sequoia',
    selectedProjectId: null,

    openWindow: (id) =>
      set((state) => {
        const win = state.windows[id];
        if (!win) return;
        state.highestZIndex += 1;
        win.isOpen = true;
        win.isMinimized = false;
        win.zIndex = state.highestZIndex;
        state.activeApp = id;
      }),

    openProjectInFinder: (projectId) =>
      set((state) => {
        const win = state.windows.finder;
        state.highestZIndex += 1;
        win.isOpen = true;
        win.isMinimized = false;
        win.zIndex = state.highestZIndex;
        state.activeApp = 'finder';
        state.selectedProjectId = projectId;
      }),

    setSelectedProjectId: (projectId) =>
      set((state) => {
        state.selectedProjectId = projectId;
      }),

    closeWindow: (id) =>
      set((state) => {
        const win = state.windows[id];
        if (!win) return;
        win.isOpen = false;
        win.isMinimized = false;
        win.isMaximized = false;
        if (state.activeApp === id) {
          const openWindows = Object.values(state.windows)
            .filter((w) => w.isOpen && !w.isMinimized && w.id !== id)
            .sort((a, b) => b.zIndex - a.zIndex);
          state.activeApp = openWindows[0]?.id ?? null;
        }
      }),

    minimizeWindow: (id) =>
      set((state) => {
        const win = state.windows[id];
        if (!win) return;
        win.isMinimized = true;
        if (state.activeApp === id) {
          const openWindows = Object.values(state.windows)
            .filter((w) => w.isOpen && !w.isMinimized && w.id !== id)
            .sort((a, b) => b.zIndex - a.zIndex);
          state.activeApp = openWindows[0]?.id ?? null;
        }
      }),

    toggleMaximizeWindow: (id) =>
      set((state) => {
        const win = state.windows[id];
        if (!win) return;
        state.highestZIndex += 1;
        win.isMaximized = !win.isMaximized;
        win.zIndex = state.highestZIndex;
        state.activeApp = id;
      }),

    focusWindow: (id) =>
      set((state) => {
        const win = state.windows[id];
        if (!win) return;
        if (state.activeApp === id && win.zIndex === state.highestZIndex) return;
        state.highestZIndex += 1;
        win.zIndex = state.highestZIndex;
        win.isMinimized = false;
        state.activeApp = id;
      }),

    updateWindowPosition: (id, x, y) =>
      set((state) => {
        const win = state.windows[id];
        if (!win) return;
        win.position = { x, y };
      }),

    updateWindowSize: (id, width, height) =>
      set((state) => {
        const win = state.windows[id];
        if (!win) return;
        win.size = {
          width: Math.max(420, width),
          height: Math.max(320, height),
        };
      }),

    toggleTheme: () =>
      set((state) => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
      }),

    setTheme: (theme) =>
      set((state) => {
        state.theme = theme;
      }),

    setWallpaper: (wallpaper) =>
      set((state) => {
        state.wallpaper = wallpaper;
      }),

    closeAllWindows: () =>
      set((state) => {
        Object.values(state.windows).forEach((win) => {
          win.isOpen = false;
          win.isMinimized = false;
          win.isMaximized = false;
        });
        state.activeApp = null;
      }),
  }))
);
