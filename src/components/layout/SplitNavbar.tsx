'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { OT_THEME_META, useOtTheme, type OtTheme } from '@/context/ThemeContext';
import { TransitionLink } from '@/components/motion/PageTransitionProvider';

interface SplitNavbarProps {
  onOpenB2B: () => void;
  logoHidden?: boolean;
}

const THEME_ORDER: OtTheme[] = ['obsidian', 'linen', 'cedar'];

export function SplitNavbar({ onOpenB2B, logoHidden = false }: SplitNavbarProps) {
  const { totalItems } = useCart();
  const { theme, setTheme } = useOtTheme();
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoPulsing, setLogoPulsing] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let timer = 0;
    const onPulse = () => {
      setLogoPulsing(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setLogoPulsing(false), 520);
    };
    window.addEventListener('ot-logo-pulse', onPulse);
    return () => {
      window.removeEventListener('ot-logo-pulse', onPulse);
      window.clearTimeout(timer);
    };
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

  const isObsidian = theme === 'obsidian' && scrolled;

  const linkClass = `rounded-full px-2 xl:px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap transition-all duration-300 ${
    isObsidian
      ? 'text-[#F2F0E8]/85 group-hover:text-[#F4D35E] hover:bg-white/10 hover:text-[#FFF099]'
      : 'text-[#0F221A]/85 group-hover:text-[#F4D35E] hover:bg-white/10 hover:text-[#FFF099]'
  }`;

  const navItems = [
    { label: 'Origin Story', href: '#sustainability' },
    { label: 'Sustainability', href: '#telemetry' },
    { label: 'Products', href: '#top-products' },
    { label: 'Corporate Gifting', href: '#collaborate' },
    { label: 'Journal', href: '#journal' },
    { label: 'Traceability', href: '#traceability' },
  ];

  return (
    <header className="fixed top-3 md:top-4 left-0 right-0 z-50 px-3 md:px-6 pointer-events-none">
      <div
        style={
          scrolled
            ? {
                backgroundColor:
                  theme === 'obsidian'
                    ? 'rgba(10, 17, 14, 0.92)'
                    : 'rgba(250, 249, 245, 0.92)',
                borderColor:
                  theme === 'obsidian'
                    ? 'rgba(242, 240, 232, 0.14)'
                    : 'rgba(15, 34, 26, 0.12)',
              }
            : undefined
        }
        className={`group pointer-events-auto mx-auto flex max-w-[1400px] items-center justify-between gap-2 rounded-full border px-3 md:px-4 py-1.5 backdrop-blur-xl transition-all duration-300 ease-out hover:!border-[#F4D35E]/25 hover:!bg-[#0F221A]/95 hover:shadow-[0_14px_40px_rgba(10,17,14,0.32)] ${
          scrolled
            ? 'shadow-[0_8px_28px_rgba(15,34,26,0.12)]'
            : 'border-[#0F221A]/15 bg-white/80 shadow-[0_10px_30px_rgba(15,34,26,0.08)]'
        }`}
      >
        {/* Far Left: Ambient Forest Sound-Wave Toggle + Left Links */}
        <div className="flex items-center gap-2 lg:gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute ambient forest sound' : 'Play ambient forest sound'}
            title={soundOn ? 'Mute ambient forest breeze' : 'Ambient forest breeze'}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-[#F4D35E]/40 group-hover:text-[#F4D35E] hover:bg-[#F4D35E]/15 ${
              isObsidian
                ? 'border-[#F2F0E8]/25 text-[#F2F0E8]'
                : 'border-[#0F221A]/20 text-[#0F221A]'
            }`}
          >
            <span className="flex h-3.5 items-end gap-[2.5px]">
              <span
                className={`w-[2px] rounded-full transition-all duration-300 ${
                  soundOn
                    ? 'h-3.5 bg-[#2E6B47] group-hover:bg-[#F4D35E] eq-bar-1'
                    : isObsidian
                    ? 'h-1.5 bg-[#F2F0E8]/75 group-hover:bg-[#F4D35E]'
                    : 'h-1.5 bg-[#0F221A]/75 group-hover:bg-[#F4D35E]'
                }`}
              />
              <span
                className={`w-[2px] rounded-full transition-all duration-300 ${
                  soundOn
                    ? 'h-3.5 bg-[#4C8A5C] group-hover:bg-[#FFF099] eq-bar-2'
                    : isObsidian
                    ? 'h-2.5 bg-[#F2F0E8] group-hover:bg-[#F4D35E]'
                    : 'h-2.5 bg-[#0F221A] group-hover:bg-[#F4D35E]'
                }`}
              />
              <span
                className={`w-[2px] rounded-full transition-all duration-300 ${
                  soundOn
                    ? 'h-3.5 bg-[#2E6B47] group-hover:bg-[#F4D35E] eq-bar-3'
                    : isObsidian
                    ? 'h-1.5 bg-[#F2F0E8]/75 group-hover:bg-[#F4D35E]'
                    : 'h-1.5 bg-[#0F221A]/75 group-hover:bg-[#F4D35E]'
                }`}
              />
            </span>
          </button>

          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary left">
            {navItems.slice(0, 3).map((item) => (
              <a key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Centerpiece: Exact untouched Origins Tribe Logo inside crisp Warm Alabaster crest pill */}
        <a
          id="ot-navbar-logo-slot"
          href="#hero"
          aria-label="Origins Tribe home"
          className={`flex shrink-0 items-center justify-center rounded-full bg-white/95 px-3.5 py-1 transition-all duration-300 will-change-transform group-hover:bg-[#FAF9F5] group-hover:ring-[#F4D35E]/30 group-hover:shadow-[0_4px_16px_rgba(0,0,0,0.28)] ${
            logoHidden ? 'opacity-0' : 'opacity-100'
          } ${
            logoPulsing
              ? 'ring-2 ring-[#B86B43]/70 shadow-[0_0_0_6px_rgba(184,107,67,0.16)]'
              : 'ring-1 ring-[#0F221A]/10 shadow-[0_2px_10px_rgba(15,34,26,0.08)]'
          }`}
          style={{
            transform: logoPulsing ? 'scale(1.07)' : scrolled ? 'scale(0.92)' : 'scale(1)',
          }}
        >
          <img
            src="/images/brand/origins-tribe-logo.png"
            alt="Origins Tribe"
            className="h-7 md:h-8 w-auto object-contain select-none"
          />
        </a>

        {/* Right Links + Bag (N) + 3-Dot Theme Switcher + B2B / Bulk */}
        <div className="flex items-center justify-end gap-2 lg:gap-2.5 flex-1 min-w-0">
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary right">
            {navItems.slice(3).map((item) => (
              <a key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>

          {/* Compact Live Bag Counter */}
          <TransitionLink
            href="/checkout"
            aria-label={`Shopping bag with ${totalItems} items`}
            className={`hidden sm:inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.09em] tabular-nums transition-colors duration-300 whitespace-nowrap group-hover:text-[#F4D35E] ${
              isObsidian ? 'text-[#F2F0E8]' : 'text-[#0F221A]'
            }`}
          >
            <span>Bag ({totalItems})</span>
          </TransitionLink>

          {/* 3-Dot Theme Switcher */}
          <div
            role="group"
            aria-label="Color theme switcher"
            className="flex shrink-0 items-center gap-1.5 rounded-full px-1.5 py-1"
          >
            {THEME_ORDER.map((t) => {
              const meta = OT_THEME_META[t];
              const isActive = theme === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTheme(t)}
                  title={`${meta.label} theme`}
                  aria-label={`Switch to ${meta.label} theme`}
                  aria-pressed={isActive}
                  className={`flex h-4 w-4 items-center justify-center rounded-full transition-all duration-200 ${
                    isActive
                      ? 'ring-[1.5px] ring-[#0F221A] dark:ring-[#F2F0E8] group-hover:ring-[#F4D35E]'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                  style={
                    isActive && isObsidian
                      ? { boxShadow: '0 0 0 1.5px #F2F0E8' }
                      : isActive
                      ? { boxShadow: '0 0 0 1.5px #0F221A' }
                      : undefined
                  }
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: meta.dotColor }}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenB2B}
            className="hidden sm:inline-flex shrink-0 items-center rounded-full bg-[#0F221A] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FAF9F5] transition-all duration-300 group-hover:bg-[#F4D35E] group-hover:text-[#0F221A] hover:-translate-y-0.5 whitespace-nowrap"
          >
            B2B / Bulk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className={`xl:hidden flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-[#F4D35E]/40 group-hover:text-[#F4D35E] hover:bg-[#F4D35E]/15 ${
              isObsidian
                ? 'border-[#F2F0E8]/25 text-[#F2F0E8]'
                : 'border-[#0F221A]/20 text-[#0F221A]'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen ? (
        <div
          style={{
            backgroundColor: 'var(--ot-surface)',
            borderColor: 'var(--ot-hairline)',
            color: 'var(--ot-ink)',
          }}
          className="pointer-events-auto xl:hidden mx-auto mt-2 max-w-[460px] rounded-2xl border p-4 backdrop-blur-xl shadow-2xl"
        >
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
            <TransitionLink
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 transition-colors hover:bg-[#0F221A] hover:text-[#F4D35E]"
            >
              Shop Catalog
            </TransitionLink>
            <TransitionLink
              href="/checkout"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 tabular-nums transition-colors hover:bg-[#0F221A] hover:text-[#F4D35E]"
            >
              Bag ({totalItems})
            </TransitionLink>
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
