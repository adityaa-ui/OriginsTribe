'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Link, { type LinkProps } from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';

interface PageTransitionContextValue {
  navigateWithCurtain: (href: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigateWithCurtain: () => {},
  isTransitioning: false,
});

const WORDMARK_LETTERS = 'ORIGINS TRIBE®'.split('');

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [stage, setStage] = useState<'idle' | 'entering' | 'holding' | 'exiting'>('idle');
  const timersRef = useRef<number[]>([]);
  const pendingHrefRef = useRef<string | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Ensure curtain exits once new route settles
  useEffect(() => {
    if (stage === 'holding' && pendingHrefRef.current) {
      pendingHrefRef.current = null;
      const t = window.setTimeout(() => {
        setStage('exiting');
        const t2 = window.setTimeout(() => setStage('idle'), 480);
        timersRef.current.push(t2);
      }, 120);
      timersRef.current.push(t);
    }
  }, [pathname, stage]);

  const navigateWithCurtain = useCallback(
    (href: string) => {
      if (!href) return;
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion || href.startsWith('#') || href.startsWith('http')) {
        if (href.startsWith('#')) {
          const el = document.querySelector(href);
          el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        } else {
          router.push(href);
        }
        return;
      }

      // Same path quick skip
      if (href === pathname) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      clearTimers();
      pendingHrefRef.current = href;
      setStage('entering');

      const t1 = window.setTimeout(() => {
        setStage('holding');
        router.push(href);
      }, 360);

      // Safety fallback in case pathname effect doesn't trigger
      const tFallback = window.setTimeout(() => {
        setStage('exiting');
        const tDone = window.setTimeout(() => setStage('idle'), 480);
        timersRef.current.push(tDone);
      }, 920);

      timersRef.current.push(t1, tFallback);
    },
    [pathname, router]
  );

  return (
    <PageTransitionContext.Provider
      value={{
        navigateWithCurtain,
        isTransitioning: stage !== 'idle',
      }}
    >
      {children}

      <AnimatePresence>
        {stage !== 'idle' ? (
          <motion.div
            key="ot-route-curtain"
            aria-hidden="true"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={
              stage === 'exiting'
                ? { clipPath: 'inset(0% 0% 100% 0%)' }
                : { clipPath: 'inset(0% 0% 0% 0%)' }
            }
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{
              duration: stage === 'exiting' ? 0.46 : 0.36,
              ease: [0.76, 0, 0.24, 1],
            }}
            style={{
              backgroundColor: 'var(--ot-curtain-bg)',
              color: 'var(--ot-curtain-ink)',
            }}
            className="fixed inset-0 z-[130] flex items-center justify-center pointer-events-none select-none"
          >
            <div className="flex items-center justify-center overflow-hidden px-4">
              {WORDMARK_LETTERS.map((ch, idx) => (
                <motion.span
                  key={`${ch}-${idx}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={
                    stage === 'holding' || stage === 'exiting'
                      ? { opacity: 0, y: -14 }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{
                    duration: 0.26,
                    delay: idx * 0.014,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-sans text-[clamp(1.6rem,4.5vw,3.8rem)] font-bold uppercase tracking-[-0.02em] leading-none"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

interface TransitionLinkProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  title?: string;
  'aria-label'?: string;
  'data-ot-cursor'?: string;
}

export function TransitionLink({
  href,
  children,
  className,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const { navigateWithCurtain } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const target = typeof href === 'string' ? href : href.pathname || '';
    if (!target || target.startsWith('http') || target.startsWith('mailto:') || target.startsWith('#')) {
      return;
    }

    e.preventDefault();
    navigateWithCurtain(target);
  };

  return (
    <Link href={href} className={className} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
