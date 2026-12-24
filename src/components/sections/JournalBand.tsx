'use client';

import { ArrowRight } from 'lucide-react';
import { JOURNAL_POSTS } from '@/data/siteContent';

export function JournalBand() {
  return (
    <section
      id="journal"
      data-nav-theme="light"
      className="relative w-full bg-stone-mist paper-grain text-pine-ink py-20 md:py-28 px-5 md:px-10 border-t border-canopy/10"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bamboo-sage">
            Field Notes
          </p>
          <h2 className="font-serif text-[clamp(2.6rem,4.5vw,4rem)] font-normal leading-[1.04] tracking-[-0.02em]">
            The Origins Journal
          </h2>
          <p className="font-serif text-lg text-pine-muted leading-snug max-w-[320px]">
            Stories of craft, bamboo science, and mindful living across India.
          </p>
          <div className="pt-2 inline-flex items-center gap-2">
            <a
              href="#editorial-sheet"
              className="rounded-full border border-canopy/15 bg-alabaster px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-pine-ink hover:bg-canopy hover:text-alabaster transition-colors"
            >
              Explore
            </a>
            <a
              href="#editorial-sheet"
              aria-label="Explore journal articles"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-canopy text-alabaster transition-transform hover:translate-x-0.5"
            >
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right 3-Column Staggered Portrait Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {JOURNAL_POSTS.map((post) => (
            <article
              key={post.id}
              className={`group flex flex-col ${post.offsetClass || ''}`}
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[14px] border border-canopy/10 bg-alabaster">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="inline-flex rounded-full border border-bamboo-sage/40 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-canopy">
                  {post.category}
                </span>
                <time className="text-[10px] text-pine-muted tabular-nums">{post.date}</time>
              </div>
              <h3 className="mt-2.5 text-sm font-semibold leading-snug text-pine-ink group-hover:text-canopy transition-colors">
                {post.title}
              </h3>
              <p className="mt-1.5 text-xs text-pine-muted leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
