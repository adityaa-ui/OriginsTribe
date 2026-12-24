'use client';

import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function ShopPage() {
  const { totalItems } = useCart();

  useEffect(() => {
    const bagEl = document.getElementById('header-bag-count');
    if (bagEl) bagEl.textContent = String(totalItems);
  }, [totalItems]);

  useEffect(() => {
    const cleanupFns: Array<() => void> = [];
    try {
      const fn = new Function(`(function () {
      var pills = document.querySelectorAll('.cat-pill');
      var cards = document.querySelectorAll('.product-card');
      var searchInput = document.getElementById('catalog-search');
      var bagCountEl = document.getElementById('header-bag-count');
      var addBtns = document.querySelectorAll('.add-bag-btn');
      var activeFilter = 'all';

      function applyFilters() {
        var q = (searchInput ? searchInput.value : '').toLowerCase().trim();
        cards.forEach(function (card) {
          var cat = card.getAttribute('data-category');
          var name = (card.getAttribute('data-name') || '').toLowerCase();
          var matchesCat = activeFilter === 'all' || cat === activeFilter;
          var matchesSearch = !q || name.indexOf(q) !== -1;
          card.hidden = !(matchesCat && matchesSearch);
        });
      }

      pills.forEach(function (pill) {
        pill.addEventListener('click', function () {
          activeFilter = pill.getAttribute('data-filter');
          pills.forEach(function (p) {
            p.classList.remove('bg-deep-evergreen', 'text-on-deep-evergreen');
            p.classList.add('bg-surface-lowest', 'text-charcoal-ink', 'border', 'border-soft-border');
          });
          pill.classList.add('bg-deep-evergreen', 'text-on-deep-evergreen');
          pill.classList.remove('bg-surface-lowest', 'text-charcoal-ink', 'border', 'border-soft-border');
          applyFilters();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
      }

      addBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var count = parseInt(bagCountEl.textContent || '2', 10) + 1;
          bagCountEl.textContent = count;
          var label = btn.querySelector('span:last-child');
          if (label) {
            label.textContent = 'Added';
            setTimeout(function () { label.textContent = 'Add to Bag'; }, 1200);
          }
        });
      });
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
        <a href="#catalog-grid" aria-current="page" className="font-label text-label-lg text-deep-evergreen font-bold underline underline-offset-8 decoration-2 decoration-terracotta-deep">Collections</a>
      </nav>

      <div className="flex items-center gap-gutter-sm">
        <a href="/checkout" aria-label="Shopping Bag" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-surface-lowest text-deep-evergreen border border-soft-border hover:bg-warm-stone transition-colors duration-state-change">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">shopping_bag</span>
          <span role="status" className="inline-flex items-center justify-center min-w-6 h-5 px-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta">
            <span id="header-bag-count" className="font-label text-label-sm tabular-nums">2</span>
          </span>
        </a>
        <a href="/auth" className="hidden sm:inline-flex items-center gap-gutter-xs rounded-full bg-deep-evergreen text-on-deep-evergreen px-gutter-lg py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
          <span>Sign In</span>
        </a>
      </div>
    </div>
  </header>

  <main>
    
    <section className="bg-gradient-to-b from-oat-sand via-warm-stone to-alabaster-oat border-b border-soft-border py-section">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <span className="inline-flex self-start items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-lowest text-deep-evergreen border border-soft-border">
            <span className="material-symbols-outlined text-[15px] text-sage-dark" aria-hidden="true">eco</span>
            <span className="font-label text-label-sm">10 Verified Plastic-Free Essentials</span>
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-deep-evergreen text-balance">
            Everyday Goods Crafted for <span className="serif-accent text-terracotta-deep">Circular Living.</span>
          </h1>
          <p className="font-body text-body-lg text-muted-slate max-w-prose text-pretty">
            Explore our complete range of insulated hydration, borosilicate glassware, natural desk tools, and zero-plastic personal care.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-gutter-md">
          <div className="rounded-xl bg-surface-lowest border border-soft-border px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-muted-slate uppercase">Plastic Diverted / Order</span>
            <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">~420 g</span>
          </div>
          <div className="rounded-xl bg-deep-evergreen text-on-deep-evergreen px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-terracotta-glow uppercase">Dispatch</span>
            <span className="font-metric text-metric-md text-on-deep-evergreen">24h India-Wide</span>
          </div>
        </div>
      </div>
    </section>

    
    <section id="catalog-grid" className="py-section">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">

        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md pb-gutter-md border-b border-soft-border">
          <div role="tablist" aria-label="Product Categories" className="flex flex-wrap items-center gap-gutter-sm">
            <button type="button" data-filter="all" className="cat-pill rounded-full bg-deep-evergreen text-on-deep-evergreen px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change">All Goods (10)</button>
            <button type="button" data-filter="hydration" className="cat-pill rounded-full bg-surface-lowest text-charcoal-ink border border-soft-border hover:bg-warm-stone px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change">Bottles &amp; Mugs</button>
            <button type="button" data-filter="desk" className="cat-pill rounded-full bg-surface-lowest text-charcoal-ink border border-soft-border hover:bg-warm-stone px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change">Desk &amp; Stationery</button>
            <button type="button" data-filter="care" className="cat-pill rounded-full bg-surface-lowest text-charcoal-ink border border-soft-border hover:bg-warm-stone px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change">Personal Care</button>
            <button type="button" data-filter="gifting" className="cat-pill rounded-full bg-surface-lowest text-charcoal-ink border border-soft-border hover:bg-warm-stone px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change">Gifting &amp; Accents</button>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <label htmlFor="catalog-search" className="sr-only">Search products</label>
            <div className="relative flex-1 sm:w-64">
              <span className="material-symbols-outlined text-[18px] text-muted-slate absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">search</span>
              <input id="catalog-search" type="search" placeholder="Search bottles, brushes..." className="w-full rounded-full bg-surface-lowest border border-soft-border pl-10 pr-4 py-2 font-body text-body-md text-charcoal-ink focus:border-deep-evergreen focus:ring-deep-evergreen" />
            </div>
          </div>
        </div>

        
        <div id="product-cards" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">

          
          <article data-category="hydration" data-name="Insulated Flask Bamboo Lid 500ml" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/shop-image_1.png" alt="Insulated Flask with Bamboo Lid, 500 ml" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark tabular-nums">Saves 420g Plastic</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Bottles &amp; Mugs</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Insulated Flask with Bamboo Lid, 500 ml</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Double-wall stainless steel core keeps drinks hot 12h or cold 24h.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹1,199</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="hydration" data-name="Glass Bottle Jute Cover Dori Lid" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/img-0f8a88deeb8d.png" alt="Glass Bottle with Fine Jute Sleeve and Loop Lid" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark tabular-nums">Saves 360g Plastic</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Bottles &amp; Mugs</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Glass Bottle with Fine Jute Sleeve</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Borosilicate glass bottle wrapped in breathable hand-woven jute.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹899</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="hydration" data-name="Double Wall Glass Coffee Mug 350ml" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/img-7376db469b71.png" alt="Double Wall Glass Coffee Mug, 350 ml" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark tabular-nums">Zero-Plastic Brew</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Bottles &amp; Mugs</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Double Wall Glass Coffee Mug, 350 ml</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Hand-blown thermal borosilicate mug that keeps hands cool.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹699</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="hydration" data-name="Double Wall Glass Infuser Bottle 300ml" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/img-977ba54ca5bc.png" alt="Double Wall Glass Infuser Bottle, 300 ml" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark tabular-nums">Loose-Leaf Ready</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Bottles &amp; Mugs</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Double Wall Tea Infuser Bottle, 300 ml</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Integrated stainless mesh filter for loose-leaf tea on the move.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹949</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="desk" data-name="Acoustic Phone Amplifier Dock Desk" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/img-4626b36c6863.png" alt="Natural Wood Acoustic Sound Amplifier and Phone Dock" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark">Zero Electricity</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Desk &amp; Stationery</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Acoustic Sound Amplifier &amp; Phone Dock</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Carved resonant chamber boosts speaker volume naturally without wires.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹1,299</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="desk" data-name="Spiral Bound Natural Diary Notebook Pen" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/img-df1db6d8e807.png" alt="Spiral-Bound Natural Diary and Pen Set" className="w-full h-full object-contain p-4 transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark">Recycled Paper</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Desk &amp; Stationery</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Spiral-Bound Natural Diary &amp; Pen Set</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Hardcover natural grain journal with 160 recycled ivory pages and pen loop.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹649</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="desk" data-name="Signature Refillable Wooden Click Pen" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/shop-image_2.png" alt="Signature Refillable Wooden Click Pen" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark">Refillable Barrel</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Desk &amp; Stationery</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Signature Refillable Click Pen</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Balanced natural barrel with brushed steel clip and replaceable ink cartridge.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹249</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="care" data-name="Stripe Grain Paddle Hair Brush" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/img-7eafc5a3177f.png" alt="Stripe-Grain Natural Paddle Hair Brush" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark">Anti-Static Pins</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Personal Care</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Stripe-Grain Paddle Hair Brush</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Gentle rounded bristles massage scalp and distribute natural oils without static.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹499</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="care" data-name="Oval Cushion Detangling Hair Brush" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/shop-image_3.png" alt="Oval Cushion Detangling Hair Brush, Large" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark">Zero Plastic</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Personal Care</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Oval Cushion Detangling Hair Brush</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Wide ergonomic oval paddle crafted for effortless everyday detangling.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹549</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

          
          <article data-category="gifting" data-name="Brushed Steel Wood Keychain Gift" className="product-card h-full rounded-2xl bg-surface-lowest border border-soft-border p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <a href="/product" className="block relative rounded-xl bg-warm-stone overflow-hidden aspect-square">
                <img src="/images/img-a8321cc18f84.png" alt="Brushed Steel and Natural Wood Keychain" className="w-full h-full object-cover transition-transform duration-card-reveal hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs rounded-full bg-surface-lowest px-gutter-sm py-gutter-xs border border-soft-border">
                  <span className="font-label text-label-sm text-sage-dark">Custom Engravable</span>
                </span>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-terracotta-deep uppercase">Gifting &amp; Accents</span>
                <a href="/product" className="font-display text-headline-md text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">Brushed Steel &amp; Wood Keychain</a>
                <p className="font-body text-body-md text-muted-slate text-pretty">Minimalist everyday carry token ideal for corporate and personal gifting.</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-soft-border">
              <span className="font-metric text-metric-md text-deep-evergreen tabular-nums">₹349</span>
              <button type="button" className="add-bag-btn inline-flex items-center gap-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta px-gutter-md py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add_shopping_cart</span>
                <span>Add to Bag</span>
              </button>
            </div>
          </article>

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
          <a href="/checkout" className="inline-flex items-center gap-gutter-sm rounded-full bg-terracotta-cta text-on-terracotta px-gutter-lg py-gutter-sm font-label text-label-lg">
            <span>Proceed to Checkout</span>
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
          <a href="#catalog-grid" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Bottles &amp; Mugs</a>
          <a href="#catalog-grid" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Desk &amp; Stationery</a>
          <a href="#catalog-grid" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Personal Care</a>
        </div>
        <div className="md:col-span-4 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-terracotta-glow uppercase">Account &amp; Impact</span>
          <a href="/dashboard" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Tribe Dashboard</a>
          <a href="/auth" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Sign In / Register</a>
          <a href="/#radial-impact" className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100">Substitution Ledger</a>
        </div>
      </div>
    </div>
  </footer>
    </div>
  );
}
