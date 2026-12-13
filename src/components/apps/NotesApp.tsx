import React, { useState } from 'react';
import { Briefcase, Cpu, MapPin, User } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

type NoteTab = 'about' | 'experience' | 'skills';

export const NotesApp: React.FC = () => {
  const [activeNote, setActiveNote] = useState<NoteTab>('about');
  const { profile, experience, skills } = PORTFOLIO_CONFIG;

  const notesList: { id: NoteTab; title: string; subtitle: string; icon: React.ReactNode }[] = [
    {
      id: 'about',
      title: 'About Me',
      subtitle: profile.role,
      icon: <User className="h-4 w-4 text-amber-500" />,
    },
    {
      id: 'experience',
      title: 'Experience',
      subtitle: `${experience.length} roles`,
      icon: <Briefcase className="h-4 w-4 text-amber-500" />,
    },
    {
      id: 'skills',
      title: 'Tech Stack',
      subtitle: 'Frameworks & tools',
      icon: <Cpu className="h-4 w-4 text-amber-500" />,
    },
  ];

  return (
    <div className="flex h-full flex-col sm:flex-row">
      {/* Notes Sidebar */}
      <aside className="w-full shrink-0 border-b border-black/8 bg-amber-50/40 p-3 sm:w-52 sm:border-r sm:border-b-0 dark:border-white/10 dark:bg-white/[0.02]">
        <p className="mb-2 px-2 text-[10px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
          iCloud Notes
        </p>
        <div className="flex gap-1.5 overflow-x-auto sm:flex-col">
          {notesList.map((note) => {
            const active = activeNote === note.id;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setActiveNote(note.id)}
                className={`flex min-w-[130px] items-start gap-2.5 rounded-xl px-3 py-2 text-left transition sm:min-w-0 ${
                  active
                    ? 'bg-amber-400/25 ring-1 ring-amber-500/40 dark:bg-amber-400/15'
                    : 'hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                <div className="mt-0.5 shrink-0">{note.icon}</div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold">{note.title}</div>
                  <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {note.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Note Body */}
      <div className="mac-scroll flex-1 overflow-auto p-6">
        {activeNote === 'about' && (
          <div className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {profile.availability}
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight">{profile.fullName}</h2>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>{profile.role}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {profile.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}

        {activeNote === 'experience' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight">Work Experience</h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold">{exp.role}</h3>
                      <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                    {exp.summary}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                    {exp.achievements.map((ach) => (
                      <li key={ach} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeNote === 'skills' && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold tracking-tight">Technical Stack</h2>
            <div className="space-y-4">
              {skills.map((group) => (
                <div
                  key={group.group}
                  className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/5"
                >
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                    {group.group}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-xl bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-900 dark:text-amber-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
