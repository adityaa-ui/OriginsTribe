'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import {
  SHOP_CATEGORY_OPTIONS,
  SHOP_IMPACT_OPTIONS,
  SHOP_MATERIAL_OPTIONS,
  SHOP_SIZE_OPTIONS,
  getDerivedSkuMeta,
} from '@/lib/catalogMeta';
import { useCart } from '@/context/CartContext';
import { TransitionLink } from '@/components/motion/PageTransitionProvider';
import { ProductCatalogCard } from '@/components/shop/ProductCatalogCard';
import { CurtainFooterBand } from '@/components/sections/CurtainFooterBand';
import { CorporateInquiryModal } from '@/components/layout/CorporateInquiryModal';

type SortOption =
  | 'best-selling'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'plastic-saved';

interface AccordionGroupProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function AccordionGroup({ title, defaultOpen = false, children }: AccordionGroupProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#0F221A]/10 py-3.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-left font-sans text-[13px] font-medium text-[#0F221A] transition-colors hover:text-[#B86B43]"
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#0F221A]/70 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-3">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const PRICE_PRESETS = [
  { label: 'Under ₹500', min: 0, max: 500 },
  { label: '₹500 – ₹1,000', min: 500, max: 1000 },
  { label: '₹1,000+', min: 1000, max: 2000 },
];

