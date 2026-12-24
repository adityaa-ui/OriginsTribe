'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { IMPACT_METRICS } from '@/data/siteContent';
import { PRODUCTS } from '@/data/products';
import { OdometerCounter } from '@/components/motion/OdometerCounter';

const BAR_COUNT = 32;

const BAR_HEIGHTS = [
  24, 34, 48, 38, 62, 74, 52, 68, 86, 60, 44, 78, 92, 66, 54, 82, 70, 46, 88, 64, 58, 96, 72,
  50, 84, 62, 42, 76, 56, 36, 48, 30,
];

export function TelemetryBand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const [waveIdx, setWaveIdx] = useState(-1);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const interval = setInterval(() => {
      setWaveIdx(current);
      current += 1;
      if (current > BAR_COUNT + 4) {
        clearInterval(interval);
        setWaveIdx(-1);
      }
    }, 48);
    return () => clearInterval(interval);
  }, [inView]);

  const metrics = IMPACT_METRICS.map((m) =>
    m.isDynamicSkuCount ? { ...m, value: PRODUCTS.length } : m
  );

  return (
    <section
      id="telemetry"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative w-full bg-obsidian text-linen-ink py-24 md:py-32 px-5 md:px-10 border-t border-linen-ink/10"
    >
      <div className="mx-auto max-w-[1320px] space-y-20">
        {/* Top Asymmetric Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-bamboo-sage">
              Material Telemetry
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-alabaster">
              Building the plastic-free layer of daily living
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 space-y-4 text-sm md:text-[15px] text-linen-muted leading-relaxed">
            <p>
              Sustainability shouldn&apos;t live on a separate footnote page. Every Origins Tribe
              object is mapped directly to its plastic replacement weight, biodegradation profile,
              and sourcing folder inside our studio archive.
            </p>
            <p>
              Baseline displacement figures below are placeholder telemetry until your audited
              production ledger is connected; SKU counts hydrate live from the 6 Drive folders.
            </p>
          </div>
        </div>

        {/* Bottom Metric Stage */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-linen-ink/10 pb-12">
            {metrics.map((metric) => (
              <div key={metric.id} className="space-y-2">
                <div className="font-sans text-[clamp(3.2rem,6vw,5.2rem)] font-semibold tracking-[-0.04em] text-alabaster tabular-nums">
                  <OdometerCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    trigger={inView}
                  />
                </div>
                <p className="text-sm font-medium text-linen-ink">{metric.label}</p>
                <p className="text-xs text-linen-muted">{metric.sublabel}</p>
              </div>
            ))}
          </div>

          {/* 32 Thin Vertical Tick Bars Visualizer */}
          <div className="relative pt-8">
            <div className="mb-3 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-linen-muted tabular-nums">
              <span>Origin Batch 01</span>
              <span>
                {hoveredBar !== null
                  ? `Tick ${String(hoveredBar + 1).padStart(2, '0')} · Index ${BAR_HEIGHTS[hoveredBar]}%`
                  : 'Hover any bar for batch index'}
              </span>
              <span>Batch 32</span>
            </div>

            <div className="relative flex h-36 items-end justify-between gap-[4px] sm:gap-[7px] border-b border-linen-ink/15 pb-3">
              {BAR_HEIGHTS.map((height, idx) => {
                const dist = waveIdx >= 0 ? Math.abs(idx - waveIdx) : 99;
                const isLit = hoveredBar === idx || dist <= 2;
                const isPeak = hoveredBar === idx || dist === 0;

                return (
                  <motion.button
                    key={idx}
                    type="button"
                    onMouseEnter={() => setHoveredBar(idx)}
                    onMouseLeave={() => setHoveredBar(null)}
                    aria-label={`Batch tick ${idx + 1}, index ${height} percent`}
                    initial={{ scaleY: 0.08, opacity: 0.3 }}
                    animate={
                      inView
                        ? { scaleY: 1, opacity: 1 }
                        : { scaleY: 0.08, opacity: 0.3 }
                    }
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.018,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      height: `${height}%`,
                      transformOrigin: 'bottom center',
                    }}
                    className={`relative flex-1 max-w-[10px] rounded-t-full transition-colors duration-300 ${
                      isPeak
                        ? 'bg-sunlit-moss shadow-[0_0_14px_rgba(158,196,133,0.6)]'
                        : isLit
                        ? 'bg-bamboo-sage'
                        : 'bg-linen-ink/20 hover:bg-bamboo-sage'
                    }`}
                  />
                );
              })}
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-linen-muted/60 tabular-nums">
              <span>|</span>
              <span>|</span>
              <span>|</span>
              <span>|</span>
              <span>|</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
