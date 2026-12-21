import { useState } from 'react';
import { ArrowRight, Check, Lock, Play } from 'lucide-react';
import {
  YOUTUBE_FEATURES,
  YOUTUBE_STUDIO_IMG,
  YOUTUBE_WORKFLOW_STEPS,
  type ModalType,
} from '../data/platformData';

interface YouTubeAutomationSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

export function YouTubeAutomationSection({ onOpenModal }: YouTubeAutomationSectionProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [studioLoaded, setStudioLoaded] = useState(true);
  const activeStep = YOUTUBE_WORKFLOW_STEPS[stepIdx];

  return (
    <section
      id="youtube-automation"
      className="scroll-mt-24 border-b border-[#1F1F1F] bg-black py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-[#A1A1AA]">
                YouTube Automation · Grow Your Channel
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Your YouTube Channel. Intelligently Managed.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                Connect your YouTube channel through official Google OAuth and manage SEO, titles, metadata, scheduling, and analytics from one unified monochrome studio workspace.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#272727] bg-[#0A0A0A] px-5 py-4 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <p>
                  Channel connection requires explicit authorization via official Google OAuth and YouTube API scopes. No channel is shown as connected without verified user consent.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenModal('get-app')}
                className="btn-primary-pill h-12 px-7 text-sm"
              >
                <span>Start YouTube Automation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mono-card relative overflow-hidden rounded-2xl lg:col-span-6 min-h-[280px] lg:min-h-[380px]">
            {studioLoaded ? (
              <img
                src={YOUTUBE_STUDIO_IMG}
                alt="Warm-lit Creator Operations Studio with cinema camera, audio desk, and glowing red and white play emblem"
                referrerPolicy="no-referrer"
                onError={() => setStudioLoaded(false)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#09090B]">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-red-500/40 bg-red-500/15">
                  <Play className="ml-1 h-8 w-8 text-white" />
                </div>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/88 via-black/45 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-display text-sm font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                Creator Operations Studio
              </p>
              <p className="text-xs text-zinc-200 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                Official OAuth required before upload or scheduling
              </p>
            </div>
          </div>
        </div>

        {/* 7-Stage Workflow */}
        <div className="mono-card mt-10 rounded-2xl p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4 border-b border-[#1F1F1F] pb-4">
            <h3 className="font-display text-base font-semibold text-white sm:text-lg">
              End-to-End Publishing Workflow
            </h3>
            <span className="font-mono text-xs text-[#A1A1AA]">
              Stage 0{stepIdx + 1} / 0{YOUTUBE_WORKFLOW_STEPS.length}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {YOUTUBE_WORKFLOW_STEPS.map((step, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  aria-pressed={active}
                  className={`flex flex-col items-start rounded-xl border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-white bg-[#141414] text-white'
                      : 'border-[#1F1F1F] bg-black text-[#A1A1AA] hover:border-[#3F3F46] hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#71717A]">0{idx + 1}</span>
                  <span className="mt-1 text-xs font-semibold leading-snug">{step.title}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
            <span className="font-semibold text-white">{activeStep.title}:</span>{' '}
            {activeStep.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
          {YOUTUBE_FEATURES.map((feature) => (
            <div key={feature} className="flex items-center gap-3 text-sm text-[#D4D4D8]">
              <Check className="h-4 w-4 shrink-0 text-white" strokeWidth={2} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
