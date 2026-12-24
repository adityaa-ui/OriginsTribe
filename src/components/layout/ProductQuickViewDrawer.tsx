'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Leaf, Package, X } from 'lucide-react';
import type { Product } from '@/data/products';

interface ProductQuickViewDrawerProps {
  product: Product | null;
  onClose: () => void;
  onOpenB2B: (productName?: string) => void;
}

export function ProductQuickViewDrawer({
  product,
  onClose,
  onOpenB2B,
}: ProductQuickViewDrawerProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product ? (
        <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-obsidian/65 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[520px] flex-col overflow-y-auto bg-alabaster text-pine-ink shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-canopy/10 bg-alabaster/90 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.09em] text-pine-muted">
                  {product.category}
                </p>
                <p className="text-xs font-semibold text-bamboo-sage">{product.impactBadge}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product quick view"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-canopy/15 hover:bg-stone-mist transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 p-6 space-y-6">
              {/* Gallery */}
              <div className="space-y-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-stone-mist border border-canopy/10">
                  <img
                    src={product.images[activeImage] || product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-canopy/90 px-3 py-1.5 text-[11px] font-medium text-alabaster backdrop-blur-md">
                    <Leaf className="h-3.5 w-3.5 text-sunlit-moss" />
                    <span className="tabular-nums">
                      Est. {product.plasticSavedGrams}g plastic saved
                    </span>
                  </div>
                </div>

                {product.images.length > 1 ? (
                  <div className="flex gap-2.5 overflow-x-auto pb-1">
                    {product.images.map((img, i) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImage(i)}
                        className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border transition-all ${
                          i === activeImage
                            ? 'border-canopy ring-2 ring-canopy/20'
                            : 'border-canopy/10 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} view ${i + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-pine-ink">
                  {product.name}
                </h3>
                <p className="text-sm text-pine-muted leading-relaxed">{product.tagline}</p>
                <p className="text-xs text-pine-muted/90 leading-relaxed pt-1">
                  {product.description}
                </p>
              </div>

              {/* Pricing / SKU transparent note */}
              <div className="rounded-xl border border-canopy/10 bg-stone-mist/70 px-4 py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-pine-muted">
                    Price / SKU
                  </p>
                  <p className="text-sm font-semibold tabular-nums text-pine-ink">
                    {product.price !== null ? `₹${product.price}` : 'Pending Catalog Sheet'}
                  </p>
                </div>
                <span className="text-[11px] text-pine-muted text-right">{product.priceNote}</span>
              </div>

              {/* Material Specs */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-canopy/10 p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.08em] text-pine-muted">
                    Biodegradation
                  </p>
                  <p className="mt-1 font-semibold text-pine-ink tabular-nums">
                    {product.biodegradeWindow}
                  </p>
                </div>
                <div className="rounded-xl border border-canopy/10 p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.08em] text-pine-muted">Origin</p>
                  <p className="mt-1 font-semibold text-pine-ink">{product.originRegion}</p>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-pine-muted mb-2">
                  Materials
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.materials.map((mat) => (
                    <span
                      key={mat}
                      className="inline-flex items-center gap-1.5 rounded-full border border-bamboo-sage/30 bg-bamboo-sage/10 px-3 py-1 text-xs font-medium text-canopy"
                    >
                      <CheckCircle2 className="h-3 w-3 text-bamboo-sage" />
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Marketplace Links */}
              <div className="space-y-2.5 pt-2 border-t border-canopy/10">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-pine-muted">
                  Buy or Source Direct
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={product.marketplaceLinks.amazon}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-full border border-canopy/15 bg-stone-mist px-4 py-2.5 text-xs font-semibold hover:bg-canopy hover:text-alabaster transition-colors"
                  >
                    <span>Amazon</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={product.marketplaceLinks.blinkit}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-full border border-canopy/15 bg-stone-mist px-4 py-2.5 text-xs font-semibold hover:bg-canopy hover:text-alabaster transition-colors"
                  >
                    <span>Blinkit</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={product.marketplaceLinks.flipkartMinutes}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-full border border-canopy/15 bg-stone-mist px-4 py-2.5 text-xs font-semibold hover:bg-canopy hover:text-alabaster transition-colors"
                  >
                    <span>Flipkart Minutes</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const name = product.name;
                      onClose();
                      onOpenB2B(name);
                    }}
                    className="flex items-center justify-between rounded-full bg-aged-cedar px-4 py-2.5 text-xs font-semibold text-alabaster hover:opacity-90 transition-opacity"
                  >
                    <span>IndiaMART Bulk</span>
                    <Package className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
