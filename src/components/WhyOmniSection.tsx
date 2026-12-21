import {
  Activity,
  Cpu,
  FileCheck2,
  Globe,
  Layers,
  ShieldCheck,
  Workflow,
  Zap,
} from 'lucide-react';
import { WHY_OMNI_ITEMS } from '../data/platformData';

const ICONS = [
  Layers,
  Cpu,
  Workflow,
  Activity,
  Zap,
  Globe,
  FileCheck2,
  ShieldCheck,
];

export function WhyOmniSection() {
  return (
    <section
      id="why-omni-agi"
      className="scroll-mt-24 border-b border-[#1F1F1F] bg-black py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#A1A1AA]">Why Omni AGI</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Built as One Cohesive Intelligence Layer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Every module shares the same clean architecture, permission model, and reporting discipline — so your research, signals, content, and automation work together naturally.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_OMNI_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <div
                key={item.title}
                className="mono-card mono-card-hover flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <Icon className="h-5 w-5 text-white" strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
