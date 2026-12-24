'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, Leaf } from 'lucide-react';
import { PRODUCTS, type CategoryName, type Product } from '@/data/products';
import { HERO_IMPACT_PILLS, MARKETPLACE_LINKS } from '@/data/siteContent';

interface HeroBandProps {
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (category: CategoryName) => void;
  onOpenB2B: () => void;
}

export function HeroBand({
  onSelectProduct,
  onOpenB2B,
}: HeroBandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [boardExpanded, setBoardExpanded] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const featuredBottle = PRODUCTS.find((p) => p.id === 'ot-bcm-02') || PRODUCTS[0];

  // Collapse marketplace board by default on mobile (< 768px)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    if (mq.matches) {
      setBoardExpanded(false);
    }
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(reducedMq.matches);
  }, []);

  // Desktop mouse-depth micro parallax (±8px)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 120, damping: 24 });
  const mouseY = useSpring(rawMouseY, { stiffness: 120, damping: 24 });

  const wordmarkMouseX = useTransform(mouseX, [-1, 1], [-8, 8]);
  const wordmarkMouseY = useTransform(mouseY, [-1, 1], [-4, 4]);
  const stillLifeMouseX = useTransform(mouseX, [-1, 1], [10, -10]);
  const stillLifeMouseY = useTransform(mouseY, [-1, 1], [6, -6]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  // Scroll exit parallax into Band 2
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const wordmarkScrollY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const stillLifeScrollY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const boardScrollY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-nav-theme="hero"
      onPointerMove={handlePointerMove}
      className="relative h-auto md:h-[100svh] min-h-[100svh] w-full overflow-hidden text-pine-ink flex flex-col justify-between pt-[84px] md:pt-[86px] pb-4 md:pb-5"
      style={{
        background:
          'radial-gradient(64% 56% at 52% 48%, #F6F2E8 0%, #EAE4D4 50%, #DDD6C3 100%)',
      }}
    >
      {/* z-[1] Subtle Studio Floor & Grounded Spotlight */}
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        <div
          className="absolute inset-x-0 bottom-0 h-[34%]"
          style={{
            background:
              'linear-gradient(to top, rgba(210,202,182,0.68) 0%, rgba(234,228,212,0) 100%)',
          }}
        />
        <div
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 h-[480px] w-[560px] rounded-full blur-[90px] opacity-70"
          style={{
            background: 'radial-gradient(circle, #FFFDF8 0%, rgba(250,249,245,0) 70%)',
          }}
        />
      </div>

      {/* z-[5] Top-Right Hanging Drop-Down Marketplace Board (anchored cleanly below dark pill navbar) */}
      <motion.div
        style={{ y: prefersReduced ? 0 : boardScrollY }}
        className="fixed md:absolute top-[74px] md:top-[84px] right-4 md:right-7 z-[45] md:z-[5] flex flex-col items-center"
      >
        {boardExpanded ? (
          <div
            className="hidden md:flex w-[156px] items-start justify-between pointer-events-none -mb-[2px]"
            aria-hidden="true"
          >
            <div className="flex flex-col items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-aged-cedar/85 shadow-sm" />
              <span className="h-3.5 w-[1px] bg-bamboo-sage/45" />
            </div>
            <div className="flex flex-col items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-aged-cedar/85 shadow-sm" />
              <span className="h-3.5 w-[1px] bg-bamboo-sage/45" />
            </div>
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {boardExpanded ? (
            <motion.aside
              key="board-open"
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { y: -130, opacity: 0, rotate: -3 }
              }
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -22, opacity: 0, scale: 0.96 }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 16,
                mass: 0.9,
                delay: prefersReduced ? 0 : 0.48,
              }}
              style={{ transformOrigin: 'top center' }}
              className="w-[238px] rounded-2xl border border-canopy/12 bg-alabaster/95 p-3 text-pine-ink shadow-[0_18px_46px_rgba(15,34,26,0.14)] backdrop-blur-md"
              aria-label="Available online marketplaces"
            >
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-canopy/10">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-bamboo-sage dot-blink" />
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-pine-ink">
                    Available Online On
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setBoardExpanded(false)}
                  aria-label="Collapse marketplace board"
                  className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9.5px] font-medium text-pine-muted hover:bg-stone-mist hover:text-pine-ink transition-colors"
                >
                  <span>Hide</span>
                  <ChevronUp className="h-3 w-3" />
                </button>
              </div>

              <p className="mt-1 text-[9.5px] text-pine-muted">
                Fast doorstep delivery &amp; bulk supply
              </p>

              <div className="mt-2 space-y-1">
                {MARKETPLACE_LINKS.map((item) => {
                  const isB2B = item.id === 'indiamart';
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={
                        isB2B
                          ? (e) => {
                              e.preventDefault();
                              onOpenB2B();
                            }
                          : undefined
                      }
                      className="group flex items-center justify-between gap-2 rounded-xl border border-canopy/8 bg-stone-mist/55 px-2.5 py-1.5 transition-all duration-200 hover:border-bamboo-sage/45 hover:bg-bamboo-sage/10"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-bold tracking-tight"
                          style={{
                            backgroundColor: item.badgeBg,
                            color: item.badgeColor,
                          }}
                        >
                          {item.badgeText}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold leading-tight text-pine-ink truncate">
                            {item.name}
                          </p>
                          <p className="text-[9px] leading-tight text-pine-muted truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-pine-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-canopy" />
                    </a>
                  );
                })}
              </div>

              <p className="mt-2 pt-1.5 border-t border-canopy/8 text-center text-[9px] text-pine-muted">
                Direct at <span className="font-medium text-canopy">originstribe.com</span> · Chennai
              </p>
            </motion.aside>
          ) : (
            <motion.button
              key="board-collapsed"
              type="button"
              onClick={() => setBoardExpanded(true)}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="inline-flex items-center gap-2 rounded-full border border-canopy/15 bg-alabaster/95 px-3.5 py-1.5 text-[10px] font-semibold text-pine-ink shadow-[0_8px_24px_rgba(15,34,26,0.12)] backdrop-blur-md hover:border-bamboo-sage/50 transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-bamboo-sage dot-blink" />
              <span>Available on Amazon, Flipkart +2</span>
              <ChevronDown className="h-3.5 w-3.5 text-pine-muted" />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Main Studio Stage — cleanly sized so subtitle + pills sit comfortably inside 100svh */}
      <div className="relative flex-1 min-h-0 mx-auto w-full max-w-[1440px] px-5 md:px-10 flex flex-col justify-end">
        {/* z-[2] Giant ORIGINS TRIBE Wordmark lifted cleanly into open upper-middle band */}
        <motion.div
          style={{
            x: prefersReduced ? 0 : wordmarkMouseX,
            y: prefersReduced ? 0 : wordmarkScrollY,
          }}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none z-[2] absolute inset-x-0 top-[6%] sm:top-[7%] md:top-[5%] flex justify-center"
          aria-hidden="true"
        >
          <motion.p
            style={{ y: prefersReduced ? 0 : wordmarkMouseY }}
            className="font-sans text-[clamp(3.2rem,12.2vw,11.6rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em] text-[#2E4035]/90 text-center whitespace-nowrap"
          >
            Origins Tribe
          </motion.p>
        </motion.div>

        {/* Responsive Lower Grid: Clear Left Editorial Margin + Unified Center Still Life */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-end gap-4 md:gap-6 pt-24 sm:pt-28 md:pt-16">
          {/* z-[4] Left Editorial Column — safely below ORIGINS TRIBE letters */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-[4] lg:col-span-4 space-y-3.5 pb-4 lg:pb-8 order-2 lg:order-1"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-canopy/12 bg-alabaster/90 px-3 py-1 text-[10.5px] font-semibold text-canopy shadow-sm backdrop-blur-sm">
              <Leaf className="h-3 w-3 text-bamboo-sage" />
              100% Plastic-Free &amp; Circular
            </span>

            <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.45rem)] font-normal leading-[1.03] tracking-[-0.02em] text-canopy">
              Crafting a Sustainable Future. Living{' '}
              <span className="italic text-aged-cedar">Plastic-Free.</span>
            </h1>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <a
                href="#catalog-field"
                className="inline-flex items-center gap-2 rounded-full bg-aged-cedar px-5 py-2.5 text-[11.5px] font-semibold text-alabaster shadow-[0_10px_24px_rgba(184,107,67,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95"
              >
                <span>Shop Sustainable Goods</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#sustainability"
                className="inline-flex items-center gap-1.5 rounded-full border border-canopy/20 bg-alabaster/80 px-4 py-2.5 text-[11.5px] font-semibold text-canopy backdrop-blur-sm transition-colors hover:bg-alabaster"
              >
                <span>Impact Story</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* z-[3] Unified Truly-Transparent Studio Still Life (NO mix-blend-multiply, NO white boxes) */}
          <motion.div
            style={{
              x: prefersReduced ? 0 : stillLifeMouseX,
              y: prefersReduced ? 0 : stillLifeScrollY,
            }}
            className="relative z-[3] lg:col-span-5 flex items-end justify-center order-1 lg:order-2 lg:-ml-4"
          >
            <motion.button
              type="button"
              onClick={() => onSelectProduct(featuredBottle)}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 38, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex items-end justify-center w-full max-w-[460px] md:max-w-[540px] lg:max-w-[590px] cursor-pointer focus:outline-none"
              title="Explore featured bamboo essentials"
            >
              <motion.img
                style={{ y: prefersReduced ? 0 : stillLifeMouseY }}
                src="/images/hero/hero-still-life.png"
                alt="Origins Tribe bamboo lid glass bottle, woven jute sleeve, wooden hair brush, river stones, bamboo leaves and spoon on travertine stone"
                className="w-full h-auto max-h-[44svh] sm:max-h-[50svh] lg:max-h-[60svh] object-contain drop-shadow-[0_18px_32px_rgba(24,28,22,0.18)] transition-transform duration-500 group-hover:-translate-y-1"
              />
            </motion.button>
          </motion.div>

          {/* Right spacer column balancing layout under the hanging marketplace board */}
          <div className="hidden lg:block lg:col-span-3 order-3" aria-hidden="true" />
        </div>
      </div>

      {/* z-[4] Bottom Centered Copy & 4 Quiet Impact Pills — comfortably inside 100svh */}
      <div className="relative z-[4] mx-auto w-full max-w-[1360px] px-5 md:px-10 pt-2 space-y-2.5 shrink-0">
        <p className="mx-auto max-w-[560px] text-center text-[11.5px] md:text-[12.5px] text-pine-muted leading-snug">
          Everyday bamboo drinkware, brushes, cutlery, and desk essentials crafted to replace
          single-use plastic across India.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-canopy/10 pt-2.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 md:gap-2">
            {HERO_IMPACT_PILLS.map((pill) => (
              <div
                key={pill.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-canopy/10 bg-alabaster/90 px-3 py-1 text-[10.5px] shadow-sm backdrop-blur-sm"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    pill.tone === 'sage' ? 'bg-bamboo-sage' : 'bg-aged-cedar'
                  }`}
                />
                <span className="font-semibold text-pine-ink">{pill.label}</span>
                <span className="text-pine-muted tabular-nums hidden sm:inline">
                  · {pill.value}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#sustainability"
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-canopy/80 hover:text-canopy transition-colors mx-auto sm:mx-0"
          >
            <span>Scroll to explore</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-canopy/20 bg-alabaster/80">
              <ArrowDown className="h-3 w-3" />
            </span>
          </a>
        </div>
      </div>

      {/* Subtle transition bevel into Band 2's Deep Canopy Green */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(221,214,195,0) 0%, rgba(15,34,26,0.08) 100%)',
        }}
        aria-hidden="true"
      />
    </section>
  );
}
