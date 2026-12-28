'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCTS } from '@/data/products';

/** Flip to false while previewing to replay the intro on every reload */
export const INTRO_ONCE_PER_SESSION = true;

interface IntroLoaderProps {
  onPhaseChange?: (phase: 'loading' | 'flying' | 'done') => void;
}

const CARD_TILTS = [-8, 6, -5, 10, -7, 4];
const CARD_OFFSETS = [
  { x: -24, y: -16 },
  { x: 18, y: -22 },
  { x: -12, y: 14 },
  { x: 26, y: 8 },
  { x: -28, y: -4 },
  { x: 10, y: -14 },
];

const SESSION_KEY = 'ot_intro_seen_v2';
const COUNT_DURATION_MS = 1150;
const CARD_INTERVAL_MS = 180;
const LETTER_EXIT_MS = 280;
const WIPE_DURATION_MS = 520;
const WORDMARK_LETTERS = 'ORIGINS TRIBE'.split('');

export function IntroLoader({ onPhaseChange }: IntroLoaderProps) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<'loading' | 'dissolve' | 'wipe' | 'done'>('done');
  const [progress, setProgress] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const onPhaseChangeRef = useRef(onPhaseChange);
  onPhaseChangeRef.current = onPhaseChange;

  const stackPhotos = useMemo(() => {
    const preferredIds = [
      'ot-bcm-02',
      'ot-whb-01',
      'ot-nb-01',
      'ot-da-01',
      'ot-pen-01',
      'ot-bcm-01',
    ];
    return preferredIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p && p.images[0]))
      .map((p) => ({
        id: p.id,
        src: p.images[0],
        alt: p.name,
        borderColor: p.id === 'ot-bcm-02' || p.id === 'ot-pen-01' ? '#B86B43' : '#FAF9F5',
      }));
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    if (INTRO_ONCE_PER_SESSION) {
      try {
        alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === '1';
      } catch {
        alreadySeen = false;
      }
    }

    if (reducedMotion || alreadySeen) {
      setVisible(false);
      setPhase('done');
      onPhaseChangeRef.current?.('done');
      return;
    }

    if (INTRO_ONCE_PER_SESSION) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    }

    setVisible(true);
    setPhase('loading');
    onPhaseChangeRef.current?.('loading');

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const cardTimer = window.setInterval(() => {
      setCardIndex((prev) => (prev + 1) % stackPhotos.length);
    }, CARD_INTERVAL_MS);

    let rafId = 0;
    let dissolveTimer = 0;
    let wipeTimer = 0;
    let doneTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 2.1);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.clearInterval(cardTimer);
        setProgress(100);
        setPhase('dissolve');

        dissolveTimer = window.setTimeout(() => {
          setPhase('wipe');
          onPhaseChangeRef.current?.('flying');
          document.body.style.overflow = prevOverflow;

          doneTimer = window.setTimeout(() => {
            setPhase('done');
            setVisible(false);
            onPhaseChangeRef.current?.('done');
          }, WIPE_DURATION_MS + 40);
        }, LETTER_EXIT_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearInterval(cardTimer);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(dissolveTimer);
      window.clearTimeout(wipeTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [stackPhotos.length]);

  const formattedCount = String(progress).padStart(3, '0');

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="ot-intro-loader"
          role="presentation"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.14, ease: 'easeOut' } }}
          className="fixed inset-0 z-[120] overflow-hidden bg-[#0A110E] text-[#FAF9F5] select-none"
        >
          {/* Full-width #F2F0E8 panel wiping smoothly upward from bottom edge */}
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={
              phase === 'wipe'
                ? { clipPath: 'inset(0% 0% 0% 0%)' }
                : { clipPath: 'inset(100% 0% 0% 0%)' }
            }
            transition={{
              duration: WIPE_DURATION_MS / 1000,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="pointer-events-none absolute inset-0 z-30 bg-[#F2F0E8]"
          />

          {/* Shuffling Tilted Framed Product Photo Cards */}
          <motion.div
            animate={
              phase === 'dissolve' || phase === 'wipe'
                ? { scale: 0.45, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 h-[220px] w-[178px] sm:h-[268px] sm:w-[216px]"
          >
            {stackPhotos.map((photo, idx) => {
              const isActive = idx === cardIndex;
              const isPrev = idx === (cardIndex - 1 + stackPhotos.length) % stackPhotos.length;
              if (!isActive && !isPrev) return null;

              const tilt = CARD_TILTS[idx % CARD_TILTS.length];
              const offset = CARD_OFFSETS[idx % CARD_OFFSETS.length];

              return (
                <motion.div
                  key={photo.id}
                  initial={{
                    opacity: 0,
                    scale: 0.88,
                    rotate: tilt - 5,
                    x: offset.x,
                    y: offset.y + 12,
                  }}
                  animate={{
                    opacity: isActive ? 0.94 : 0.35,
                    scale: isActive ? 1 : 0.92,
                    rotate: tilt,
                    x: offset.x,
                    y: offset.y,
                  }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    zIndex: isActive ? 2 : 1,
                    border: `3px solid ${photo.borderColor}`,
                  }}
                  className="absolute inset-0 overflow-hidden bg-[#121E18] shadow-[0_26px_54px_rgba(0,0,0,0.55)]"
                >
                  <img src={photo.src} alt="" className="h-full w-full object-cover" />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Centered Bold White ORIGINS TRIBE Wordmark (stagger-dissolves leaving one #B86B43 square dot) */}
          <div className="pointer-events-none relative z-20 flex h-full w-full items-center justify-center">
            <div className="flex items-center gap-[0.02em] px-4">
              {WORDMARK_LETTERS.map((ch, idx) => (
                <motion.span
                  key={`${ch}-${idx}`}
                  animate={
                    phase === 'dissolve' || phase === 'wipe'
                      ? { opacity: 0, y: -16, scale: 0.92 }
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  transition={{
                    duration: 0.22,
                    delay: phase === 'dissolve' ? idx * 0.014 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-sans text-[clamp(2rem,5.4vw,4.6rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-[#FAF9F5] mix-blend-normal drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              ))}

              {/* Signature #B86B43 square accent dot that lingers through dissolve */}
              <motion.span
                animate={
                  phase === 'wipe'
                    ? { scale: 1.4, opacity: 0 }
                    : phase === 'dissolve'
                    ? { scale: 1.35, opacity: 1 }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="ml-2 inline-block h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 bg-[#B86B43]"
              />
            </div>
          </div>

          {/* Monospace / Tabular 000 Counter positioned slightly right of center (~64% horizontal) */}
          <motion.div
            animate={
              phase === 'dissolve' || phase === 'wipe'
                ? { opacity: 0, x: 10 }
                : { opacity: 1, x: 0 }
            }
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: '64%' }}
            className="pointer-events-none absolute top-1/2 z-20 hidden -translate-y-1/2 sm:block pl-12 md:pl-20"
          >
            <span className="font-mono text-[clamp(1.1rem,2vw,1.6rem)] font-semibold tracking-[0.06em] text-[#F2F0E8] tabular-nums">
              {formattedCount}
            </span>
          </motion.div>

          {/* Mobile Counter fallback */}
          <motion.div
            animate={
              phase === 'dissolve' || phase === 'wipe' ? { opacity: 0 } : { opacity: 1 }
            }
            className="pointer-events-none absolute bottom-12 left-1/2 z-20 -translate-x-1/2 sm:hidden"
          >
            <span className="font-mono text-lg font-semibold tracking-[0.08em] text-[#F2F0E8] tabular-nums">
              {formattedCount}
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
