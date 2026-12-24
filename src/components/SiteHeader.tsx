'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

interface SiteHeaderProps {
  variant?: 'hero' | 'sticky';
}

export function SiteHeader({ variant = 'sticky' }: SiteHeaderProps) {
  const pathname = usePathname();
  const { totalItems } = useCart();

  const wrapperClass =
    variant === 'hero'
      ? 'max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg relative z-20'
      : 'sticky top-0 z-30 bg-oat-sand border-b border-soft-border';

  const innerClass =
    variant === 'hero'
      ? 'contents'
      : 'max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg';

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-deep-evergreen font-bold underline underline-offset-8 decoration-2 decoration-terracotta-deep'
      : 'font-label text-label-lg text-deep-evergreen hover:text-terracotta-deep transition-colors duration-state-change';

  return (
    <div className={wrapperClass}>
      <div className={innerClass}>
        <Link
          href="/"
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-evergreen rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-deep-evergreen text-terracotta-glow">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              spa
            </span>
          </span>
          <span className="font-display font-bold text-title-md text-deep-evergreen tracking-tight uppercase">
            Origins Tribe
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          <Link href="/#about-craft" className={navLinkClass(false)}>
            Craft
          </Link>
          <Link href="/#radial-impact" className={navLinkClass(false)}>
            Our Impact
          </Link>
          <Link href="/#comparison" className={navLinkClass(false)}>
            Compare
          </Link>
          <Link
            href="/dashboard"
            aria-current={pathname === '/dashboard' ? 'page' : undefined}
            className={navLinkClass(pathname === '/dashboard')}
          >
            Tribe Portal
          </Link>
          <Link
            href="/shop"
            aria-current={pathname === '/shop' || pathname === '/product' ? 'page' : undefined}
            className={navLinkClass(pathname === '/shop' || pathname === '/product')}
          >
            Collections
          </Link>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            href="/checkout"
            aria-label="Shopping Bag"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-surface-lowest/90 text-deep-evergreen border border-soft-border hover:bg-warm-stone transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              shopping_bag
            </span>
            <span
              role="status"
              className="inline-flex items-center justify-center min-w-6 h-5 px-gutter-xs rounded-full bg-terracotta-cta text-on-terracotta"
            >
              <span className="font-label text-label-sm tabular-nums">{totalItems}</span>
            </span>
          </Link>
          <Link
            href="/auth"
            className="hidden sm:inline-flex items-center gap-gutter-xs rounded-full bg-deep-evergreen text-on-deep-evergreen px-gutter-lg py-gutter-sm font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5"
          >
            <span>Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
