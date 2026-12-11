import { useState } from 'react';
import { ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';

interface HealthProbeResult {
  status: 'idle' | 'loading' | 'ok' | 'error';
  payload?: { status: string; service: string };
  checkedAt?: string;
}

const REQUEST_STEPS = [
  {
    id: 'client',
    label: 'Browser Client',
    role: 'Same-origin UI request',
    detail: 'Initiates GET /api/health from the React SPA without cross-origin CORS exposure.',
  },
  {
    id: 'router',
    label: 'Express Router',
    role: 'Route boundary',
    detail: 'Matches GET /api/health explicitly; unknown /api/* paths fall through to generic 404.',
  },
  {
    id: 'handler',
    label: 'Health Handler',
    role: 'Readiness check',
    detail: 'Confirms HTTP server readiness and emits { status: "ok", service: "portfolio-api" }.',
  },
  {
    id: 'safety',
    label: 'Error Boundary',
    role: 'No secret leakage',
    detail: 'Strips stack traces, env values, and filesystem paths from any 404 or 500 response.',
  },
];

const AGENT_NODES = [
  {
    id: 'approval',
    label: 'Human Approval Gate',
    tag: 'Required checkpoint',
    detail: 'Owner reviews proposed plan and approves before execution or external side effects.',
  },
  {
    id: 'coordinator',
    label: 'Coordinator Role',
    tag: 'Task decomposition',
    detail: 'Routes scoped sub-tasks to specialist roles and tracks completion criteria.',
  },
  {
    id: 'specialists',
    label: 'Specialist Roles',
    tag: 'Planned · In progress',
    detail: 'Focused workers (architecture, implementation, verification) operate within defined bounds.',
  },
  {
    id: 'aggregate',
    label: 'Aggregated Output',
    tag: 'Traceable result',
    detail: 'Collects verifiable outputs and surfaces unresolved trade-offs back to the human owner.',
  },
];

export function SystemDiagrams() {
  const [activeDiagram, setActiveDiagram] = useState<'cloud' | 'teamhq'>('cloud');
  const [selectedStep, setSelectedStep] = useState<number>(0);
  const [probe, setProbe] = useState<HealthProbeResult>({ status: 'idle' });

  async function runHealthProbe() {
    setProbe({ status: 'loading' });
    try {
      const res = await fetch('/api/health');
      if (!res.ok) throw new Error('Non-200 response');
      const data = (await res.json()) as { status: string; service: string };
      setProbe({
        status: 'ok',
        payload: data,
        checkedAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      });
    } catch {
      setProbe({ status: 'error' });
    }
  }

  const steps = activeDiagram === 'cloud' ? REQUEST_STEPS : AGENT_NODES;
  const activeStep = steps[selectedStep] ?? steps[0];

  return (
    <div className="border border-sky-200/80 bg-white rounded-2xl p-6 md:p-8 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-sky-100 pb-5">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-sky-700">
            Illustrative architecture diagram · Interactive step inspector
          </span>
          <h3 className="font-display text-xl md:text-2xl font-medium text-slate-900 text-balance">
            {activeDiagram === 'cloud'
              ? 'Cloud Request Lifecycle (Same-Origin Monolith)'
              : 'TEAM HQ Multi-Agent Story (Planned Delegation)'}
          </h3>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-sky-50 border border-sky-100 rounded-lg self-start md:self-auto">
          <button
            type="button"
            onClick={() => {
              setActiveDiagram('cloud');
              setSelectedStep(0);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              activeDiagram === 'cloud'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Cloud Lifecycle
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveDiagram('teamhq');
              setSelectedStep(0);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              activeDiagram === 'teamhq'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            TEAM HQ Story
          </button>
        </div>
      </div>

      <div
        role="group"
        aria-label={
          activeDiagram === 'cloud'
            ? 'Illustrative cloud request lifecycle steps'
            : 'Illustrative TEAM HQ multi-agent delegation steps'
        }
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {steps.map((step, index) => {
          const isCurrent = selectedStep === index;
          const metaText = 'role' in step ? step.role : step.tag;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setSelectedStep(index)}
              className={`group text-left p-4 rounded-xl border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 flex flex-col justify-between gap-3 ${
                isCurrent
                  ? 'border-sky-400 bg-sky-50/70'
                  : 'border-sky-100 bg-ice hover:border-sky-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs tabular-nums text-sky-700">
                  0{index + 1}
                </span>
                {index < steps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-sky-400 hidden lg:block" aria-hidden="true" />
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-base font-medium text-slate-900">
                  {step.label}
                </span>
                <span className="font-mono text-xs text-slate-500">{metaText}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
        <p className="font-body text-sm md:text-base text-slate-600 max-w-2xl text-pretty">
          <span className="text-slate-900 font-medium">{activeStep.label}: </span>
          {activeStep.detail}
        </p>

        {activeDiagram === 'cloud' && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={runHealthProbe}
              disabled={probe.status === 'loading'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 text-white font-medium text-xs hover:bg-sky-700 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${probe.status === 'loading' ? 'animate-spin motion-reduce:animate-none' : ''}`}
                aria-hidden="true"
              />
              <span>Verify GET /api/health</span>
            </button>

            {probe.status === 'ok' && probe.payload && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-700 tabular-nums">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  200 {probe.payload.service} ({probe.checkedAt})
                </span>
              </span>
            )}
            {probe.status === 'error' && (
              <span className="font-mono text-xs text-slate-500">
                Health check unavailable
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
