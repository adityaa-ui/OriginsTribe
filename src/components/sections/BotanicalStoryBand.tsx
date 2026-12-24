'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, FileText } from 'lucide-react';
import { ScrollLineArt } from '@/components/motion/ScrollLineArt';

gsap.registerPlugin(ScrollTrigger);

export function BotanicalStoryBand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const canopyCopyRef = useRef<HTMLDivElement | null>(null);
  const photoCopyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const svg = svgRef.current;
    if (!section || !svg) return;

    const paths = Array.from(svg.querySelectorAll<SVGGeometryElement>('.draw-path'));

    if (prefersReduced) {
      paths.forEach((p) => {
        p.style.strokeDasharray = 'none';
        p.style.strokeDashoffset = '0';
      });
      return;
    }

    const ctx = gsap.context(() => {
      paths.forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 600;
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });

      tl.to(photoRef.current, { opacity: 0.08, ease: 'none', duration: 0.45 }, 0)
        .to(photoCopyRef.current, { opacity: 0, y: -36, ease: 'none', duration: 0.3 }, 0)
        .to(
          paths,
          {
            strokeDashoffset: 0,
            stagger: 0.025,
            ease: 'none',
            duration: 0.7,
          },
          0.18
        )
        .fromTo(
          canopyCopyRef.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, ease: 'none', duration: 0.35 },
          0.42
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sustainability"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative h-[220vh] w-full bg-canopy text-linen-ink"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-canopy">
        {/* Background sunlit bamboo photograph that fades smoothly into Deep Canopy Green */}
        <div ref={photoRef} className="absolute inset-0 z-0 will-change-[opacity]">
          <img
            src="/images/fusion-image_7.png"
            alt="Sunlit sustainable bamboo craft"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(15,34,26,0.52) 0%, rgba(15,34,26,0.38) 50%, rgba(15,34,26,0.72) 100%)',
            }}
          />
        </div>

        {/* Phase 1 Headline over Photo */}
        <div
          ref={photoCopyRef}
          className="relative z-10 px-6 text-center max-w-[1000px] will-change-transform"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-sunlit-moss">
            Origins Tribe · Philosophy
          </p>
          <h2 className="font-condensed text-[clamp(3.6rem,11vw,9rem)] font-bold uppercase leading-[0.88] tracking-[-0.015em] text-alabaster">
            Sustainability
            <br />
            That{' '}
            <span className="font-serif italic font-normal lowercase tracking-normal text-sunlit-moss">
              is
            </span>{' '}
            Grown
          </h2>
        </div>

        {/* Phase 2 Symmetrical Monoline SVG Artwork */}
        <ScrollLineArt
          ref={svgRef}
          className="absolute inset-0 z-[5] h-full w-full object-contain opacity-90"
        />

        {/* Phase 2 Canopy Copy */}
        <div
          ref={canopyCopyRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center opacity-0 will-change-transform"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bamboo-sage">
            Sustainability
          </p>
          <h2 className="mt-3 font-condensed text-[clamp(2.8rem,7.2vw,6.2rem)] font-bold uppercase leading-[0.92] text-alabaster">
            Positive Impact
            <br />
            From{' '}
            <span className="font-serif italic font-normal lowercase text-sunlit-moss">
              origin
            </span>{' '}
            to{' '}
            <span className="font-serif italic font-normal lowercase text-sunlit-moss">
              home
            </span>
          </h2>
          <p className="mt-6 max-w-[540px] text-sm md:text-base text-linen-muted leading-relaxed">
            Every vessel, brush, notebook, and desk tool is built around rapidly regenerating
            bamboo, durable stainless cores, and unbleached kraft wraps — permanently fusing
            everyday pleasure with measurable plastic displacement.
          </p>
        </div>

        {/* Pinned Floating Bottom-Right Impact Report Card */}
        <a
          href="#telemetry"
          className="group absolute bottom-6 right-5 md:bottom-8 md:right-8 z-20 flex items-center gap-3.5 rounded-[10px] border border-canopy/10 bg-alabaster p-3 text-pine-ink shadow-[0_14px_38px_rgba(0,0,0,0.28)] transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="flex h-12 w-10 shrink-0 -rotate-3 items-center justify-center rounded-[6px] bg-canopy text-sunlit-moss shadow-sm transition-transform group-hover:rotate-0">
            <FileText className="h-5 w-5" />
          </div>
          <div className="pr-1">
            <p className="text-[10px] uppercase tracking-[0.08em] text-pine-muted">
              Impact Snapshot
            </p>
            <p className="text-xs font-semibold text-pine-ink">Download Impact Report</p>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-mist text-canopy group-hover:bg-canopy group-hover:text-alabaster transition-colors">
            <Download className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
