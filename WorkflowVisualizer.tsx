import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Play,
  RotateCcw,
} from 'lucide-react';

interface PipelineStage {
  label: string;
  role: string;
  detail: string;
  outputTitle: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    label: 'User Task',
    role: 'Prompt & Goals',
    detail: 'Request submitted: Compile Q1 renewable-energy competitor briefing as an executive PDF.',
    outputTitle: 'task_brief.json',
  },
  {
    label: 'AI CEO',
    role: 'Task Orchestrator',
    detail: 'Decomposed request into 4 parallel workstreams with deadline, tone, and quality rubric.',
    outputTitle: 'execution_plan.md',
  },
  {
    label: 'Research Agent',
    role: 'Source Discovery',
    detail: 'Scanned public filings, product pages, and regional news across 14 target companies.',
    outputTitle: 'sourced_notes.md',
  },
  {
    label: 'Analysis Agent',
    role: 'Comparative Synthesis',
    detail: 'Structured pricing tiers, regional expansion patterns, and product positioning matrix.',
    outputTitle: 'comparison_matrix.csv',
  },
  {
    label: 'Execution Agent',
    role: 'Document Drafting',
    detail: 'Compiled charts, executive summary, and clean typographic layouts into PDF draft.',
    outputTitle: 'market_brief_draft.pdf',
  },
  {
    label: 'Quality Check',
    role: 'Accuracy Audit',
    detail: 'Verified citations, consistent numbers, formatting alignment, and readability targets.',
    outputTitle: 'qa_signoff.txt',
  },
  {
    label: 'Final Result',
    role: 'Ready for Delivery',
    detail: 'Polished executive PDF and summary brief packaged cleanly in your workspace library.',
    outputTitle: 'Q1_Market_Brief.pdf',
  },
];

export function WorkflowVisualizer() {
  const [activeStage, setActiveStage] = useState(6);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    if (activeStage >= PIPELINE_STAGES.length - 1) {
      setIsRunning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveStage((prev) => prev + 1);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isRunning, activeStage]);

  const handleRunSimulation = () => {
    setActiveStage(0);
    setIsRunning(true);
  };

  const progressPct = Math.round(((activeStage + 1) / PIPELINE_STAGES.length) * 100);
  const current = PIPELINE_STAGES[activeStage];

  return (
    <section
      id="intelligence-in-motion"
      className="scroll-mt-24 border-b border-[#1F1F1F] bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#A1A1AA]">Autonomous Orchestration</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Intelligence in Motion
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Follow how a single brief travels from initial request through specialist agents, automated quality review, and finished PDF documentation.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRunSimulation}
            className="btn-secondary-pill h-12 self-start px-6 text-sm lg:self-auto"
          >
            {isRunning ? (
              <>
                <RotateCcw className="h-4 w-4 animate-spin" />
                <span>Running Preview...</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                <span>Replay Workflow</span>
              </>
            )}
          </button>
        </div>

        <div className="mono-card mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-[#A1A1AA]">
              <span className="font-semibold text-white">Illustrative Run:</span> Q1 Market Briefing Generation
            </div>
            <span className="font-mono text-xs text-white tabular-nums">
              {progressPct}% complete · Stage {activeStage + 1} of {PIPELINE_STAGES.length}
            </span>
          </div>

          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#1F1F1F]">
            <div
              className="h-full rounded-full bg-white transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="relative mt-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 8"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-4 right-4 top-5 hidden h-2 w-[calc(100%-2rem)] lg:block"
            >
              <line x1="0" y1="4" x2="1000" y2="4" stroke="#272727" strokeWidth="1.5" />
              <line
                x1="0"
                y1="4"
                x2={(activeStage / (PIPELINE_STAGES.length - 1)) * 1000}
                y2="4"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                className="animate-energy-dash"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {PIPELINE_STAGES.map((stage, idx) => {
                const done =
                  idx < activeStage ||
                  (idx === activeStage && idx === PIPELINE_STAGES.length - 1 && !isRunning);
                const active = idx === activeStage;
                return (
                  <button
                    key={stage.label}
                    type="button"
                    onClick={() => {
                      setIsRunning(false);
                      setActiveStage(idx);
                    }}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-white bg-[#141414]'
                        : done
                          ? 'border-[#3F3F46] bg-[#0A0A0A]'
                          : 'border-[#1F1F1F] bg-black opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono text-[11px] text-[#71717A]">0{idx + 1}</span>
                      {done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                      ) : active ? (
                        <span className="text-[11px] font-medium text-white">Active</span>
                      ) : null}
                    </div>
                    <p className="mt-2 font-display text-xs font-semibold text-white sm:text-[13px]">
                      {stage.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#A1A1AA]">{stage.role}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#1F1F1F] pt-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#A1A1AA]">
                Stage 0{activeStage + 1} · <span className="text-white">{current.label}</span>
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-white">
                {current.role}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {current.detail}
              </p>
              <p className="mt-4 font-mono text-xs text-[#71717A]">
                Artifact generated: {current.outputTitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#272727] bg-black p-5">
                <div className="flex items-start justify-between gap-3 border-b border-[#1F1F1F] pb-3.5">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 shrink-0 text-white" strokeWidth={1.6} />
                    <div>
                      <p className="font-mono text-xs font-semibold text-white">Q1_Market_Brief.pdf</p>
                      <p className="text-xs text-[#71717A]">12 pages · Executive Summary & Matrix</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-white">
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </span>
                </div>

                <div className="mt-4 space-y-2.5 text-xs text-[#A1A1AA]">
                  <div className="flex items-center justify-between">
                    <span>01. Market Landscape Overview</span>
                    <span className="font-mono text-[#71717A]">p. 02</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>02. Competitor Benchmark Table</span>
                    <span className="font-mono text-[#71717A]">p. 05</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>03. Regional Opportunity Signals</span>
                    <span className="font-mono text-[#71717A]">p. 09</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>04. Recommended Next Actions</span>
                    <span className="font-mono text-[#71717A]">p. 11</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
