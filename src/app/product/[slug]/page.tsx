'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Leaf,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
  XCircle,
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { simulateProductImpact } from '@/lib/impactEngine';
import { getDerivedSkuMeta } from '@/lib/catalogMeta';
import { useCart } from '@/context/CartContext';
import { TransitionLink } from '@/components/motion/PageTransitionProvider';
import { ProductCatalogCard } from '@/components/shop/ProductCatalogCard';
import { CurtainFooterBand } from '@/components/sections/CurtainFooterBand';
import { CorporateInquiryModal } from '@/components/layout/CorporateInquiryModal';

interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

const POLICIES = [
  {
    id: 'preparation',
    label: 'Preparation',
    icon: Clock,
    title: 'Order Preparation',
    body: 'Standard in-stock SKUs are packed in plastic-free kraft boxes and dispatched within 24–48 business hours. Bulk laser-engraved orders ship in 10–14 days.',
  },
  {
    id: 'cancellation',
    label: 'Cancellation',
    icon: XCircle,
    title: 'Cancellation Window',
    body: 'Orders may be cancelled free of charge any time before the shipping label is generated. Custom branded bulk orders cannot be cancelled once engraving begins.',
  },
  {
    id: 'returns',
    label: 'Return/Exchange',
    icon: RotateCcw,
    title: 'Easy Return & Exchange',
    body: 'Damaged or defective items are eligible for a hassle-free replacement within 7 days of delivery. Please share a quick unboxing photo with our Chennai support desk.',
  },
] as const;

