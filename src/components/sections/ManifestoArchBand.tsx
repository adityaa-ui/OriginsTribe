'use client';

interface ManifestoArchBandProps {
  onOpenB2B: () => void;
}

export function ManifestoArchBand({ onOpenB2B }: ManifestoArchBandProps) {
  return (
    <section
      id="collaborate"
      data-nav-theme="light"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#EDEBE3] via-[#DCE6DC] to-[#C2D4C5] text-pine-ink"
    >
      {/* Inverted Elliptical Curved Bowl Arch cutting down from Stone Mist */}
      <div className="relative w-full leading-none -mt-px">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[70px] md:h-[115px] w-full fill-stone-mist"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 L1440,22 Q720,145 0,22 Z" />
        </svg>
      </div>

      {/* Atmospheric Painterly Horizon Scene */}
      <div className="relative flex min-h-[78vh] flex-col items-center justify-center px-6 py-24 text-center">
        {/* Soft drifting mist cloud ellipses */}
        <div
          className="pointer-events-none absolute top-[18%] left-[12%] h-24 w-72 rounded-full bg-alabaster/45 blur-3xl animate-cloud-drift"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[26%] right-[14%] h-28 w-80 rounded-full bg-alabaster/35 blur-3xl animate-cloud-drift"
          aria-hidden="true"
        />

        {/* Delicate gliding birds flock */}
        <div className="pointer-events-none absolute top-[16%] inset-x-0 overflow-hidden h-24" aria-hidden="true">
          <svg className="animate-bird-1 w-16 h-6 text-canopy/55" viewBox="0 0 64 24" fill="none">
            <path d="M2 14 Q9 6 16 14 Q23 6 30 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M36 9 Q41 4 46 9 Q51 4 56 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <svg className="animate-bird-2 w-12 h-5 text-canopy/40 mt-2" viewBox="0 0 64 24" fill="none">
            <path d="M8 14 Q14 7 20 14 Q26 7 32 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>

        {/* Centered Focal Copy */}
        <div className="relative z-10 max-w-[680px] space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy/75">
            Chennai · Built to Last
          </p>
          <h2 className="font-serif text-[clamp(2.8rem,6.4vw,5.2rem)] font-normal leading-[1.02] tracking-[-0.025em] text-canopy">
            The Origins Standard
          </h2>
          <p className="mx-auto max-w-[520px] text-sm md:text-base text-canopy/80 leading-relaxed">
            Refined daily utility without plastic compromise. Every bottle, brush, notebook, and
            custom welcome kit leaves a lighter footprint than the one it replaces.
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={onOpenB2B}
              className="rounded-full bg-canopy px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-alabaster shadow-[0_12px_30px_rgba(15,34,26,0.22)] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-pine-moss"
            >
              Partner For Corporate Gifting
            </button>
          </div>
        </div>

        {/* Layered Misty Bamboo Hillside Silhouette */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[150px] md:h-[210px] w-full"
          aria-hidden="true"
        >
          <path
            d="M0,120 Q280,55 580,115 T1180,95 T1440,125 L1440,220 L0,220 Z"
            fill="#9EB7A2"
            fillOpacity="0.55"
          />
          <path
            d="M0,148 Q360,88 720,145 T1440,118 L1440,220 L0,220 Z"
            fill="#4E7257"
            fillOpacity="0.55"
          />
          <path
            d="M0,178 Q420,132 880,176 T1440,152 L1440,220 L0,220 Z"
            fill="#1F3B2E"
            fillOpacity="0.88"
          />
        </svg>
      </div>
    </section>
  );
}
