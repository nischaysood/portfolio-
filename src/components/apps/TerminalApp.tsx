import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_CONFIG, type AppId } from '../../data/portfolio';
import { useWindowStore } from '../../store/useWindowStore';

interface TerminalLine {
  id: number;
  type: 'input' | 'output' | 'error';
  text: string;
}

const VALID_APPS: AppId[] = [
  'finder',
  'notes',
  'safari',
  'terminal',
  'photos',
  'gallery',
  'leetcode',
  'contact',
  'resume',
];

export const TerminalApp: React.FC = () => {
  const openWindow = useWindowStore((s) => s.openWindow);
  const setTheme = useWindowStore((s) => s.setTheme);

  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'output',
      text: `Last login: ${new Date().toDateString()} on ttys001`,
    },
    {
      id: 2,
      type: 'output',
      text: `Welcome to ${PORTFOLIO_CONFIG.profile.firstName}'s interactive macOS Terminal. Type "help" to see commands.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const appendOutput = (cmd: string, outputLines: string[], isError = false) => {
    setLines((prev) => [
      ...prev,
      { id: Date.now(), type: 'input', text: cmd },
      ...outputLines.map((text, idx) => ({
        id: Date.now() + idx + 1,
        type: (isError ? 'error' : 'output') as TerminalLine['type'],
        text,
      })),
    ]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);

    switch (cmd) {
      case 'help':
        appendOutput(trimmed, [
          'Available commands:',
          '  whoami        — Developer bio & availability',
          '  skills        — Tech stack summary',
          '  projects      — List featured projects',
          '  experience    — Career timeline',
          '  contact       — Email & social links',
          '  neofetch      — System & portfolio specs',
          '  open <app>    — Launch app (finder, notes, safari, photos, resume, contact)',
          '  theme <mode>  — Switch theme (dark | light)',
          '  clear         — Clear terminal screen',
        ]);
        break;

      case 'whoami':
        appendOutput(trimmed, [
          `${PORTFOLIO_CONFIG.profile.fullName} — ${PORTFOLIO_CONFIG.profile.role}`,
          `Location: ${PORTFOLIO_CONFIG.profile.location}`,
          `Status:   ${PORTFOLIO_CONFIG.profile.availability}`,
          '',
          PORTFOLIO_CONFIG.profile.tagline,
        ]);
        break;

      case 'skills':
        appendOutput(
          trimmed,
          PORTFOLIO_CONFIG.skills.map(
            (g) => `${g.group.padEnd(18, ' ')} : ${g.items.join(', ')}`
          )
        );
        break;

      case 'projects':
        appendOutput(
          trimmed,
          PORTFOLIO_CONFIG.projects.map(
            (p) => `• ${p.name} (${p.year}) — ${p.tagline}`
          )
        );
        break;

      case 'experience':
        appendOutput(
          trimmed,
          PORTFOLIO_CONFIG.experience.map(
            (e) => `${e.period.padEnd(16, ' ')} | ${e.role} @ ${e.company}`
          )
        );
        break;

      case 'contact':
        appendOutput(trimmed, [
          `Email:     ${PORTFOLIO_CONFIG.profile.email}`,
          `GitHub:    ${PORTFOLIO_CONFIG.socials.github}`,
          `LinkedIn:  ${PORTFOLIO_CONFIG.socials.linkedin}`,
          `Instagram: @${PORTFOLIO_CONFIG.socials.instagramHandle} (${PORTFOLIO_CONFIG.socials.instagram})`,
        ]);
        break;

      case 'neofetch':
        appendOutput(trimmed, [
          `       .:'        ${PORTFOLIO_CONFIG.profile.handle}@macOS-Portfolio`,
          `    __ :'__       ----------------------------------`,
          ` .'\`  \`-'  \`'.    OS:        macOS Portfolio Edition`,
          `:          .-'    Stack:     React 19 + TypeScript + Vite`,
          `:         :       Motion:    GSAP 3 + Tailwind CSS v4`,
          ` :         \`-;    State:     Zustand + Immer`,
          `  \`.__.-.__.'     Role:      ${PORTFOLIO_CONFIG.profile.role}`,
        ]);
        break;

      case 'open': {
        const target = args[0] as AppId | undefined;
        if (!target || !VALID_APPS.includes(target)) {
          appendOutput(
            trimmed,
            [`Usage: open <${VALID_APPS.join('|')}>`],
            true
          );
        } else {
          openWindow(target);
          appendOutput(trimmed, [`Opening ${target}...`]);
        }
        break;
      }

      case 'theme': {
        const mode = args[0];
        if (mode === 'dark' || mode === 'light') {
          setTheme(mode);
          appendOutput(trimmed, [`Switched appearance to ${mode} mode.`]);
        } else {
          appendOutput(trimmed, ['Usage: theme <dark|light>'], true);
        }
        break;
      }

      case 'clear':
        setLines([]);
        break;

      default:
        appendOutput(
          trimmed,
          [`zsh: command not found: ${cmd}. Type "help" for available commands.`],
          true
        );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      if (history[nextIdx] !== undefined) {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx < 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="font-mono-code flex h-full flex-col bg-zinc-950/95 p-4 text-xs leading-relaxed text-zinc-100"
    >
      <div className="mac-scroll flex-1 space-y-1 overflow-auto">
        {lines.map((line) => (
          <div key={line.id} className="whitespace-pre-wrap">
            {line.type === 'input' ? (
              <div>
                <span className="text-emerald-400">
                  {PORTFOLIO_CONFIG.profile.handle}@macbook
                </span>{' '}
                <span className="text-sky-400">~ %</span>{' '}
                <span className="text-white">{line.text}</span>
              </div>
            ) : (
              <div
                className={
                  line.type === 'error' ? 'text-rose-400' : 'text-zinc-300'
                }
              >
                {line.text}
              </div>
            )}
          </div>
        ))}

        {/* Active Prompt */}
        <div className="flex items-center gap-1.5 pt-1">
          <span className="shrink-0 text-emerald-400">
            {PORTFOLIO_CONFIG.profile.handle}@macbook
          </span>
          <span className="shrink-0 text-sky-400">~ %</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            aria-label="Terminal command input"
            className="w-full bg-transparent text-white outline-none"
          />
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Quick Command Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-2.5">
        {['help', 'neofetch', 'skills', 'projects', 'open resume', 'clear'].map(
          (cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] text-zinc-200 transition hover:bg-white/20"
            >
              {cmd}
            </button>
          )
        )}
      </div>
    </div>
  );
};
