import { useState } from 'react';
import {
  Clock,
  Cpu,
  Globe,
  ShieldCheck,
  TrendingUp,
  Workflow,
} from 'lucide-react';

const HIGHLIGHTS = [
  { id: 'agents', label: 'Intelligent AI Agents', Icon: Cpu },
  { id: 'market', label: 'Real-Time Market Intelligence', Icon: TrendingUp },
  { id: 'workflows', label: 'Autonomous Workflows', Icon: Workflow },
  { id: 'radar', label: 'Global Business Discovery', Icon: Globe },
  { id: 'security', label: 'Secure AI Workspace', Icon: ShieldCheck },
  { id: 'access', label: '24/7 Platform Access', Icon: Clock },
];

export function PlatformHighlights() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section
      aria-label="Platform highlights"
      className="border-y border-[#1F1F1F] bg-[#050505]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map(({ id, label, Icon }) => {
            const isSelected = selectedId === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId((prev) => (prev === id ? null : id))}
                className={`group flex w-full items-center gap-4 rounded-2xl border px-6 py-6 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#2563EB]/12 shadow-[0_0_28px_rgba(37,99,235,0.28)]'
                    : 'border-[#1F1F1F] bg-[#0A0A0A] hover:border-[#3B82F6] hover:bg-[#2563EB]/[0.08] hover:shadow-[0_0_24px_rgba(37,99,235,0.18)] active:border-[#3B82F6] active:bg-[#2563EB]/15'
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 transition-colors duration-200 ${
                    isSelected
                      ? 'text-[#3B82F6]'
                      : 'text-white group-hover:text-[#3B82F6] group-active:text-[#3B82F6]'
                  }`}
                  strokeWidth={1.7}
                />
                <span className="font-display text-base font-medium tracking-tight text-white">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
