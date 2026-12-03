import { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { resumeData } from '../data/resume';
import { Reveal } from './Reveal';

export function Experience() {
  const [expandedIds, setExpandedIds] = useState(() =>
    resumeData.experiences.slice(0, 3).map((exp) => exp.id)
  );

  const toggleItem = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="experience"
      className="border-y border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <Briefcase className="h-4 w-4" />
            Career Timeline
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Work Experience
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            8+ years across enterprise banking, global engineering consulting, and SaaS product
            engineering.
          </p>
        </Reveal>

        <div className="relative mt-10 space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-slate-300 dark:before:bg-slate-800 sm:before:left-6">
          {resumeData.experiences.map((exp, idx) => {
            const isOpen = expandedIds.includes(exp.id);
            return (
              <Reveal key={exp.id} delay={idx * 70}>
                <div className="relative pl-11 sm:pl-16">
                  <span
                    className={`absolute left-2.5 top-6 h-3 w-3 rounded-full ring-4 ring-slate-100 dark:ring-[#0b1120] sm:left-4.5 ${
                      exp.current ? 'bg-emerald-400' : 'bg-sky-500'
                    }`}
                  />

                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 sm:p-6 shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleItem(exp.id)}
                      className="flex w-full items-start justify-between gap-4 text-left"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <span className="font-semibold text-sky-600 dark:text-sky-400">
                            {exp.company}
                          </span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                        <ul className="space-y-2.5">
                          {exp.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