export default function ProductDetailSlugPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  const currentIndex = useMemo(() => {
    const idx = PRODUCTS.findIndex((p) => p.slug === slug);
    return idx >= 0 ? idx : 0;
  }, [slug]);

  const product = PRODUCTS[currentIndex];
  const prevProduct = PRODUCTS[(currentIndex - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(currentIndex + 1) % PRODUCTS.length];
  const derivedMeta = useMemo(() => getDerivedSkuMeta(product), [product]);

  const frames = useMemo(() => {
    const imgs = product.images.filter(Boolean);
    return imgs.length > 0 ? imgs : ['/images/hero/hero-still-life.png'];
  }, [product]);

  const { totalItems, addItem } = useCart();

  // Gallery & 2x circular lens zoom state
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lensActive, setLensActive] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0, bgX: 50, bgY: 50 });
  const mainImageBoxRef = useRef<HTMLDivElement | null>(null);

  // Purchase controls state
  const [qty, setQty] = useState(1);
  const [addedToast, setAddedToast] = useState(false);
  const [showBulkSimulator, setShowBulkSimulator] = useState(false);
  const [bulkQty, setBulkQty] = useState(250);
  const [b2bOpen, setB2bOpen] = useState(false);

  // Pincode checker state
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<{
    status: 'idle' | 'error' | 'ok';
    message: string;
  }>({ status: 'idle', message: '' });

  // Policy tooltip & accordion state
  const [activePolicy, setActivePolicy] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>('description');

  // Sticky bottom quick-add visibility
  const mainCtaRef = useRef<HTMLDivElement | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Customer reviews state (local)
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewToast, setReviewToast] = useState(false);

  // Carousel scroll ref
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Reset per-product transient states on slug change
  useEffect(() => {
    setActiveImageIdx(0);
    setQty(1);
    setLensActive(false);
    setAddedToast(false);
  }, [slug]);

  // Observe main CTA button for sticky bottom bar
  useEffect(() => {
    const el = mainCtaRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [slug]);

  const singleSim = useMemo(() => simulateProductImpact(product, qty), [product, qty]);
  const bulkSim = useMemo(() => simulateProductImpact(product, bulkQty), [product, bulkQty]);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category)
        .concat(PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category))
        .slice(0, 8),
    [product]
  );

  const handleAddToCart = (customQty?: number) => {
    const count = customQty ?? qty;
    const sim = customQty ? simulateProductImpact(product, customQty) : singleSim;
    addItem(
      {
        id: product.id,
        name: product.name,
        variant: `${sim.tierLabel} · ${sim.skuCode}`,
        price: sim.unitPrice,
        weightG: sim.unitWeightG,
        plasticG: product.plasticSavedGrams,
        co2Kg: Number((sim.baselineCo2eKgPerUnit - sim.productCo2eKgPerUnit).toFixed(2)),
        waterKl: 0.08,
        landSqm: 0.04,
        image: frames[0],
      },
      count
    );
    setAddedToast(true);
    window.setTimeout(() => setAddedToast(false), 2200);
  };

  const handleBuyNow = () => {
    handleAddToCart(qty);
    router.push('/checkout');
  };

  const handleLensMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = mainImageBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const bgX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const bgY = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setLensPos({ x, y, bgX, bgY });
  };

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = pincode.trim();
    if (!/^\d{6}$/.test(trimmed)) {
      setPincodeResult({
        status: 'error',
        message: 'Please enter a valid 6-digit Indian pincode.',
      });
      return;
    }
    const isChennai = trimmed.startsWith('600');
    const isSouthMetro =
      trimmed.startsWith('560') || trimmed.startsWith('500') || trimmed.startsWith('682');

    if (isChennai) {
      setPincodeResult({
        status: 'ok',
        message:
          'Chennai local: 2–3 business days · Bulk/custom engraving: 12–14 days.',
      });
    } else if (isSouthMetro) {
      setPincodeResult({
        status: 'ok',
        message:
          'Estimated delivery: 3–5 business days · Bulk/custom engraving: 12–14 days.',
      });
    } else {
      setPincodeResult({
        status: 'ok',
        message:
          'Rest of India: 5–7 business days · Bulk/custom engraving: 12–14 days.',
      });
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    const next: CustomerReview = {
      id: `rev-${Date.now()}`,
      name: reviewName.trim(),
      rating: reviewRating,
      title: reviewTitle.trim() || 'Thoughtful eco-essential',
      comment: reviewComment.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setReviews((prev) => [next, ...prev]);
    setReviewName('');
    setReviewRating(5);
    setReviewTitle('');
    setReviewComment('');
    setReviewFormOpen(false);
    setReviewToast(true);
    window.setTimeout(() => setReviewToast(false), 3000);
  };

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  }, [reviews]);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: 'smooth' });
  };

  const currentImage = frames[activeImageIdx] || frames[0];
  const lensSize = 160;

  return (
    <div className="min-h-screen w-full bg-[#F2F0E8] text-[#0F221A]">
      {/* Sticky Minimal Frosted Header — preserves exact Origins Tribe logo */}
      <header className="sticky top-0 z-50 border-b border-[#0F221A]/10 bg-[#F2F0E8]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
          <TransitionLink
            href="/shop"
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F221A] transition-colors hover:text-[#B86B43]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Shop</span>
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
        <div className="mx-auto w-full max-w-[1360px] px-5 pt-6 md:px-10 md:pt-8">
          {/* ── A. Top Breadcrumb & Prev / Next Product Navigation ── */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#0F221A]/10 pb-4 font-sans text-[11.5px] text-[#0F221A]/65 md:mb-8"
          >
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <TransitionLink href="/" className="hover:text-[#0F221A] transition-colors">
                Home
              </TransitionLink>
              <span aria-hidden="true">›</span>
              <TransitionLink href="/shop" className="hover:text-[#0F221A] transition-colors">
                Shop
              </TransitionLink>
              <span aria-hidden="true">›</span>
              <TransitionLink
                href={`/shop?category=${product.categorySlug}`}
                className="hover:text-[#0F221A] transition-colors"
              >
                {product.category}
              </TransitionLink>
              <span aria-hidden="true">›</span>
              <span className="truncate font-medium text-[#0F221A]">{product.name}</span>
            </div>

            <div className="flex shrink-0 items-center gap-4 text-[11.5px] font-medium">
              <TransitionLink
                href={`/product/${prevProduct.slug}`}
                className="inline-flex items-center gap-1 text-[#0F221A]/75 transition-colors hover:text-[#0F221A]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </TransitionLink>
              <span className="h-3 w-[1px] bg-[#0F221A]/20" aria-hidden="true" />
              <TransitionLink
                href={`/product/${nextProduct.slug}`}
                className="inline-flex items-center gap-1 text-[#0F221A]/75 transition-colors hover:text-[#0F221A]"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </TransitionLink>
            </div>
          </nav>

          {/* ── B & C. Main 2-Column Product Layout ── */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* LEFT COLUMN: Vertical Thumbnail Rail + 2x Lens-Zoom Gallery */}
            <div className="lg:col-span-7 flex flex-col-reverse gap-3 sm:flex-row sm:gap-4 lg:sticky lg:top-24">
              {/* Thumbnail Rail (vertical on sm+, horizontal on mobile) */}
              {frames.length > 1 ? (
                <div className="flex gap-2.5 overflow-x-auto pb-1 sm:w-[76px] sm:shrink-0 sm:flex-col sm:overflow-visible sm:pb-0">
                  {frames.map((img, idx) => {
                    const active = idx === activeImageIdx;
                    return (
                      <button
                        key={`${img}-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-label={`View image ${idx + 1}`}
                        className={`relative aspect-square w-16 shrink-0 overflow-hidden rounded-[10px] border bg-[#FAF9F5] transition-all sm:w-full ${
                          active
                            ? 'border-[#0F221A] ring-1 ring-[#0F221A]'
                            : 'border-[#0F221A]/12 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          className="h-full w-full object-cover opacity-100"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {/* Main Square Studio Image with Circular Magnifying Glass Lens Zoom */}
              <div
                ref={mainImageBoxRef}
                onMouseEnter={() => setLensActive(true)}
                onMouseLeave={() => setLensActive(false)}
                onMouseMove={handleLensMove}
                className="relative aspect-square w-full flex-1 overflow-hidden rounded-[16px] border border-[#0F221A]/10 bg-[#FAF9F5] cursor-crosshair"
              >
                <img
                  src={currentImage}
                  alt={product.name}
                  className="h-full w-full object-cover opacity-100 select-none"
                />

                {/* Top-left subtle sustainability stamp pill */}
                <span className="pointer-events-none absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#0F221A]/10 bg-[#FAF9F5]/92 px-3 py-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0F221A] backdrop-blur-sm">
                  <Leaf className="h-3 w-3 text-[#6B9470]" />
                  {product.impactBadge}
                </span>

                {/* Desktop 2x circular magnifying glass lens */}
                {lensActive ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden lg:block absolute z-20 rounded-full border-2 border-[#FAF9F5] shadow-[0_10px_30px_rgba(15,34,26,0.28)] ring-1 ring-[#0F221A]/20"
                    style={{
                      width: `${lensSize}px`,
                      height: `${lensSize}px`,
                      left: `${lensPos.x - lensSize / 2}px`,
                      top: `${lensPos.y - lensSize / 2}px`,
                      backgroundImage: `url("${currentImage}")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '200% 200%',
                      backgroundPosition: `${lensPos.bgX}% ${lensPos.bgY}%`,
                    }}
                  />
                ) : null}

                {/* Prev / Next arrows inside image edges */}
                {frames.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIdx((i) => (i - 1 + frames.length) % frames.length);
                      }}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF9F5]/90 text-[#0F221A] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0F221A] hover:text-[#FAF9F5]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIdx((i) => (i + 1) % frames.length);
                      }}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF9F5]/90 text-[#0F221A] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0F221A] hover:text-[#FAF9F5]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                ) : null}
              </div>
            </div>

            {/* RIGHT COLUMN: Purchase Controls, Policy Tooltips & Accordions */}
            <div className="lg:col-span-5 space-y-6">
              {/* Product Header */}
              <div className="space-y-2 border-b border-[#0F221A]/10 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <TransitionLink
                    href={`/shop?category=${product.categorySlug}`}
                    className="font-sans text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#6B9470] hover:text-[#0F221A] transition-colors"
                  >
                    Origins Tribe
                  </TransitionLink>
                  <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0F221A]/55 tabular-nums">
                    {singleSim.skuCode}
                  </span>
                </div>

                <h1 className="font-serif text-[clamp(1.95rem,3.2vw,2.65rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#0F221A]">
                  {product.name}
                </h1>

                <div className="flex flex-wrap items-baseline gap-2.5 pt-1 font-sans tabular-nums">
                  <span className="text-[22px] font-semibold text-[#0F221A]">
                    ₹{derivedMeta.price.toLocaleString('en-IN')}
                    {product.priceIsPlaceholder ? '*' : ''}
                  </span>
                  {derivedMeta.compareAtPrice ? (
                    <span className="text-[14px] text-[#0F221A]/45 line-through">
                      ₹{derivedMeta.compareAtPrice.toLocaleString('en-IN')}
                    </span>
                  ) : null}
                  {derivedMeta.discountPct ? (
                    <span className="rounded-full bg-[#6B9470]/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#0F221A]">
                      Save {derivedMeta.discountPct}%
                    </span>
                  ) : null}
                </div>

                <p className="font-sans text-[11.5px] text-[#0F221A]/60">
                  Inclusive of all taxes
                  {product.priceIsPlaceholder
                    ? ' · *Placeholder estimate, confirm final B2B quote'
                    : ''}
                </p>
              </div>

              {/* Check Estimated Delivery (Pincode Checker) */}
              <div className="space-y-2.5 rounded-[12px] border border-[#0F221A]/10 bg-[#FAF9F5] p-4">
                <div className="flex items-center gap-2 font-sans text-[12.5px] font-semibold text-[#0F221A]">
                  <Truck className="h-4 w-4 text-[#6B9470]" />
                  <span>Check Estimated Delivery</span>
                </div>
                <form onSubmit={handlePincodeCheck} className="flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter pincode"
                    aria-label="Enter 6-digit delivery pincode"
                    className="min-w-0 flex-1 rounded-[8px] border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-3 py-2 font-sans text-[13px] text-[#0F221A] tabular-nums placeholder:text-[#0F221A]/45 focus:border-[#0F221A] focus:ring-0"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-[8px] bg-[#0F221A] px-4 py-2 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#B86B43]"
                  >
                    Check
                  </button>
                </form>
                {pincodeResult.status !== 'idle' ? (
                  <p
                    className={`font-sans text-[11.5px] leading-relaxed ${
                      pincodeResult.status === 'error' ? 'text-[#B86B43]' : 'text-[#0F221A]/80'
                    }`}
                  >
                    {pincodeResult.message}
                  </p>
                ) : null}
              </div>

              {/* Quantity Stepper + Live Compact ESG Callout */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-[12.5px] font-semibold text-[#0F221A]">
                    Quantity
                  </span>
                  <div className="inline-flex items-center overflow-hidden rounded-[8px] border border-[#0F221A]/20 bg-[#FAF9F5]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-10 w-10 items-center justify-center text-[#0F221A] transition-colors hover:bg-[#0F221A]/8"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[44px] text-center font-sans text-[13.5px] font-semibold text-[#0F221A] tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(500, q + 1))}
                      aria-label="Increase quantity"
                      className="flex h-10 w-10 items-center justify-center text-[#0F221A] transition-colors hover:bg-[#0F221A]/8"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Compact ESG Impact Callout */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#6B9470]/30 bg-[#6B9470]/10 px-3.5 py-2.5 font-sans text-[11.5px] text-[#0F221A]">
                  <span className="tabular-nums">
                    Displaces{' '}
                    <strong>{(product.plasticSavedGrams * qty).toLocaleString('en-IN')}g</strong>{' '}
                    plastic &amp; avoids{' '}
                    <strong>{singleSim.avoidedCo2eKg.toLocaleString('en-IN')} kg CO₂e</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowBulkSimulator((v) => !v)}
                    className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[#0F221A] underline underline-offset-4 hover:text-[#B86B43]"
                  >
                    <span>Bulk 100+ / ESG Simulator</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Expandable Bulk ESG Simulator */}
                <AnimatePresence initial={false}>
                  {showBulkSimulator ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-[12px] border border-[#0F221A]/12 bg-[#FAF9F5] p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F221A]">
                            B2B Volume &amp; Scope 3 Simulator
                          </p>
                          <span className="font-sans text-[11px] font-semibold text-[#6B9470] tabular-nums">
                            {bulkSim.tierLabel}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={25}
                          max={5000}
                          step={25}
                          value={bulkQty}
                          onChange={(e) => setBulkQty(Number(e.target.value))}
                          aria-label="Bulk quantity simulator"
                          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#0F221A]/15 accent-[#0F221A]"
                        />
                        <div className="grid grid-cols-2 gap-3 font-sans text-[12px] tabular-nums">
                          <div className="rounded-[8px] bg-[#F2F0E8] p-2.5">
                            <p className="text-[10px] uppercase tracking-[0.08em] text-[#0F221A]/60">
                              Est. Unit ({bulkQty} units)
                            </p>
                            <p className="mt-0.5 text-[15px] font-bold text-[#0F221A]">
                              ₹{bulkSim.unitPrice.toLocaleString('en-IN')}
                            </p>
                          </div>
                          <div className="rounded-[8px] bg-[#F2F0E8] p-2.5">
                            <p className="text-[10px] uppercase tracking-[0.08em] text-[#0F221A]/60">
                              Plastic Diverted
                            </p>
                            <p className="mt-0.5 text-[15px] font-bold text-[#0F221A]">
                              {bulkSim.plasticDivertedKg} kg
                            </p>
                          </div>
                          <div className="rounded-[8px] bg-[#F2F0E8] p-2.5">
                            <p className="text-[10px] uppercase tracking-[0.08em] text-[#0F221A]/60">
                              Avoided CO₂e
                            </p>
                            <p className="mt-0.5 text-[15px] font-bold text-[#0F221A]">
                              {bulkSim.avoidedCo2eKg} kg
                            </p>
                          </div>
                          <div className="rounded-[8px] bg-[#F2F0E8] p-2.5">
                            <p className="text-[10px] uppercase tracking-[0.08em] text-[#0F221A]/60">
                              Impact Points
                            </p>
                            <p className="mt-0.5 text-[15px] font-bold text-[#0F221A]">
                              {bulkSim.impactPoints.toLocaleString('en-IN')} pts
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setB2bOpen(true)}
                          className="w-full rounded-[8px] border border-[#0F221A] py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F221A] transition-colors hover:bg-[#0F221A] hover:text-[#FAF9F5]"
                        >
                          Request Formal Quote for {bulkQty} Units
                        </button>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {/* Dual Full-Width Action Buttons */}
              <div ref={mainCtaRef} className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleAddToCart(qty)}
                  className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#0F221A] py-3.5 font-sans text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#FAF9F5] transition-colors hover:bg-[#162B22]"
                >
                  {addedToast ? (
                    <>
                      <Check className="h-4 w-4 text-[#9EC485]" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <span>Add to Cart</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex w-full items-center justify-center rounded-[10px] bg-[#B86B43] py-3.5 font-sans text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#FAF9F5] transition-colors hover:bg-[#9B5633]"
                >
                  Buy It Now
                </button>
              </div>

              {/* Policy Icon Row with Interactive Hover/Tap Tooltips */}
              <div className="relative border-y border-[#0F221A]/10 py-4">
                <div className="grid grid-cols-3 gap-2">
                  {POLICIES.map((policy) => {
                    const Icon = policy.icon;
                    const isOpen = activePolicy === policy.id;
                    return (
                      <div
                        key={policy.id}
                        className="relative"
                        onMouseEnter={() => setActivePolicy(policy.id)}
                        onMouseLeave={() => setActivePolicy(null)}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActivePolicy((cur) => (cur === policy.id ? null : policy.id))
                          }
                          aria-expanded={isOpen}
                          className="flex w-full flex-col items-center gap-1.5 rounded-[10px] px-1 py-2 text-center font-sans text-[11px] font-medium text-[#0F221A]/85 transition-colors hover:bg-[#FAF9F5] hover:text-[#0F221A]"
                        >
                          <Icon className="h-4 w-4 text-[#6B9470]" />
                          <span>{policy.label}</span>
                        </button>

                        <AnimatePresence>
                          {isOpen ? (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.16 }}
                              className="absolute bottom-full left-1/2 z-30 mb-2 w-[230px] -translate-x-1/2 rounded-[10px] border border-[#0F221A]/12 bg-[#FAF9F5] p-3 text-left shadow-lg"
                            >
                              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#0F221A]">
                                {policy.title}
                              </p>
                              <p className="mt-1 font-sans text-[11.5px] leading-relaxed text-[#0F221A]/75">
                                {policy.body}
                              </p>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3 Expandable Accordion Drawers (+ / -) */}
              <div className="divide-y divide-[#0F221A]/10 border-b border-[#0F221A]/10">
                {/* 1. Description */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion((cur) => (cur === 'description' ? null : 'description'))
                    }
                    aria-expanded={openAccordion === 'description'}
                    className="flex w-full items-center justify-between py-4 text-left font-sans text-[13.5px] font-semibold text-[#0F221A]"
                  >
                    <span>Description</span>
                    {openAccordion === 'description' ? (
                      <Minus className="h-4 w-4 text-[#0F221A]/70" />
                    ) : (
                      <Plus className="h-4 w-4 text-[#0F221A]/70" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === 'description' ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3 pb-5 font-sans text-[13px] leading-relaxed text-[#0F221A]/80">
                          <p>{product.description}</p>
                          <div>
                            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F221A]">
                              Key Features
                            </p>
                            <ul className="list-disc space-y-1 pl-4 text-[12.5px]">
                              <li>
                                <strong>Material:</strong> {product.materials.join(', ')}
                              </li>
                              <li>
                                <strong>Craft:</strong> Low-impact, plastic-free everyday utility
                              </li>
                              <li>
                                <strong>Colour:</strong> Natural Bamboo / Warm Botanical Finish
                              </li>
                              <li>
                                <strong>Size / Capacity:</strong> {derivedMeta.sizeLabel} ·{' '}
                                {singleSim.capacityOrSize}
                              </li>
                              <li>
                                <strong>Origin:</strong> {product.originRegion}
                              </li>
                              <li>
                                <strong>Package Contents:</strong>{' '}
                                {product.itemsIncluded && product.itemsIncluded.length > 0
                                  ? product.itemsIncluded.join(' + ')
                                  : `1 × ${product.name}`}
                              </li>
                              <li>
                                <strong>Care &amp; Maintenance:</strong> Wipe dry with a soft cloth;
                                keep natural bamboo components away from prolonged soaking.
                              </li>
                            </ul>
                          </div>
                          <p className="rounded-[8px] bg-[#FAF9F5] p-3 text-[11.5px] italic text-[#0F221A]/65">
                            Crafted from natural bamboo/wood, so slight grain variations add unique
                            character.
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                {/* 2. Additional Details */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion((cur) => (cur === 'additional' ? null : 'additional'))
                    }
                    aria-expanded={openAccordion === 'additional'}
                    className="flex w-full items-center justify-between py-4 text-left font-sans text-[13.5px] font-semibold text-[#0F221A]"
                  >
                    <span>Additional Details</span>
                    {openAccordion === 'additional' ? (
                      <Minus className="h-4 w-4 text-[#0F221A]/70" />
                    ) : (
                      <Plus className="h-4 w-4 text-[#0F221A]/70" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === 'additional' ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <dl className="grid grid-cols-1 gap-2 pb-5 font-sans text-[12.5px] sm:grid-cols-2">
                          <div>
                            <dt className="text-[10.5px] uppercase tracking-[0.08em] text-[#0F221A]/55">
                              Manufactured By
                            </dt>
                            <dd className="font-medium text-[#0F221A]">
                              Originstrands Private Limited
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10.5px] uppercase tracking-[0.08em] text-[#0F221A]/55">
                              Address
                            </dt>
                            <dd className="font-medium text-[#0F221A]">Chennai, Tamil Nadu</dd>
                          </div>
                          <div>
                            <dt className="text-[10.5px] uppercase tracking-[0.08em] text-[#0F221A]/55">
                              Country of Origin
                            </dt>
                            <dd className="font-medium text-[#0F221A]">India</dd>
                          </div>
                          <div>
                            <dt className="text-[10.5px] uppercase tracking-[0.08em] text-[#0F221A]/55">
                              Support Email
                            </dt>
                            <dd className="font-medium text-[#0F221A]">
                              hello@originstribe.com
                            </dd>
                          </div>
                          <div className="sm:col-span-2 pt-1">
                            <dt className="inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.08em] text-[#6B9470] font-semibold">
                              <ShieldCheck className="h-3.5 w-3.5" />
                              Verification / LCA Source
                            </dt>
                            <dd className="mt-0.5 text-[12px] text-[#0F221A]/75">
                              {singleSim.methodologySource} ({singleSim.verificationTier})
                            </dd>
                          </div>
                        </dl>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                {/* 3. Shipping Information */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion((cur) => (cur === 'shipping' ? null : 'shipping'))
                    }
                    aria-expanded={openAccordion === 'shipping'}
                    className="flex w-full items-center justify-between py-4 text-left font-sans text-[13.5px] font-semibold text-[#0F221A]"
                  >
                    <span>Shipping Information</span>
                    {openAccordion === 'shipping' ? (
                      <Minus className="h-4 w-4 text-[#0F221A]/70" />
                    ) : (
                      <Plus className="h-4 w-4 text-[#0F221A]/70" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === 'shipping' ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-1.5 pb-5 font-sans text-[12.5px] leading-relaxed text-[#0F221A]/80 list-disc pl-4">
                          <li>Free standard shipping on personal orders above ₹1,499.</li>
                          <li>
                            100% plastic-free kraft &amp; paper-tape protective packaging on every
                            parcel.
                          </li>
                          <li>
                            Standard dispatch in 24–48 business hours from Chennai. Corporate bulk
                            and laser-engraved gift sets ship in 12–14 business days.
                          </li>
                        </ul>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* ── E. Customer Reviews Section ── */}
          <section className="mt-20 border-t border-[#0F221A]/10 pt-14 md:mt-24 md:pt-16">
            <h2 className="text-center font-serif text-[clamp(1.9rem,3.6vw,2.75rem)] font-normal text-[#0F221A]">
              Customer Reviews
            </h2>

            <div className="mx-auto mt-8 max-w-3xl rounded-[14px] border border-[#0F221A]/10 bg-[#FAF9F5] p-6 md:p-8">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-4 w-4 ${
                          reviews.length > 0 && n <= Math.round(avgRating)
                            ? 'fill-[#B86B43] text-[#B86B43]'
                            : 'text-[#0F221A]/25'
                        }`}
                      />
                    ))}
                    {reviews.length > 0 ? (
                      <span className="ml-2 font-sans text-[13px] font-semibold text-[#0F221A] tabular-nums">
                        {avgRating.toFixed(1)} ({reviews.length})
                      </span>
                    ) : null}
                  </div>
                  <p className="font-sans text-[13px] text-[#0F221A]/70">
                    {reviews.length === 0
                      ? 'Be the first to write a review'
                      : `Based on ${reviews.length} customer ${
                          reviews.length === 1 ? 'review' : 'reviews'
                        }`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setReviewFormOpen((o) => !o)}
                  className="rounded-[8px] bg-[#0F221A] px-5 py-2.5 font-sans text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#FAF9F5] transition-colors hover:bg-[#B86B43]"
                >
                  {reviewFormOpen ? 'Cancel' : 'Write a review'}
                </button>
              </div>

              {reviewToast ? (
                <p className="mt-4 rounded-[8px] bg-[#6B9470]/15 px-3.5 py-2 font-sans text-[12px] font-medium text-[#0F221A]">
                  Thank you — your review has been saved.
                </p>
              ) : null}

              <AnimatePresence initial={false}>
                {reviewFormOpen ? (
                  <motion.form
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    onSubmit={handleSubmitReview}
                    className="mt-6 space-y-4 overflow-hidden border-t border-[#0F221A]/10 pt-6"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block font-sans text-[11.5px] font-semibold text-[#0F221A]">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-[8px] border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-3 py-2 font-sans text-[13px] focus:border-[#0F221A] focus:ring-0"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block font-sans text-[11.5px] font-semibold text-[#0F221A]">
                          Rating
                        </label>
                        <div className="flex items-center gap-1 pt-1.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setReviewRating(n)}
                              aria-label={`Rate ${n} stars`}
                              className="p-0.5"
                            >
                              <Star
                                className={`h-5 w-5 ${
                                  n <= reviewRating
                                    ? 'fill-[#B86B43] text-[#B86B43]'
                                    : 'text-[#0F221A]/25'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-sans text-[11.5px] font-semibold text-[#0F221A]">
                        Title
                      </label>
                      <input
                        type="text"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        placeholder="Summarize your experience"
                        className="w-full rounded-[8px] border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-3 py-2 font-sans text-[13px] focus:border-[#0F221A] focus:ring-0"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-sans text-[11.5px] font-semibold text-[#0F221A]">
                        Comment *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="How has this product worked for you?"
                        className="w-full rounded-[8px] border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-3 py-2 font-sans text-[13px] focus:border-[#0F221A] focus:ring-0"
                      />
                    </div>

                    <button
                      type="submit"
                      className="rounded-[8px] bg-[#0F221A] px-5 py-2.5 font-sans text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#FAF9F5] hover:bg-[#B86B43]"
                    >
                      Submit Review
                    </button>
                  </motion.form>
                ) : null}
              </AnimatePresence>

              {reviews.length > 0 ? (
                <div className="mt-6 space-y-4 border-t border-[#0F221A]/10 pt-6">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="space-y-1 border-b border-[#0F221A]/8 pb-4 last:border-b-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              className={`h-3.5 w-3.5 ${
                                n <= rev.rating
                                  ? 'fill-[#B86B43] text-[#B86B43]'
                                  : 'text-[#0F221A]/20'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-sans text-[11px] text-[#0F221A]/50 tabular-nums">
                          {rev.date}
                        </span>
                      </div>
                      <p className="font-serif text-[1.1rem] text-[#0F221A]">{rev.title}</p>
                      <p className="font-sans text-[12.5px] text-[#0F221A]/80">{rev.comment}</p>
                      <p className="font-sans text-[11px] font-semibold text-[#6B9470]">
                        {rev.name}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </section>

          {/* ── F. "You may also like" 4-Column Carousel ── */}
          <section className="mt-20 border-t border-[#0F221A]/10 pt-14 md:mt-24 md:pt-16">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div className="hidden sm:block w-20" aria-hidden="true" />
              <h2 className="text-center font-serif text-[clamp(1.9rem,3.6vw,2.75rem)] font-normal text-[#0F221A]">
                You may also like
              </h2>
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  aria-label="Scroll related products left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F221A]/15 bg-[#FAF9F5] text-[#0F221A] transition-colors hover:bg-[#0F221A] hover:text-[#FAF9F5]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  aria-label="Scroll related products right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F221A]/15 bg-[#FAF9F5] text-[#0F221A] transition-colors hover:bg-[#0F221A] hover:text-[#FAF9F5]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:gap-5"
            >
              {relatedProducts.map((item) => (
                <div
                  key={item.id}
                  className="w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-[calc(25%-15px)]"
                >
                  <ProductCatalogCard product={item} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* ── D. Sticky Bottom Floating Quick-Add Bar ── */}
      <AnimatePresence>
        {showStickyBar ? (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-24px)] max-w-[540px] -translate-x-1/2 rounded-[14px] border border-[#0F221A]/15 bg-[#FAF9F5]/95 p-2.5 shadow-[0_14px_38px_rgba(15,34,26,0.2)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={frames[0]}
                  alt={product.name}
                  className="h-11 w-11 shrink-0 rounded-[8px] object-cover opacity-100"
                />
                <div className="min-w-0">
                  <p className="truncate font-serif text-[1rem] leading-tight text-[#0F221A]">
                    {product.name}
                  </p>
                  <p className="font-sans text-[12px] font-semibold text-[#0F221A]/75 tabular-nums">
                    ₹{derivedMeta.price.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleAddToCart(1)}
                className="shrink-0 rounded-[8px] bg-[#0F221A] px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#FAF9F5] transition-colors hover:bg-[#B86B43]"
              >
                {addedToast ? 'Added ✓' : 'Add to Cart'}
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Original Origins Tribe Curtain Footer */}
      <CurtainFooterBand variant="static" onOpenB2B={() => setB2bOpen(true)} />

      <CorporateInquiryModal
        open={b2bOpen}
        initialProduct={product.name}
        onClose={() => setB2bOpen(false)}
      />
    </div>
  );
}
