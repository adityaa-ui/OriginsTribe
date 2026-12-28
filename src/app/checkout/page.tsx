'use client';

import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Landmark,
  Leaf,
  Lock,
  Minus,
  Package,
  Plus,
  QrCode,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { simulateProductImpact } from '@/lib/impactEngine';
import { useCart } from '@/context/CartContext';
import { TransitionLink } from '@/components/motion/PageTransitionProvider';
import { CurtainFooterBand } from '@/components/sections/CurtainFooterBand';
import { CorporateInquiryModal } from '@/components/layout/CorporateInquiryModal';

type PaymentTab = 'upi' | 'card' | 'net';

const FALLBACK_IMAGE = '/images/hero/hero-still-life.png';

export default function CheckoutPage() {
  const { items, totalItems, subtotal, updateQty, removeItem, clearCart } = useCart();

  const [paymentTab, setPaymentTab] = useState<PaymentTab>('upi');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId] = useState('OT-4083');
  const [b2bOpen, setB2bOpen] = useState(false);

  // Clean empty delivery form state (no hardcoded dummy addresses)
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [cityState, setCityState] = useState('');
  const [pinCode, setPinCode] = useState('');

  // Dynamic payment fields
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Compute live ESG estimates from src/lib/impactEngine.ts for every cart item
  const esgTotals = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        const matched = PRODUCTS.find((p) => p.id === item.id);
        if (matched) {
          const sim = simulateProductImpact(matched, item.qty);
          return {
            weightG: acc.weightG + sim.unitWeightG * item.qty,
            plasticDivertedKg: acc.plasticDivertedKg + sim.plasticDivertedKg,
            avoidedCo2eKg: acc.avoidedCo2eKg + sim.avoidedCo2eKg,
            impactPoints: acc.impactPoints + sim.impactPoints,
          };
        }
        return {
          weightG: acc.weightG + item.weightG * item.qty,
          plasticDivertedKg: acc.plasticDivertedKg + (item.plasticG * item.qty) / 1000,
          avoidedCo2eKg: acc.avoidedCo2eKg + item.co2Kg * item.qty,
          impactPoints: acc.impactPoints + Math.round(item.qty * 2),
        };
      },
      { weightG: 0, plasticDivertedKg: 0, avoidedCo2eKg: 0, impactPoints: 0 }
    );
  }, [items]);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setOrderConfirmed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-[#F2F0E8] text-[#0F221A]">
      {/* Clean Sticky Header — exact untouched Origins Tribe logo */}
      <header className="sticky top-0 z-50 border-b border-[#0F221A]/10 bg-[#FAF9F5]/92 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <TransitionLink
            href="/shop"
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-sans text-[12px] font-semibold text-[#0F221A] transition-colors hover:text-[#B86B43]"
          >
            <ArrowLeft className="h-4 w-4" />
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

          <div className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap font-sans text-[11.5px] font-semibold text-[#6B9470]">
            <Lock className="h-3.5 w-3.5" />
            <span>Encrypted Checkout</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full bg-[#F2F0E8]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          {/* Post-payment Order Confirmation Receipt (shown ONLY after clicking Pay) */}
          {orderConfirmed ? (
            <section className="mx-auto max-w-2xl rounded-2xl border border-[#0F221A]/10 bg-[#FAF9F5] p-8 text-center shadow-[0_20px_50px_rgba(10,17,14,0.08)] sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#6B9470]/15 text-[#0F221A]">
                <CheckCircle2 className="h-7 w-7 text-[#6B9470]" />
              </div>
              <p className="mt-4 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B9470]">
                Order Confirmed
              </p>
              <h1 className="mt-2 font-serif text-[clamp(2rem,4vw,2.75rem)] leading-[1.1] text-[#0F221A]">
                Thank you for choosing plastic-free.
              </h1>
              <p className="mt-3 font-sans text-[14px] leading-relaxed text-[#0F221A]/75">
                Order <strong className="tabular-nums text-[#0F221A]">#{orderId}</strong> is
                scheduled for plastic-free kraft packing from Chennai.
                {fullName ? ` Confirmation details will be sent to ${fullName}.` : ''}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-[#0F221A]/10 bg-[#F2F0E8] p-4 text-left font-sans text-[12.5px] tabular-nums sm:grid-cols-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.08em] text-[#0F221A]/55">
                    Total Paid
                  </p>
                  <p className="mt-0.5 font-semibold text-[#0F221A]">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.08em] text-[#0F221A]/55">
                    Plastic Diverted
                  </p>
                  <p className="mt-0.5 font-semibold text-[#0F221A]">
                    {esgTotals.plasticDivertedKg.toFixed(1)} kg
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.08em] text-[#0F221A]/55">
                    Est. CO₂e Avoided
                  </p>
                  <p className="mt-0.5 font-semibold text-[#0F221A]">
                    {esgTotals.avoidedCo2eKg.toFixed(1)} kg
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.08em] text-[#0F221A]/55">
                    Impact Points
                  </p>
                  <p className="mt-0.5 font-semibold text-[#6B9470]">
                    +{esgTotals.impactPoints.toLocaleString('en-IN')} pts
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <TransitionLink
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F221A] px-6 py-3 font-sans text-[12.5px] font-semibold text-[#FAF9F5] transition-colors hover:bg-[#162B22]"
                >
                  <span>Track in Impact Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </TransitionLink>
                <TransitionLink
                  href="/dashboard#passport"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0F221A]/20 bg-[#FAF9F5] px-6 py-3 font-sans text-[12.5px] font-semibold text-[#0F221A] transition-colors hover:border-[#0F221A]"
                >
                  <QrCode className="h-4 w-4 text-[#6B9470]" />
                  <span>QR Impact Passport</span>
                </TransitionLink>
              </div>
            </section>
          ) : (
            <form
              onSubmit={handlePay}
              className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* LEFT COLUMN */}
              <div className="space-y-6 lg:col-span-7">
                {/* 1. Page Heading */}
                <div className="space-y-2">
                  <h1 className="font-serif text-[clamp(2.1rem,4vw,3.1rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#0F221A]">
                    Complete Your Plastic-Free Order
                  </h1>
                  <p className="font-sans text-[14px] leading-relaxed text-[#0F221A]/70">
                    Every order ships in recycled kraft packaging with low-impact courier tracking.
                  </p>
                </div>

                {/* 2. Your Bag Card */}
                <section className="rounded-2xl border border-[#0F221A]/10 bg-[#FAF9F5] p-6">
                  <div className="mb-2 flex items-center justify-between gap-4 border-b border-[#0F221A]/10 pb-4">
                    <h2 className="font-serif text-[1.5rem] leading-none text-[#0F221A] tabular-nums">
                      Your Bag ({totalItems} {totalItems === 1 ? 'Item' : 'Items'})
                    </h2>
                    {items.length > 0 ? (
                      <button
                        type="button"
                        onClick={clearCart}
                        className="inline-flex items-center gap-1 font-sans text-[11.5px] font-medium text-[#0F221A]/60 underline underline-offset-4 transition-colors hover:text-[#B86B43]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Clear Bag</span>
                      </button>
                    ) : null}
                  </div>

                  {items.length === 0 ? (
                    <div className="py-10 text-center">
                      <ShoppingBag className="mx-auto h-9 w-9 text-[#0F221A]/30" />
                      <p className="mt-3 font-serif text-xl text-[#0F221A]">Your bag is empty</p>
                      <p className="mt-1 font-sans text-[13px] text-[#0F221A]/65">
                        Explore our bamboo essentials and 3-in-1 corporate gift sets.
                      </p>
                      <TransitionLink
                        href="/shop"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0F221A] px-5 py-2.5 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#B86B43]"
                      >
                        <span>Browse Products</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </TransitionLink>
                    </div>
                  ) : (
                    <div>
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-col gap-4 border-b border-[#0F221A]/10 py-4 last:border-b-0 sm:flex-row sm:items-center"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-4">
                            <img
                              src={item.image || FALLBACK_IMAGE}
                              alt={item.name}
                              className="h-20 w-20 shrink-0 rounded-xl bg-[#F2F0E8] object-cover opacity-100"
                            />
                            <div className="min-w-0 space-y-1">
                              <h3 className="truncate font-serif text-[1.15rem] leading-snug text-[#0F221A]">
                                {item.name}
                              </h3>
                              <p className="font-sans text-[11.5px] text-[#0F221A]/60 tabular-nums">
                                {item.variant} · {item.weightG} g each
                              </p>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                className="inline-flex items-center gap-1 font-sans text-[11px] text-[#0F221A]/50 transition-colors hover:text-[#B86B43]"
                              >
                                <Trash2 className="h-3 w-3" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                            <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#0F221A]/15 bg-[#F2F0E8]/60">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={`Decrease quantity for ${item.name}`}
                                className="flex h-8 w-8 items-center justify-center text-[#0F221A] hover:bg-[#0F221A]/8"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[32px] text-center font-sans text-[12.5px] font-semibold tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`Increase quantity for ${item.name}`}
                                className="flex h-8 w-8 items-center justify-center text-[#0F221A] hover:bg-[#0F221A]/8"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="min-w-[82px] text-right font-sans text-[14px] font-semibold text-[#0F221A] tabular-nums">
                              ₹{(item.price * item.qty).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* 3. Delivery Address Card */}
                <section className="space-y-4 rounded-2xl border border-[#0F221A]/10 bg-[#FAF9F5] p-6">
                  <h2 className="font-serif text-[1.5rem] leading-none text-[#0F221A]">
                    Delivery Address
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="ship-name"
                        className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                      >
                        Full Name
                      </label>
                      <input
                        id="ship-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-4 py-3 font-sans text-sm text-[#0F221A] placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="ship-phone"
                        className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                      >
                        Phone Number
                      </label>
                      <input
                        id="ship-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-4 py-3 font-sans text-sm text-[#0F221A] tabular-nums placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="ship-street"
                        className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                      >
                        Street Address
                      </label>
                      <input
                        id="ship-street"
                        type="text"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        placeholder="Flat / Building, Street, Landmark"
                        className="w-full rounded-xl border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-4 py-3 font-sans text-sm text-[#0F221A] placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="ship-city"
                        className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                      >
                        City &amp; State
                      </label>
                      <input
                        id="ship-city"
                        type="text"
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder="e.g. Chennai, Tamil Nadu"
                        className="w-full rounded-xl border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-4 py-3 font-sans text-sm text-[#0F221A] placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="ship-pin"
                        className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                      >
                        PIN Code
                      </label>
                      <input
                        id="ship-pin"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                        placeholder="600001"
                        className="w-full rounded-xl border border-[#0F221A]/15 bg-[#F2F0E8]/60 px-4 py-3 font-sans text-sm text-[#0F221A] tabular-nums placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                      />
                    </div>
                  </div>
                </section>

                {/* 4. Payment Method Card (renders ONLY active tab fields) */}
                <section className="space-y-5 rounded-2xl border border-[#0F221A]/10 bg-[#FAF9F5] p-6">
                  <h2 className="font-serif text-[1.5rem] leading-none text-[#0F221A]">
                    Payment Method
                  </h2>

                  <div className="grid grid-cols-3 gap-3" role="tablist" aria-label="Payment method">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={paymentTab === 'upi'}
                      onClick={() => setPaymentTab('upi')}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-3 font-sans text-[12px] font-semibold transition-colors sm:flex-row sm:gap-2 sm:px-4 ${
                        paymentTab === 'upi'
                          ? 'bg-[#0F221A] text-[#FAF9F5]'
                          : 'border border-[#0F221A]/15 bg-[#FAF9F5] text-[#0F221A] hover:border-[#0F221A]/40'
                      }`}
                    >
                      <QrCode className="h-4 w-4 shrink-0" />
                      <span>UPI / QR</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={paymentTab === 'card'}
                      onClick={() => setPaymentTab('card')}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-3 font-sans text-[12px] font-semibold transition-colors sm:flex-row sm:gap-2 sm:px-4 ${
                        paymentTab === 'card'
                          ? 'bg-[#0F221A] text-[#FAF9F5]'
                          : 'border border-[#0F221A]/15 bg-[#FAF9F5] text-[#0F221A] hover:border-[#0F221A]/40'
                      }`}
                    >
                      <CreditCard className="h-4 w-4 shrink-0" />
                      <span>Card</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={paymentTab === 'net'}
                      onClick={() => setPaymentTab('net')}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-3 font-sans text-[12px] font-semibold transition-colors sm:flex-row sm:gap-2 sm:px-4 ${
                        paymentTab === 'net'
                          ? 'bg-[#0F221A] text-[#FAF9F5]'
                          : 'border border-[#0F221A]/15 bg-[#FAF9F5] text-[#0F221A] hover:border-[#0F221A]/40'
                      }`}
                    >
                      <Landmark className="h-4 w-4 shrink-0" />
                      <span>NetBanking</span>
                    </button>
                  </div>

                  {paymentTab === 'upi' ? (
                    <div className="space-y-1.5 rounded-xl border border-[#0F221A]/10 bg-[#F2F0E8]/60 p-4">
                      <label
                        htmlFor="upi-id"
                        className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                      >
                        UPI ID
                      </label>
                      <input
                        id="upi-id"
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full rounded-xl border border-[#0F221A]/15 bg-[#FAF9F5] px-4 py-3 font-sans text-sm text-[#0F221A] placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                      />
                    </div>
                  ) : null}

                  {paymentTab === 'card' ? (
                    <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#0F221A]/10 bg-[#F2F0E8]/60 p-4 sm:grid-cols-2">
                      <div className="space-y-1.5 sm:col-span-2">
                        <label
                          htmlFor="card-num"
                          className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                        >
                          Card Number
                        </label>
                        <input
                          id="card-num"
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4532 •••• •••• 8814"
                          className="w-full rounded-xl border border-[#0F221A]/15 bg-[#FAF9F5] px-4 py-3 font-sans text-sm text-[#0F221A] tabular-nums placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="card-exp"
                          className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                        >
                          Expiry
                        </label>
                        <input
                          id="card-exp"
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM / YY"
                          className="w-full rounded-xl border border-[#0F221A]/15 bg-[#FAF9F5] px-4 py-3 font-sans text-sm text-[#0F221A] tabular-nums placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="card-cvv"
                          className="block font-sans text-[11.5px] font-semibold text-[#0F221A]/75"
                        >
                          CVV
                        </label>
                        <input
                          id="card-cvv"
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          className="w-full rounded-xl border border-[#0F221A]/15 bg-[#FAF9F5] px-4 py-3 font-sans text-sm text-[#0F221A] tabular-nums placeholder:text-[#0F221A]/40 focus:border-[#0F221A] focus:outline-none focus:ring-0"
                        />
                      </div>
                    </div>
                  ) : null}

                  {paymentTab === 'net' ? (
                    <div className="rounded-xl border border-[#0F221A]/10 bg-[#F2F0E8]/60 p-4 font-sans text-[13px] leading-relaxed text-[#0F221A]/75">
                      You will be redirected to your bank&apos;s encrypted NetBanking portal after
                      clicking Pay.
                    </div>
                  ) : null}
                </section>
              </div>

              {/* RIGHT COLUMN: Sticky Dark Deep Canopy Order Summary */}
              <aside className="lg:col-span-5 lg:sticky lg:top-24">
                <div className="space-y-5 rounded-2xl bg-[#0F221A] p-6 text-[#FAF9F5] shadow-[0_20px_50px_rgba(10,17,14,0.18)] sm:p-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-serif text-[1.6rem] leading-none text-[#FAF9F5]">
                      Order Summary
                    </h2>
                    <span className="font-sans text-[11.5px] font-medium text-[#9EC485] tabular-nums">
                      {esgTotals.weightG.toLocaleString('en-IN')} g · {totalItems}{' '}
                      {totalItems === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="space-y-2.5 border-b border-[#FAF9F5]/12 pb-4 font-sans text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#FAF9F5]/75">Subtotal</span>
                      <span className="font-medium tabular-nums">
                        ₹{subtotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#FAF9F5]/75">Plastic-Free Kraft Packaging</span>
                      <span className="font-semibold text-[#9EC485]">Free</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#FAF9F5]/75">Low-Impact Courier</span>
                      <span className="font-semibold text-[#9EC485]">Free</span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-sans text-sm font-medium text-[#FAF9F5]/85">Total</span>
                    <span className="font-sans text-lg font-semibold text-[#FAF9F5] tabular-nums">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* ESG Impact Card */}
                  <div className="space-y-3 rounded-xl border border-[#6B9470]/25 bg-[#162B22] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#6B9470]/25 text-[#9EC485]">
                          <Leaf className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-sans text-[11.5px] font-semibold text-[#FAF9F5]">
                          Estimated Environmental Savings
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0F221A] px-2.5 py-0.5 font-sans text-[10px] font-semibold text-[#9EC485]">
                        <Package className="h-3 w-3" />
                        Plastic-Free Pack
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 font-sans tabular-nums">
                      <div className="rounded-lg bg-[#0F221A]/65 p-3">
                        <p className="text-[10px] uppercase tracking-[0.06em] text-[#FAF9F5]/60">
                          Plastic Diverted
                        </p>
                        <p className="mt-1 text-[14.5px] font-semibold text-[#FAF9F5]">
                          {esgTotals.plasticDivertedKg.toFixed(1)} kg
                        </p>
                      </div>
                      <div className="rounded-lg bg-[#0F221A]/65 p-3">
                        <p className="text-[10px] uppercase tracking-[0.06em] text-[#FAF9F5]/60">
                          Est. CO₂e Avoided
                        </p>
                        <p className="mt-1 text-[14.5px] font-semibold text-[#FAF9F5]">
                          {esgTotals.avoidedCo2eKg.toFixed(1)} kg
                        </p>
                      </div>
                      <div className="rounded-lg bg-[#0F221A]/65 p-3">
                        <p className="text-[10px] uppercase tracking-[0.06em] text-[#FAF9F5]/60">
                          Scope 3 Tag
                        </p>
                        <p className="mt-1 text-[14.5px] font-semibold text-[#9EC485]">Cat. 1</p>
                      </div>
                      <div className="rounded-lg bg-[#0F221A]/65 p-3">
                        <p className="text-[10px] uppercase tracking-[0.06em] text-[#FAF9F5]/60">
                          Impact Points Earned
                        </p>
                        <p className="mt-1 text-[14.5px] font-semibold text-[#9EC485]">
                          +{esgTotals.impactPoints.toLocaleString('en-IN')} pts
                        </p>
                      </div>
                    </div>

                    <p className="font-sans text-[10.5px] leading-relaxed text-[#FAF9F5]/55">
                      Impact points are convertible to third-party verified offsets — not
                      government carbon credits.
                    </p>
                  </div>

                  {/* Primary Aged Cedar CTA Button */}
                  <button
                    type="submit"
                    disabled={items.length === 0}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B86B43] py-3.5 font-sans text-[13.5px] font-semibold text-[#FAF9F5] transition-colors hover:bg-[#a35c37] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Lock className="h-4 w-4" />
                    <span className="tabular-nums">Pay ₹{subtotal.toLocaleString('en-IN')}</span>
                  </button>

                  <p className="text-center font-sans text-[11px] text-[#FAF9F5]/55">
                    Ordering for a team or event?{' '}
                    <TransitionLink
                      href="/bulk"
                      className="text-[#9EC485] underline underline-offset-4 hover:text-[#FAF9F5]"
                    >
                      View Bulk Orders &amp; FAQ
                    </TransitionLink>
                  </p>
                </div>
              </aside>
            </form>
          )}
        </div>
      </main>

      <CurtainFooterBand variant="static" onOpenB2B={() => setB2bOpen(true)} />

      <CorporateInquiryModal open={b2bOpen} initialProduct="" onClose={() => setB2bOpen(false)} />
    </div>
  );
}
