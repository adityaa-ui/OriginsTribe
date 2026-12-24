'use client';

import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function AuthPage() {
  const { totalItems } = useCart();

  useEffect(() => {
    const bagEl = document.getElementById('header-bag-count');
    if (bagEl) bagEl.textContent = String(totalItems);
  }, [totalItems]);

  useEffect(() => {
    const cleanupFns: Array<() => void> = [];
    try {
      const fn = new Function(`(function () {
      var tabs = document.querySelectorAll('.auth-tab');
      var nameField = document.getElementById('signup-name-field');
      var submitLabel = document.getElementById('auth-submit-label');
      var pwInput = document.getElementById('auth-password');
      var togglePw = document.getElementById('toggle-pw');

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var mode = tab.getAttribute('data-auth');
          tabs.forEach(function (t) {
            t.classList.remove('bg-deep-evergreen', 'text-on-deep-evergreen');
            t.classList.add('text-charcoal-ink');
          });
          tab.classList.add('bg-deep-evergreen', 'text-on-deep-evergreen');
          tab.classList.remove('text-charcoal-ink');
          nameField.hidden = mode !== 'signup';
          submitLabel.textContent = mode === 'signup' ? 'Create Tribe Account' : 'Sign In to Origins Tribe';
        });
      });

      togglePw.addEventListener('click', function () {
        var isPw = pwInput.type === 'password';
        pwInput.type = isPw ? 'text' : 'password';
        togglePw.querySelector('span').textContent = isPw ? 'visibility_off' : 'visibility';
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
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
    <a href="/" className="flex items-center gap-gutter-sm">
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-deep-evergreen text-terracotta-glow">
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">spa</span>
      </span>
      <span className="font-display font-bold text-title-md text-deep-evergreen tracking-tight uppercase">Origins Tribe</span>
    </a>
    <a href="/shop" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep">
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
      <span>Back to Store</span>
    </a>
  </div>

  
  <main className="max-w-5xl w-full mx-auto my-gutter-xl">
    <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-soft-border bg-surface-lowest shadow-sm">

      
      <div className="lg:col-span-5 bg-deep-evergreen text-on-deep-evergreen p-gutter-xl flex flex-col justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <span className="inline-flex self-start items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-evergreen-tint text-terracotta-glow">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">eco</span>
            <span className="font-label text-label-sm">Tribe Member Portal</span>
          </span>
          <h1 className="font-display text-headline-lg text-on-deep-evergreen text-balance">
            Track your plastic-free <span className="serif-accent text-terracotta-glow">impact</span> &amp; orders.
          </h1>
          <p className="font-body text-body-md text-on-deep-evergreen opacity-80 text-pretty">
            Join 25,000+ households across India earning Green Credits on every zero-plastic refill and essential.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden border border-evergreen-tint bg-evergreen-tint">
          <img src="/images/img-0f8a88deeb8d.png" alt="Origins Tribe Glass Bottle with Jute Cover" className="w-full h-56 object-cover" />
        </div>
      </div>

      
      <div className="lg:col-span-7 p-gutter-xl lg:p-section flex flex-col gap-gutter-lg justify-center">

        
        <div role="tablist" aria-label="Authentication Mode" className="inline-flex self-start rounded-full bg-warm-stone p-gutter-xs">
          <button type="button" data-auth="signin" className="auth-tab rounded-full bg-deep-evergreen text-on-deep-evergreen px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change">Sign In</button>
          <button type="button" data-auth="signup" className="auth-tab rounded-full text-charcoal-ink px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change">Create Account</button>
        </div>

        <form id="auth-form" className="flex flex-col gap-gutter-md" onSubmit={(e) => e.preventDefault()}>
          <div id="signup-name-field" hidden className="flex flex-col gap-gutter-xs">
            <label htmlFor="auth-name" className="font-label text-label-sm text-muted-slate">Full Name</label>
            <input id="auth-name" type="text" placeholder="Ananya Sharma" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-3 font-body text-body-md text-charcoal-ink focus:border-deep-evergreen focus:ring-deep-evergreen" />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="auth-email" className="font-label text-label-sm text-muted-slate">Email Address</label>
            <input id="auth-email" type="email" defaultValue="ananya@originstribe.com" className="rounded-xl bg-alabaster-oat border border-soft-border px-gutter-md py-3 font-body text-body-md text-charcoal-ink focus:border-deep-evergreen focus:ring-deep-evergreen" />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <label htmlFor="auth-password" className="font-label text-label-sm text-muted-slate">Password</label>
              <a href="#forgot" className="font-label text-label-sm text-terracotta-deep hover:underline">Forgot password?</a>
            </div>
            <div className="relative">
              <input id="auth-password" type="password" defaultValue="••••••••••••" className="w-full rounded-xl bg-alabaster-oat border border-soft-border pl-gutter-md pr-12 py-3 font-body text-body-md text-charcoal-ink focus:border-deep-evergreen focus:ring-deep-evergreen" />
              <button type="button" id="toggle-pw" aria-label="Show password" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-slate hover:text-deep-evergreen">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">visibility</span>
              </button>
            </div>
          </div>

          <a href="/dashboard" id="auth-submit-btn" className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-terracotta-cta text-on-terracotta px-gutter-xl py-gutter-md font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5">
            <span id="auth-submit-label">Sign In to Origins Tribe</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </a>
        </form>

        
        <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-soft-border">
          <span className="font-label text-label-sm text-muted-slate text-center uppercase">Or continue with</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <a href="/dashboard" className="rounded-full bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 flex items-center justify-center gap-gutter-xs font-label text-label-lg text-deep-evergreen hover:bg-warm-stone transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">account_circle</span>
              <span>Google Account</span>
            </a>
            <a href="/dashboard" className="rounded-full bg-alabaster-oat border border-soft-border px-gutter-md py-2.5 flex items-center justify-center gap-gutter-xs font-label text-label-lg text-deep-evergreen hover:bg-warm-stone transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">smartphone</span>
              <span>Phone OTP</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </main>

  <footer className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-gutter-sm text-muted-slate">
    <span className="font-body text-label-sm">© Origins Tribe · Patna, Bihar</span>
    <span className="font-body text-label-sm">Plastic-Free Certified Commerce</span>
  </footer>
    </div>
  );
}
