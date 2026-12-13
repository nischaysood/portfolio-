import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Minus, Plus, X } from 'lucide-react';
import type { AppId } from '../data/portfolio';
import { useWindowStore } from '../store/useWindowStore';

interface WindowWrapperProps {
  id: AppId;
  children: React.ReactNode;
}

export const WindowWrapper: React.FC<WindowWrapperProps> = ({ id, children }) => {
  const win = useWindowStore((s) => s.windows[id]);
  const activeApp = useWindowStore((s) => s.activeApp);
  const focusWindow = useWindowStore((s) => s.focusWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useWindowStore((s) => s.toggleMaximizeWindow);
  const updateWindowPosition = useWindowStore((s) => s.updateWindowPosition);
  const updateWindowSize = useWindowStore((s) => s.updateWindowSize);

  const windowRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // GSAP open animation
  useEffect(() => {
    if (win.isOpen && !win.isMinimized && windowRef.current) {
      gsap.fromTo(
        windowRef.current,
        { scale: 0.92, opacity: 0, y: 18 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }
  }, [win.isOpen, win.isMinimized]);

  if (!win.isOpen || win.isMinimized) {
    return null;
  }

  const isFocused = activeApp === id;

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!windowRef.current) {
      closeWindow(id);
      return;
    }
    gsap.to(windowRef.current, {
      scale: 0.9,
      opacity: 0,
      y: 12,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => closeWindow(id),
    });
  };

  const handleMinimize = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!windowRef.current) {
      minimizeWindow(id);
      return;
    }
    gsap.to(windowRef.current, {
      scale: 0.55,
      opacity: 0,
      y: 220,
      duration: 0.24,
      ease: 'power3.in',
      onComplete: () => minimizeWindow(id),
    });
  };

  const handleTitleMouseDown = (e: React.MouseEvent) => {
    if (win.isMaximized || isMobile) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.preventDefault();
    focusWindow(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = win.position.x;
    const origY = win.position.y;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      const nextX = Math.max(-win.size.width + 140, Math.min(window.innerWidth - 140, origX + dx));
      const nextY = Math.max(32, Math.min(window.innerHeight - 100, origY + dy));
      updateWindowPosition(id, nextX, nextY);
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    if (win.isMaximized || isMobile) return;
    e.preventDefault();
    e.stopPropagation();
    focusWindow(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = win.size.width;
    const origH = win.size.height;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const nextW = Math.min(window.innerWidth - win.position.x - 16, origW + (moveEvent.clientX - startX));
      const nextH = Math.min(window.innerHeight - win.position.y - 84, origH + (moveEvent.clientY - startY));
      updateWindowSize(id, nextW, nextH);
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const style: React.CSSProperties =
    win.isMaximized || isMobile
      ? {
          top: 36,
          left: isMobile ? 8 : 12,
          right: isMobile ? 8 : 12,
          bottom: 88,
          width: 'auto',
          height: 'auto',
          zIndex: win.zIndex,
        }
      : {
          top: win.position.y,
          left: win.position.x,
          width: win.size.width,
          height: win.size.height,
          zIndex: win.zIndex,
        };

  return (
    <section
      ref={windowRef}
      style={style}
      onMouseDown={() => focusWindow(id)}
      aria-label={win.title}
      className={`fixed flex flex-col overflow-hidden rounded-2xl mac-glass mac-window-shadow transition-[box-shadow] duration-200 ${
        isFocused
          ? 'ring-1 ring-black/10 dark:ring-white/20'
          : 'opacity-95 ring-1 ring-black/5 dark:ring-white/10'
      }`}
    >
      {/* Window Title Bar */}
      <header
        onMouseDown={handleTitleMouseDown}
        onDoubleClick={() => !isMobile && toggleMaximizeWindow(id)}
        className="group/title flex h-10 shrink-0 cursor-grab items-center justify-between border-b border-black/8 px-3.5 active:cursor-grabbing dark:border-white/10"
      >
        {/* Traffic Lights */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleClose}
            aria-label={`Close ${win.title}`}
            className="group/btn flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ff5f57] text-[#4c0002] shadow-inner transition hover:brightness-95"
          >
            <X className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover/title:opacity-100" strokeWidth={2.75} />
          </button>
          <button
            type="button"
            onClick={handleMinimize}
            aria-label={`Minimize ${win.title}`}
            className="group/btn flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#febc2e] text-[#5f4300] shadow-inner transition hover:brightness-95"
          >
            <Minus className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover/title:opacity-100" strokeWidth={2.75} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximizeWindow(id);
            }}
            aria-label={`Maximize ${win.title}`}
            className="group/btn flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#28c840] text-[#004d0a] shadow-inner transition hover:brightness-95"
          >
            <Plus className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover/title:opacity-100" strokeWidth={2.75} />
          </button>
        </div>

        {/* Title */}
        <div className="pointer-events-none truncate px-4 text-xs font-medium tracking-wide text-slate-700 dark:text-slate-200">
          {win.title}
        </div>

        {/* Right spacer to center title */}
        <div className="w-14" />
      </header>

      {/* Window Content */}
      <div className="mac-scroll relative flex-1 overflow-auto text-slate-800 dark:text-slate-100">
        {children}
      </div>

      {/* Bottom-Right Resize Handle */}
      {!win.isMaximized && !isMobile && (
        <div
          onMouseDown={handleResizeMouseDown}
          title="Drag to resize"
          className="absolute right-0 bottom-0 h-4 w-4 cursor-nwse-resize"
        />
      )}
    </section>
  );
};
