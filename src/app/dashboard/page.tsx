'use client';

import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function DashboardPage() {
  const { totalItems } = useCart();

  useEffect(() => {
    const bagEl = document.getElementById('header-bag-count');
    if (bagEl) bagEl.textContent = String(totalItems);
  }, [totalItems]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 bg-oat-sand border-b border-soft-border">
    <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
      <a href="/" className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-evergreen rounded-sm">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-deep-evergreen text-terracotta-glow">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">spa</span>
        </span>
        <span className="font-display font-bold text-title-md text-deep-evergreen tracking-tight uppercase">Origins Tribe</span>
      </a>

      <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
        <a href="/#about-craft" className="font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Craft</a>
        <a href="/#radial-impact" className="font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Our Impact</a>
        <a href="/#comparison" className="font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Compare</a>
        <a href="#dashboard-top" aria-current="page" className="font-label text-label-lg text-deep-evergreen font-bold underline underline-offset-8 decoration-2 decoration-terracotta-deep">Tribe Portal</a>
        <a href="/shop" className="font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Collections</a>
      </nav>

      <div className="flex items-center gap-gutter-sm">
        <a href="/checkout" aria-label="Shopping Bag" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-surface-lowest text-deep-evergreen border border-soft-border hover:bg-warm-stone transition-colors duration-state-change">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">shopping_bag</span>
          <span role="status" className="inline-flex items-center justify-center min-w-6 h-5 px-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta">
            <span className="font-label text-label-sm tabular-nums">2</span>
          </span>
        </a>
        <a href="/auth" className="hidden sm:inline-flex items-center gap-gutter-xs rounded-full bg-deep-evergreen text-on-deep-evergreen px-gutter-lg py-gutter-sm font-label text-label-lg">
          <span>Ananya S.</span>
        </a>
      </div>
    </div>
  </header>

  <main id="dashboard-top" className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section flex flex-col gap-gutter-xl">

    
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-terracotta-deep uppercase">Member Since 2024 · Patna, Bihar</span>
        <h1 className="font-display text-display-md-mobile lg:text-display-md text-deep-evergreen">
          Welcome back, <span className="serif-accent text-terracotta-deep">Ananya.</span>
        </h1>
      </div>
      <a href="/shop" className="inline-flex self-start items-center gap-gutter-sm rounded-full bg-terracotta-cta text-on-terracotta px-gutter-lg py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
        <span>Shop Essentials</span>
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
      </a>
    </section>

    
    <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
      
      <div className="relative overflow-hidden h-full rounded-2xl bg-deep-evergreen text-on-deep-evergreen p-gutter-lg flex flex-col justify-between gap-gutter-md">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg className="anim-plastic-1 absolute -right-4 top-4 w-24 h-24 text-sage-leaf" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="24" y="8" width="16" height="6" rx="2"></rect>
            <path d="M22 18h20l3 8v26a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4V26l3-8z"></path>
          </svg>
          <span className="anim-plastic-2 absolute right-14 bottom-4 w-10 h-10 rounded-full border border-terracotta-glow/30"></span>
        </div>
        <span className="relative z-10 font-label text-label-sm text-terracotta-glow uppercase">Total Plastic Diverted</span>
        <span className="relative z-10 font-metric text-metric-xl-mobile lg:text-metric-xl text-on-deep-evergreen tabular-nums">4.8 <span className="text-title-md font-normal opacity-80">kg</span></span>
        <p className="relative z-10 font-body text-body-md text-on-deep-evergreen opacity-80">Equivalent to 240 single-use bottles kept out of landfills.</p>
      </div>

      
      <div className="relative overflow-hidden h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-lg flex flex-col justify-between gap-gutter-md">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="anim-smoke-a absolute -right-10 -top-10 w-44 h-44 rounded-full bg-oat-sand blur-2xl"></div>
          <div className="anim-smoke-b absolute right-8 -bottom-12 w-40 h-40 rounded-full bg-sage-leaf/20 blur-2xl"></div>
        </div>
        <span className="relative z-10 font-label text-label-sm text-sage-dark uppercase">Verified Carbon Credits</span>
        <div className="relative z-10 flex items-baseline gap-gutter-sm">
          <span className="font-metric text-metric-xl-mobile lg:text-metric-xl text-deep-evergreen tabular-nums">0.14</span>
          <span className="font-metric text-title-md text-muted-slate font-normal">tCO₂e</span>
        </div>
        <p className="relative z-10 font-body text-body-md text-muted-slate">142 kg CO₂e offset · Carbon Market registry.</p>
      </div>

      
      <div className="relative overflow-hidden h-full rounded-2xl bg-warm-stone border border-soft-border p-gutter-lg flex flex-col justify-between gap-gutter-md">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg className="anim-credit-1 absolute right-3 top-3 w-20 h-20 text-sage-dark" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M48 16C32 16 20 26 18 44c18-2 28-12 30-28z"></path>
            <path d="M18 44c6-8 14-16 26-22"></path>
          </svg>
          <span className="anim-credit-2 absolute right-16 bottom-6 w-3 h-3 rounded-full bg-terracotta-cta/30"></span>
        </div>
        <span className="relative z-10 font-label text-label-sm text-sage-dark uppercase">Tribe Green Credits</span>
        <span className="relative z-10 font-metric text-metric-xl-mobile lg:text-metric-xl text-deep-evergreen tabular-nums">1,240</span>
        <p className="relative z-10 font-body text-body-md text-muted-slate">Redeemable for ₹310 off your next order.</p>
      </div>
    </section>

    
    <section className="rounded-2xl bg-surface-lowest border border-soft-border p-gutter-xl flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-soft-border pb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-sage-dark uppercase">Active Shipment · 7 Completed Orders</span>
          <h2 className="font-display text-headline-md text-deep-evergreen tabular-nums">Order #OT-4082 · Arriving Tomorrow</h2>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs rounded-full bg-warm-stone text-deep-evergreen px-gutter-md py-gutter-xs font-label text-label-sm tabular-nums">
            <span className="material-symbols-outlined text-[16px] text-sage-dark" aria-hidden="true">inventory_2</span>
            <span>7 Total Orders · 100% Kraft Dispatch</span>
          </span>
          <span className="inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-soft text-terracotta-deep px-gutter-md py-gutter-xs font-label text-label-sm">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">local_shipping</span>
            <span>Out for Delivery</span>
          </span>
        </div>
      </div>

      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
        <div className="rounded-xl bg-warm-stone p-gutter-md flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[18px] text-sage-dark" aria-hidden="true">check_circle</span>
          <span className="font-label text-label-sm text-deep-evergreen">Confirmed</span>
        </div>
        <div className="rounded-xl bg-warm-stone p-gutter-md flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[18px] text-sage-dark" aria-hidden="true">check_circle</span>
          <span className="font-label text-label-sm text-deep-evergreen">Kraft Packed</span>
        </div>
        <div className="rounded-xl bg-terracotta-soft p-gutter-md flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[18px] text-terracotta-deep" aria-hidden="true">local_shipping</span>
          <span className="font-label text-label-sm text-terracotta-deep">In Transit</span>
        </div>
        <div className="rounded-xl bg-alabaster-oat border border-soft-border p-gutter-md flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[18px] text-muted-slate" aria-hidden="true">home</span>
          <span className="font-label text-label-sm text-muted-slate">Delivered</span>
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <div className="rounded-xl bg-alabaster-oat border border-soft-border p-gutter-md flex items-center gap-gutter-md">
          <img src="/images/img-ecc8d4a30c53.png" alt="Insulated Flask 500 ml" className="w-16 h-16 rounded-xl object-cover shrink-0" />
          <div className="flex flex-col">
            <span className="font-title text-title-md text-deep-evergreen">Insulated Flask, 500 ml</span>
            <span className="font-metric text-label-sm text-muted-slate tabular-nums">Qty 1 · ₹1,199</span>
          </div>
        </div>
        <div className="rounded-xl bg-alabaster-oat border border-soft-border p-gutter-md flex items-center gap-gutter-md">
          <img src="/images/img-df1db6d8e807.png" alt="Spiral-Bound Diary &amp; Pen" className="w-16 h-16 rounded-xl object-contain bg-warm-stone p-1 shrink-0" />
          <div className="flex flex-col">
            <span className="font-title text-title-md text-deep-evergreen">Spiral-Bound Diary &amp; Pen Set</span>
            <span className="font-metric text-label-sm text-muted-slate tabular-nums">Qty 1 · ₹649</span>
          </div>
        </div>
      </div>
    </section>

    
    <section className="flex flex-col gap-gutter-lg">
      <div className="flex items-end justify-between">
        <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-deep-evergreen">
          Your Saved <span className="serif-accent text-terracotta-deep">Essentials</span>
        </h2>
        <a href="/shop" className="font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep">Browse All →</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <div className="h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
          <img src="/images/img-7eafc5a3177f.png" alt="Stripe-Grain Paddle Hair Brush" className="w-full aspect-square rounded-xl object-cover" />
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-deep-evergreen">Paddle Hair Brush</span>
            <span className="font-metric text-title-md text-terracotta-deep tabular-nums">₹499</span>
          </div>
        </div>
        <div className="h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
          <img src="/images/img-7376db469b71.png" alt="Double Wall Glass Mug" className="w-full aspect-square rounded-xl object-cover" />
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-deep-evergreen">Glass Coffee Mug</span>
            <span className="font-metric text-title-md text-terracotta-deep tabular-nums">₹699</span>
          </div>
        </div>
        <div className="h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
          <img src="/images/img-4626b36c6863.png" alt="Acoustic Sound Amplifier Dock" className="w-full aspect-square rounded-xl object-cover" />
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-deep-evergreen">Acoustic Phone Dock</span>
            <span className="font-metric text-title-md text-terracotta-deep tabular-nums">₹1,299</span>
          </div>
        </div>
      </div>
    </section>

  </main>

  
  <footer className="bg-deep-evergreen text-on-deep-evergreen border-t border-evergreen-tint pt-section pb-gutter-xl">
    <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center border-b border-evergreen-tint pb-section">
        <div className="lg:col-span-8 select-none overflow-hidden">
          <p className="wordmark-footer font-display font-extrabold uppercase text-on-deep-evergreen/65">ORIGINS TRIBE</p>
        </div>
        <div className="lg:col-span-4 flex flex-col items-start gap-gutter-md">
          <h3 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-deep-evergreen text-balance">
            Living plastic-free begins with the <span className="serif-accent text-terracotta-glow">right choice</span>
          </h3>
          <a href="/shop" className="inline-flex items-center gap-gutter-sm rounded-full bg-terracotta-cta text-on-terracotta px-gutter-lg py-gutter-sm font-label text-label-lg">
            <span>Browse All Products</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-terracotta-glow uppercase">Studio &amp; Dispatch</span>
          <p className="font-body text-body-md text-on-deep-evergreen opacity-85">1266 Ramjeechak, Bataganj, Patna, Bihar 800018</p>
          <p className="font-body text-body-md text-on-deep-evergreen opacity-85">info@originstribe.com</p>
        </div>
        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-terracotta-glow uppercase">Shop</span>
          <a href="/shop" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Bottles &amp; Mugs</a>
          <a href="/shop" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Desk &amp; Stationery</a>
          <a href="/shop" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Personal Care</a>
        </div>
        <div className="md:col-span-4 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-terracotta-glow uppercase">Account &amp; Impact</span>
          <a href="/" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Editorial Home</a>
          <a href="/checkout" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Cart &amp; Checkout</a>
        </div>
      </div>
    </div>
  </footer>
    </div>
  );
}
