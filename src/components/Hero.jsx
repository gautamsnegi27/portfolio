import { ArrowRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { resumeData } from '../data/resume';
import { Reveal } from './Reveal';

const SYSTEM_SNAPSHOT = [
  { key: 'role', value: 'Senior Software Engineer @ JPMC' },
  { key: 'experience', value: '8+ years (Backend & Cloud)' },
  { key: 'core_stack', value: 'Java, Spring Boot, Microservices' },
  { key: 'streaming', value: 'Apache Kafka, Event-Driven' },
  { key: 'databases', value: 'PostgreSQL, Spanner, MariaDB, MSSQL' },
  { key: 'cloud', value: 'AWS (Secrets/SSM), GCP (Vertex AI)' },
  { key: 'adlc', value: 'Copilot, Cursor, Claude CLI, Kiro' },
];

export function Hero() {
  const { profile, metrics } = resumeData;

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-grid-pattern"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/10" />

      <div className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-700 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-slow" />
              {profile.title} @ {profile.currentCompany}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-200 sm:text-xl">
              {profile.tagline}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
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

          <Reveal delay={100} className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 shadow-xl shadow-sky-500/5 backdrop-blur-md overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-950/60 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-sky-500" />
                  <span>system-profile.yml</span>
                </div>
              </div>

              <div className="space-y-3 p-5 font-mono text-xs sm:text-[13px]">
                {SYSTEM_SNAPSHOT.map((item) => (
                  <div
                    key={item.key}
                    className="flex flex-col gap-0.5 border-b border-slate-100 dark:border-slate-800/80 pb-2.5 last:border-none last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <span className="text-sky-600 dark:text-sky-400 shrink-0">{item.key}:</span>
                    <span className="text-slate-700 dark:text-slate-200 sm:text-right">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
