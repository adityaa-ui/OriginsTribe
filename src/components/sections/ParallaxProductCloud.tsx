'use client';

import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type CategoryName, type Product } from '@/data/products';

interface ParallaxProductCloudProps {
  selectedCategory: CategoryName | 'All';
  onSelectCategory: (cat: CategoryName | 'All') => void;
  onSelectProduct: (product: Product) => void;
  onOpenFinder: () => void;
}

const SCATTER_SLOTS = [
  // Foreground (sharp, larger, faster travel)
  { top: '6%', left: '4%', depth: 'fg', rotate: -4, size: 'w-32 h-32 md:w-44 md:h-44' },
  { top: '8%', right: '5%', depth: 'fg', rotate: 5, size: 'w-32 h-32 md:w-44 md:h-44' },
  { bottom: '12%', left: '5%', depth: 'fg', rotate: 3, size: 'w-32 h-32 md:w-44 md:h-44' },
  { bottom: '10%', right: '4%', depth: 'fg', rotate: -5, size: 'w-32 h-32 md:w-44 md:h-44' },
  // Mid-ground (medium scale, delicate rotation)
  { top: '34%', left: '2%', depth: 'mid', rotate: -6, size: 'w-24 h-24 md:w-32 md:h-32' },
  { top: '36%', right: '3%', depth: 'mid', rotate: 6, size: 'w-24 h-24 md:w-32 md:h-32' },
  { top: '60%', left: '12%', depth: 'mid', rotate: 4, size: 'w-24 h-24 md:w-32 md:h-32' },
  { top: '58%', right: '11%', depth: 'mid', rotate: -4, size: 'w-24 h-24 md:w-32 md:h-32' },
  // Background (smaller, softly defocused, slower travel)
  { top: '18%', left: '21%', depth: 'bg', rotate: -3, size: 'w-20 h-20 md:w-24 md:h-24' },
  { top: '16%', right: '20%', depth: 'bg', rotate: 4, size: 'w-20 h-20 md:w-24 md:h-24' },
  { bottom: '20%', left: '24%', depth: 'bg', rotate: 5, size: 'w-20 h-20 md:w-24 md:h-24' },
  { bottom: '22%', right: '23%', depth: 'bg', rotate: -3, size: 'w-20 h-20 md:w-24 md:h-24' },
];

