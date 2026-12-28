'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function ViewMoreCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isViewMore, setIsViewMore] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cardTrigger = target?.closest?.('[data-ot-cursor="view-more"]');
      setIsViewMore(Boolean(cardTrigger));
    };

    const onLeave = () => {
      setVisible(false);
      setIsViewMore(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none hidden md:block fixed left-0 top-0 z-[115] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <motion.div
        animate={{
          width: isViewMore ? 76 : 8,
          height: isViewMore ? 76 : 8,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 26,
          mass: 0.45,
        }}
        style={{
          backgroundColor: 'var(--ot-cursor-bg)',
          color: 'var(--ot-cursor-ink)',
        }}
        className="flex items-center justify-center rounded-full shadow-[0_6px_20px_rgba(10,17,14,0.22)] overflow-hidden"
      >
        <motion.span
          animate={{ opacity: isViewMore ? 1 : 0, scale: isViewMore ? 1 : 0.7 }}
          transition={{ duration: 0.16 }}
          className="text-[9px] font-bold uppercase tracking-[0.08em] leading-none text-center whitespace-nowrap"
        >
          View More
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
