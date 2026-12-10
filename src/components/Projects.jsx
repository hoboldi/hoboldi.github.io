import { ArrowUpRight, FileText } from 'lucide-react';
import { PROJECTS } from '../content';
import { GithubIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <div className="grid gap-6 sm:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} delay={i * 80}>
            <div className="flex h-full flex-col rounded-lg border border-slate-200 p-5 transition-colors hover:border-indigo-400 dark:border-slate-800 dark:hover:border-indigo-500">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-sm whitespace-pre-line text-slate-600 dark:text-slate-400">
                {project.description}
              </p>
              {project.bullets && (
                <ul className="mt-2 list-disc space-y-1 pl-4">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="text-sm text-slate-600 dark:text-slate-400">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
              {(project.poster || project.videos?.length > 0) && (
                <div className="mt-4 space-y-3">
                  {project.videos?.length > 0 ? (
                    project.videos.map((src, idx) => (
                      <video
                        key={src}
                        controls
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster={idx === 0 ? (project.poster ?? undefined) : undefined}
                        className="w-full rounded-md border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <source src={src} type="video/mp4" />
                      </video>
                    ))
                  ) : (
                    <img
                      src={project.poster}
                      alt={`${project.title} preview`}
                      className="w-full rounded-md border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
                    />
                  )}
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {(project.tags ?? []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-4">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <GithubIcon size={15} /> Code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <ArrowUpRight size={15} /> {project.demoLabel ?? 'Demo'}
                  </a>
                )}
                {project.paper && (
                  <a
                    href={project.paper}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <FileText size={15} /> Paper
                  </a>
                )}
                {project.posterPdf && (
                  <a
                    href={project.posterPdf}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    <FileText size={15} /> Poster
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
