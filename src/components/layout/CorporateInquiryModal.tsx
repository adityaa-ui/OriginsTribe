'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';

interface CorporateInquiryModalProps {
  open: boolean;
  initialProduct?: string;
  onClose: () => void;
}

export function CorporateInquiryModal({
  open,
  initialProduct = '',
  onClose,
}: CorporateInquiryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    quantity: '100',
    notes: initialProduct ? `Interested in: ${initialProduct}` : '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm"
            onClick={resetAndClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[520px] rounded-[24px] border border-canopy/15 bg-alabaster p-7 text-pine-ink shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.09em] text-bamboo-sage">
                  Corporate Gifting · B2B · IndiaMART
                </p>
                <h3 className="mt-1 font-serif text-3xl leading-tight tracking-[-0.02em]">
                  Let&apos;s build your custom bamboo kit.
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close inquiry modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-canopy/15 hover:bg-stone-mist"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-bamboo-sage/30 bg-bamboo-sage/10 p-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-8 w-8 text-bamboo-sage" />
                <p className="font-serif text-2xl text-canopy">Inquiry received.</p>
                <p className="text-xs text-pine-muted leading-relaxed">
                  Thank you, {form.name || 'partner'}. This demo captured your bulk estimate for{' '}
                  <span className="font-semibold tabular-nums">{form.quantity}</span> units. Connect
                  your backend endpoint or IndiaMART callback to dispatch live quotes from Chennai.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-2 rounded-full bg-canopy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-alabaster"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.08em] text-pine-muted">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Aditi Rao"
                      className="mt-1 w-full rounded-xl border border-canopy/15 bg-stone-mist/60 px-3.5 py-2.5 text-sm focus:border-bamboo-sage focus:ring-0"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.08em] text-pine-muted">
                      Company
                    </label>
                    <input
                      required
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Studio Name"
                      className="mt-1 w-full rounded-xl border border-canopy/15 bg-stone-mist/60 px-3.5 py-2.5 text-sm focus:border-bamboo-sage focus:ring-0"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.08em] text-pine-muted">
                      Work Email
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="team@company.in"
                      className="mt-1 w-full rounded-xl border border-canopy/15 bg-stone-mist/60 px-3.5 py-2.5 text-sm focus:border-bamboo-sage focus:ring-0"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.08em] text-pine-muted">
                      Estimated Quantity
                    </label>
                    <input
                      type="number"
                      min="10"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-canopy/15 bg-stone-mist/60 px-3.5 py-2.5 text-sm tabular-nums focus:border-bamboo-sage focus:ring-0"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.08em] text-pine-muted">
                    Kit Notes / Engraving
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Flask + diary + bamboo pen, laser logo engraving..."
                    className="mt-1 w-full rounded-xl border border-canopy/15 bg-stone-mist/60 px-3.5 py-2.5 text-sm focus:border-bamboo-sage focus:ring-0"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <a
                    href="https://www.indiamart.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-aged-cedar hover:underline"
                  >
                    Visit IndiaMART Listing
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="submit"
                    className="rounded-full bg-canopy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-alabaster hover:bg-pine-moss transition-colors"
                  >
                    Request Quote →
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
