import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { resumeData } from '../data/resume';
import { Reveal } from './Reveal';

export function Hero() {
  const { profile, metrics } = resumeData;

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-grid-pattern"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-700 dark:text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-slow" />
            {profile.title} @ {profile.currentCompany}
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-4 max-w-3xl text-lg font-medium text-slate-700 dark:text-slate-200 sm:text-xl">
            {profile.tagline}
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 hover:bg-sky-500 transition-all"
            >
              Explore Experience
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-sky-500/60 transition-colors"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-sky-500/60 hover:text-sky-500 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-sky-500/60 hover:text-sky-500 transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 p-5 backdrop-blur-sm hover:border-sky-500/40 transition-colors"
              >
                <div className="font-mono text-2xl font-bold text-sky-600 dark:text-sky-400">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {metric.label}
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
