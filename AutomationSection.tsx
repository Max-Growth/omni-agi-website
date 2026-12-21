import { ArrowRight, Check } from 'lucide-react';
import { AUTOMATION_CARDS, type ModalType } from '../data/platformData';

interface AutomationSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

function AutomationIcon({ id }: { id: string }) {
  if (id === 'youtube') {
    return (
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="6" width="22" height="16" rx="4" />
        <path d="M12 10.5l6 3.5-6 3.5v-7z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="4" width="20" height="20" rx="4" />
        <path d="M9.5 12.5v7M9.5 9v.1M14 19.5v-4.2a2.5 2.5 0 015 0v4.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="7" cy="8" r="3" />
      <circle cx="21" cy="8" r="3" />
      <circle cx="14" cy="20" r="3" />
      <path d="M10 8h8M8.7 10.6l3.6 6.8M19.3 10.6l-3.6 6.8" strokeLinecap="round" />
    </svg>
  );
}

export function AutomationSection({ onOpenModal }: AutomationSectionProps) {
  return (
    <section
      id="automation"
      className="scroll-mt-24 border-b border-[#1F1F1F] bg-black py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#A1A1AA]">
              Automation · Automate Your Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Automation Without Limits
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Connect your everyday tasks and transform repetitive work into intelligent automated workflows across content, social channels, and operations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('get-app')}
            className="btn-primary-pill h-12 self-start px-7 text-sm lg:self-auto"
          >
            <span>Explore Automation</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {AUTOMATION_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className="mono-card mono-card-hover flex h-full flex-col rounded-2xl p-7"
            >
              <div className="flex items-center justify-between text-white">
                <AutomationIcon id={card.id} />
                <span className="font-mono text-xs text-[#71717A]">0{idx + 1}</span>
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {card.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {card.summary}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-[#1F1F1F] pt-5">
                {card.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-2">
                {card.id === 'youtube' ? (
                  <a
                    href="#youtube-automation"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-opacity hover:opacity-75"
                  >
                    <span>See YouTube workflow</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenModal('get-app')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-opacity hover:opacity-75 cursor-pointer"
                  >
                    <span>Configure workflow</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
