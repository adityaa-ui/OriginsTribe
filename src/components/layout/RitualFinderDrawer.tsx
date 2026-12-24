'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Leaf, RotateCcw, X } from 'lucide-react';
import { PRODUCTS, type Product } from '@/data/products';

interface RitualFinderDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

type RitualKey = 'morning' | 'desk' | 'travel' | 'gifting';

export function RitualFinderDrawer({
  open,
  onClose,
  onSelectProduct,
}: RitualFinderDrawerProps) {
  const [step, setStep] = useState(0);
  const [ritual, setRitual] = useState<RitualKey>('morning');
  const [audience, setAudience] = useState<'self' | 'team'>('self');

  const recommendations = useMemo(() => {
    const matched = PRODUCTS.filter((p) => p.ritualTags.includes(ritual));
    const pool = matched.length >= 3 ? matched : PRODUCTS;
    return pool.slice(0, 3);
  }, [ritual]);

  const combinedPlastic = recommendations.reduce((sum, p) => sum + p.plasticSavedGrams, 0);
  const multiplier = audience === 'team' ? 50 : 1;

  const reset = () => {
    setStep(0);
    setRitual('morning');
    setAudience('self');
  };

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[75] flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-obsidian/65 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[480px] flex-col bg-alabaster text-pine-ink shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-canopy/10 px-6 py-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.09em] text-aged-cedar">
                  Origins Finder
                </p>
                <p className="text-xs text-pine-muted tabular-nums">Step {step + 1} of 3</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ritual finder"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-canopy/15 hover:bg-stone-mist"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {step === 0 ? (
                <div className="space-y-5">
                  <h3 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em]">
                    Which daily ritual are you upgrading first?
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      {
                        key: 'morning' as RitualKey,
                        title: 'Morning Care & Hydration',
                        sub: 'Bamboo hair brushes, glass infusers & flasks',
                      },
                      {
                        key: 'desk' as RitualKey,
                        title: 'Focused Desk & Writing',
                        sub: 'Desk organizers, kraft diaries & bamboo pens',
                      },
                      {
                        key: 'travel' as RitualKey,
                        title: 'Commute & Travel',
                        sub: 'Insulated flasks, jute sleeves & portable tools',
                      },
                      {
                        key: 'gifting' as RitualKey,
                        title: 'Thoughtful Eco Gifting',
                        sub: 'Curated F/K series & corporate welcome boxes',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          setRitual(opt.key);
                          setStep(1);
                        }}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          ritual === opt.key
                            ? 'border-canopy bg-canopy text-alabaster'
                            : 'border-canopy/10 bg-stone-mist/60 hover:border-canopy/40'
                        }`}
                      >
                        <p className="font-semibold text-sm">{opt.title}</p>
                        <p
                          className={`mt-1 text-xs ${
                            ritual === opt.key ? 'text-linen-muted' : 'text-pine-muted'
                          }`}
                        >
                          {opt.sub}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {step === 1 ? (
                <div className="space-y-5">
                  <h3 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em]">
                    Who are these essentials for?
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setAudience('self');
                        setStep(2);
                      }}
                      className="rounded-2xl border border-canopy/10 bg-stone-mist/60 p-5 text-left hover:border-canopy transition-colors"
                    >
                      <p className="font-semibold text-sm">Just me / My home</p>
                      <p className="mt-1 text-xs text-pine-muted">
                        Single-unit swaps available via Amazon, Blinkit & Flipkart Minutes.
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAudience('team');
                        setStep(2);
                      }}
                      className="rounded-2xl border border-canopy/10 bg-stone-mist/60 p-5 text-left hover:border-canopy transition-colors"
                    >
                      <p className="font-semibold text-sm">A team or event (50+ kits)</p>
                      <p className="mt-1 text-xs text-pine-muted">
                        Custom engraving and bulk IndiaMART quotes from our Chennai studio.
                      </p>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="text-xs font-medium text-pine-muted hover:text-pine-ink"
                  >
                    ← Back to rituals
                  </button>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="space-y-5">
                  <div>
                    <p className="inline-flex items-center gap-1.5 rounded-full bg-bamboo-sage/15 px-3 py-1 text-[11px] font-semibold text-canopy">
                      <Leaf className="h-3.5 w-3.5 text-bamboo-sage" />
                      <span className="tabular-nums">
                        Est. {((combinedPlastic * multiplier) / 1000).toFixed(2)} kg plastic saved
                        {audience === 'team' ? ' (50 kits)' : ''}
                      </span>
                    </p>
                    <h3 className="mt-3 font-serif text-3xl leading-[1.12] tracking-[-0.02em]">
                      Your curated bamboo trio
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {recommendations.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(item);
                        }}
                        className="group flex w-full items-center gap-4 rounded-2xl border border-canopy/10 bg-stone-mist/60 p-3 text-left transition-all hover:border-canopy/40"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="h-16 w-16 rounded-xl object-cover shrink-0 bg-alabaster"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-pine-ink">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-pine-muted">{item.category}</p>
                          <p className="mt-1 text-[11px] font-medium text-bamboo-sage tabular-nums">
                            Saves ~{item.plasticSavedGrams}g plastic
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-pine-muted transition-transform group-hover:translate-x-1" />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-pine-muted hover:text-pine-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Start over
                  </button>
                </div>
              ) : null}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
