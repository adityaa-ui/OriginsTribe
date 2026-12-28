'use client';

import type { CategoryName, Product } from '@/data/products';
import { getDisplayPrice } from '@/lib/impactEngine';
import { TransitionLink } from '@/components/motion/PageTransitionProvider';

const SHORT_CATEGORY: Record<CategoryName, string> = {
  'Bottles and Coffee Mugs': 'DRINKWARE',
  'Wooden Hair Brush': 'HAIR CARE',
  'Desk Accessories': 'WORKSPACE',
  'Notebook & Diaries': 'STATIONERY',
  Pens: 'WRITING',
  'Gift Sets': 'GIFT SETS',
  Others: 'ECO KITS',
};

interface SwissProductCardProps {
  product: Product;
  index: number;
  aspectClass?: string;
}

export function SwissProductCard({
  product,
  aspectClass = 'aspect-[4/5]',
}: SwissProductCardProps) {
  const primaryImage = product.images[0] || '/images/hero/hero-still-life.png';
  const hoverImage = product.images[1] && product.images[1] !== primaryImage ? product.images[1] : null;
  const price = getDisplayPrice(product);
  const categoryLabel = SHORT_CATEGORY[product.category] || 'ESSENTIAL';

  return (
    <article className="flex flex-col">
      <TransitionLink
        href={`/product/${product.slug}`}
        data-ot-cursor="view-more"
        className="group block focus:outline-none"
      >
        {/* Sharp 0px Corners, Zero Borders, Zero Drop Shadows — Always Visible Real Photos */}
        <div
          style={{ backgroundColor: 'var(--ot-placeholder)' }}
          className={`relative ${aspectClass} w-full overflow-hidden rounded-none`}
        >
          {/* Primary Studio Shot — always opacity-100, never trapped behind a clip-path */}
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-cover opacity-100 transition-transform duration-500 ease-out ${
              hoverImage ? 'group-hover:scale-[1.02]' : 'group-hover:scale-[1.045]'
            }`}
          />

          {/* Alternate Hover Shot Cross-Fade (strictly opacity-0 until hover) */}
          {hoverImage ? (
            <img
              src={hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-[1.035] group-hover:opacity-100"
            />
          ) : (
            <div className="pointer-events-none absolute inset-0 bg-[#B86B43]/10 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100" />
          )}
        </div>

        {/* Exact 2-Line Caption Below Image */}
        <div className="mt-2.5 space-y-1">
          <div
            style={{ color: 'var(--ot-caption)' }}
            className="ot-theme-transition flex items-baseline justify-between gap-3 text-[12.5px] font-semibold leading-snug tracking-[-0.01em]"
          >
            <span className="truncate">{product.name}</span>
            <span className="shrink-0 tabular-nums">₹{price.toLocaleString('en-IN')}</span>
          </div>

          <p
            style={{ color: 'var(--ot-muted)' }}
            className="ot-theme-transition flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.08em]"
          >
            <span
              className="inline-block h-[5px] w-[5px] shrink-0 rounded-full"
              style={{ backgroundColor: 'var(--ot-accent)' }}
            />
            <span className="truncate">
              {categoryLabel} · -{product.plasticSavedGrams}G PLASTIC
            </span>
          </p>
        </div>
      </TransitionLink>
    </article>
  );
}

interface SwissProductGridProps {
  products: Product[];
}

/**
 * Exact 4-Row Alternating Swiss Asymmetric Grid:
 * Row 1: 4 equal portrait cards
 * Row 2: Left 50% (2 smaller top-aligned cards) | Right 50% (1 massive hero card)
 * Row 3: Left 75% (3 equal portrait cards) | Right 25% deliberate whitespace
 * Row 4: Left 50% (1 massive hero card) | Right 50% (2 smaller top-aligned cards)
 */
export function SwissProductGrid({ products }: SwissProductGridProps) {
  if (products.length === 0) {
    return (
      <p
        style={{ color: 'var(--ot-muted)' }}
        className="py-16 text-center text-sm uppercase tracking-[0.12em]"
      >
        No matching products in this category yet.
      </p>
    );
  }

  const chunks: Product[][] = [];
  for (let i = 0; i < products.length; i += 13) {
    chunks.push(products.slice(i, i + 13));
  }

  return (
    <div className="space-y-12 md:space-y-20">
      {chunks.map((chunk, chunkIdx) => {
        const row1 = chunk.slice(0, 4);
        const row2 = chunk.slice(4, 7);
        const row3 = chunk.slice(7, 10);
        const row4 = chunk.slice(10, 13);

        return (
          <div key={chunkIdx} className="space-y-12 md:space-y-20">
            {/* Row 1: 4 Equal Portrait Cards */}
            {row1.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                {row1.map((p, idx) => (
                  <SwissProductCard key={p.id} product={p} index={idx} />
                ))}
              </div>
            ) : null}

            {/* Row 2: Asymmetric Right Hero */}
            {row2.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-start">
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 items-start">
                  {row2.slice(0, 2).map((p, idx) => (
                    <SwissProductCard key={p.id} product={p} index={idx} aspectClass="aspect-[4/5]" />
                  ))}
                </div>
                {row2[2] ? (
                  <div className="lg:col-span-6">
                    <SwissProductCard product={row2[2]} index={2} aspectClass="aspect-[4/5] lg:aspect-[5/6]" />
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Row 3: Left 75% = 3 Equal Portrait Cards | Right 25% = Deliberate Negative Space */}
            {row3.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-start">
                <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
                  {row3.map((p, idx) => (
                    <SwissProductCard key={p.id} product={p} index={idx} />
                  ))}
                </div>
                <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />
              </div>
            ) : null}

            {/* Row 4: Asymmetric Left Hero */}
            {row4.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-start">
                <div className="lg:col-span-6">
                  <SwissProductCard product={row4[0]} index={0} aspectClass="aspect-[4/5] lg:aspect-[5/6]" />
                </div>
                {row4.length > 1 ? (
                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 items-start">
                    {row4.slice(1, 3).map((p, idx) => (
                      <SwissProductCard key={p.id} product={p} index={idx + 1} aspectClass="aspect-[4/5]" />
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
