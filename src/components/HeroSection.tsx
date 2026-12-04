import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="hero"
      className="border-b border-zinc-200 bg-zinc-50 py-14 sm:py-20 lg:py-24 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              REVA University · Bengaluru, India
            </p>

            <h1 className="mt-3 text-[clamp(2.35rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-zinc-900 dark:text-zinc-50">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-zinc-800 sm:text-lg dark:text-zinc-200">
              {PORTFOLIO_PROFILE.role}
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-zinc-600 sm:text-base dark:text-zinc-400">
              {PORTFOLIO_PROFILE.bio}
            </p>

            {/* Primary & Secondary Call-to-Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                download="Yashavantha_V_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Quick Links to GitHub & LinkedIn */}
            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-zinc-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:text-zinc-300 dark:hover:text-blue-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>github.com/yashureignsclk-web</span>
              </a>

              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-zinc-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:text-zinc-300 dark:hover:text-blue-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              {!imageError ? (
                <img
                  src={PORTFOLIO_PROFILE.heroImageUrl}
                  alt={PORTFOLIO_PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-start justify-end bg-gradient-to-br from-zinc-100 via-zinc-200 to-blue-100 p-8 dark:from-zinc-900 dark:via-zinc-900 dark:to-blue-950/60">
                  <p className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Full-Stack &amp; Applied AI
                  </p>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    Engineering structured interfaces and practical machine learning software.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Key Focus Strip Below Split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 sm:grid-cols-4 dark:border-zinc-800">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Degree Track</p>
            <p className="mt-1 font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
              B.Tech CSE · 2025–2029
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Specialization</p>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              AI &amp; Machine Learning
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Primary Stack</p>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              React · TypeScript · Python
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Base Location</p>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Bengaluru, India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
