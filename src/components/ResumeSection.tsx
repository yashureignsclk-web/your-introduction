import { Download, Eye, FileText, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_PROFILE, RESUME_SUMMARY } from '../data/portfolio';

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewOpen]);

  return (
    <section
      id="resume"
      className="border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-zinc-800">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Curriculum Vitae · Updated {RESUME_SUMMARY.updated}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                Resume &amp; Qualifications
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {RESUME_SUMMARY.headline} — structured summary of academic coursework, engineering stack, and featured software work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Preview Summary PDF</span>
              </button>

              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                download="Yashavantha_V_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Clean 2x2 Qualification Preview Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {RESUME_SUMMARY.blocks.map((block) => (
              <div
                key={block.label}
                className="flex items-start gap-3.5 rounded-xl border border-zinc-200/80 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-400">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {block.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {block.primary}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {block.secondary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inline PDF Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
              <h3
                id="resume-modal-title"
                className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
              >
                Yashavantha V — Resume (PDF)
              </h3>
              <div className="flex items-center gap-2">
                <a
                  href={PORTFOLIO_PROFILE.resumeUrl}
                  download="Yashavantha_V_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe
              src={PORTFOLIO_PROFILE.resumeUrl}
              title="Yashavantha V Resume PDF"
              className="h-full w-full flex-1 bg-zinc-100 dark:bg-zinc-950"
            />
          </div>
        </div>
      )}
    </section>
  );
}