function ShopPageInner() {
  const searchParams = useSearchParams();
  const { totalItems } = useCart();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showOutOfStock, setShowOutOfStock] = useState<'show' | 'hide'>('show');
  const [sortBy, setSortBy] = useState<SortOption>('best-selling');

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedImpacts, setSelectedImpacts] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [minPrice, setMinPrice] = useState<number>(0);

  const [b2bOpen, setB2bOpen] = useState(false);

  // Sync URL query params (?category=... & ?pillar=...) on load/navigation
  useEffect(() => {
    const catParam = searchParams.get('category');
    const pillarParam = searchParams.get('pillar');

    if (catParam) {
      const valid = SHOP_CATEGORY_OPTIONS.find((c) => c.slug === catParam);
      if (valid) {
        setSelectedCategories([valid.slug]);
      }
    }
    if (pillarParam) {
      const valid = SHOP_IMPACT_OPTIONS.find((p) => p.slug === pillarParam);
      if (valid) {
        setSelectedImpacts([valid.slug]);
      }
    }
  }, [searchParams]);

  const enrichedProducts = useMemo(
    () =>
      PRODUCTS.map((product, index) => ({
        product,
        index,
        meta: getDerivedSkuMeta(product),
      })),
    []
  );

  const filteredProducts = useMemo(() => {
    const list = enrichedProducts.filter(({ product, meta }) => {
      if (showOutOfStock === 'hide' && !meta.inStock) return false;
      if (meta.price < minPrice || meta.price > maxPrice) return false;

      if (selectedCategories.length > 0) {
        const matchesCat = selectedCategories.some((slug) => {
          const opt = SHOP_CATEGORY_OPTIONS.find((c) => c.slug === slug);
          return opt?.category ? product.category === opt.category : false;
        });
        if (!matchesCat) return false;
      }

      if (selectedImpacts.length > 0) {
        const matchesImpact = selectedImpacts.some((imp) => meta.impactTags.includes(imp));
        if (!matchesImpact) return false;
      }

      if (selectedSizes.length > 0) {
        if (!selectedSizes.includes(meta.sizeLabel)) return false;
      }

      if (selectedMaterials.length > 0) {
        const matchesMat = selectedMaterials.some((mat) => meta.materialTags.includes(mat));
        if (!matchesMat) return false;
      }

      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.meta.price - b.meta.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.meta.price - a.meta.price);
        break;
      case 'newest':
        sorted.sort((a, b) => {
          if (a.meta.isNew !== b.meta.isNew) return a.meta.isNew ? -1 : 1;
          return b.index - a.index;
        });
        break;
      case 'plastic-saved':
        sorted.sort((a, b) => b.product.plasticSavedGrams - a.product.plasticSavedGrams);
        break;
      case 'best-selling':
      default:
        sorted.sort((a, b) => a.index - b.index);
        break;
    }

    return sorted;
  }, [
    enrichedProducts,
    showOutOfStock,
    minPrice,
    maxPrice,
    selectedCategories,
    selectedImpacts,
    selectedSizes,
    selectedMaterials,
    sortBy,
  ]);

  const toggleItem = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const hasActiveFilters =
    showOutOfStock === 'hide' ||
    minPrice > 0 ||
    maxPrice < 2000 ||
    selectedCategories.length > 0 ||
    selectedImpacts.length > 0 ||
    selectedSizes.length > 0 ||
    selectedMaterials.length > 0;

  const clearAllFilters = () => {
    setShowOutOfStock('show');
    setMinPrice(0);
    setMaxPrice(2000);
    setSelectedCategories([]);
    setSelectedImpacts([]);
    setSelectedSizes([]);
    setSelectedMaterials([]);
  };

  // Dynamic centered header title based on active selection
  const collectionTitle = useMemo(() => {
    if (selectedCategories.length === 1) {
      const opt = SHOP_CATEGORY_OPTIONS.find((c) => c.slug === selectedCategories[0]);
      if (opt) return opt.label;
    }
    if (selectedImpacts.length === 1 && selectedCategories.length === 0) {
      const imp = SHOP_IMPACT_OPTIONS.find((i) => i.slug === selectedImpacts[0]);
      if (imp) return imp.label;
    }
    return 'All Eco-Essentials';
  }, [selectedCategories, selectedImpacts]);

  const filterPanelContent = (
    <div className="space-y-1">
      {/* Out of stock Segmented Toggle */}
      <div className="flex items-center justify-between gap-2 border-b border-[#0F221A]/10 pb-4">
        <span className="font-sans text-[13px] font-medium text-[#0F221A]">
          Out of stock
        </span>
        <div
          role="group"
          aria-label="Out of stock visibility"
          className="inline-flex overflow-hidden rounded-[8px] border border-[#0F221A]/15 bg-[#FAF9F5] p-0.5 text-[11.5px] font-medium"
        >
          <button
            type="button"
            onClick={() => setShowOutOfStock('show')}
            className={`rounded-[6px] px-2.5 py-1 transition-colors ${
              showOutOfStock === 'show'
                ? 'border border-[#0F221A] bg-[#FAF9F5] text-[#0F221A] font-semibold'
                : 'border border-transparent text-[#0F221A]/60 hover:text-[#0F221A]'
            }`}
          >
            Show
          </button>
          <button
            type="button"
            onClick={() => setShowOutOfStock('hide')}
            className={`rounded-[6px] px-2.5 py-1 transition-colors ${
              showOutOfStock === 'hide'
                ? 'border border-[#0F221A] bg-[#FAF9F5] text-[#0F221A] font-semibold'
                : 'border border-transparent text-[#0F221A]/60 hover:text-[#0F221A]'
            }`}
          >
            Hide
          </button>
        </div>
      </div>

      {/* Price Filter */}
      <AccordionGroup title="Price" defaultOpen>
        <div className="space-y-3">
          <div className="flex items-center justify-between font-sans text-[12px] text-[#0F221A]/80 tabular-nums">
            <span>₹{minPrice.toLocaleString('en-IN')}</span>
            <span>₹{maxPrice.toLocaleString('en-IN')}</span>
          </div>
          <input
            type="range"
            min={0}
            max={2000}
            step={50}
            value={maxPrice}
            onChange={(e) => {
              const nextMax = Number(e.target.value);
              setMaxPrice(Math.max(nextMax, minPrice + 100));
            }}
            aria-label="Maximum price"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#0F221A]/15 accent-[#0F221A]"
          />
          <div className="flex flex-wrap gap-1.5">
            {PRICE_PRESETS.map((preset) => {
              const active = minPrice === preset.min && maxPrice === preset.max;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    if (active) {
                      setMinPrice(0);
                      setMaxPrice(2000);
                    } else {
                      setMinPrice(preset.min);
                      setMaxPrice(preset.max);
                    }
                  }}
                  className={`rounded-full border px-2.5 py-1 font-sans text-[11px] tabular-nums transition-colors ${
                    active
                      ? 'border-[#0F221A] bg-[#0F221A] text-[#FAF9F5]'
                      : 'border-[#0F221A]/15 bg-[#FAF9F5] text-[#0F221A]/80 hover:border-[#0F221A]/40'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </AccordionGroup>

      {/* Shop By Category */}
      <AccordionGroup title="Shop By Category" defaultOpen={selectedCategories.length > 0}>
        <div className="space-y-2">
          {SHOP_CATEGORY_OPTIONS.map((opt) => {
            const checked = selectedCategories.includes(opt.slug);
            return (
              <label
                key={opt.slug}
                className="flex cursor-pointer items-center gap-2.5 font-sans text-[12.5px] text-[#0F221A]/85 hover:text-[#0F221A]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(opt.slug, setSelectedCategories)}
                  className="h-3.5 w-3.5 rounded border-[#0F221A]/30 bg-[#FAF9F5] text-[#0F221A] focus:ring-[#0F221A]"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </AccordionGroup>

      {/* Shop By Impact */}
      <AccordionGroup title="Shop By Impact" defaultOpen={selectedImpacts.length > 0}>
        <div className="space-y-2">
          {SHOP_IMPACT_OPTIONS.map((opt) => {
            const checked = selectedImpacts.includes(opt.slug);
            return (
              <label
                key={opt.slug}
                className="flex cursor-pointer items-center gap-2.5 font-sans text-[12.5px] text-[#0F221A]/85 hover:text-[#0F221A]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(opt.slug, setSelectedImpacts)}
                  className="h-3.5 w-3.5 rounded border-[#0F221A]/30 bg-[#FAF9F5] text-[#0F221A] focus:ring-[#0F221A]"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </AccordionGroup>

      {/* Size / Capacity */}
      <AccordionGroup title="Size / Capacity">
        <div className="flex flex-wrap gap-1.5">
          {SHOP_SIZE_OPTIONS.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleItem(size, setSelectedSizes)}
                className={`rounded-full border px-2.5 py-1 font-sans text-[11px] tabular-nums transition-colors ${
                  active
                    ? 'border-[#0F221A] bg-[#0F221A] text-[#FAF9F5]'
                    : 'border-[#0F221A]/15 bg-[#FAF9F5] text-[#0F221A]/80 hover:border-[#0F221A]/40'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </AccordionGroup>

      {/* Material */}
      <AccordionGroup title="Material">
        <div className="space-y-2">
          {SHOP_MATERIAL_OPTIONS.map((mat) => {
            const checked = selectedMaterials.includes(mat);
            return (
              <label
                key={mat}
                className="flex cursor-pointer items-center gap-2.5 font-sans text-[12.5px] text-[#0F221A]/85 hover:text-[#0F221A]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(mat, setSelectedMaterials)}
                  className="h-3.5 w-3.5 rounded border-[#0F221A]/30 bg-[#FAF9F5] text-[#0F221A] focus:ring-[#0F221A]"
                />
                <span>{mat}</span>
              </label>
            );
          })}
        </div>
      </AccordionGroup>

      {hasActiveFilters ? (
        <div className="pt-4">
          <button
            type="button"
            onClick={clearAllFilters}
            className="font-sans text-[12px] font-semibold text-[#B86B43] underline underline-offset-4 transition-colors hover:text-[#0F221A]"
          >
            Clear all filters
          </button>
        </div>
      ) : null}
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#F2F0E8] text-[#0F221A]">
      {/* Sticky Minimal Frosted Header — preserves exact Origins Tribe logo */}
      <header className="sticky top-0 z-50 border-b border-[#0F221A]/10 bg-[#F2F0E8]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F221A] transition-colors hover:text-[#B86B43]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </TransitionLink>

          <TransitionLink
            href="/"
            aria-label="Origins Tribe home"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-white/95 px-3.5 py-1 ring-1 ring-[#0F221A]/10"
          >
            <img
              src="/images/brand/origins-tribe-logo.png"
              alt="Origins Tribe"
              className="h-7 w-auto object-contain select-none"
            />
          </TransitionLink>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setB2bOpen(true)}
              className="hidden sm:inline-block whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F221A]/75 transition-colors hover:text-[#B86B43]"
            >
              Bulk RFQ
            </button>
            <TransitionLink
              href="/checkout"
              className="whitespace-nowrap font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F221A] tabular-nums transition-colors hover:text-[#B86B43]"
            >
              Bag ({totalItems})
            </TransitionLink>
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full bg-[#F2F0E8] pb-20 md:pb-28">
        <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 md:px-10 md:pt-14">
          {/* Centered Collection Header */}
          <header className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
            <h1 className="font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#0F221A]">
              {collectionTitle}
            </h1>
            <p className="mt-2 font-sans text-[13.5px] text-[#0F221A]/60 tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </header>

          {/* Toolbar Row: Left Collapsible Filter Toggle | Right Sort Dropdown */}
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#0F221A]/10 pb-4 md:mb-8">
            <div className="flex items-center gap-3">
              {/* Desktop collapsible toggle */}
              <button
                type="button"
                onClick={() => setSidebarOpen((o) => !o)}
                aria-expanded={sidebarOpen}
                className="hidden lg:inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[#0F221A] transition-colors hover:text-[#B86B43]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filter</span>
                <ChevronLeft
                  className={`h-4 w-4 transition-transform duration-200 ${
                    sidebarOpen ? '' : 'rotate-180'
                  }`}
                />
              </button>

              {/* Mobile drawer toggle */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="inline-flex lg:hidden items-center gap-2 rounded-full border border-[#0F221A]/15 bg-[#FAF9F5] px-3.5 py-1.5 font-sans text-[12.5px] font-medium text-[#0F221A]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Filter</span>
                {hasActiveFilters ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B86B43]" />
                ) : null}
              </button>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="hidden sm:inline-block font-sans text-[11.5px] text-[#B86B43] underline underline-offset-4 hover:text-[#0F221A]"
                >
                  Clear all
                </button>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="cursor-pointer rounded-full border border-[#0F221A]/15 bg-[#FAF9F5] py-1.5 pl-3.5 pr-8 font-sans text-[12.5px] font-medium text-[#0F221A] focus:border-[#0F221A] focus:ring-0"
              >
                <option value="best-selling">Best selling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest</option>
                <option value="plastic-saved">Highest Plastic Saved</option>
              </select>
            </div>
          </div>

          {/* Main Filter Sidebar + Product Grid */}
          <div className="flex items-start gap-8">
            {/* Sticky Desktop Sidebar */}
            <AnimatePresence initial={false}>
              {sidebarOpen ? (
                <motion.aside
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="hidden lg:block shrink-0 overflow-hidden"
                >
                  <div className="sticky top-24 w-[240px] pr-2">
                    {filterPanelContent}
                  </div>
                </motion.aside>
              ) : null}
            </AnimatePresence>

            {/* Right Product Grid */}
            <div className="min-w-0 flex-1">
              {filteredProducts.length > 0 ? (
                <div
                  className={`grid grid-cols-2 gap-4 md:gap-5 ${
                    sidebarOpen
                      ? 'lg:grid-cols-3 xl:grid-cols-4'
                      : 'lg:grid-cols-4'
                  }`}
                >
                  {filteredProducts.map(({ product }) => (
                    <ProductCatalogCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="rounded-[14px] border border-[#0F221A]/10 bg-[#FAF9F5] px-6 py-20 text-center">
                  <p className="font-serif text-2xl text-[#0F221A]">
                    No products match those filters
                  </p>
                  <p className="mt-2 font-sans text-[13px] text-[#0F221A]/65">
                    Try adjusting the price range or clearing a category filter.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-6 rounded-full bg-[#0F221A] px-5 py-2.5 font-sans text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#FAF9F5] transition-colors hover:bg-[#B86B43]"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Slide-Over Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-[#0F221A]/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 flex w-[86vw] max-w-[320px] flex-col bg-[#F2F0E8] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#0F221A]/10 px-5 py-4">
                <span className="font-serif text-xl text-[#0F221A]">Filters</span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="rounded-full p-1.5 text-[#0F221A] hover:bg-[#0F221A]/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-4">
                {filterPanelContent}
              </div>
              <div className="border-t border-[#0F221A]/10 bg-[#FAF9F5] p-4">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full rounded-full bg-[#0F221A] py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-[#FAF9F5]"
                >
                  Show {filteredProducts.length} Products
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Original Origins Tribe Curtain Footer (static flow — zero overlap) */}
      <CurtainFooterBand variant="static" onOpenB2B={() => setB2bOpen(true)} />

      <CorporateInquiryModal open={b2bOpen} initialProduct="" onClose={() => setB2bOpen(false)} />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#F2F0E8] px-6 py-24 text-center font-serif text-xl text-[#0F221A]">
          Loading Origins Tribe catalog…
        </div>
      }
    >
      <ShopPageInner />
    </Suspense>
  );
}
