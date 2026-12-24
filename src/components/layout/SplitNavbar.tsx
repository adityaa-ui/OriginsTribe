'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface SplitNavbarProps {
  onOpenB2B: () => void;
}

export function SplitNavbar({ onOpenB2B }: SplitNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    try {
      if (next) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 0.8;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 340;

        const gain = ctx.createGain();
        gain.gain.value = 0.06;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();

        audioCtxRef.current = ctx;
        gainNodeRef.current = gain;
      } else {
        if (gainNodeRef.current && audioCtxRef.current) {
          gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.08);
          const oldCtx = audioCtxRef.current;
          setTimeout(() => oldCtx.close().catch(() => {}), 220);
        }
        audioCtxRef.current = null;
        gainNodeRef.current = null;
      }
    } catch {
      // Ignore autoplay restrictions gracefully
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Warm gold yellow (#F4D35E) on deep forest green (#0F221A) — swap to #FACC15 if you want a brighter yellow
  const linkClass =
    'rounded-full px-2 xl:px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#0F221A]/85 whitespace-nowrap transition-all duration-300 group-hover:text-[#F4D35E] hover:bg-white/10 hover:text-[#FFF099]';

  const navItems = [
    { label: 'Origin Story', href: '#sustainability' },
    { label: 'Sustainability', href: '#telemetry' },
    { label: 'Products', href: '#catalog-field' },
    { label: 'Corporate Gifting', href: '#collaborate' },
    { label: 'Journal', href: '#journal' },
    { label: 'Traceability', href: '#traceability' },
  ];

  return (
    <header className="fixed top-3 md:top-4 left-0 right-0 z-50 px-3 md:px-6 pointer-events-none">
      <div
        className={`group pointer-events-auto mx-auto flex max-w-[1360px] items-center justify-between gap-3 rounded-full border border-[#0F221A]/15 px-3 md:px-5 py-1.5 backdrop-blur-md transition-all duration-300 ease-out hover:border-[#F4D35E]/25 hover:bg-[#0F221A]/95 hover:shadow-[0_14px_40px_rgba(10,17,14,0.32)] ${
          scrolled
            ? 'bg-white/85 shadow-[0_12px_36px_rgba(15,34,26,0.14)]'
            : 'bg-white/65 shadow-[0_10px_30px_rgba(15,34,26,0.08)]'
        }`}
      >
        {/* Far Left: Ambient Forest Sound-Wave Toggle + Left Links */}
        <div className="flex items-center gap-3 lg:gap-4 flex-1 min-w-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute ambient forest sound' : 'Play ambient forest sound'}
            title={soundOn ? 'Mute ambient forest breeze' : 'Ambient forest breeze'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0F221A]/20 text-[#0F221A] transition-all duration-300 group-hover:border-[#F4D35E]/40 group-hover:text-[#F4D35E] hover:bg-[#F4D35E]/15"
          >
            <span className="flex h-3.5 items-end gap-[2.5px]">
              <span
                className={`w-[2px] rounded-full transition-all duration-300 ${
                  soundOn
                    ? 'h-3.5 bg-[#2E6B47] group-hover:bg-[#F4D35E] eq-bar-1'
                    : 'h-1.5 bg-[#0F221A]/75 group-hover:bg-[#F4D35E]'
                }`}
              />
              <span
                className={`w-[2px] rounded-full transition-all duration-300 ${
                  soundOn
                    ? 'h-3.5 bg-[#4C8A5C] group-hover:bg-[#FFF099] eq-bar-2'
                    : 'h-2.5 bg-[#0F221A] group-hover:bg-[#F4D35E]'
                }`}
              />
              <span
                className={`w-[2px] rounded-full transition-all duration-300 ${
                  soundOn
                    ? 'h-3.5 bg-[#2E6B47] group-hover:bg-[#F4D35E] eq-bar-3'
                    : 'h-1.5 bg-[#0F221A]/75 group-hover:bg-[#F4D35E]'
                }`}
              />
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary left">
            {navItems.slice(0, 3).map((item) => (
              <a key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Centerpiece: Exact untouched Origins Tribe Logo inside crisp Warm Alabaster crest pill */}
        <a
          href="#hero"
          aria-label="Origins Tribe home"
          className="flex shrink-0 items-center justify-center rounded-full bg-white/95 px-4 py-1.5 shadow-[0_2px_10px_rgba(15,34,26,0.08)] ring-1 ring-[#0F221A]/10 transition-all duration-500 will-change-transform group-hover:bg-[#FAF9F5] group-hover:ring-[#F4D35E]/30 group-hover:shadow-[0_4px_16px_rgba(0,0,0,0.28)]"
          style={{
            transform: scrolled ? 'scale(0.9)' : 'scale(1)',
          }}
        >
          <img
            src="/images/brand/origins-tribe-logo.png"
            alt="Origins Tribe"
            className="h-8 md:h-9 w-auto object-contain select-none"
          />
        </a>

        {/* Right Links + B2B / BULK Pill + Mobile Trigger */}
        <div className="flex items-center justify-end gap-2 lg:gap-3 flex-1 min-w-0">
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary right">
            {navItems.slice(3).map((item) => (
              <a key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenB2B}
            className="hidden sm:inline-flex shrink-0 items-center rounded-full bg-[#0F221A] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#FAF9F5] transition-all duration-300 group-hover:bg-[#F4D35E] group-hover:text-[#0F221A] hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap"
          >
            B2B / Bulk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0F221A]/20 text-[#0F221A] transition-all duration-300 group-hover:border-[#F4D35E]/40 group-hover:text-[#F4D35E] hover:bg-[#F4D35E]/15"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen ? (
        <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-[460px] rounded-2xl border border-[#0F221A]/15 bg-[#FAF9F5]/95 p-4 text-[#0F221A] backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-[0.1em]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 transition-colors hover:bg-[#0F221A] hover:text-[#F4D35E]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenB2B();
              }}
              className="mt-2 rounded-full bg-[#0F221A] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF9F5] transition-colors hover:bg-[#1A3B2D] hover:text-[#F4D35E]"
            >
              B2B / Bulk Inquiry
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}