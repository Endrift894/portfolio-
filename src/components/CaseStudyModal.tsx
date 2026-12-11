import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { CaseStudy } from '@/data/portfolio';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-900/35"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-sky-200 bg-white p-6 md:p-8 flex flex-col gap-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-sky-100 pb-5">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-sky-700">
              <span>Case study</span>
              <span aria-hidden="true">·</span>
              <span>{study.status}</span>
            </div>
            <h2
              id="case-study-title"
              className="font-display text-2xl md:text-3xl font-medium text-slate-900 text-balance"
            >
              {study.title}
            </h2>
            <p className="font-body text-sm md:text-base text-slate-600 text-pretty">
              {study.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2.5 rounded-lg border border-sky-200 text-slate-500 hover:text-slate-900 hover:border-sky-400 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500">
          {study.stack.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-3">
              <span>{tech}</span>
              {idx < study.stack.length - 1 && <span aria-hidden="true">·</span>}
            </span>
          ))}
        </div>

        <dl className="grid grid-cols-1 gap-5 text-sm md:text-base">
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs text-sky-700">Problem & Motivation</dt>
            <dd className="text-slate-600 text-pretty">{study.problem}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs text-sky-700">Role</dt>
            <dd className="text-slate-600 text-pretty">{study.role}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs text-sky-700">Architecture</dt>
            <dd className="text-slate-600 text-pretty">{study.architecture}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs text-sky-700">Key Trade-offs</dt>
            <dd className="text-slate-600 text-pretty">{study.tradeoffs}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-mono text-xs text-sky-700">Current Status & Next Steps</dt>
            <dd className="text-slate-600 text-pretty">{study.nextSteps}</dd>
          </div>
        </dl>

        <div className="border-t border-sky-100 pt-4 flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-slate-500">{study.evidenceNote}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-sky-50 text-sky-700 text-xs font-medium hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
