import React, { useState } from 'react';
import {
  ArrowLeft,
  Code2,
  Cpu,
  ExternalLink,
  Folder,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type Project } from '../../data/portfolio';
import { useWindowStore } from '../../store/useWindowStore';

type CategoryFilter = 'All' | Project['category'];

const SIDEBAR_ITEMS: { label: string; filter: CategoryFilter; icon: React.ReactNode }[] = [
  { label: 'All Projects', filter: 'All', icon: <Folder className="h-4 w-4 text-sky-500" /> },
  { label: 'Web Apps', filter: 'Web App', icon: <Layers className="h-4 w-4 text-blue-500" /> },
  { label: 'AI / ML', filter: 'AI / ML', icon: <Cpu className="h-4 w-4 text-violet-500" /> },
  {
    label: 'Design Systems',
    filter: 'Design System',
    icon: <Sparkles className="h-4 w-4 text-emerald-500" />,
  },
  {
    label: 'Open Source',
    filter: 'Open Source',
    icon: <Code2 className="h-4 w-4 text-amber-500" />,
  },
];

export const FinderApp: React.FC = () => {
  const openWindow = useWindowStore((s) => s.openWindow);
  const selectedProjectId = useWindowStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useWindowStore((s) => s.setSelectedProjectId);
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const selectedProject =
    PORTFOLIO_CONFIG.projects.find((p) => p.id === selectedProjectId) ?? null;
  const setSelectedProject = (p: Project | null) =>
    setSelectedProjectId(p ? p.id : null);

  const filteredProjects =
    filter === 'All'
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((p) => p.category === filter);

  const featuredProject = PORTFOLIO_CONFIG.projects.find((p) => p.featured);

  return (
    <div className="flex h-full flex-col sm:flex-row">
      {/* Sidebar */}
      <aside className="w-full shrink-0 border-b border-black/8 bg-black/[0.03] p-3 sm:w-48 sm:border-r sm:border-b-0 dark:border-white/10 dark:bg-white/[0.02]">
        <p className="mb-1.5 px-2 text-[10px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
          Favorites
        </p>
        <div className="flex flex-wrap gap-1 sm:flex-col">
          {SIDEBAR_ITEMS.map((item) => {
            const active = filter === item.filter && !selectedProject;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setFilter(item.filter);
                  setSelectedProject(null);
                }}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                  active
                    ? 'bg-blue-500 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 mb-1.5 hidden px-2 text-[10px] font-semibold tracking-wider uppercase text-slate-500 sm:block dark:text-slate-400">
          Quick Jump
        </p>
        <div className="hidden flex-col gap-1 sm:flex">
          <button
            type="button"
            onClick={() => openWindow('notes')}
            className="rounded-lg px-2.5 py-1.5 text-left text-xs text-slate-600 transition hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10"
          >
            About Me.md
          </button>
          <button
            type="button"
            onClick={() => openWindow('resume')}
            className="rounded-lg px-2.5 py-1.5 text-left text-xs text-slate-600 transition hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10"
          >
            Resume.pdf
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="mac-scroll flex-1 overflow-auto p-5">
        {selectedProject ? (
          <div className="space-y-5">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-black/5 px-3 py-1.5 text-xs font-medium transition hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Projects
            </button>

            <div className="rounded-2xl border border-black/8 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-blue-300">
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight">
                    {selectedProject.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {selectedProject.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white/80 px-3 py-1.5 text-xs font-medium transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Source
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-blue-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                  Key Highlights
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-black/5 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  {filter === 'All' ? 'Featured Projects' : filter}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Click any folder to inspect architecture, highlights &amp; links
                </p>
              </div>
              <span className="rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                {filteredProjects.length} items
              </span>
            </div>

            {filter === 'All' && featuredProject && (
              <div className="mb-5 rounded-2xl border border-pink-500/30 bg-gradient-to-r from-pink-500/15 via-violet-500/15 to-sky-500/15 p-4 shadow-sm dark:border-pink-400/30">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-pink-500 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase text-white">
                      <Sparkles className="h-3 w-3" />
                      Featured Spotlight
                    </span>
                    <h3 className="mt-1.5 text-base font-bold tracking-tight">
                      {featuredProject.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {featuredProject.tagline}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-pink-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-pink-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Try Live App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(featuredProject)}
                      className="rounded-xl border border-black/10 bg-white/75 px-3 py-1.5 text-xs font-medium transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                    project.featured
                      ? 'border-pink-500/40 bg-pink-500/[0.06] hover:border-pink-500/70 hover:bg-pink-500/[0.12] dark:border-pink-400/35 dark:bg-pink-500/[0.08]'
                      : 'border-black/8 bg-white/55 hover:border-blue-500/40 hover:bg-white/80 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
                        style={{ backgroundColor: project.accentColor }}
                      >
                        <Folder className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        {project.featured && (
                          <span className="rounded-full bg-pink-500/20 px-2 py-0.5 text-[10px] font-semibold text-pink-600 dark:text-pink-300">
                            Featured
                          </span>
                        )}
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {project.year}
                        </span>
                      </div>
                    </div>
                    <h3 className="mt-3 text-base font-semibold tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {project.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-black/5 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
