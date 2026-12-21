import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Cpu,
  FileText,
  Globe,
  MessageSquare,
} from 'lucide-react';
import { AGENT_CAPABILITIES, AGENT_WORKFLOW, type ModalType } from '../data/platformData';

interface AgentsSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

const NODE_ICONS = [
  MessageSquare,
  Cpu,
  Globe,
  BarChart3,
  FileText,
  CheckCircle2,
];

export function AgentsSection({ onOpenModal }: AgentsSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(1);
  const activeNode = AGENT_WORKFLOW[selectedIdx];

  return (
    <section
      id="ai-agents"
      className="scroll-mt-24 border-b border-[#1F1F1F] bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#A1A1AA]">
              AI Agents · Your Digital AI Workforce
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Meet Your AI Workforce
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Intelligent digital workers that research, analyze, create, and execute tasks under coordinated direction from the AI CEO back to your finished result.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('get-app')}
            className="btn-primary-pill h-12 self-start px-7 text-sm lg:self-auto"
          >
            <span>Explore AI Agents</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Sleek Uniform Bento-Style Agent Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AGENT_WORKFLOW.map((node, idx) => {
            const Icon = NODE_ICONS[idx];
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                aria-pressed={isSelected}
                className={`flex h-full flex-col items-start rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-white bg-[#111111]'
                    : 'border-[#1F1F1F] bg-[#0A0A0A] hover:border-[#3F3F46] hover:bg-[#0E0E0E]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-xs font-medium text-[#71717A]">
                    {node.step}
                  </span>
                  <Icon
                    className={`h-4 w-4 ${isSelected ? 'text-white' : 'text-[#A1A1AA]'}`}
                    strokeWidth={1.6}
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {node.role}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {node.shortDesc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Node Inspection Strip */}
        <div className="mono-card mt-5 flex flex-col gap-5 rounded-2xl p-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
              <span className="font-mono text-white">{activeNode.step}</span>
              <span aria-hidden="true" className="text-[#3F3F46]">·</span>
              <span className="font-medium text-white">{activeNode.role}</span>
              <span aria-hidden="true" className="text-[#3F3F46]">·</span>
              <span>{activeNode.statusLabel}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
              {activeNode.detail}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[#272727] bg-black px-5 py-3.5 md:max-w-xs">
            <p className="text-xs font-medium text-[#71717A]">Output Deliverable</p>
            <p className="mt-1 text-sm font-medium text-white">{activeNode.deliverable}</p>
          </div>
        </div>

        {/* Crisp White Checkmark Capabilities */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {AGENT_CAPABILITIES.map((cap) => (
            <div key={cap} className="flex items-center gap-3 text-sm text-[#D4D4D8]">
              <Check className="h-4 w-4 shrink-0 text-white" strokeWidth={2} />
              <span>{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
