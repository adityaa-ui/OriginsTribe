'use client';

import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { TransitionLink } from '@/components/motion/PageTransitionProvider';

interface TopProductShowcaseProps {
  onOpenB2B?: (productName?: string) => void;
}

interface VisualTile {
  title: string;
  href: string;
  image: string;
  alt: string;
}

const CATEGORY_TILES: VisualTile[] = [
  {
    title: 'Bottles & Coffee Mugs',
    href: '/shop?category=bottles-coffee-mugs',
    image: '/images/products/bottles-coffee-mugs/insulated-flask-01.jpeg',
    alt: 'Insulated bamboo lid flask and reusable coffee mugs',
  },
  {
    title: 'Wooden Hair Brush',
    href: '/shop?category=wooden-hair-brush',
    image: '/images/products/wooden-hair-brush/stripe-01.png',
    alt: 'Natural striped bamboo wooden hair brush',
  },
  {
    title: 'Notebook & Diaries',
    href: '/shop?category=notebook-diaries',
    image: '/images/products/notebook-diaries/notebook-01.jpeg',
    alt: 'Recycled kraft and bamboo notebooks and diaries',
  },
  {
    title: 'Desk Accessories',
    href: '/shop?category=desk-accessories',
    image: '/images/products/desk-accessories/desk-01.png',
    alt: 'Seasoned bamboo desk accessories and organizers',
  },
  {
    title: 'Pens & Writing',
    href: '/shop?category=pens',
    image: '/images/products/pens/pen-01.png',
    alt: 'Refillable natural bamboo writing pens',
  },
  {
    title: '3-In-1 Bamboo Gift Sets',
    href: '/shop?category=gift-sets',
    image: '/images/products/gift-sets/gs14-d.jpg',
    alt: 'GS14-D 3-In-1 Bamboo Gift Set in matte black box',
  },
  {
    title: 'Corporate Gifting',
    href: '/shop?category=gift-sets',
    image: '/images/products/gift-sets/gs14-p.jpg',
    alt: 'GS14-P premium bamboo corporate gifting box',
  },
  {
    title: 'All Eco-Essentials',
    href: '/shop',
    image: '/images/hero/hero-still-life.png',
    alt: 'Curated Origins Tribe sustainable living flat-lay collection',
  },
];

const SUSTAINABILITY_TILES: VisualTile[] = [
  {
    title: 'Material and Source',
    href: '/shop?pillar=material-and-source',
    image: '/images/products/bottles-coffee-mugs/jute-glass-bottle-01.png',
    alt: 'Natural borosilicate glass, woven jute and bamboo lid bottle',
  },
  {
    title: 'Craft & Process',
    href: '/shop?pillar=craft-and-process',
    image: '/images/products/desk-accessories/desk-04.jpg',
    alt: 'Hand-finished bamboo desk organizer craftsmanship',
  },
  {
    title: 'Circularity',
    href: '/shop?pillar=circularity',
    image: '/images/products/wooden-hair-brush/oval-01.jpeg',
    alt: 'Biodegradable oval bamboo paddle hair brush',
  },
  {
    title: 'Health and Safety',
    href: '/shop?pillar=health-and-safety',
    image: '/images/products/bottles-coffee-mugs/double-wall-tea-01.jpeg',
    alt: 'BPA-free double-wall glass tea bottle with stainless infuser',
  },
  {
    title: 'Labour & Ethics',
    href: '/shop?pillar=labour-and-ethics',
    image: '/images/products/notebook-diaries/notebook-04.png',
    alt: 'Ethically bound recycled paper diaries and notebooks',
  },
  {
    title: 'Packaging',
    href: '/shop?pillar=packaging',
    image: '/images/products/others/other-04.jpg',
    alt: 'Plastic-free natural fiber packaging and curated kits',
  },
  {
    title: 'Energy and Resource Use',
    href: '/shop?pillar=energy-and-resource-use',
    image: '/images/products/bottles-coffee-mugs/double-wall-glass-01.jpeg',
    alt: 'Reusable energy-saving double-wall glass vessel',
  },
];

