import { Code2, Layers, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Layers,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Technical Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Skills &amp; Engineering Stack
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
            Tools and languages I use to design, build, and ship full-stack web and AI projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <article
                key={category.id}
                className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-blue-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-blue-400">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {category.summary}
                </p>

                <ul className="mt-6 divide-y divide-zinc-100 border-t border-zinc-200 dark:divide-zinc-800/80 dark:border-zinc-800">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 py-3 first:pt-3.5 last:pb-0"
                    >
                      <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {skill.name}
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        {skill.context}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
