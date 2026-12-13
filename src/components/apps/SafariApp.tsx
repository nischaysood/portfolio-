import React, { useState } from 'react';
import { BookOpen, ExternalLink, Globe, Lock, Sparkles } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

type SafariTab = 'articles' | 'demos';

export const SafariApp: React.FC = () => {
  const [tab, setTab] = useState<SafariTab>(
    PORTFOLIO_CONFIG.articles.length > 0 ? 'articles' : 'demos'
  );

  const urlDisplay =
    tab === 'articles'
      ? `github.com/${PORTFOLIO_CONFIG.profile.handle}?tab=writing`
      : `github.com/${PORTFOLIO_CONFIG.profile.handle}?tab=demos`;

  return (
    <div className="flex h-full flex-col">
      {/* Safari Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/8 bg-black/[0.03] px-4 py-2.5 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab('articles')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              tab === 'articles'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Articles
          </button>
          <button
            type="button"
            onClick={() => setTab('demos')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              tab === 'demos'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Live Demos
          </button>
        </div>

        {/* Address Bar */}
        <div className="flex min-w-[210px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-black/8 bg-white/70 px-3 py-1 text-xs text-slate-600 sm:max-w-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
          <Lock className="h-3 w-3 text-emerald-500" />
          <span className="truncate">{urlDisplay}</span>
        </div>
      </div>

      {/* Content */}
      <div className="mac-scroll flex-1 overflow-auto p-6">
        {tab === 'articles' ? (
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="mb-4">
              <h2 className="text-xl font-bold tracking-tight">Developer Writing</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Notes on React architecture, GSAP motion, and design systems
              </p>
            </div>

            {PORTFOLIO_CONFIG.articles.length === 0 ? (
              <div className="rounded-2xl border border-black/8 bg-white/55 p-6 text-center text-xs text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                No articles published yet. Switch to <span className="font-semibold">Live Demos</span> to explore shipped apps.
              </div>
            ) : (
              PORTFOLIO_CONFIG.articles.map((article) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-2xl border border-black/8 bg-white/55 p-4 transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-white/80 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-1.5 flex items-center justify-between gap-2 text-base font-semibold tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    <span>{article.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" />
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {article.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-black/5 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))
            )}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="mb-4">
              <h2 className="text-xl font-bold tracking-tight">Shipped Live Demos</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Interactive deployments &amp; open-source showcases
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {PORTFOLIO_CONFIG.projects.map((project) => (
                <a
                  key={project.id}
                  href={project.liveUrl || project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-black/8 bg-white/55 p-4 transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-white/80 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                      <Globe className="h-3.5 w-3.5" />
                      {project.category}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-50 transition group-hover:opacity-100" />
                  </div>
                  <h3 className="mt-2 text-sm font-semibold">{project.name}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {project.tagline}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