const GIFT_SET_SHORT_SUBTITLES: Record<string, string> = {
  'GS14-A': '450 mL Bamboo Bottle · Pen · Keychain',
  'GS14-B': '500 mL Bamboo Bottle · Pen · Keychain',
  'GS14-C': '450 mL Loop-Lid Bottle · Pen · Keychain',
  'GS14-D': 'Jute Glass Bottle · Pen · Keychain',
  'GS14-P': 'Premium 500 mL Bottle · Pen · Keychain',
};

export function TopProductShowcase({ onOpenB2B }: TopProductShowcaseProps) {
  const giftSets = PRODUCTS.filter((p) => p.category === 'Gift Sets');

  return (
    <section
      id="top-products"
      className="relative z-10 w-full scroll-mt-24 bg-[#F2F0E8] text-[#0F221A]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 md:px-10 md:py-24 space-y-20 md:space-y-28">
        {/* ── PART 1: Shop By Category (4-Col × 2-Row Grid) ── */}
        <div>
          <header className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
            <h2 className="font-serif text-[clamp(2.15rem,4.4vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#0F221A]">
              Shop By Category
            </h2>
            <p className="mt-2.5 font-sans text-[14px] md:text-[15px] leading-relaxed text-[#0F221A]/70">
              Everyday, chosen with care
            </p>
          </header>

          <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
            {CATEGORY_TILES.map((tile) => (
              <TransitionLink
                key={tile.title}
                href={tile.href}
                className="group relative block aspect-square w-full overflow-hidden rounded-[14px] bg-[#FAF9F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F221A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F0E8]"
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="eager"
                  className="h-full w-full object-cover opacity-100 transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F221A]/75 via-[#0F221A]/20 to-transparent transition-all duration-500 ease-out group-hover:from-[#0F221A]/85 group-hover:via-[#0F221A]/30"
                />
                <div className="absolute inset-x-0 bottom-0 px-3 pb-4 pt-10 text-center md:px-4 md:pb-5">
                  <span className="font-serif text-[clamp(1.12rem,1.75vw,1.5rem)] leading-[1.15] tracking-[-0.01em] text-white drop-shadow-[0_1px_6px_rgba(15,34,26,0.45)]">
                    {tile.title}
                  </span>
                </div>
              </TransitionLink>
            ))}
          </div>
        </div>

        {/* ── PART 2: Explore by Sustainability (7 Photo Cards + Outlined SHOP ALL Tile) ── */}
        <div>
          <header className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
            <h2 className="font-serif text-[clamp(2.15rem,4.4vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#0F221A]">
              Explore by Sustainability
            </h2>
            <p className="mt-2.5 font-sans text-[14px] md:text-[15px] leading-relaxed text-[#0F221A]/70">
              Products organised by material, making, and lifecycle considerations
            </p>
          </header>

          <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
            {SUSTAINABILITY_TILES.map((tile) => (
              <TransitionLink
                key={tile.title}
                href={tile.href}
                className="group relative block aspect-square w-full overflow-hidden rounded-[14px] bg-[#FAF9F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F221A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F0E8]"
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="eager"
                  className="h-full w-full object-cover opacity-100 transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F221A]/75 via-[#0F221A]/20 to-transparent transition-all duration-500 ease-out group-hover:from-[#0F221A]/85 group-hover:via-[#0F221A]/30"
                />
                <div className="absolute inset-x-0 bottom-0 px-3 pb-4 pt-10 text-center md:px-4 md:pb-5">
                  <span className="font-serif text-[clamp(1.12rem,1.75vw,1.5rem)] leading-[1.15] tracking-[-0.01em] text-white drop-shadow-[0_1px_6px_rgba(15,34,26,0.45)]">
                    {tile.title}
                  </span>
                </div>
              </TransitionLink>
            ))}

            {/* 8th Card: Crisp Outlined SHOP ALL Tile */}
            <TransitionLink
              href="/shop"
              className="group flex aspect-square w-full flex-col items-center justify-center rounded-[14px] border-2 border-[#0F221A] bg-[#FAF9F5] px-4 text-center text-[#0F221A] transition-colors duration-300 ease-out hover:bg-[#0F221A] hover:text-[#FAF9F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F221A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F0E8]"
            >
              <span className="font-sans text-[13px] font-bold uppercase tracking-[0.14em] md:text-[14px]">
                SHOP ALL
              </span>
              <span className="mt-2 inline-flex items-center gap-1 font-sans text-[10.5px] font-medium uppercase tracking-[0.1em] opacity-65 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-90">
                <span>View Full Catalog</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </TransitionLink>
          </div>
        </div>

        {/* ── PART 3: Featured Strip — 3-In-1 Bamboo Gift Sets (GS14 Series) ── */}
        {giftSets.length > 0 ? (
          <div className="border-t border-[#0F221A]/12 pt-14 md:pt-16">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end md:mb-10">
              <div>
                <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#B86B43]">
                  New · Corporate Gifting Series
                </p>
                <h2 className="mt-1.5 font-serif text-[clamp(1.9rem,3.6vw,2.75rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#0F221A]">
                  3-In-1 Bamboo Gift Sets
                </h2>
                <p className="mt-1.5 font-sans text-[13.5px] text-[#0F221A]/70">
                  Five curated matte-black gift boxes ready for custom laser logo engraving &amp; bulk dispatch.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {onOpenB2B ? (
                  <button
                    type="button"
                    onClick={() => onOpenB2B('3-In-1 Bamboo Gift Sets (GS14 Series)')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F221A] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FAF9F5] transition-colors duration-200 hover:bg-[#B86B43]"
                  >
                    <span>Bulk RFQ</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : null}

                <TransitionLink
                  href="/shop?category=gift-sets"
                  className="inline-flex items-center gap-1 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F221A] underline underline-offset-4 transition-colors hover:text-[#B86B43]"
                >
                  <span>View All Sets</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </TransitionLink>
              </div>
            </div>

            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0">
              {giftSets.map((set) => {
                const sku = set.sku || set.id.toUpperCase();
                const shortSubtitle =
                  GIFT_SET_SHORT_SUBTITLES[sku] || set.tagline;

                return (
                  <article
                    key={set.id}
                    className="w-[74vw] max-w-[260px] shrink-0 snap-start sm:w-[44vw] lg:w-auto lg:max-w-none"
                  >
                    <TransitionLink
                      href={`/product/${set.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#0F221A]/10 bg-[#FAF9F5] transition-colors duration-300 hover:border-[#0F221A]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F221A]"
                    >
                      <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#FAF9F5]">
                        <img
                          src={set.images[0]}
                          alt={set.name}
                          loading="eager"
                          className="h-full w-full object-cover opacity-100 transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0F221A]/90 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.1em] text-[#FAF9F5] tabular-nums">
                          {sku}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
                        <div>
                          <h3 className="font-serif text-[1.12rem] leading-snug text-[#0F221A] group-hover:text-[#B86B43] transition-colors">
                            3-In-1 Bamboo Set
                          </h3>
                          <p className="mt-1 font-sans text-[11.5px] leading-relaxed text-[#0F221A]/70">
                            {shortSubtitle}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#0F221A]/8 pt-2.5 font-sans text-[10.5px] tabular-nums">
                          <span className="font-semibold text-[#0F221A]">
                            {set.price !== null
                              ? `₹${set.price.toLocaleString('en-IN')}*`
                              : 'Request Quote'}
                          </span>
                          <span className="uppercase tracking-[0.08em] text-[#6B9470] font-semibold">
                            MOQ {set.moq ?? 25}
                          </span>
                        </div>
                      </div>
                    </TransitionLink>
                  </article>
                );
              })}
            </div>

            <p className="mt-3 font-sans text-[10.5px] text-[#0F221A]/55">
              *Placeholder unit estimates shown for the GS14 series — click any set for live bulk tier pricing, ESG estimates, and included items.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
