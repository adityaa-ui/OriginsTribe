'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { EDITORIAL_CARDS } from '@/data/siteContent';

interface CurtainFooterBandProps {
  onOpenB2B: () => void;
  variant?: 'curtain' | 'static';
}

export function CurtainFooterBand({ onOpenB2B, variant = 'curtain' }: CurtainFooterBandProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const [footerHeight, setFooterHeight] = useState(420);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const measure = () => {
      setFooterHeight(el.getBoundingClientRect().height);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="relative w-full">
      {/* Scrolling Editorial Sheet with signature rounded bottom & Aged Cedar lip */}
      <div
        id="editorial-sheet"
        data-nav-theme="light"
        className="relative z-10 w-full rounded-b-[28px] border-b-[10px] border-aged-cedar bg-alabaster text-pine-ink shadow-[0_24px_64px_rgba(0,0,0,0.4)] transition-[margin-bottom]"
        style={variant === 'curtain' ? { marginBottom: `${footerHeight}px` } : undefined}
      >
        <div className="mx-auto max-w-[1320px] px-5 md:px-10 py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EDITORIAL_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                className="group relative flex flex-col overflow-hidden rounded-t-2xl border border-canopy/10 bg-stone-mist/50 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Hover-revealed colored editorial panel */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between p-4 text-alabaster translate-y-full transition-transform duration-400 ease-out group-hover:translate-y-0"
                    style={{ backgroundColor: card.panelColor }}
                  >
                    <p className="text-xs leading-relaxed text-alabaster/90">{card.snippet}</p>
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-alabaster px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.09em] text-pine-ink">
                      Read Article
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between px-4 py-3.5">
                  <span className="text-sm font-semibold text-pine-ink">{card.title}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-pine-muted">
                    {card.tag}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Forest Obsidian Footer (Curtain on /, normal static flow on /shop & /product/[slug]) */}
      <footer
        ref={footerRef}
        className={
          variant === 'static'
            ? 'relative z-20 bg-obsidian text-linen-ink px-5 md:px-10 pt-14 pb-8'
            : 'fixed bottom-0 left-0 right-0 z-0 bg-obsidian text-linen-ink px-5 md:px-10 pt-14 pb-8'
        }
      >
        <div className="mx-auto max-w-[1320px] flex flex-col justify-between gap-12">
          {/* Top Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-6 space-y-5">
              <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-alabaster max-w-[440px]">
                Let&apos;s build a plastic-free tomorrow.
              </h2>
              <button
                type="button"
                onClick={onOpenB2B}
                className="inline-flex items-center gap-2 rounded-full border border-linen-ink/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-alabaster transition-colors hover:bg-alabaster hover:text-obsidian"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="md:col-span-5 md:col-start-8 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-linen-muted">
                Join Our Newsletter
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-bamboo-sage/40 bg-pine-moss px-4 py-2.5 text-xs text-sunlit-moss">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Subscribed. Welcome to Origins Tribe.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.in"
                    aria-label="Email address"
                    className="flex-1 rounded-full border border-linen-ink/20 bg-pine-moss/40 px-4 py-2.5 text-xs text-alabaster placeholder:text-linen-muted/70 focus:border-sunlit-moss focus:ring-0"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-alabaster px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-obsidian hover:bg-stone-mist transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              <p className="text-[10px] text-linen-muted/70">
                Seasonal launches, bamboo craft notes, and B2B gifting windows from Chennai.
              </p>
            </div>
          </div>

          {/* Massive Edge-to-Edge Wordmark & Bottom Legal/Social */}
          <div className="space-y-4 border-t border-linen-ink/10 pt-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.1em] text-linen-muted">
                <a href="#hero" className="hover:text-alabaster transition-colors">
                  Privacy
                </a>
                <a href="#hero" className="hover:text-alabaster transition-colors">
                  Terms
                </a>
                <span>© 2026 Origins Tribe. All rights reserved.</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['Instagram', 'YouTube', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="https://www.originstribe.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-linen-ink/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.09em] text-linen-muted hover:border-sunlit-moss hover:text-alabaster transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <p className="font-condensed text-[clamp(3.2rem,13vw,11rem)] font-bold uppercase leading-[0.82] tracking-[-0.02em] text-alabaster/95 select-none">
              Origins Tribe
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
