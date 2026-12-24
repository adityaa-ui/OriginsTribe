'use client';

import { useEffect, useState } from 'react';

interface OdometerCounterProps {
  value: number;
  suffix?: string;
  trigger?: boolean;
  className?: string;
  decimals?: number;
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function OdometerCounter({
  value,
  suffix = '',
  trigger = true,
  className = '',
  decimals = 0,
}: OdometerCounterProps) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setActive(true);
      return;
    }
    if (trigger) {
      const id = requestAnimationFrame(() => setActive(true));
      return () => cancelAnimationFrame(id);
    }
    setActive(false);
  }, [trigger, value]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  const chars = formatted.split('');

  return (
    <span
      className={`inline-flex items-baseline tabular-nums leading-none overflow-hidden ${className}`}
      aria-label={`${formatted}${suffix}`}
    >
      {chars.map((char, idx) => {
        const isDigit = char >= '0' && char <= '9';
        if (!isDigit) {
          return (
            <span key={`sep-${idx}`} className="inline-block">
              {char}
            </span>
          );
        }
        const digit = Number(char);
        const delayMs = idx * 65;

        return (
          <span
            key={`col-${idx}-${chars.length}`}
            className="relative inline-block h-[1em] w-[0.62em] overflow-hidden align-top"
            aria-hidden="true"
          >
            <span
              className="flex flex-col will-change-transform"
              style={{
                transform: active ? `translateY(-${digit * 10}%)` : 'translateY(0%)',
                transition: `transform 1050ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
              }}
            >
              {DIGITS.map((d) => (
                <span
                  key={d}
                  className="flex h-[1em] items-center justify-center leading-none"
                >
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix ? <span className="ml-[0.04em] inline-block">{suffix}</span> : null}
    </span>
  );
}
