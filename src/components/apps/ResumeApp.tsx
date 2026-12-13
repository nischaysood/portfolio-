import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export const ResumeApp: React.FC = () => {
  const { profile } = PORTFOLIO_CONFIG;

  return (
    <div className="flex h-full flex-col">
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/8 bg-black/[0.03] px-4 py-2 dark:border-white/10 dark:bg-white/[0.02]">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {profile.firstName}_Sood_AI_Resume.pdf
        </span>
        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white/75 px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open Tab
          </a>
          <a
            href="/resume.pdf"
            download={`${profile.firstName}_Sood_AI_Resume.pdf`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1 text-xs font-medium text-white shadow-sm transition hover:bg-emerald-500"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Embedded PDF Viewer */}
      <div className="flex-1 bg-zinc-900/90">
        <iframe
          src="/resume.pdf#view=FitH"
          title={`${profile.fullName} Resume`}
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
};
