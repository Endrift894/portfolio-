import { ArrowUpRight } from 'lucide-react';
import type { InquiryArea, InquiryKey } from '@/data/portfolio';

interface InquiryVisualizer2DProps {
  area: InquiryArea;
  onOpenCaseStudy: (id?: string) => void;
}

function InquirySchematicSvg({ activeKey }: { activeKey: InquiryKey }) {
  switch (activeKey) {
    case 'cloud':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-44" role="img" aria-label="Illustrative cloud layers diagram">
          <rect x="48" y="34" width="224" height="28" rx="8" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="64" y="76" width="192" height="28" rx="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="80" y="118" width="160" height="28" rx="8" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
          <line x1="160" y1="22" x2="160" y2="158" stroke="#38BDF8" strokeDasharray="3 4" strokeWidth="1.5" />
          <circle cx="160" cy="90" r="4.5" fill="#0284C7" />
        </svg>
      );
    case 'aiml':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-44" role="img" aria-label="Illustrative AI node network diagram">
          <g stroke="#BAE6FD" strokeWidth="1.5">
            <line x1="70" y1="52" x2="160" y2="44" />
            <line x1="70" y1="52" x2="160" y2="90" />
            <line x1="70" y1="128" x2="160" y2="90" />
            <line x1="70" y1="128" x2="160" y2="136" />
            <line x1="160" y1="44" x2="250" y2="90" />
            <line x1="160" y1="90" x2="250" y2="90" />
            <line x1="160" y1="136" x2="250" y2="90" />
          </g>
          <circle cx="70" cy="52" r="9" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="70" cy="128" r="9" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="160" cy="44" r="9" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="160" cy="90" r="11" fill="#38BDF8" />
          <circle cx="160" cy="136" r="9" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="250" cy="90" r="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );
    case 'swe':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-44" role="img" aria-label="Illustrative modular software boundaries diagram">
          <rect x="44" y="42" width="102" height="96" rx="10" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="174" y="42" width="102" height="42" rx="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="174" y="96" width="102" height="42" rx="8" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
          <line x1="146" y1="63" x2="174" y2="63" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="146" y1="117" x2="174" y2="117" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="160" cy="63" r="3.5" fill="#0284C7" />
        </svg>
      );
    case 'agents':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-44" role="img" aria-label="Illustrative multi-agent coordination diagram">
          <circle cx="160" cy="90" r="56" fill="none" stroke="#BAE6FD" strokeDasharray="4 4" strokeWidth="1.5" />
          <circle cx="160" cy="90" r="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.75" />
          <circle cx="160" cy="34" r="10" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="212" cy="118" r="10" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="108" cy="118" r="10" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="160" y1="44" x2="160" y2="72" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="203" y1="113" x2="176" y2="98" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="117" y1="113" x2="144" y2="98" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      );
    case 'product':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-44" role="img" aria-label="Illustrative mathematical graph prototype diagram">
          <line x1="48" y1="138" x2="272" y2="138" stroke="#BAE6FD" strokeWidth="1.5" />
          <line x1="68" y1="28" x2="68" y2="148" stroke="#BAE6FD" strokeWidth="1.5" />
          <path
            d="M 68 124 C 110 124, 125 56, 168 62 C 206 67, 224 108, 266 44"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.2"
          />
          <circle cx="168" cy="62" r="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <circle cx="266" cy="44" r="5" fill="#38BDF8" />
        </svg>
      );
  }
}

export function InquiryVisualizer2D({ area, onOpenCaseStudy }: InquiryVisualizer2DProps) {
  return (
    <div className="rounded-2xl border border-sky-200/80 bg-ice p-6 md:p-8 flex flex-col justify-between gap-6 transition-all duration-200">
      <div className="flex items-center justify-between gap-4 font-mono text-xs text-sky-700">
        <span>
          {area.index} · {area.status}
        </span>
        <span className="text-slate-500">Illustrative view</span>
      </div>

      <div className="rounded-xl bg-white border border-sky-100 p-4 flex items-center justify-center">
        <InquirySchematicSvg activeKey={area.key} />
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-display text-2xl font-medium text-slate-900 text-balance">
          {area.title}
        </h3>
        <p className="font-body text-sm md:text-base text-slate-600 text-pretty leading-relaxed">
          {area.summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-500 pt-1">
          {area.topics.map((topic, idx) => (
            <span key={topic} className="inline-flex items-center gap-2.5">
              <span>{topic}</span>
              {idx < area.topics.length - 1 && <span aria-hidden="true">·</span>}
            </span>
          ))}
        </div>
      </div>

      {area.relatedProjectId && (
        <div className="pt-2 border-t border-sky-100">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(area.relatedProjectId)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-slate-900 transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            <span>Inspect related case study</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
