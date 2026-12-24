'use client';

import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function ProductPage() {
  const { totalItems } = useCart();

  useEffect(() => {
    const bagEl = document.getElementById('header-bag-count');
    if (bagEl) bagEl.textContent = String(totalItems);
  }, [totalItems]);

  useEffect(() => {
    const cleanupFns: Array<() => void> = [];
    try {
      const fn = new Function(`(function () {
      var mainImg = document.getElementById('main-product-img');
      var thumbs = document.querySelectorAll('.thumb-btn');
      thumbs.forEach(function (btn) {
        btn.addEventListener('click', function () {
          mainImg.src = btn.getAttribute('data-img');
          thumbs.forEach(function (t) {
            t.classList.remove('border-2', 'border-deep-evergreen');
            t.classList.add('border', 'border-soft-border');
          });
          btn.classList.add('border-2', 'border-deep-evergreen');
          btn.classList.remove('border', 'border-soft-border');
        });
      });

      var qty = 1;
      var qtyVal = document.getElementById('qty-val');
      var addBtn = document.getElementById('pdp-add-btn');
      var bagCount = document.getElementById('pdp-bag-count');

      function updatePriceLabel() {
        var total = (1199 * qty).toLocaleString('en-IN');
        addBtn.querySelector('span:last-child').textContent = 'Add to Bag — ₹' + total;
        var pill = document.getElementById('pdp-esv-qty-pill');
        if (pill) pill.textContent = qty === 1 ? 'For 1 unit' : 'For ' + qty + ' units';
        var w = document.getElementById('esv-weight');
        var p = document.getElementById('esv-plastic');
        var b = document.getElementById('esv-bottles');
        var c = document.getElementById('esv-co2');
        var l = document.getElementById('esv-land');
        var wa = document.getElementById('esv-water');
        if (w) w.textContent = (310 * qty).toLocaleString('en-IN') + ' gms';
        if (p) p.textContent = (420 * qty).toLocaleString('en-IN') + ' g';
        if (b) b.textContent = (180 * qty).toLocaleString('en-IN') + ' bottles / yr';
        if (c) c.textContent = (14.8 * qty).toFixed(1) + ' kg';
        if (l) l.textContent = (0.18 * qty).toFixed(2) + ' sq m';
        if (wa) wa.textContent = (0.42 * qty).toFixed(2) + ' kl';
      }

      document.getElementById('qty-inc').addEventListener('click', function () {
        qty += 1;
        qtyVal.textContent = qty;
        updatePriceLabel();
      });
      document.getElementById('qty-dec').addEventListener('click', function () {
        if (qty > 1) {
          qty -= 1;
          qtyVal.textContent = qty;
          updatePriceLabel();
        }
      });
      addBtn.addEventListener('click', function () {
        bagCount.textContent = parseInt(bagCount.textContent || '2', 10) + qty;
      });

      var stockBadge = document.getElementById('stock-badge');
      var stockDot = document.getElementById('stock-dot');
      var stockLabel = document.getElementById('stock-label');
      if (stockBadge && stockDot && stockLabel) {
        stockBadge.addEventListener('click', function () {
          var isInStock = stockBadge.getAttribute('data-stock') === 'in';
          if (isInStock) {
            stockBadge.setAttribute('data-stock', 'out');
            stockBadge.classList.remove('text-stock-in');
            stockBadge.classList.add('text-error');
            stockDot.classList.remove('bg-stock-in', 'dot-blink');
            stockDot.classList.add('bg-error');
            stockLabel.textContent = 'Out of Stock · 500 ml';
          } else {
            stockBadge.setAttribute('data-stock', 'in');
            stockBadge.classList.remove('text-error');
            stockBadge.classList.add('text-stock-in');
            stockDot.classList.remove('bg-error');
            stockDot.classList.add('bg-stock-in', 'dot-blink');
            stockLabel.textContent = 'In Stock · 500 ml';
          }
        });
      }
    })();`);
      fn();
    } catch (err) {
      console.error('Page interaction init error:', err);
    }
    return () => {
      cleanupFns.forEach((f) => f());
    };
  }, []);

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
        <a href="/dashboard" className="font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Tribe Portal</a>
        <a href="/shop" className="font-label text-label-lg text-deep-evergreen font-bold underline underline-offset-8 decoration-2 decoration-terracotta-deep">Collections</a>
      </nav>

      <div className="flex items-center gap-gutter-sm">
        <a href="/checkout" aria-label="Shopping Bag" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-surface-lowest text-deep-evergreen border border-soft-border hover:bg-warm-stone transition-colors duration-state-change">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">shopping_bag</span>
          <span role="status" className="inline-flex items-center justify-center min-w-6 h-5 px-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta">
            <span id="pdp-bag-count" className="font-label text-label-sm tabular-nums">2</span>
          </span>
        </a>
        <a href="/auth" className="hidden sm:inline-flex items-center gap-gutter-xs rounded-full bg-deep-evergreen text-on-deep-evergreen px-gutter-lg py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
          <span>Sign In</span>
        </a>
      </div>
    </div>
  </header>

  <main>
    
    <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-gutter-lg">
      <a href="/shop" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-muted-slate hover:text-deep-evergreen transition-colors duration-state-change">
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
        <span>Back to Collections</span>
      </a>
    </div>

    
    <section className="py-gutter-xl lg:py-section">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-16 items-start">

        
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="rounded-2xl bg-surface-lowest border border-soft-border overflow-hidden aspect-square">
            <img id="main-product-img" src="/images/img-ecc8d4a30c53.png" alt="Insulated Flask with Bamboo Lid, 500 ml" className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-gutter-md">
            <button type="button" data-img="/images/product-image_1.png" className="thumb-btn rounded-xl overflow-hidden border-2 border-deep-evergreen bg-surface-lowest aspect-square">
              <img src="/images/product-image_1.png" alt="Flask studio view" className="w-full h-full object-cover" />
            </button>
            <button type="button" data-img="/images/img-0f8a88deeb8d.png" className="thumb-btn rounded-xl overflow-hidden border border-soft-border bg-surface-lowest aspect-square">
              <img src="/images/img-0f8a88deeb8d.png" alt="Jute sleeve bottle view" className="w-full h-full object-cover" />
            </button>
            <button type="button" data-img="/images/img-977ba54ca5bc.png" className="thumb-btn rounded-xl overflow-hidden border border-soft-border bg-surface-lowest aspect-square">
              <img src="/images/img-977ba54ca5bc.png" alt="Infuser bottle view" className="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        
        <div className="lg:col-span-6 flex flex-col gap-gutter-xl lg:pt-gutter-sm">
          <div className="flex flex-col gap-gutter-md pb-gutter-lg border-b border-soft-border">
            <div className="flex items-center gap-gutter-sm">
              <button type="button" id="stock-badge" data-stock="in" title="Click to preview In Stock / Out of Stock" className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-stock-in uppercase tracking-wider cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-evergreen rounded-sm">
                <span id="stock-dot" className="w-2 h-2 rounded-full bg-stock-in dot-blink" aria-hidden="true"></span>
                <span id="stock-label">In Stock · 500 ml</span>
              </button>
            </div>

            <h1 className="font-display text-display-md-mobile lg:text-display-md text-deep-evergreen text-balance">
              Insulated Flask with <span className="serif-accent text-terracotta-deep">Natural Lid</span>
            </h1>

            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              <span className="font-metric text-metric-xl-mobile lg:text-metric-md text-deep-evergreen tabular-nums">₹1,199</span>
              <span className="font-body text-body-md text-muted-slate">Inclusive of all taxes · Free plastic-free shipping</span>
            </div>
          </div>

          <p className="font-body text-body-lg text-muted-slate text-pretty leading-relaxed">
            Double-wall 304 stainless steel with a natural lid and leak-proof seal. Keeps chai hot for 12 hours and water crisp for 24 hours.
          </p>

          
          <div className="grid grid-cols-2 gap-gutter-lg py-gutter-md border-y border-soft-border">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px] text-sage-dark" aria-hidden="true">thermostat</span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-muted-slate">Thermal Hold</span>
                <span className="font-title text-title-md text-deep-evergreen tabular-nums">12h Hot / 24h Cold</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px] text-terracotta-deep" aria-hidden="true">eco</span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-muted-slate">Yearly Impact</span>
                <span className="font-title text-title-md text-deep-evergreen tabular-nums">180 Bottles Saved</span>
              </div>
            </div>
          </div>

          
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <div className="inline-flex items-center rounded-full bg-surface-lowest border border-soft-border px-gutter-sm py-gutter-xs">
                <button type="button" id="qty-dec" aria-label="Decrease quantity" className="w-9 h-9 rounded-full hover:bg-warm-stone flex items-center justify-center text-deep-evergreen">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">remove</span>
                </button>
                <span id="qty-val" className="w-10 text-center font-metric text-title-md text-deep-evergreen tabular-nums">1</span>
                <button type="button" id="qty-inc" aria-label="Increase quantity" className="w-9 h-9 rounded-full hover:bg-warm-stone flex items-center justify-center text-deep-evergreen">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
                </button>
              </div>

              <button type="button" id="pdp-add-btn" className="flex-1 inline-flex items-center justify-center gap-gutter-sm rounded-full bg-terracotta-cta text-on-terracotta px-gutter-xl py-gutter-md font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">shopping_bag</span>
                <span>Add to Bag — ₹1,199</span>
              </button>
            </div>

            <a href="/checkout" className="inline-flex items-center justify-center rounded-full border border-deep-evergreen text-deep-evergreen hover:bg-deep-evergreen hover:text-on-deep-evergreen px-gutter-xl py-gutter-sm font-label text-label-lg transition-colors duration-state-change">
              <span>Buy Now</span>
            </a>
          </div>

          <div className="pt-gutter-xs flex items-center gap-gutter-sm text-muted-slate">
            <span className="material-symbols-outlined text-[18px] text-sage-dark" aria-hidden="true">verified</span>
            <span className="font-body text-body-md">Ships in 100% recycled kraft packaging · 30-day craft warranty</span>
          </div>
        </div>
      </div>
    </section>

    
    

    
    <section className="py-section bg-warm-stone border-t border-soft-border">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-lg">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-deep-evergreen">
            Pairs Well <span className="serif-accent text-terracotta-deep">With</span>
          </h2>
          <a href="/shop" className="font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep">View All →</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <a href="/shop" className="h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex items-center gap-gutter-md hover:border-deep-evergreen transition-colors duration-state-change">
            <img src="/images/img-7376db469b71.png" alt="Double Wall Glass Mug" className="w-24 h-24 rounded-xl object-cover shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-deep-evergreen">Double Wall Glass Mug</span>
              <span className="font-metric text-label-lg text-terracotta-deep tabular-nums">₹699</span>
            </div>
          </a>

          <a href="/shop" className="h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex items-center gap-gutter-md hover:border-deep-evergreen transition-colors duration-state-change">
            <img src="/images/img-df1db6d8e807.png" alt="Spiral-Bound Natural Diary" className="w-24 h-24 rounded-xl object-contain bg-warm-stone p-2 shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-deep-evergreen">Natural Diary &amp; Pen Set</span>
              <span className="font-metric text-label-lg text-terracotta-deep tabular-nums">₹649</span>
            </div>
          </a>

          <a href="/shop" className="h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex items-center gap-gutter-md hover:border-deep-evergreen transition-colors duration-state-change">
            <img src="/images/product-image_2.png" alt="Refillable Click Pen" className="w-24 h-24 rounded-xl object-cover shrink-0" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-deep-evergreen">Refillable Click Pen</span>
              <span className="font-metric text-label-lg text-terracotta-deep tabular-nums">₹249</span>
            </div>
          </a>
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
          <a href="/dashboard" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Tribe Dashboard</a>
          <a href="/auth" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Sign In / Register</a>
        </div>
      </div>
    </div>
  </footer>
    </div>
  );
}
