'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ChevronDown,
  Leaf,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { TransitionLink } from '@/components/motion/PageTransitionProvider';
import { CurtainFooterBand } from '@/components/sections/CurtainFooterBand';
import { CorporateInquiryModal } from '@/components/layout/CorporateInquiryModal';

const TIERS = [
  {
    name: 'Tier 1',
    range: '100–299 units',
    multiplier: '2.0× Impact Points',
    perks: 'Standard custom branding, GST invoicing, and plastic-free bulk packing.',
    icon: Package,
  },
  {
    name: 'Tier 2',
    range: '300–999 units',
    multiplier: '2.5× Impact Points',
    perks: 'Priority dispatch plus an order-level Scope 3 estimated ESG report.',
    icon: Leaf,
  },
  {
    name: 'Tier 3',
    range: '1,000+ units',
    multiplier: '3.0× Impact Points',
    perks: 'Dedicated account manager and BRSR-ready CSV/PDF procurement pack.',
    icon: ShieldCheck,
  },
] as const;

const FAQS = [
  {
    q: 'What is the minimum order quantity (MOQ) for bulk orders?',
    a: 'Our corporate gifting tiers begin at 100 units for custom logo engraving and sleeve branding. For select ready-stock 3-In-1 Bamboo Gift Sets (GS14 series), smaller pilot orders starting at 25 units are available on request.',
  },
  {
    q: 'Can we order a sample kit before placing a bulk order?',
    a: 'Yes. You can request a curated ₹499 Sample Kit from any product page to inspect material grain, lid seals, and print quality firsthand. The sample kit amount is adjusted against your confirmed bulk invoice.',
  },
  {
    q: 'Do you offer custom logo laser engraving and custom sleeve packaging?',
    a: 'Yes. We provide precision laser engraving on bamboo flasks, pens, wooden brushes, and desk organizers, plus custom-printed recycled kraft sleeves for gift boxes like the GS14-A through GS14-P sets.',
  },
  {
    q: 'What is the typical production and delivery timeline across India?',
    a: 'Custom-branded bulk orders typically require 12–14 business days from artwork approval to doorstep delivery across India. Non-branded ready-stock orders dispatch within 24–48 business hours from Chennai.',
  },
  {
    q: 'Do we get GST invoices and an ESG / Impact Certificate per order?',
    a: 'Yes. Every B2B order includes a compliant GST tax invoice and an estimated Scope 3 Category 1 impact certificate citing DEFRA 2024 and IPCC AR6 cradle-to-gate conversion factors for internal sustainability reporting.',
  },
  {
    q: 'How do Impact Points and the Carbon Credit Conversion Vault work?',
    a: 'Each order earns Impact Points scaled by volume tier (2.0× to 3.0×). Points can be converted toward third-party verified offsets through accredited registries — we never claim direct BEE CCTS minting or government carbon credit issuance.',
  },
  {
    q: 'What are your payment terms, cancellation policy, and return/replacement terms for damaged items?',
    a: 'Standard bulk orders operate on a 50% advance with artwork sign-off and 50% before dispatch. Cancellations are free before laser engraving starts. Any transit-damaged units are replaced within 7 days of delivery upon sharing unboxing photos.',
  },
] as const;

