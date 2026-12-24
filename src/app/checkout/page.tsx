'use client';

import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const { totalItems } = useCart();

  useEffect(() => {
    const bagEl = document.getElementById('header-bag-count');
    if (bagEl) bagEl.textContent = String(totalItems);
  }, [totalItems]);

  useEffect(() => {
    const cleanupFns: Array<() => void> = [];
    try {
      const fn = new Function(`(function () {
      var prices = [1199, 649];
      var qtys = [1, 1];
      var weights = [310, 180];
      var plastics = [420, 220];
      var co2s = [14.8, 0.9];
      var waters = [0.42, 0.05];
      var lands = [0.18, 0.06];

      function popEl(el) {
        if (!el) return;
        el.classList.remove('esv-updated');
        void el.offsetWidth;
        el.classList.add('esv-updated');
      }

      function recalc() {
        var sub = prices[0] * qtys[0] + prices[1] * qtys[1];
        var totalItems = qtys[0] + qtys[1];
        var totalWeight = weights[0] * qtys[0] + weights[1] * qtys[1];
        var totalPlastic = plastics[0] * qtys[0] + plastics[1] * qtys[1];
        var totalCo2 = co2s[0] * qtys[0] + co2s[1] * qtys[1];
        var totalWater = waters[0] * qtys[0] + waters[1] * qtys[1];
        var totalLand = lands[0] * qtys[0] + lands[1] * qtys[1];

        document.getElementById('price-0').textContent = '₹' + (prices[0] * qtys[0]).toLocaleString('en-IN');
        document.getElementById('price-1').textContent = '₹' + (prices[1] * qtys[1]).toLocaleString('en-IN');
        document.getElementById('bag-count-heading').textContent = 'Your Bag (' + totalItems + ' Items)';
        document.getElementById('summary-weight-pill').textContent = totalWeight.toLocaleString('en-IN') + ' gms · ' + totalItems + ' items';
        document.getElementById('summary-subtotal').textContent = '₹' + sub.toLocaleString('en-IN');
        document.getElementById('summary-total').textContent = '₹' + sub.toLocaleString('en-IN');
        document.getElementById('pay-btn-label').textContent = 'Pay ₹' + sub.toLocaleString('en-IN');

        var elPlastic = document.getElementById('total-esv-plastic');
        var elCo2 = document.getElementById('total-esv-co2');
        var elWater = document.getElementById('total-esv-water');
        var elLand = document.getElementById('total-esv-land');
        var elCredits = document.getElementById('total-carbon-credits');
        var bar = document.getElementById('esv-progress-bar');

        elPlastic.textContent = totalPlastic.toLocaleString('en-IN') + ' g';
        elCo2.textContent = totalCo2.toFixed(1) + ' kg';
        elWater.textContent = totalWater.toFixed(2) + ' kl';
        elLand.textContent = totalLand.toFixed(2) + ' sq m';
        if (elCredits) elCredits.textContent = '+' + totalCo2.toFixed(1) + ' Credits';

        if (bar) {
          var pct = Math.min(100, 50 + totalItems * 11);
          bar.style.width = pct + '%';
        }
        [elPlastic, elCo2, elWater, elLand, elCredits].forEach(popEl);
      }

      document.querySelectorAll('.cart-qty-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-item'), 10);
          var delta = parseInt(btn.getAttribute('data-delta'), 10);
          if (qtys[idx] + delta >= 1) {
            qtys[idx] += delta;
            document.getElementById('qty-' + idx).textContent = qtys[idx];
            recalc();
          }
        });
      });

      var payBtns = document.querySelectorAll('.pay-method');
      var payPanels = document.querySelectorAll('.pay-panel');
      payBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var mode = btn.getAttribute('data-pay');
          payBtns.forEach(function (b) {
            b.classList.remove('border-2', 'border-deep-evergreen', 'bg-warm-stone');
            b.classList.add('border', 'border-soft-border', 'bg-alabaster-oat');
          });
          btn.classList.add('border-2', 'border-deep-evergreen', 'bg-warm-stone');
          btn.classList.remove('border', 'border-soft-border', 'bg-alabaster-oat');
          payPanels.forEach(function (p) {
            p.hidden = p.id !== 'pay-' + mode + '-panel';
          });
        });
      });

      document.getElementById('pay-now-btn').addEventListener('click', function () {
        document.getElementById('order-confirmed-banner').hidden = false;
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
      <header className="bg-oat-sand border-b border-soft-border">
    <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
      <a href="/shop" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change">
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
        <span>Back to Shop</span>
      </a>

      <a href="/" className="flex items-center gap-gutter-sm">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-deep-evergreen text-terracotta-glow">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">spa</span>
        </span>
        <span className="font-display font-bold text-title-md text-deep-evergreen tracking-tight uppercase">Origins Tribe</span>
      </a>

      <div className="hidden sm:inline-flex items-center gap-gutter-xs text-sage-dark">
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">lock</span>
        <span className="font-label text-label-sm">Encrypted Checkout</span>
      </div>
    </div>
  </header>

  <main className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section">
    <div className="flex flex-col gap-gutter-sm pb-gutter-xl">
      <h1 className="font-display text-display-md-mobile lg:text-display-md text-deep-evergreen">
        Complete Your <span className="serif-accent text-terracotta-deep">Plastic-Free</span> Order
      </h1>
      <p className="font-body text-body-md text-muted-slate">Every order ships in 100% recycled kraft packaging with carbon-neutral courier tracking.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">

      
      <div className="lg:col-span-7 flex flex-col gap-gutter-lg">

        
        <section className="rounded-2xl bg-surface-lowest border border-soft-border p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <h2 id="bag-count-heading" className="font-display text-headline-md text-deep-evergreen">Your Bag (2 Items)</h2>
            <span className="font-label text-label-sm text-sage-dark uppercase tracking-wider">Order Preview</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md py-gutter-sm border-b border-soft-border">
            <div className="flex items-center gap-gutter-md">
              <img src="/images/img-ecc8d4a30c53.png" alt="Insulated Flask 500 ml" className="w-20 h-20 rounded-xl object-cover bg-warm-stone shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-deep-evergreen">Insulated Flask with Natural Lid, 500 ml</span>
                <span className="font-body text-body-md text-muted-slate">304 Steel · 310 gms · 12h Hot / 24h Cold</span>
                
              </div>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-gutter-md shrink-0">
              <div className="inline-flex items-center rounded-full bg-warm-stone px-gutter-sm py-gutter-xs">
                <button type="button" data-item="0" data-delta="-1" className="cart-qty-btn w-7 h-7 rounded-full hover:bg-surface-lowest flex items-center justify-center text-deep-evergreen" aria-label="Decrease flask quantity">−</button>
                <span id="qty-0" className="w-7 text-center font-metric text-label-lg tabular-nums">1</span>
                <button type="button" data-item="0" data-delta="1" className="cart-qty-btn w-7 h-7 rounded-full hover:bg-surface-lowest flex items-center justify-center text-deep-evergreen" aria-label="Increase flask quantity">+</button>
              </div>
              <span id="price-0" className="font-metric text-title-md text-deep-evergreen tabular-nums w-20 text-right">₹1,199</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md py-gutter-sm">
            <div className="flex items-center gap-gutter-md">
              <img src="/images/img-df1db6d8e807.png" alt="Spiral-Bound Diary &amp; Pen Set" className="w-20 h-20 rounded-xl object-contain bg-warm-stone p-2 shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-deep-evergreen">Spiral-Bound Natural Diary &amp; Pen Set</span>
                <span className="font-body text-body-md text-muted-slate">100% Recycled Tree-Free Paper · 180 gms</span>
                
              </div>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-gutter-md shrink-0">
              <div className="inline-flex items-center rounded-full bg-warm-stone px-gutter-sm py-gutter-xs">
                <button type="button" data-item="1" data-delta="-1" className="cart-qty-btn w-7 h-7 rounded-full hover:bg-surface-lowest flex items-center justify-center text-deep-evergreen" aria-label="Decrease diary quantity">−</button>
                <span id="qty-1" className="w-7 text-center font-metric text-label-lg tabular-nums">1</span>
                <button type="button" data-item="1" data-delta="1" className="cart-qty-btn w-7 h-7 rounded-full hover:bg-surface-lowest flex items-center justify-center text-deep-evergreen" aria-label="Increase diary quantity">+</button>
              </div>
              <span id="price-1" className="font-metric text-title-md text-deep-evergreen tabular-nums w-20 text-right">₹649</span>
            </div>
          </div>
        </section>

        
        <section className="rounded-2xl bg-surface-lowest border border-soft-border p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-display text-headline-md text-deep-evergreen">Delivery Address</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="ship-name" className="font-label text-label-sm text-muted-slate">Full Name</label>
              <input id="ship-name" type="text" defaultValue="Ananya Sharma" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 font-body text-body-md text-charcoal-ink focus:border-deep-evergreen focus:ring-deep-evergreen" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="ship-phone" className="font-label text-label-sm text-muted-slate">Phone Number</label>
              <input id="ship-phone" type="tel" defaultValue="+91 98350 44120" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 font-body text-body-md text-charcoal-ink tabular-nums focus:border-deep-evergreen focus:ring-deep-evergreen" />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
              <label htmlFor="ship-street" className="font-label text-label-sm text-muted-slate">Street Address</label>
              <input id="ship-street" type="text" defaultValue="42 Boring Road, Near Hartali More" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 font-body text-body-md text-charcoal-ink focus:border-deep-evergreen focus:ring-deep-evergreen" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="ship-city" className="font-label text-label-sm text-muted-slate">City &amp; State</label>
              <input id="ship-city" type="text" defaultValue="Patna, Bihar" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 font-body text-body-md text-charcoal-ink focus:border-deep-evergreen focus:ring-deep-evergreen" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="ship-pin" className="font-label text-label-sm text-muted-slate">PIN Code</label>
              <input id="ship-pin" type="text" defaultValue="800001" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 font-body text-body-md text-charcoal-ink tabular-nums focus:border-deep-evergreen focus:ring-deep-evergreen" />
            </div>
          </div>
        </section>

        
        <section className="rounded-2xl bg-surface-lowest border border-soft-border p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-display text-headline-md text-deep-evergreen">Payment Method</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
            <button type="button" data-pay="upi" className="pay-method rounded-xl border-2 border-deep-evergreen bg-warm-stone p-gutter-md flex items-center gap-gutter-sm text-left">
              <span className="material-symbols-outlined text-[20px] text-deep-evergreen" aria-hidden="true">qr_code_2</span>
              <span className="font-label text-label-lg text-deep-evergreen">UPI / QR</span>
            </button>
            <button type="button" data-pay="card" className="pay-method rounded-xl border border-soft-border bg-alabaster-oat p-gutter-md flex items-center gap-gutter-sm text-left">
              <span className="material-symbols-outlined text-[20px] text-muted-slate" aria-hidden="true">credit_card</span>
              <span className="font-label text-label-lg text-charcoal-ink">Card</span>
            </button>
            <button type="button" data-pay="net" className="pay-method rounded-xl border border-soft-border bg-alabaster-oat p-gutter-md flex items-center gap-gutter-sm text-left">
              <span className="material-symbols-outlined text-[20px] text-muted-slate" aria-hidden="true">account_balance</span>
              <span className="font-label text-label-lg text-charcoal-ink">NetBanking</span>
            </button>
          </div>

          <div id="pay-upi-panel" className="pay-panel rounded-xl bg-warm-stone p-gutter-md flex flex-col gap-gutter-xs">
            <label htmlFor="upi-id" className="font-label text-label-sm text-muted-slate">UPI ID</label>
            <input id="upi-id" type="text" defaultValue="ananya.sharma@okaxis" className="rounded-xl bg-surface-lowest border border-soft-border px-gutter-md py-2.5 font-body text-body-md text-charcoal-ink" />
          </div>

          <div id="pay-card-panel" hidden className="pay-panel grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
              <label htmlFor="card-num" className="font-label text-label-sm text-muted-slate">Card Number</label>
              <input id="card-num" type="text" placeholder="4532 •••• •••• 8814" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 font-metric text-body-md tabular-nums" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="card-exp" className="font-label text-label-sm text-muted-slate">Expiry</label>
              <input id="card-exp" type="text" placeholder="08 / 29" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 font-metric text-body-md tabular-nums" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="card-cvv" className="font-label text-label-sm text-muted-slate">CVV</label>
              <input id="card-cvv" type="password" placeholder="•••" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 font-metric text-body-md tabular-nums" />
            </div>
          </div>

          <div id="pay-net-panel" hidden className="pay-panel rounded-xl bg-warm-stone p-gutter-md font-body text-body-md text-muted-slate">
            You will be redirected to your bank&#39;s secure portal after clicking Pay.
          </div>
        </section>
      </div>

      
      <aside className="lg:col-span-5 rounded-2xl bg-deep-evergreen text-on-deep-evergreen p-gutter-xl flex flex-col gap-gutter-lg sticky top-8">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-headline-md text-on-deep-evergreen">Order Summary</h2>
          <span id="summary-weight-pill" className="font-label text-label-sm text-terracotta-glow tabular-nums">490 gms · 2 items</span>
        </div>

        <div className="flex flex-col gap-gutter-sm border-b border-evergreen-tint pb-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-deep-evergreen opacity-80">Subtotal</span>
            <span id="summary-subtotal" className="font-metric text-title-md tabular-nums">₹1,848</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-deep-evergreen opacity-80">Plastic-Free Kraft Packaging</span>
            <span className="font-label text-label-lg text-terracotta-glow">Free</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-deep-evergreen opacity-80">Carbon-Neutral Courier</span>
            <span className="font-label text-label-lg text-terracotta-glow">Free</span>
          </div>
        </div>

        <div className="flex items-baseline justify-between">
          <span className="font-title text-title-md text-on-deep-evergreen">Total</span>
          <span id="summary-total" className="font-metric text-metric-md text-on-deep-evergreen tabular-nums">₹1,848</span>
        </div>

        
        <div className="rounded-2xl bg-evergreen-tint p-gutter-lg flex flex-col gap-gutter-md border border-sage-dark/40">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-sage-dark text-on-sage-dark shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">eco</span>
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-terracotta-glow uppercase tracking-wider">Total ESV</span>
                <span className="font-body text-label-sm text-on-deep-evergreen opacity-80">Environmental Saving Value</span>
              </div>
            </div>
            <span className="font-label text-label-sm text-on-deep-evergreen opacity-85">100% Plastic-Free</span>
          </div>

          
          <div className="w-full h-1.5 rounded-full bg-deep-evergreen overflow-hidden">
            <div id="esv-progress-bar" className="esv-bar-fill h-full rounded-full bg-terracotta-glow" style={{ width: "72%" }}></div>
          </div>

          
          <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
            <div className="rounded-xl bg-deep-evergreen/60 p-gutter-sm flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-deep-evergreen opacity-75">Plastic Saver</span>
              <span id="total-esv-plastic" className="font-metric text-title-md text-terracotta-glow tabular-nums">640 g</span>
            </div>
            <div className="rounded-xl bg-deep-evergreen/60 p-gutter-sm flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-deep-evergreen opacity-75">CO₂ Saver</span>
              <span id="total-esv-co2" className="font-metric text-title-md text-terracotta-glow tabular-nums">15.7 kg</span>
            </div>
            <div className="rounded-xl bg-deep-evergreen/60 p-gutter-sm flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-deep-evergreen opacity-75">Water Saver</span>
              <span id="total-esv-water" className="font-metric text-title-md text-terracotta-glow tabular-nums">0.47 kl</span>
            </div>
            <div className="rounded-xl bg-deep-evergreen/60 p-gutter-sm flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-deep-evergreen opacity-75">Land Saver</span>
              <span id="total-esv-land" className="font-metric text-title-md text-terracotta-glow tabular-nums">0.24 sq m</span>
            </div>
          </div>

          <div className="rounded-xl bg-deep-evergreen/80 border border-sage-dark/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-terracotta-glow uppercase tracking-wider">Carbon Market</span>
              <span className="font-body text-label-sm text-on-deep-evergreen opacity-80">Verified Carbon Credits Earned</span>
            </div>
            <span id="total-carbon-credits" className="font-metric text-title-md text-on-deep-evergreen tabular-nums">+15.7 Credits</span>
          </div>
        </div>

        <button type="button" id="pay-now-btn" className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-terracotta-cta text-on-terracotta px-gutter-xl py-gutter-md font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">lock</span>
          <span id="pay-btn-label" className="tabular-nums">Pay ₹1,848</span>
        </button>

        <div id="order-confirmed-banner" hidden className="rounded-xl bg-sage-dark text-on-sage-dark p-gutter-md flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">check_circle</span>
          <div className="flex flex-col">
            <span className="font-label text-label-lg">Order #OT-4083 Confirmed</span>
            <a href="/dashboard" className="font-label text-label-sm underline">Track in Tribe Dashboard →</a>
          </div>
        </div>
      </aside>
    </div>
  </main>

  


<iframe data-snapdom-internal aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "0px", width: "0px", height: "0px", border: "0px", visibility: "hidden", pointerEvents: "none" }}></iframe>
    </div>
  );
}