export function ParallaxProductCloud({
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onOpenFinder,
}: ParallaxProductCloudProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const fgY = useTransform(scrollYProgress, [0, 1], [65, -90]);
  const midY = useTransform(scrollYProgress, [0, 1], [35, -50]);
  const bgY = useTransform(scrollYProgress, [0, 1], [15, -24]);

  const scatterProducts = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === selectedCategory);
    const pool = base.length >= 6 ? base : [...base, ...PRODUCTS.filter((p) => !base.includes(p))];
    return pool.slice(0, SCATTER_SLOTS.length);
  }, [selectedCategory]);

  return (
    <section
      id="catalog-field"
      ref={containerRef}
      data-nav-theme="light"
      className="relative min-h-[115vh] w-full overflow-hidden bg-stone-mist paper-grain text-pine-ink py-24 md:py-32 px-5 md:px-10"
    >
      {/* Floating Z-Depth Parallax Product Field */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
        {scatterProducts.map((product, idx) => {
          const slot = SCATTER_SLOTS[idx];
          const isHovered = hoveredId === product.id;
          const isDimmed =
            selectedCategory !== 'All' && product.category !== selectedCategory && !isHovered;

          const yMotion = slot.depth === 'fg' ? fgY : slot.depth === 'mid' ? midY : bgY;
          const depthBlur =
            slot.depth === 'bg' && !isHovered ? 'blur(3.5px) opacity-65 scale-90' : 'blur(0px)';

          return (
            <motion.button
              key={`${product.id}-${idx}`}
              type="button"
              onClick={() => onSelectProduct(product)}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                top: slot.top,
                left: slot.left,
                right: slot.right,
                bottom: slot.bottom,
                y: yMotion,
                rotate: isHovered ? 0 : slot.rotate,
              }}
              className={`pointer-events-auto group hidden sm:block absolute ${slot.size} rounded-2xl border border-canopy/10 bg-alabaster p-1.5 shadow-[0_14px_34px_rgba(15,34,26,0.12)] transition-all duration-500 ${
                isHovered ? 'z-30 scale-110 shadow-[0_24px_48px_rgba(15,34,26,0.2)]' : 'z-10'
              } ${isDimmed ? 'opacity-25' : ''}`}
            >
              <div
                className="relative h-full w-full overflow-hidden rounded-xl bg-stone-mist transition-all duration-500"
                style={{
                  filter: isHovered ? 'blur(0px)' : depthBlur.includes('blur(3.5px)') ? 'blur(3px)' : 'none',
                  opacity: isHovered ? 1 : slot.depth === 'bg' ? 0.72 : 1,
                }}
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              {isHovered ? (
                <div className="pointer-events-none absolute left-1/2 -bottom-12 -translate-x-1/2 whitespace-nowrap rounded-full bg-canopy px-3 py-1.5 text-[10px] font-medium text-alabaster shadow-lg">
                  {product.name} · <span className="text-sunlit-moss tabular-nums">~{product.plasticSavedGrams}g saved</span>
                </div>
              ) : null}
            </motion.button>
          );
        })}
      </div>

      {/* Pinned Centerpiece CTA */}
      <div className="relative z-20 mx-auto flex min-h-[70vh] max-w-[680px] flex-col items-center justify-center text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-aged-cedar">
          Origins Finder
        </p>
        <h2 className="mt-4 font-serif text-[clamp(2.8rem,6vw,4.8rem)] font-normal leading-[1.03] tracking-[-0.025em] text-pine-ink">
          What is your sustainable ritual?
        </h2>
        <p className="mt-4 max-w-[460px] text-sm md:text-base text-pine-muted leading-relaxed">
          From morning sips to zero-waste corporate kits, find the bamboo swap that fits your day.
        </p>

        {/* Paired CTA Button: Alabaster pill + Aged Cedar circular arrow */}
        <div className="mt-8 inline-flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenFinder}
            className="rounded-full border border-canopy/15 bg-alabaster px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-pine-ink shadow-[0_8px_24px_rgba(15,34,26,0.08)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            Start Finder
          </button>
          <button
            type="button"
            onClick={onOpenFinder}
            aria-label="Open Ritual Finder"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-aged-cedar text-alabaster shadow-[0_8px_22px_rgba(184,107,67,0.35)] transition-transform duration-300 hover:translate-x-0.5 hover:scale-105"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Pills (Mapped to Exact 6 Drive Folders) */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
              selectedCategory === 'All'
                ? 'border-canopy bg-canopy text-alabaster'
                : 'border-canopy/15 bg-alabaster/80 text-pine-ink hover:border-canopy/40'
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onSelectCategory(cat.name)}
              className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                selectedCategory === cat.name
                  ? 'border-canopy bg-canopy text-alabaster'
                  : 'border-canopy/15 bg-alabaster/80 text-pine-ink hover:border-canopy/40'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>

        {/* Compact Mobile / Quick Grid below Centerpiece */}
        <div className="mt-10 grid w-full grid-cols-2 sm:grid-cols-3 gap-3 text-left">
          {scatterProducts.slice(0, 6).map((item) => (
            <button
              key={`grid-${item.id}`}
              type="button"
              onClick={() => onSelectProduct(item)}
              className="group overflow-hidden rounded-2xl border border-canopy/10 bg-alabaster p-2 transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-square w-full overflow-hidden rounded-xl bg-stone-mist">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-2 truncate px-1 text-xs font-semibold text-pine-ink">{item.name}</p>
              <p className="px-1 pb-1 text-[10px] text-bamboo-sage flex items-center gap-1 tabular-nums">
                <Leaf className="h-2.5 w-2.5" />
                ~{item.plasticSavedGrams}g saved
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
