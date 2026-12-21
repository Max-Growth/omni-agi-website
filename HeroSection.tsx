import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandName } from './BrandName';
import { CosmicCanvas } from './CosmicCanvas';
import { HERO_ECLIPSE_IMG, type ModalType } from '../data/platformData';

interface HeroSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

const FEATURE_TAGS = [
  'Stock Signal',
  'AI Agents',
  'Automation',
  'Business Radar',
  'YouTube Automation',
];

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const [heroLoaded, setHeroLoaded] = useState(true);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-black px-5 pb-28 pt-24 sm:px-8 sm:pb-36 sm:pt-28"
    >
      {/* Dramatic Deep-Space Black Hole + Curved Earth Horizon Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {heroLoaded ? (
          <img
            src={HERO_ECLIPSE_IMG}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setHeroLoaded(false)}
            className="h-full w-full object-cover object-bottom opacity-92 sm:object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.34)_0%,rgba(0,0,0,1)_62%)]" />
        )}
      </div>

      {/* Subtle distant twinkling starfield */}
      <CosmicCanvas />

      {/* Soft dark radial vignette behind hero typography so text stays crisp without obscuring the rings or Earth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.34)_44%,rgba(0,0,0,0.18)_72%,rgba(0,0,0,0.65)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Main Headline: Omni white, AGI blue */}
        <h1 className="font-display text-5xl font-semibold tracking-tight drop-shadow-[0_6px_28px_rgba(0,0,0,0.92)] sm:text-7xl lg:text-[5.5rem] lg:leading-[1.03]">
          <BrandName />
        </h1>

        <p className="mt-5 max-w-2xl font-display text-xl font-medium tracking-tight text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.92)] sm:text-2xl lg:text-[1.75rem]">
          Your All-in-One Autonomous AI Workspace
        </p>

        {/* Feature Tags directly below sub-headline */}
        <div
          aria-label="Platform modules"
          className="mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-medium text-zinc-100 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-sm"
        >
          {FEATURE_TAGS.map((tag, idx) => (
            <span key={tag} className="inline-flex items-center gap-3">
              {idx > 0 && (
                <span aria-hidden="true" className="text-zinc-400">
                  •
                </span>
              )}
              <span className="whitespace-nowrap">{tag}</span>
            </span>
          ))}
        </div>

        {/* Short tagline */}
        <p className="mt-5 text-sm font-medium tracking-wide text-zinc-200 drop-shadow-[0_2px_14px_rgba(0,0,0,0.92)] sm:text-base">
          Automate. Analyze. Discover. Grow.
        </p>

        {/* Two clean pill-shaped buttons */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
          <a
            href="#stock-signal"
            className="btn-primary-pill h-12 w-full px-8 text-sm shadow-[0_8px_28px_rgba(0,0,0,0.5)] sm:w-auto"
          >
            <span>Explore Platform</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => onOpenModal('demo')}
            className="btn-secondary-pill h-12 w-full border-white/30 bg-black/65 px-8 text-sm backdrop-blur-md sm:w-auto"
          >
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
}
