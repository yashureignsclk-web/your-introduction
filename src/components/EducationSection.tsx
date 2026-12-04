import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Academic Foundation
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            Education &amp; Coursework
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Primary Degree Card */}
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-blue-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-blue-400">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                  {EDUCATION_DATA.period} · {EDUCATION_DATA.location}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {EDUCATION_DATA.university}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Relevant Coursework
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {EDUCATION_DATA.coursework.map((course, idx) => (
                  <li
                    key={course}
                    className="flex items-baseline gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Academic Highlights */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Academic Highlights
              </h3>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                Combining computer science fundamentals with practical software builds.
              </p>

              <div className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {EDUCATION_DATA.highlights.map((item, index) => (
                  <div key={item.title} className="py-5 first:pt-5 last:pb-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <div>
                        <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
