import { useState } from 'react';
import { Cpu } from 'lucide-react';
import { resumeData } from '../data/resume';
import { Reveal } from './Reveal';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? resumeData.skills
      : resumeData.skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          <Cpu className="h-4 w-4" />
          Technical Stack
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Core Competencies
        </h2>

        <div className="mt-6 flex flex-wrap gap-2">
          {resumeData.skillCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-sm shadow-sky-500/25'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-sky-500/50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={90}>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {filteredSkills.map((skill) => (
            <span
              key={skill.name}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-200 shadow-sm hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