export default function BulkFaqPage() {
  const { totalItems } = useCart();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [b2bOpen, setB2bOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#F2F0E8] text-[#0F221A]">
      {/* Sticky Minimal Frosted Header */}
      <header className="sticky top-0 z-50 border-b border-[#0F221A]/10 bg-[#FAF9F5]/92 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-sans text-[12px] font-semibold text-[#0F221A] transition-colors hover:text-[#B86B43]"
          >
            <ArrowLeft className="h-4 w-4" />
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

          <TransitionLink
            href="/checkout"
            className="whitespace-nowrap font-sans text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F221A] tabular-nums transition-colors hover:text-[#B86B43]"
          >
            Bag ({totalItems})
          </TransitionLink>
        </div>
      </header>

      <main className="relative z-10 w-full bg-[#F2F0E8]">
        <div className="mx-auto max-w-[1100px] space-y-14 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Clean Hero Header */}
          <header className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 font-sans text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#B86B43]">
              <Building2 className="h-3.5 w-3.5" />
              <span>B2B · Corporate &amp; Institutional</span>
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.6vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#0F221A]">
              Bulk Orders &amp; ESG Procurement FAQ
            </h1>
            <p className="mt-3 font-sans text-[14.5px] leading-relaxed text-[#0F221A]/70">
              Everything your procurement team needs to know about MOQ tiers, custom laser
              engraving, GST invoicing, and Scope 3 impact certificates.
            </p>
          </header>

          {/* Quick Tier Strip (3-Column Warm Alabaster Cards) */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.name}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0F221A]/10 bg-[#FAF9F5] p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#6B9470]/15 text-[#0F221A]">
                        <Icon className="h-4.5 w-4.5 text-[#6B9470]" />
                      </span>
                      <span className="rounded-full bg-[#0F221A]/5 px-2.5 py-1 font-sans text-[10.5px] font-semibold text-[#0F221A] tabular-nums">
                        {tier.range}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-serif text-[1.5rem] leading-tight text-[#0F221A]">
                        {tier.name}
                      </h2>
                      <p className="mt-1 font-sans text-[12px] font-semibold text-[#6B9470] tabular-nums">
                        {tier.multiplier}
                      </p>
                    </div>
                  </div>
                  <p className="font-sans text-[12.5px] leading-relaxed text-[#0F221A]/70">
                    {tier.perks}
                  </p>
                </div>
              );
            })}
          </section>

          {/* Interactive FAQ Accordion */}
          <section className="space-y-3">
            <h2 className="mb-6 text-center font-serif text-[clamp(1.8rem,3vw,2.4rem)] text-[#0F221A]">
              Frequently Asked Questions
            </h2>

            {FAQS.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#0F221A]/10 bg-[#FAF9F5]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : idx)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-sans text-[14px] font-semibold text-[#0F221A] transition-colors hover:text-[#B86B43]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0F221A]/65 transition-transform duration-200 ${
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
                        <p className="border-t border-[#0F221A]/8 px-6 pb-5 pt-4 font-sans text-[13.5px] leading-relaxed text-[#0F221A]/75">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </section>

          {/* Bottom Dark Canopy CTA Banner */}
          <section className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0F221A] p-8 text-[#FAF9F5] shadow-[0_20px_50px_rgba(10,17,14,0.16)] md:flex-row md:items-center md:p-10">
            <div className="max-w-xl space-y-2">
              <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#9EC485]">
                Custom Corporate Procurement
              </p>
              <h2 className="font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-normal leading-[1.12] text-[#FAF9F5]">
                Need a custom quote for 100 to 5,000+ units?
              </h2>
              <p className="font-sans text-[13.5px] text-[#FAF9F5]/75">
                Share your timeline, logo files, and quantity range — our Chennai team responds
                within 1 business day.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={() => setB2bOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B86B43] px-6 py-3.5 font-sans text-[12.5px] font-semibold text-[#FAF9F5] transition-colors hover:bg-[#a35c37]"
              >
                <span>Request Bulk RFQ</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <TransitionLink
                href="/shop?category=gift-sets"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FAF9F5]/25 px-6 py-3.5 font-sans text-[12.5px] font-semibold text-[#FAF9F5] transition-colors hover:bg-[#FAF9F5]/10"
              >
                <span>Explore Gift Sets</span>
                <ArrowRight className="h-4 w-4" />
              </TransitionLink>
            </div>
          </section>
        </div>
      </main>

      <CurtainFooterBand variant="static" onOpenB2B={() => setB2bOpen(true)} />

      <CorporateInquiryModal open={b2bOpen} initialProduct="" onClose={() => setB2bOpen(false)} />
    </div>
  );
}
