'use client';

import type { Product } from '@/data/products';
import { getDerivedSkuMeta } from '@/lib/catalogMeta';
import { TransitionLink } from '@/components/motion/PageTransitionProvider';

interface ProductCatalogCardProps {
  product: Product;
  className?: string;
}

export function ProductCatalogCard({ product, className = '' }: ProductCatalogCardProps) {
  const meta = getDerivedSkuMeta(product);
  const primaryImage = product.images[0] || '/images/hero/hero-still-life.png';

  return (
    <article className={`flex h-full flex-col ${className}`}>
      <TransitionLink
        href={`/product/${product.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#0F221A]/10 bg-[#FAF9F5] transition-all duration-300 hover:border-[#0F221A]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F221A]"
      >
        {/* Top Square Image Box — 100% visible, zero stuck overlays */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#F2F0E8]">
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover opacity-100 transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Top-right micro-badges: discount / stock */}
          <div className="pointer-events-none absolute right-2.5 top-2.5 flex flex-col items-end gap-1.5">
            {meta.discountPct ? (
              <span className="rounded-md bg-[#0F221A] px-2 py-0.5 font-sans text-[10px] font-semibold tracking-[0.02em] text-[#FAF9F5] tabular-nums shadow-sm">
                {meta.discountPct}% off
              </span>
            ) : null}

            <span
              className={`rounded-md px-2 py-0.5 font-sans text-[10px] font-semibold tracking-[0.01em] backdrop-blur-sm tabular-nums shadow-sm ${
                meta.inStock
                  ? 'bg-[#FAF9F5]/92 text-[#0F221A]'
                  : 'bg-[#B86B43]/92 text-[#FAF9F5]'
              }`}
            >
              {meta.stockLabel}
            </span>
          </div>

          {/* Subtle bottom-left ESG badge */}
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#FAF9F5]/90 px-2 py-0.5 font-sans text-[9.5px] font-semibold text-[#0F221A] backdrop-blur-sm tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B9470]" />
            -{product.plasticSavedGrams}g plastic
          </span>
        </div>

        {/* Clean Bottom Info Area */}
        <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5 md:p-4">
          <div className="space-y-1">
            <p className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#0F221A]/50">
              {product.sku ? `ORIGINS TRIBE · ${product.sku}` : 'ORIGINS TRIBE'}
            </p>
            <h3 className="line-clamp-2 font-serif text-[1.1rem] leading-[1.22] text-[#0F221A] transition-colors group-hover:text-[#B86B43] md:text-[1.18rem]">
              {product.name}
            </h3>
          </div>

          <div className="flex flex-wrap items-baseline gap-2 pt-0.5 font-sans tabular-nums">
            <span className="text-[13.5px] font-semibold text-[#0F221A]">
              ₹{meta.price.toLocaleString('en-IN')}
              {product.priceIsPlaceholder ? '*' : ''}
            </span>
            {meta.compareAtPrice ? (
              <span className="text-[11.5px] text-[#0F221A]/45 line-through">
                ₹{meta.compareAtPrice.toLocaleString('en-IN')}
              </span>
            ) : null}
          </div>
        </div>
      </TransitionLink>
    </article>
  );
}
