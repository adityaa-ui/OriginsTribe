'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Leaf } from 'lucide-react';
import { DISTRIBUTION_CHANNELS, TRACEABILITY_NODES } from '@/data/siteContent';
import { OdometerCounter } from '@/components/motion/OdometerCounter';

interface EcosystemBentoBandProps {
  onOpenB2B: () => void;
}

export function EcosystemBentoBand({ onOpenB2B }: EcosystemBentoBandProps) {
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [rulerIdx, setRulerIdx] = useState(0);
  const [carouselIdx, setCarouselIdx] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveNodeIdx((p) => (p + 1) % TRACEABILITY_NODES.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setRulerIdx((p) => (p + 1) % 5);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setCarouselIdx((p) => (p + 1) % DISTRIBUTION_CHANNELS.length);
    }, 3600);
    return () => clearInterval(id);
  }, []);

  const activeNode = TRACEABILITY_NODES[activeNodeIdx];
  const rulerChannels = DISTRIBUTION_CHANNELS.slice(0, 5);
  const activeRuler = rulerChannels[rulerIdx];

  const getWrappedIndex = (idx: number) => {
    const len = DISTRIBUTION_CHANNELS.length;
    return ((idx % len) + len) % len;
  };

  return (
    <section
      id="traceability"
      data-nav-theme="dark"
      className="relative z-10 scroll-mt-24 w-full bg-obsidian text-linen-ink pb-28 pt-6 px-5 md:px-10"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top-Left: Material Traceability Ray Engine */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-linen-ink/10 bg-pine-moss/50 p-6 md:p-8 min-h-[430px]">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bamboo-sage">
              Material Traceability
            </p>
            <h3 className="mt-2 font-serif text-3xl text-alabaster tracking-[-0.015em]">
              Verified from grove to parcel
            </h3>
          </div>

          <div className="relative my-6 h-[240px] w-full">
            {/* Animated Laser-Ray SVG Connections */}
            <svg
              viewBox="0 0 400 240"
              className="absolute inset-0 h-full w-full pointer-events-none"
              aria-hidden="true"
            >
              {[
                'M 200 120 L 72 48',
                'M 200 120 L 328 52',
                'M 200 120 L 74 192',
                'M 200 120 L 326 188',
              ].map((d, i) => (
                <g key={d}>
                  <path d={d} stroke="rgba(107,148,112,0.25)" strokeWidth="1" fill="none" />
                  <path
                    d={d}
                    stroke="#9EC485"
                    strokeWidth={i === activeNodeIdx ? '2' : '1.2'}
                    fill="none"
                    className="laser-ray"
                  />
                </g>
              ))}
            </svg>

            {/* Central Luminous Hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center rounded-full border border-sunlit-moss/60 bg-canopy shadow-[0_0_32px_rgba(107,148,112,0.45)]">
              <Leaf className="h-6 w-6 text-sunlit-moss" />
            </div>

            {/* Orbiting Material Cards */}
            {TRACEABILITY_NODES.map((node, idx) => {
              const isActive = idx === activeNodeIdx;
              const posClasses = [
                'left-0 top-2',
                'right-0 top-2',
                'left-0 bottom-2',
                'right-0 bottom-2',
              ][idx];

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeIdx(idx)}
                  className={`absolute ${posClasses} w-[44%] max-w-[175px] rounded-xl border p-3 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-sunlit-moss/60 bg-canopy shadow-[0_10px_28px_rgba(0,0,0,0.35)] scale-[1.03]'
                      : 'border-linen-ink/10 bg-obsidian/55 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold text-alabaster truncate">
                      {node.title}
                    </span>
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isActive ? 'text-sunlit-moss' : 'text-bamboo-sage/60'
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-[10px] text-linen-muted truncate">
                    {node.biodegradeWindow}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-linen-ink/10 pt-3.5 text-xs">
            <span className="font-medium text-alabaster">{activeNode.title}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bamboo-sage/20 px-2.5 py-0.5 text-[10px] font-semibold text-sunlit-moss">
              <CheckCircle2 className="h-3 w-3" />
              {activeNode.badge} · {activeNode.origin}
            </span>
          </div>
        </div>

        {/* Top-Right: Live Distribution & Impact Ruler Dial */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-linen-ink/10 bg-pine-moss/50 p-6 md:p-8 min-h-[430px]">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bamboo-sage">
              Distribution Network
            </p>
            <h3 className="mt-2 font-serif text-3xl text-alabaster tracking-[-0.015em]">
              Live channel reach
            </h3>
          </div>

          <div className="my-8 text-center">
            <div className="font-sans text-[clamp(3.2rem,5.5vw,4.8rem)] font-semibold tracking-[-0.04em] text-alabaster tabular-nums">
              <OdometerCounter
                value={activeRuler.metricValue}
                suffix={activeRuler.metricSuffix}
                trigger
              />
            </div>
            <p className="mt-1 text-xs uppercase tracking-[0.12em] text-sunlit-moss">
              {activeRuler.name} · {activeRuler.metricLabel}
            </p>
            <p className="mx-auto mt-2 max-w-[340px] text-xs text-linen-muted">
              {activeRuler.description}
            </p>
          </div>

          {/* Horizontal Graduated Tick-Ruler Track */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
              {rulerChannels.map((ch, idx) => {
                const isActive = idx === rulerIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setRulerIdx(idx)}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all duration-300 ${
                      isActive
                        ? 'border-sunlit-moss/70 bg-canopy text-alabaster scale-105'
                        : 'border-linen-ink/10 bg-transparent text-linen-muted opacity-55 hover:opacity-100'
                    }`}
                  >
                    {ch.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="relative h-6 w-full flex items-center justify-between px-2">
              {Array.from({ length: 29 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-[1px] rounded-full ${
                    i % 7 === 0 ? 'h-4 bg-linen-ink/40' : 'h-2 bg-linen-ink/15'
                  }`}
                />
              ))}
              {/* Glowing Sage Reticle Dot */}
              <motion.span
                animate={{ left: `${(rulerIdx / (rulerChannels.length - 1)) * 90 + 5}%` }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-sunlit-moss shadow-[0_0_16px_rgba(158,196,133,0.9)] ring-4 ring-bamboo-sage/25"
              />
            </div>
          </div>
        </div>

        {/* Bottom Full-Width: Vertical Magnetic Channel Slot Carousel */}
        <div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden rounded-2xl border border-linen-ink/10 bg-pine-moss/50 p-6 md:p-10">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center rounded-full border border-bamboo-sage/40 bg-bamboo-sage/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-sunlit-moss">
              Available Across India
            </span>
            <h3 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em] text-alabaster">
              Keep your daily rituals. Just switch to Origins Tribe.
            </h3>
            <p className="max-w-[460px] text-sm text-linen-muted leading-relaxed">
              Pick up single essentials on quick-commerce, subscribe on marketplaces, or partner
              with our Chennai studio for engraved corporate batches via IndiaMART.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenB2B}
                className="inline-flex items-center gap-2 rounded-full bg-alabaster px-6 py-3 text-xs font-semibold uppercase tracking-[0.09em] text-canopy transition-transform hover:-translate-y-0.5 hover:bg-stone-mist"
              >
                <span>Order Bulk / B2B</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex flex-col items-center justify-center py-4">
            {/* Two horizontal Bamboo Sage crosshair tick lines */}
            <div className="pointer-events-none absolute inset-x-4 top-1/2 -translate-y-12 h-[1px] bg-bamboo-sage/55" />
            <div className="pointer-events-none absolute inset-x-4 top-1/2 translate-y-12 h-[1px] bg-bamboo-sage/55" />

            <div className="flex flex-col items-center gap-3 w-full max-w-[320px]">
              {[-1, 0, 1].map((offset) => {
                const idx = getWrappedIndex(carouselIdx + offset);
                const ch = DISTRIBUTION_CHANNELS[idx];
                const isCenter = offset === 0;

                return (
                  <button
                    key={`${ch.id}-${offset}`}
                    type="button"
                    onClick={() => setCarouselIdx(idx)}
                    style={{
                      backgroundColor: isCenter ? ch.tint : 'rgba(10,17,14,0.45)',
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 transition-all duration-500 ${
                      isCenter
                        ? 'scale-[1.06] border-sunlit-moss/60 text-alabaster shadow-[0_14px_34px_rgba(0,0,0,0.42)]'
                        : 'scale-95 border-linen-ink/10 text-linen-muted opacity-30 grayscale'
                    }`}
                  >
                    <div className="text-left">
                      <p className="text-sm font-semibold">{ch.name}</p>
                      <p className="text-[11px] opacity-80">{ch.metricLabel}</p>
                    </div>
                    <span
                      className="text-lg font-semibold tabular-nums"
                      style={{ color: isCenter ? ch.accent : undefined }}
                    >
                      {ch.metricValue}
                      {ch.metricSuffix}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous channel"
                onClick={() => setCarouselIdx((p) => getWrappedIndex(p - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-linen-ink/15 hover:bg-canopy"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next channel"
                onClick={() => setCarouselIdx((p) => getWrappedIndex(p + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-linen-ink/15 hover:bg-canopy"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
