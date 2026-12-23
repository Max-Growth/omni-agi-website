import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { BrandName } from './BrandName';
import { HORIZON_FOOTER_IMG, type ModalType, type PageRoute } from '../data/platformData';

interface FinalCtaFooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenModal: (modal: ModalType) => void;
  showCtaBanner?: boolean;
}

export function FinalCtaFooter({
  onNavigate,
  onOpenModal,
  showCtaBanner = true,
}: FinalCtaFooterProps) {
  const [earthOk, setEarthOk] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState<'idle' | 'error' | 'done'>('idle');

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterState('error');
      return;
    }
    setNewsletterState('done');
    setNewsletterEmail('');
  };

  return (
    <>
      {showCtaBanner && (
        <section className="relative overflow-hidden border-b border-[#1F1F1F] bg-black py-28 sm:py-36">
          {/* Brightly Lit Visible Earth Horizon Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {earthOk ? (
              <img
                src={HORIZON_FOOTER_IMG}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setEarthOk(false)}
                className="h-full w-full object-cover object-bottom opacity-95"
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.45),#000000_68%)]" />
            )}
            {/* Subtle top fade keeping Earth sharp & bright below the text */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black/30" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505] to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-5 pb-10 text-center sm:px-8 sm:pb-16">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)] sm:text-5xl">
              Unlock the Power of <BrandName />
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-200 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] sm:text-lg">
              One intelligent workspace. Endless possibilities. Let AI move your ideas forward.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={() => onOpenModal('get-app')}
                className="btn-primary-pill h-12 w-full px-8 text-sm sm:w-auto"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#stock-signal"
                className="btn-secondary-pill h-12 w-full px-8 text-sm sm:w-auto bg-black/60 backdrop-blur-md border-white/30"
              >
                Explore Features
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Comprehensive Footer */}
      <footer className="bg-[#050505]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Brand & Description */}
            <div className="lg:col-span-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="text-xl font-semibold cursor-pointer"
              >
                <BrandName />
              </button>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
                Your all-in-one autonomous AI workspace uniting market intelligence, multi-agent research, automation, and business discovery.
              </p>

              {/* Social Links: X, GitHub, YouTube, Discord */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#272727] bg-black text-[#A1A1AA] transition-colors hover:border-white hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#272727] bg-black text-[#A1A1AA] transition-colors hover:border-white hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.648.5.5 5.648.5 12c0 5.084 3.292 9.397 7.86 10.918.575.106.785-.25.785-.555 0-.273-.01-.998-.016-1.96-3.197.694-3.872-1.541-3.872-1.541-.523-1.328-1.277-1.682-1.277-1.682-1.044-.713.079-.699.079-.699 1.154.081 1.762 1.186 1.762 1.186 1.026 1.758 2.692 1.25 3.348.956.104-.743.402-1.25.73-1.538-2.552-.29-5.236-1.276-5.236-5.68 0-1.255.448-2.281 1.183-3.085-.119-.29-.513-1.459.112-3.042 0 0 .965-.309 3.162 1.178a10.99 10.99 0 012.878-.387c.976.004 1.96.132 2.878.387 2.195-1.487 3.159-1.178 3.159-1.178.627 1.583.233 2.752.114 3.042.737.804 1.181 1.83 1.181 3.085 0 4.415-2.688 5.387-5.248 5.672.413.356.78 1.057.78 2.13 0 1.538-.014 2.778-.014 3.155 0 .308.207.667.792.554C20.212 21.393 23.5 17.082 23.5 12 23.5 5.648 18.352.5 12 .5z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#272727] bg-black text-[#A1A1AA] transition-colors hover:border-white hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Discord"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#272727] bg-black text-[#A1A1AA] transition-colors hover:border-white hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Organized Navigation Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
              <div>
                <h3 className="text-sm font-semibold text-white">Company</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('home')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('faq')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      FAQ
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">Legal</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('privacy')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('terms')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      Terms of Service
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('delete-account')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      Delete Account
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-sm font-semibold text-white">Contact</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenModal('get-app')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      Get App
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenModal('contact')}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      Contact Form
                    </button>
                  </li>
                  <li>
                    <a
                      href="mailto:kajaj8837@gmail.com"
                      className="inline-flex items-center gap-1.5 text-xs text-white underline-offset-4 hover:underline break-all"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" />
                      <span>kajaj8837@gmail.com</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Newsletter Signup — Clean Spacious Full-Width Stack */}
            <div className="lg:col-span-4">
              <h3 className="text-sm font-semibold text-white">Stay Updated</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                Receive product updates, platform releases, and autonomous workflow insights.
              </p>

              {newsletterState === 'done' ? (
                <div className="mt-5 flex min-h-[50px] items-center gap-2.5 rounded-full border border-[#3F3F46] bg-[#09090B] px-5 py-3 text-xs text-white">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22C55E]" />
                  <span>Subscribed. Thank you for joining our updates list.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletter}
                  className="mt-5 flex flex-col gap-3.5"
                  noValidate
                >
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterState === 'error') setNewsletterState('idle');
                    }}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="h-[50px] w-full rounded-full border border-[#3F3F46] bg-[#09090B] pl-5 pr-5 text-sm leading-normal text-white placeholder-[#71717A] transition-colors focus:border-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-primary-pill h-[50px] w-full px-7 text-sm"
                  >
                    Subscribe
                  </button>
                </form>
              )}

              {newsletterState === 'error' && (
                <p className="mt-2.5 text-xs text-[#EF4444]">
                  Please enter a valid email address.
                </p>
              )}
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1F1F1F] pt-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
            <p>© 2026 <BrandName />. All rights reserved.</p>
            <p>Sample market & directory data shown on the homepage are for informational preview only.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
