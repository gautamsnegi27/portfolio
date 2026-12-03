import { Award, ExternalLink, FolderGit2, GraduationCap, Trophy } from 'lucide-react';
import { resumeData } from '../data/resume';
import { Reveal } from './Reveal';

export function ProjectsAndCreds() {
  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <FolderGit2 className="h-4 w-4" />
            Projects &amp; Credentials
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Projects, Awards &amp; Education
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Projects */}
          <Reveal delay={60}>
            <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <FolderGit2 className="h-4 w-4 text-sky-500" />
                Featured Project
              </div>

              {resumeData.projects.map((project) => (
                <div key={project.title} className="mt-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-500 dark:text-sky-400"
                      >
                        {link.label}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Accomplishments & Certifications */}
          <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Trophy className="h-4 w-4 text-amber-500" />
                Accomplishments &amp; Certifications
              </div>

              <div className="mt-4 space-y-4">
                {resumeData.accomplishments.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4"
                  >
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}

                {resumeData.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start gap-3 rounded-xl border border-sky-500/20 bg-sky-500/5 p-4"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                    <div>
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
                        {cert.issuer}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                        {cert.title}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Education */}
        <Reveal delay={160}>
          <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <GraduationCap className="h-4 w-4 text-sky-500" />
              Education
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {resumeData.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4"
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {edu.institution}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-sky-600 dark:text-sky-400">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
