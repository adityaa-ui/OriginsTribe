import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="bg-deep-evergreen text-on-deep-evergreen border-t border-evergreen-tint pt-section pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center border-b border-evergreen-tint pb-section">
          <div className="lg:col-span-8 select-none overflow-hidden">
            <p className="wordmark-footer font-display font-extrabold uppercase text-on-deep-evergreen/65">
              ORIGINS TRIBE
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col items-start gap-gutter-md">
            <h3 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-deep-evergreen text-balance">
              Living plastic-free begins with the{' '}
              <span className="serif-accent text-terracotta-glow">right choice</span>
            </h3>
            <Link
              href="/shop"
              className="inline-flex items-center gap-gutter-sm rounded-full bg-terracotta-cta text-on-terracotta px-gutter-lg py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <span>Browse All Products</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-5 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-terracotta-glow uppercase">
              Studio &amp; Dispatch
            </span>
            <p className="font-body text-body-md text-on-deep-evergreen opacity-85">
              1266 Ramjeechak, Bataganj, Patna, Bihar 800018
            </p>
            <p className="font-body text-body-md text-on-deep-evergreen opacity-85">
              info@originstribe.com
            </p>
          </div>
          <div className="md:col-span-3 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-terracotta-glow uppercase">Shop</span>
            <Link
              href="/shop"
              className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100"
            >
              Dining &amp; Tableware
            </Link>
            <Link
              href="/shop"
              className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100"
            >
              Travel &amp; On-the-Go
            </Link>
            <Link
              href="/shop"
              className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100"
            >
              Personal Care
            </Link>
          </div>
          <div className="md:col-span-4 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-terracotta-glow uppercase">
              Impact &amp; Account
            </span>
            <Link
              href="/#radial-impact"
              className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100"
            >
              Substitution Ledger
            </Link>
            <Link
              href="/dashboard"
              className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100"
            >
              Member Impact Dashboard
            </Link>
            <Link
              href="/auth"
              className="font-body text-body-md text-on-deep-evergreen opacity-80 hover:opacity-100"
            >
              Sign In &amp; Create Account
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
