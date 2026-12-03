import { CheckCircle2, Layers } from 'lucide-react';
import { resumeData } from '../data/resume';
import { Reveal } from './Reveal';

export function ImpactHighlights() {
  return (
    <section id="impact" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          <Layers className="h-4 w-4" />
          Architecture &amp; Impact
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Signature Systems Delivered
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          High-scale migrations, event-driven orchestration, and resilient integrations built for
          reliability and cost efficiency.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {resumeData.impactHighlights.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 90}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 shadow-sm hover:-translate-y-1 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300">
                    {item.badge}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.company}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                  {item.architecture.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
