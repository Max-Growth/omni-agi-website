import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { ModalType } from '../data/platformData';

interface InfoModalProps {
  modal: ModalType;
  onClose: () => void;
}

const DEMO_SLIDES = [
  {
    title: 'Stock Signal Overview',
    body: 'Track BTC/USDT chart structure, bullish and bearish momentum shifts, and risk-to-reward zones from one minimalist market panel.',
    href: '#stock-signal',
    cta: 'Jump to Stock Signal',
  },
  {
    title: 'Multi-Agent Collaboration',
    body: 'Brief the AI CEO once. Specialist agents handle research, analysis, PDF drafting, and quality checks before returning the finished deliverable.',
    href: '#ai-agents',
    cta: 'Jump to AI Agents',
  },
  {
    title: 'Business Radar Discovery',
    body: 'Search global markets by industry, country, and city to uncover competitive positioning and expansion opportunities.',
    href: '#business-radar',
    cta: 'Jump to Business Radar',
  },
  {
    title: 'YouTube Automation Studio',
    body: 'Authorize your channel via official Google OAuth to streamline SEO titles, descriptions, upload scheduling, and performance reviews.',
    href: '#youtube-automation',
    cta: 'Jump to YouTube Automation',
  },
];

export function InfoModal({ modal, onClose }: InfoModalProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [demoSlide, setDemoSlide] = useState(0);

  useEffect(() => {
    setSubmitted(false);
    setFormError('');
    setEmail('');
    setMessage('');
    setDemoSlide(0);
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const titles: Record<Exclude<ModalType, null>, string> = {
    contact: 'Contact Omni AGI',
    'get-app': 'Get App',
    demo: 'Interactive Platform Walkthrough',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titles[modal]}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close modal backdrop"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/85 backdrop-blur-sm"
      />

      <div className="mono-card relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border-[#272727] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#1F1F1F] pb-4">
          <h2 className="font-display text-2xl font-semibold text-white">{titles[modal]}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#272727] text-white transition-colors hover:border-[#52525B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 text-sm leading-relaxed text-[#A1A1AA]">
          {(modal === 'get-app' || modal === 'contact') && (
            <div>
              {submitted ? (
                <div className="rounded-2xl border border-[#272727] bg-black p-6 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-white" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {modal === 'get-app' ? 'Request Recorded' : 'Message Received'}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A1A1AA]">
                    We have captured your email (<span className="font-mono text-white">{email}</span>) for preview confirmation. No external email was sent from this demo page.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-primary-pill mt-6 h-10 px-6 text-sm"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <p>
                    {modal === 'get-app'
                      ? 'Enter your email to request workspace access and onboarding instructions for desktop and mobile.'
                      : 'Questions about multi-agent workflows, Business Radar, privacy, or platform integrations? Send us a note below.'}
                  </p>

                  <div>
                    <label htmlFor="modal-email" className="block text-xs font-medium text-[#A1A1AA]">
                      Email address
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="mt-1.5 h-11 w-full rounded-full border border-[#272727] bg-black px-4 text-sm text-white placeholder-[#52525B] focus:border-white focus:outline-none"
                    />
                  </div>

                  {modal === 'contact' && (
                    <div>
                      <label htmlFor="modal-message" className="block text-xs font-medium text-[#A1A1AA]">
                        How can we help?
                      </label>
                      <textarea
                        id="modal-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a brief note about your workflow or question..."
                        className="mt-1.5 w-full rounded-2xl border border-[#272727] bg-black px-4 py-3 text-sm text-white placeholder-[#52525B] focus:border-white focus:outline-none"
                      />
                    </div>
                  )}

                  {formError && <p className="text-xs font-medium text-white">{formError}</p>}

                  <button type="submit" className="btn-primary-pill h-12 w-full px-6 text-sm">
                    <span>{modal === 'get-app' ? 'Request Workspace Access' : 'Send Message'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          )}

          {modal === 'demo' && (
            <div>
              <div className="mb-5 flex flex-wrap gap-2">
                {DEMO_SLIDES.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setDemoSlide(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      idx === demoSlide
                        ? 'bg-white text-black'
                        : 'border border-[#272727] bg-black text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    0{idx + 1}. {s.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-[#1F1F1F] bg-black p-6">
                <p className="font-mono text-xs text-[#71717A]">
                  Tour Step 0{demoSlide + 1} / 0{DEMO_SLIDES.length}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {DEMO_SLIDES[demoSlide].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {DEMO_SLIDES[demoSlide].body}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={DEMO_SLIDES[demoSlide].href}
                    onClick={onClose}
                    className="btn-primary-pill h-10 px-6 text-sm"
                  >
                    <span>{DEMO_SLIDES[demoSlide].cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setDemoSlide((prev) => (prev + 1) % DEMO_SLIDES.length)}
                    className="text-sm font-medium text-white hover:opacity-75 cursor-pointer"
                  >
                    Next slide →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
