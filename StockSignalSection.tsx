import { useState } from 'react';
import { ArrowRight, Check, Info, TrendingUp } from 'lucide-react';
import {
  BTC_SAMPLE_DATA,
  STOCK_SIGNAL_FEATURES,
  type ModalType,
  type Timeframe,
} from '../data/platformData';

interface StockSignalSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

const TIMEFRAMES: Timeframe[] = ['15m', '1H', '4H', '1D'];

export function StockSignalSection({ onOpenModal }: StockSignalSectionProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('1H');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const dataset = BTC_SAMPLE_DATA[timeframe];
  const candles = dataset.candles;

  const width = 760;
  const height = 340;
  const padLeft = 18;
  const padRight = 68;
  const padTop = 24;
  const padBottom = 64;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minPrice = Math.min(...candles.map((c) => c.low), dataset.stopLoss) - 350;
  const maxPrice = Math.max(...candles.map((c) => c.high), dataset.takeProfit) + 350;
  const priceRange = maxPrice - minPrice || 1;

  const yForPrice = (price: number) => padTop + ((maxPrice - price) / priceRange) * plotH;
  const slotW = plotW / candles.length;
  const bodyW = Math.max(8, slotW * 0.56);

  const gridPrices = Array.from({ length: 5 }, (_, i) => maxPrice - (priceRange * i) / 4);
  const inspected = hoveredIdx !== null ? candles[hoveredIdx] : candles[candles.length - 1];

  return (
    <section
      id="stock-signal"
      className="scroll-mt-24 border-b border-[#1F1F1F] bg-black py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#A1A1AA]">
              Stock Signal · Bitcoin Market Intelligence
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              See the Market. Understand the Momentum.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Monitor Bitcoin structure, spot bullish and bearish shifts, and inspect clear entry, stop-loss, and target zones from one analytical trading panel.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('get-app')}
            className="btn-primary-pill h-12 self-start px-7 text-sm lg:self-auto"
          >
            <span>Explore Stock Signal</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Subtle disclosure callout */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#272727] bg-[#0A0A0A] px-5 py-4 text-sm text-[#A1A1AA]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-white" />
          <p>
            <span className="font-semibold text-white">Sample Demonstration Data:</span> The BTC/USDT chart and trade levels below are illustrative examples for preview only — not live market feeds or financial advice. Green candles indicate bullish closes; red candles indicate bearish closes.
          </p>
        </div>

        {/* Trading Intelligence Card */}
        <div className="mono-card mt-6 overflow-hidden rounded-2xl">
          <div className="flex flex-col gap-4 border-b border-[#1F1F1F] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#272727] bg-black font-display text-xl font-semibold text-white">
                ₿
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-semibold text-white">BTC / USDT</span>
                  <span aria-hidden="true" className="text-[#3F3F46]">·</span>
                  <span className="text-xs font-medium text-[#71717A]">Sample preview</span>
                </div>
                <div className="mt-0.5 flex items-baseline gap-3 font-mono tabular-nums">
                  <span className="text-2xl font-semibold text-white">
                    ${dataset.price.toLocaleString()}
                  </span>
                  <span className="text-sm font-medium text-[#22C55E]">
                    +{dataset.changePct.toFixed(2)}% (+${dataset.changeUsd.toLocaleString()})
                  </span>
                </div>
              </div>
            </div>

            {/* Timeframe Selector */}
            <div
              role="tablist"
              aria-label="Chart timeframe"
              className="inline-flex items-center gap-1 self-start rounded-full border border-[#272727] bg-black p-1 sm:self-auto"
            >
              {TIMEFRAMES.map((tf) => {
                const active = tf === timeframe;
                return (
                  <button
                    key={tf}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setTimeframe(tf);
                      setHoveredIdx(null);
                    }}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-black'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Standard Green/Red Candlestick Chart */}
            <div className="border-b border-[#1F1F1F] p-5 sm:p-6 lg:col-span-8 lg:border-b-0 lg:border-r">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#71717A] tabular-nums">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="text-white">{inspected.time}</span>
                  <span>
                    O <span className="text-[#D4D4D8]">${inspected.open.toLocaleString()}</span>
                  </span>
                  <span>
                    H <span className="text-[#22C55E]">${inspected.high.toLocaleString()}</span>
                  </span>
                  <span>
                    L <span className="text-[#EF4444]">${inspected.low.toLocaleString()}</span>
                  </span>
                  <span>
                    C{' '}
                    <span className={inspected.close >= inspected.open ? 'text-[#22C55E]' : 'text-[#EF4444]'}>
                      ${inspected.close.toLocaleString()}
                    </span>
                  </span>
                </div>
                <span className="text-[#71717A]">Hover candles to inspect</span>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="h-auto w-full min-w-[520px] select-none"
                  role="img"
                  aria-label={`Sample BTC/USDT ${timeframe} candlestick chart`}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {gridPrices.map((gp, i) => {
                    const y = yForPrice(gp);
                    return (
                      <g key={i}>
                        <line
                          x1={padLeft}
                          y1={y}
                          x2={width - padRight}
                          y2={y}
                          stroke="#1F1F1F"
                          strokeWidth="1"
                        />
                        <text
                          x={width - padRight + 8}
                          y={y + 4}
                          fill="#71717A"
                          fontSize="10.5"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {Math.round(gp).toLocaleString()}
                        </text>
                      </g>
                    );
                  })}

                  {/* Take Profit Line */}
                  <line
                    x1={padLeft}
                    y1={yForPrice(dataset.takeProfit)}
                    x2={width - padRight}
                    y2={yForPrice(dataset.takeProfit)}
                    stroke="rgba(34,197,94,0.7)"
                    strokeDasharray="5 5"
                    strokeWidth="1.2"
                  />
                  <text
                    x={padLeft + 4}
                    y={yForPrice(dataset.takeProfit) - 5}
                    fill="#22C55E"
                    fontSize="10"
                    fontWeight="500"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    TP {dataset.takeProfit.toLocaleString()}
                  </text>

                  {/* Entry Line */}
                  <line
                    x1={padLeft}
                    y1={yForPrice(dataset.entry)}
                    x2={width - padRight}
                    y2={yForPrice(dataset.entry)}
                    stroke="rgba(56,189,248,0.8)"
                    strokeDasharray="4 4"
                    strokeWidth="1.2"
                  />
                  <text
                    x={padLeft + 4}
                    y={yForPrice(dataset.entry) - 5}
                    fill="#38BDF8"
                    fontSize="10"
                    fontWeight="500"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    ENTRY {dataset.entry.toLocaleString()}
                  </text>

                  {/* Stop Loss Line */}
                  <line
                    x1={padLeft}
                    y1={yForPrice(dataset.stopLoss)}
                    x2={width - padRight}
                    y2={yForPrice(dataset.stopLoss)}
                    stroke="rgba(239,68,68,0.7)"
                    strokeDasharray="5 5"
                    strokeWidth="1.2"
                  />
                  <text
                    x={padLeft + 4}
                    y={yForPrice(dataset.stopLoss) - 5}
                    fill="#EF4444"
                    fontSize="10"
                    fontWeight="500"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    SL {dataset.stopLoss.toLocaleString()}
                  </text>

                  {/* Standard Green / Red Candlesticks & Volume */}
                  {candles.map((c, idx) => {
                    const cx = padLeft + slotW * idx + slotW / 2;
                    const bullish = c.close >= c.open;
                    const candleColor = bullish ? '#22C55E' : '#EF4444';
                    const volColor = bullish ? 'rgba(34,197,94,0.28)' : 'rgba(239,68,68,0.28)';
                    const yHigh = yForPrice(c.high);
                    const yLow = yForPrice(c.low);
                    const yOpen = yForPrice(c.open);
                    const yClose = yForPrice(c.close);
                    const bodyTop = Math.min(yOpen, yClose);
                    const bodyHeight = Math.max(2.5, Math.abs(yClose - yOpen));
                    const volH = (c.volume / 100) * 32;
                    const isHovered = hoveredIdx === idx;
                    const isLast = idx === candles.length - 1;

                    return (
                      <g
                        key={`${timeframe}-${idx}`}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        className="cursor-crosshair"
                      >
                        <rect
                          x={padLeft + slotW * idx}
                          y={padTop}
                          width={slotW}
                          height={height - padTop - 16}
                          fill={isHovered ? 'rgba(255,255,255,0.04)' : 'transparent'}
                        />

                        {/* Volume bar */}
                        <rect
                          x={cx - bodyW / 2}
                          y={height - 24 - volH}
                          width={bodyW}
                          height={volH}
                          rx="1.5"
                          fill={volColor}
                        />

                        {/* Wick */}
                        <line
                          x1={cx}
                          y1={yHigh}
                          x2={cx}
                          y2={yLow}
                          stroke={candleColor}
                          strokeWidth={isHovered ? '2' : '1.4'}
                        />

                        {/* Candle Body */}
                        <rect
                          x={cx - bodyW / 2}
                          y={bodyTop}
                          width={bodyW}
                          height={bodyHeight}
                          rx="1.5"
                          fill={candleColor}
                          opacity={isHovered ? 1 : 0.92}
                        />

                        {(idx % 3 === 0 || isLast) && (
                          <text
                            x={cx}
                            y={height - 7}
                            textAnchor="middle"
                            fill="#71717A"
                            fontSize="9.5"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {c.time}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Right Sample Summary Panel */}
            <div className="flex flex-col justify-between gap-6 p-6 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-4">
                  <span className="text-xs font-medium text-[#A1A1AA]">Sample Direction</span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-sm font-semibold ${
                      dataset.signal === 'BUY SETUP'
                        ? 'text-[#22C55E]'
                        : dataset.signal === 'SELL SETUP'
                          ? 'text-[#EF4444]'
                          : 'text-[#38BDF8]'
                    }`}
                  >
                    <TrendingUp className="h-4 w-4" />
                    {dataset.signal}
                  </span>
                </div>

                <dl className="mt-5 space-y-4 font-mono text-sm tabular-nums">
                  <div className="flex items-center justify-between">
                    <dt className="font-sans text-[#A1A1AA]">Entry Level</dt>
                    <dd className="font-semibold text-[#38BDF8]">${dataset.entry.toLocaleString()}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-sans text-[#A1A1AA]">Stop Loss</dt>
                    <dd className="font-semibold text-[#EF4444]">${dataset.stopLoss.toLocaleString()}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-sans text-[#A1A1AA]">Take Profit Target</dt>
                    <dd className="font-semibold text-[#22C55E]">${dataset.takeProfit.toLocaleString()}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#1F1F1F] pt-4">
                    <dt className="font-sans text-[#A1A1AA]">Risk / Reward</dt>
                    <dd className="font-semibold text-white">{dataset.riskReward}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-sans text-[#A1A1AA]">RSI (14)</dt>
                    <dd className="text-[#D4D4D8]">{dataset.rsi}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-sans text-[#A1A1AA]">24h Volume (est.)</dt>
                    <dd className="text-[#D4D4D8]">${dataset.volume24h}</dd>
                  </div>
                </dl>

                <p className="mt-5 border-t border-[#1F1F1F] pt-4 text-xs leading-relaxed text-[#71717A]">
                  Structure note: {dataset.trendLabel}. Informational only — configure connected market feeds inside your workspace for real-time updates.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Green Checkmark Feature List */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {STOCK_SIGNAL_FEATURES.map((feature) => (
            <div key={feature} className="flex items-center gap-3 text-sm text-[#D4D4D8]">
              <Check className="h-4 w-4 shrink-0 text-[#22C55E]" strokeWidth={2.2} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
