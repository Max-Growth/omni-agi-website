import { useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Globe, MapPin, Search } from 'lucide-react';
import {
  BUSINESS_RADAR_FEATURES,
  BUSINESS_RADAR_GLOBE_IMG,
  RADAR_SAMPLE_BUSINESSES,
  type ModalType,
} from '../data/platformData';

interface BusinessRadarSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

export function BusinessRadarSection({ onOpenModal }: BusinessRadarSectionProps) {
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [activeId, setActiveId] = useState<string>(RADAR_SAMPLE_BUSINESSES[0].id);
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [globeLoaded, setGlobeLoaded] = useState(true);

  const filtered = useMemo(() => {
    return RADAR_SAMPLE_BUSINESSES.filter((biz) => {
      const qName = businessName.trim().toLowerCase();
      const qInd = industry.trim().toLowerCase();
      const qCountry = country.trim().toLowerCase();
      const qCity = city.trim().toLowerCase();
      if (qName && !biz.name.toLowerCase().includes(qName) && !biz.focus.toLowerCase().includes(qName)) return false;
      if (qInd && !biz.industry.toLowerCase().includes(qInd)) return false;
      if (qCountry && !biz.country.toLowerCase().includes(qCountry)) return false;
      if (qCity && !biz.city.toLowerCase().includes(qCity)) return false;
      return true;
    });
  }, [businessName, industry, country, city]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const parts = [businessName, industry, city, country].filter((v) => v.trim());
    setSubmittedQuery(parts.length ? parts.join(' · ') : 'All sample regions');
    if (filtered.length > 0) setActiveId(filtered[0].id);
  };

  const resetFilters = () => {
    setBusinessName('');
    setIndustry('');
    setCountry('');
    setCity('');
    setSubmittedQuery('');
    setActiveId(RADAR_SAMPLE_BUSINESSES[0].id);
  };

  const selectedBiz =
    filtered.find((b) => b.id === activeId) ||
    filtered[0] ||
    RADAR_SAMPLE_BUSINESSES[0];

  return (
    <section
      id="business-radar"
      className="scroll-mt-24 border-b border-[#1F1F1F] bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#A1A1AA]">
              Business Radar · Global Business Intelligence
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Discover Opportunities Before Everyone Else
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Explore businesses, identify market trends, analyze competitors, and uncover regional growth opportunities using connected global intelligence.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('get-app')}
            className="btn-primary-pill h-12 self-start px-7 text-sm lg:self-auto"
          >
            <span>Explore Business Radar</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Search Panel */}
          <div className="mono-card flex flex-col rounded-2xl p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-white">
                Business Discovery Search
              </h3>
              <span className="text-xs text-[#71717A]">Sample directory</span>
            </div>

            <form onSubmit={handleSearch} className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="radar-name" className="block text-xs font-medium text-[#A1A1AA]">
                  Business Name
                </label>
                <input
                  id="radar-name"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Nordic Grid"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#272727] bg-black px-3.5 text-sm text-white placeholder-[#52525B] focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="radar-industry" className="block text-xs font-medium text-[#A1A1AA]">
                  Industry
                </label>
                <input
                  id="radar-industry"
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Robotics, FinTech"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#272727] bg-black px-3.5 text-sm text-white placeholder-[#52525B] focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="radar-country" className="block text-xs font-medium text-[#A1A1AA]">
                  Country
                </label>
                <input
                  id="radar-country"
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. Germany, UAE"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#272727] bg-black px-3.5 text-sm text-white placeholder-[#52525B] focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="radar-city" className="block text-xs font-medium text-[#A1A1AA]">
                  City
                </label>
                <input
                  id="radar-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Berlin, Tokyo"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#272727] bg-black px-3.5 text-sm text-white placeholder-[#52525B] focus:border-white focus:outline-none"
                />
              </div>

              <div className="mt-1 flex items-center gap-3 sm:col-span-2">
                <button type="submit" className="btn-primary-pill h-11 flex-1 px-5 text-sm">
                  <Search className="h-4 w-4" />
                  <span>Search Businesses</span>
                </button>
                {(businessName || industry || country || city) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="btn-secondary-pill h-11 px-5 text-sm"
                  >
                    Reset
                  </button>
                )}
              </div>
            </form>

            {submittedQuery && (
              <p className="mt-3 text-xs text-[#A1A1AA]">
                Showing {filtered.length} sample {filtered.length === 1 ? 'record' : 'records'} for: {submittedQuery}
              </p>
            )}

            <div className="mt-5 flex-1 space-y-2 border-t border-[#1F1F1F] pt-5">
              {filtered.length === 0 ? (
                <div className="rounded-xl border border-[#1F1F1F] bg-black p-5 text-center">
                  <p className="text-sm text-[#A1A1AA]">No sample businesses matched those filters.</p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-2 text-xs font-medium text-white underline underline-offset-4 cursor-pointer"
                  >
                    Show all sample entries
                  </button>
                </div>
              ) : (
                filtered.slice(0, 4).map((biz) => {
                  const active = biz.id === selectedBiz.id;
                  return (
                    <button
                      key={biz.id}
                      type="button"
                      onClick={() => setActiveId(biz.id)}
                      className={`flex w-full items-start justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-white bg-[#141414]'
                          : 'border-[#1F1F1F] bg-black hover:border-[#3F3F46]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{biz.name}</p>
                        <p className="mt-0.5 text-xs text-[#A1A1AA]">
                          {biz.industry} · {biz.city}, {biz.country}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-white">Inspect</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Monochrome Globe Visual */}
          <div className="mono-card relative flex flex-col overflow-hidden rounded-2xl lg:col-span-6">
            <div className="relative flex-1 min-h-[360px] bg-black">
              {globeLoaded ? (
                <img
                  src={BUSINESS_RADAR_GLOBE_IMG}
                  alt="Monochrome global business intelligence network globe"
                  referrerPolicy="no-referrer"
                  onError={() => setGlobeLoaded(false)}
                  className="h-full w-full object-cover object-center opacity-90"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-black">
                  <Globe className="h-24 w-24 text-[#272727]" />
                </div>
              )}

              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {RADAR_SAMPLE_BUSINESSES.slice(0, -1).map((biz, i) => {
                  const next = RADAR_SAMPLE_BUSINESSES[i + 1];
                  return (
                    <line
                      key={biz.id}
                      x1={biz.mapX}
                      y1={biz.mapY}
                      x2={next.mapX}
                      y2={next.mapY}
                      stroke="rgba(56,189,248,0.68)"
                      strokeWidth="0.34"
                      className="animate-energy-dash"
                    />
                  );
                })}
              </svg>

              {RADAR_SAMPLE_BUSINESSES.map((biz) => {
                const isActive = biz.id === selectedBiz.id;
                return (
                  <button
                    key={biz.id}
                    type="button"
                    aria-label={`Select ${biz.name} in ${biz.city}`}
                    onClick={() => setActiveId(biz.id)}
                    style={{ left: `${biz.mapX}%`, top: `${biz.mapY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border p-1 transition-transform cursor-pointer ${
                      isActive
                        ? 'scale-125 border-white bg-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.95)]'
                        : 'border-[#38BDF8]/80 bg-[#0A0A0A]/80 hover:scale-110'
                    }`}
                  >
                    <span className="block h-1.5 w-1.5 rounded-full bg-white" />
                  </button>
                );
              })}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/92 to-transparent p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-white" />
                  <span className="text-white">
                    {selectedBiz.city}, {selectedBiz.country}
                  </span>
                  <span aria-hidden="true" className="text-[#3F3F46]">·</span>
                  <span>{selectedBiz.industry}</span>
                </div>
                <h4 className="mt-1 font-display text-lg font-semibold text-white">
                  {selectedBiz.name}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[#D4D4D8]">
                  {selectedBiz.focus}
                </p>
                <p className="mt-2 font-mono text-xs text-[#71717A]">
                  Illustrative record · {selectedBiz.website}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_RADAR_FEATURES.map((feature) => (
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
