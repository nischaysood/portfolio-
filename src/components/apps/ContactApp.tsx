import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Globe, Mail, Send } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export const ContactApp: React.FC = () => {
  const { profile, socials } = PORTFOLIO_CONFIG;
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setErrorMsg('');

    if (socials.formspreeId) {
      setSending(true);
      try {
        const res = await fetch(`https://formspree.io/f/${socials.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Failed to send');
        setSent(true);
        setForm({ name: '', email: '', message: '' });
      } catch {
        setErrorMsg('Could not send via Formspree. Opening email client instead...');
      } finally {
        setSending(false);
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="flex h-full flex-col sm:flex-row">
      {/* Left Info Panel */}
      <aside className="w-full shrink-0 border-b border-black/8 bg-black/[0.03] p-5 sm:w-56 sm:border-r sm:border-b-0 dark:border-white/10 dark:bg-white/[0.02]">
        <h2 className="text-sm font-semibold">Direct Channels</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Let&apos;s build something great together.
        </p>

        <button
          type="button"
          onClick={copyEmail}
          className="mt-4 flex w-full items-center justify-between rounded-xl border border-black/8 bg-white/70 px-3 py-2 text-xs font-medium transition hover:bg-white dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/15"
        >
          <span className="flex items-center gap-2 truncate">
            <Mail className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
            <span className="truncate">{profile.email}</span>
          </span>
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0 opacity-60" />
          )}
        </button>

        <div className="mt-5 space-y-1.5">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <span className="flex items-center gap-2.5">
              <Globe className="h-4 w-4" />
              GitHub
            </span>
            <ExternalLink className="h-3 w-3 opacity-50" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <span className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-sky-500" />
              LinkedIn
            </span>
            <ExternalLink className="h-3 w-3 opacity-50" />
          </a>
          <a
            href={socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <span className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-pink-500" />
              Instagram (@{socials.instagramHandle})
            </span>
            <ExternalLink className="h-3 w-3 opacity-50" />
          </a>
        </div>
      </aside>

      {/* Compose Message */}
      <div className="mac-scroll flex-1 overflow-auto p-6">
        {sent ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-semibold">Message Prepared!</h3>
            <p className="mt-1 max-w-xs text-xs text-slate-500 dark:text-slate-400">
              {socials.formspreeId
                ? `Your message was delivered to ${profile.email}.`
                : `Your email client was opened with your message to ${profile.email}.`}
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-4 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-500"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">New Message</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                To: {profile.fullName} &lt;{profile.email}&gt;
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-black/10 bg-white/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 dark:border-white/15 dark:bg-white/10"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="jane@company.com"
                  className="w-full rounded-xl border border-black/10 bg-white/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 dark:border-white/15 dark:bg-white/10"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or role..."
                  className="w-full resize-none rounded-xl border border-black/10 bg-white/70 px-3 py-2 text-xs outline-none focus:border-indigo-500 dark:border-white/15 dark:bg-white/10"
                />
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-500">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {sending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
