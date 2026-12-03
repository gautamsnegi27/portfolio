import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { resumeData } from '../data/resume';
import { Reveal } from './Reveal';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { profile } = resumeData;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored when browser restricts access
    }
  };

  return (
    <footer id="contact" className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  Let&apos;s Connect
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
                  Open to discussing distributed systems architecture, backend engineering, cloud
                  migrations, and AI-driven development workflows.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-sky-500/60 transition-colors"
                >
                  <Mail className="h-4 w-4 text-sky-500" />
                  <span>{profile.email}</span>
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                  )}
                </button>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-sky-500/60 transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-sky-500" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-sky-500/60 transition-colors"
                >
                  <Github className="h-4 w-4 text-sky-500" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="text-xs font-medium text-sky-600 hover:text-sky-500 dark:text-sky-400"
              >
                Send an email directly →
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
