import { ExternalLink, FolderGit2, Play } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolio';
import { ProjectPreviewModal } from './ProjectPreviewModal';

export function ProjectsSection() {
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Selected Builds
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
            Real web applications focused on clean architecture, responsive UI, and persistent data.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS_DATA.map((project) => {
            const hasImageError = Boolean(failedImages[project.id]);
            return (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 transition-transform duration-200 hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {/* 4:3 Visual Container */}
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
                  {!hasImageError ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-start justify-end bg-gradient-to-br from-zinc-100 via-zinc-200 to-blue-100 p-6 dark:from-zinc-900 dark:via-zinc-950 dark:to-blue-950/60">
                      <p className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {project.year} · {project.subtitle}
                  </p>

                  <h3 className="mt-2 text-xl font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-baseline gap-2">
                        <span aria-hidden="true" className="text-blue-600 dark:text-blue-400">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Unboxed Tech Stack Line */}
                  <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Tech Stack
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      {project.techStack.join(' · ')}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:bg-blue-500 dark:hover:bg-blue-600"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:bg-blue-500 dark:hover:bg-blue-600"
                      >
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </button>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub Repo</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectPreviewModal project={previewProject} onClose={() => setPreviewProject(null)} />
    </section>
  );
}
