import React, { useEffect, useState } from 'react';
import { Award, Code2, ExternalLink, RefreshCw, TrendingUp } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

interface LeetCodeStats {
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  acceptanceRate: number;
  ranking: number;
}

const DSA_TOPICS = [
  'Arrays & Hashing',
  'Two Pointers',
  'Sliding Window',
  'Trees & BST',
  'Graphs (BFS / DFS)',
  'Dynamic Programming',
  'Binary Search',
  'Backtracking',
];

export const LeetCodeApp: React.FC = () => {
  const username = PORTFOLIO_CONFIG.socials.leetcodeUsername;
  const profileUrl = PORTFOLIO_CONFIG.socials.leetcode;

  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      if (data.status === 'error') throw new Error(data.message || 'User not found');
      setStats({
        totalSolved: data.totalSolved ?? 0,
        totalQuestions: data.totalQuestions ?? 3300,
        easySolved: data.easySolved ?? 0,
        totalEasy: data.totalEasy ?? 830,
        mediumSolved: data.mediumSolved ?? 0,
        totalMedium: data.totalMedium ?? 1740,
        hardSolved: data.hardSolved ?? 0,
        totalHard: data.totalHard ?? 760,
        acceptanceRate: data.acceptanceRate ?? 0,
        ranking: data.ranking ?? 0,
      });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const difficultyRows = stats
    ? [
        {
          label: 'Easy',
          solved: stats.easySolved,
          total: stats.totalEasy,
          barColor: 'bg-emerald-500',
          textColor: 'text-emerald-600 dark:text-emerald-400',
        },
        {
          label: 'Medium',
          solved: stats.mediumSolved,
          total: stats.totalMedium,
          barColor: 'bg-amber-500',
          textColor: 'text-amber-600 dark:text-amber-400',
        },
        {
          label: 'Hard',
          solved: stats.hardSolved,
          total: stats.totalHard,
          barColor: 'bg-rose-500',
          textColor: 'text-rose-600 dark:text-rose-400',
        },
      ]
    : [];

  return (
    <div className="mac-scroll h-full overflow-auto p-6">
      <div className="mx-auto max-w-2xl space-y-5">
        {/* Profile Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/8 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-md">
              <Code2 className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                {PORTFOLIO_CONFIG.profile.fullName}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                leetcode.com/u/{username} · Java &amp; Python
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchStats}
              disabled={loading}
              title="Refresh live stats"
              className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white/80 px-3 py-1.5 text-xs font-medium transition hover:bg-white disabled:opacity-50 dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400"
            >
              Open Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Live Stats Section */}
        {loading ? (
          <div className="rounded-2xl border border-black/8 bg-white/55 p-6 text-center text-xs text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            Fetching live LeetCode stats for <span className="font-semibold">@{username}</span>...
          </div>
        ) : error || !stats ? (
          <div className="rounded-2xl border border-black/8 bg-white/55 p-5 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <p className="font-semibold text-slate-800 dark:text-slate-100">
              Live stats temporarily unavailable
            </p>
            <p className="mt-1 text-slate-500 dark:text-slate-400">
              You can view full submission history, badges, and contest ratings directly on LeetCode.
            </p>
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              Visit leetcode.com/u/{username}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Summary Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-black/8 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
              <div>
                <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                  Solved
                </span>
                <div className="mt-1 text-3xl font-bold tracking-tight">
                  {stats.totalSolved}
                  <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                    /{stats.totalQuestions}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1">
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                    Acceptance
                  </span>
                  <span className="font-semibold">{stats.acceptanceRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1">
                    <Award className="h-3.5 w-3.5 text-amber-500" />
                    Global Rank
                  </span>
                  <span className="font-semibold">
                    {stats.ranking ? `#${stats.ranking.toLocaleString()}` : '—'}
                  </span>
                </div>
              </div>
            </div>

            {/* Difficulty Breakdown */}
            <div className="space-y-3 rounded-2xl border border-black/8 bg-white/60 p-4 sm:col-span-2 dark:border-white/10 dark:bg-white/5">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                Difficulty Breakdown
              </span>
              <div className="space-y-3">
                {difficultyRows.map((row) => {
                  const pct = row.total > 0 ? Math.min(100, (row.solved / row.total) * 100) : 0;
                  return (
                    <div key={row.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className={`font-semibold ${row.textColor}`}>{row.label}</span>
                        <span className="text-slate-600 dark:text-slate-300">
                          <strong className="text-slate-900 dark:text-white">{row.solved}</strong> / {row.total}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                        <div
                          className={`h-full rounded-full ${row.barColor} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Core DSA Focus */}
        <div className="rounded-2xl border border-black/8 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
          <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
            Problem-Solving Focus
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {DSA_TOPICS.map((topic) => (
              <span
                key={topic}
                className="rounded-xl bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-200"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
