'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';

interface MastheadToLogoProps {
  text?: string;
}

/**
 * Unified giant ORIGINS TRIBE® masthead that stays 100% visible on load
 * (no stuck y:105% mask or detached ®) and continuously scales/lifts
 * upward into the centered SplitNavbar logo crest as you scroll down.
 */
export function MastheadToLogo({ text = 'ORIGINS TRIBE' }: MastheadToLogoProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const hasPulsedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 72%', 'start 6%'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.92], [1, 0.14]);
  const y = useTransform(scrollYProgress, [0, 0.92], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.62, 0.92], [1, 0.96, 0]);
  const filter = useTransform(scrollYProgress, [0, 0.65, 0.94], ['blur(0px)', 'blur(0px)', 'blur(4px)']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReduced) return;
    if (latest >= 0.85 && !hasPulsedRef.current) {
      hasPulsedRef.current = true;
      window.dispatchEvent(new CustomEvent('ot-logo-pulse'));
    } else if (latest < 0.72) {
      hasPulsedRef.current = false;
    }
  });

  return (
    <div
      ref={wrapperRef}
      className="relative flex w-full items-center justify-center py-2 md:py-4 min-h-[clamp(3.6rem,11.8vw,10.5rem)]"
    >
      <motion.div
        style={
          prefersReduced
            ? { color: 'var(--ot-caption)' }
            : {
                scale,
                y,
                opacity,
                filter,
                color: 'var(--ot-caption)',
                transformOrigin: 'center top',
              }
        }
        className="ot-theme-transition inline-flex items-start justify-center whitespace-nowrap select-none will-change-transform"
      >
        <h2 className="font-sans text-[clamp(2.5rem,10.8vw,9.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] inline-flex items-start">
          <span>{text}</span>
          <sup className="ml-[0.06em] mt-[0.06em] text-[0.26em] font-semibold leading-none">®</sup>
        </h2>
      </motion.div>
    </div>
  );
}
