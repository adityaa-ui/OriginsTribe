'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Minus, Plus } from 'lucide-react';
import { PRODUCTS, type Product } from '@/data/products';
import { SUSTAINABILITY_LEDGER_SAMPLE } from '@/data/siteContent';
import { OdometerCounter } from '@/components/motion/OdometerCounter';

interface LiveDataBentoBandProps {
  onSelectProduct: (product: Product) => void;
}

export function LiveDataBentoBand({ onSelectProduct }: LiveDataBentoBandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  const [selectedId, setSelectedId] = useState(PRODUCTS[2]?.id || PRODUCTS[0].id);
  const [quantity, setQuantity] = useState(25);
  const [ledgerMode, setLedgerMode] = useState<'individual' | 'corporate'>('corporate');
  const [scanKey, setScanKey] = useState(0);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];
  const totalPlasticKg = (selectedProduct.plasticSavedGrams * quantity) / 1000;
  const rows = SUSTAINABILITY_LEDGER_SAMPLE[ledgerMode];

  useEffect(() => {
    setScanKey((k) => k + 1);
  }, [selectedId, quantity]);

  const tierLabel =
    quantity >= 250 ? 'Enterprise B2B (MOQ 250+)' : quantity >= 50 ? 'Team / Event Tier' : 'Single / Retail Swap';

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="relative w-full bg-stone-mist paper-grain text-pine-ink pb-24 md:pb-32 pt-6 px-5 md:px-10"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Card: Interactive Unit Impact & Bulk Savings Estimator */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-[18px] border border-canopy/10 bg-alabaster p-6 md:p-7 shadow-[0_8px_28px_rgba(15,34,26,0.05)]">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-pine-muted">
                Impact Estimator
              </p>
              <motion.span
                key={`badge-${scanKey}`}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-1 rounded-full bg-bamboo-sage/15 px-2.5 py-1 text-[10px] font-semibold text-canopy"
              >
                <CheckCircle2 className="h-3 w-3 text-bamboo-sage" />
                Material Verified
              </motion.span>
            </div>

            {/* Product selector */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-canopy/10 bg-stone-mist/60 p-3">
              <button
                type="button"
                onClick={() => onSelectProduct(selectedProduct)}
                className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-alabaster"
              >
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                />
              </button>
              <div className="min-w-0 flex-1">
                <label className="sr-only" htmlFor="estimator-product">
                  Select product
                </label>
                <select
                  id="estimator-product"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full rounded-lg border border-canopy/10 bg-alabaster px-2.5 py-1.5 text-xs font-semibold text-pine-ink focus:border-bamboo-sage focus:ring-0"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[10px] text-pine-muted truncate">
                  {selectedProduct.category}
                </p>
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-pine-muted">Units</span>
              <div className="inline-flex items-center gap-2 rounded-full border border-canopy/15 bg-stone-mist/60 p-1">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - (q > 50 ? 25 : 5)))}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-alabaster hover:bg-canopy hover:text-alabaster transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-12 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(500, q + (q >= 50 ? 25 : 5)))}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-alabaster hover:bg-canopy hover:text-alabaster transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Dark Deep Canopy Progress / Scan Bar */}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-mist">
              <motion.div
                key={`bar-${scanKey}`}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-canopy"
              />
            </div>

            {/* Spec Rows */}
            <div className="space-y-2.5 text-xs border-t border-canopy/10 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-pine-muted">Plastic Avoided / Unit</span>
                <span className="font-semibold tabular-nums">
                  ~{selectedProduct.plasticSavedGrams} g
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-pine-muted">Biodegradation Window</span>
                <span className="font-semibold">{selectedProduct.biodegradeWindow}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-pine-muted">Fulfillment Tier</span>
                <span className="font-semibold text-canopy">{tierLabel}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-baseline justify-between border-t border-canopy/10 pt-4">
            <span className="text-xs uppercase tracking-[0.09em] text-pine-muted">
              Est. Plastic Displaced
            </span>
            <div className="font-sans text-3xl font-semibold text-canopy tabular-nums">
              <OdometerCounter
                value={totalPlasticKg}
                decimals={2}
                suffix=" kg"
                trigger={inView}
              />
            </div>
          </div>
        </div>

        {/* Right Card: Auto-Populating Live Impact Ledger Table */}
        <div className="lg:col-span-7 flex flex-col rounded-[18px] border border-canopy/10 bg-alabaster p-6 md:p-7 shadow-[0_8px_28px_rgba(15,34,26,0.05)]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-canopy/10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-pine-muted">
                Live Impact Ledger (Baseline Sample)
              </p>
              <h3 className="mt-1 font-serif text-2xl text-pine-ink tracking-[-0.015em]">
                Every swap accounted for
              </h3>
            </div>
            <div className="inline-flex rounded-full border border-canopy/10 bg-stone-mist p-1 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setLedgerMode('individual')}
                className={`rounded-full px-3 py-1 transition-colors ${
                  ledgerMode === 'individual'
                    ? 'bg-canopy text-alabaster'
                    : 'text-pine-muted hover:text-pine-ink'
                }`}
              >
                Individual Swaps
              </button>
              <button
                type="button"
                onClick={() => setLedgerMode('corporate')}
                className={`rounded-full px-3 py-1 transition-colors ${
                  ledgerMode === 'corporate'
                    ? 'bg-canopy text-alabaster'
                    : 'text-pine-muted hover:text-pine-ink'
                }`}
              >
                Corporate Gifting
              </button>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-xs">
              <thead>
                <tr className="border-b border-canopy/10 text-[10px] uppercase tracking-[0.1em] text-pine-muted">
                  <th className="py-2.5 font-medium">Partner / Kit</th>
                  <th className="py-2.5 font-medium">Product</th>
                  <th className="py-2.5 font-medium">Category</th>
                  <th className="py-2.5 font-medium text-right">Units</th>
                  <th className="py-2.5 font-medium text-right">Plastic Saved</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => (
                  <motion.tr
                    key={`${ledgerMode}-${row.partner}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-canopy/5 last:border-b-0 hover:bg-stone-mist/50 transition-colors"
                  >
                    <td className="py-3.5 pr-3 font-medium text-pine-ink">{row.partner}</td>
                    <td className="py-3.5 pr-3 text-pine-muted">{row.product}</td>
                    <td className="py-3.5 pr-3">
                      <span className="inline-flex rounded-full bg-bamboo-sage/12 px-2 py-0.5 text-[10px] font-medium text-canopy">
                        {row.category}
                      </span>
                    </td>
                    <td className="py-3.5 text-right tabular-nums font-medium">{row.units}</td>
                    <td className="py-3.5 text-right tabular-nums font-semibold text-bamboo-sage">
                      {row.plasticSavedKg.toFixed(2)} kg
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-auto pt-4 text-[10px] text-pine-muted/80">
            * Sample ledger entries for demonstration. Replace with audited Origins Tribe order
            data in <code className="font-mono">src/data/siteContent.ts</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
