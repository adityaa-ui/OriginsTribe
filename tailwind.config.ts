import type { Config } from 'tailwindcss';
import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Forest Botanical & Warm Linen design system
        alabaster: '#FAF9F5',
        'stone-mist': '#F2F0E8',
        canopy: '#0F221A',
        'pine-moss': '#162B22',
        obsidian: '#0A110E',
        'bamboo-sage': '#6B9470',
        'sunlit-moss': '#9EC485',
        'aged-cedar': '#B86B43',
        'pine-ink': '#131C17',
        'pine-muted': '#526058',
        'linen-ink': '#F2F0E8',
        'linen-muted': '#9EACA3',
        // Peeking category strip
        'cat-bamboo': '#1F3B2E',
        'cat-cedar': '#3B5240',
        'cat-walnut': '#6B5340',
        'cat-clay': '#8F6044',
        'cat-misty': '#2C4A42',
        'cat-bark': '#494238',
        // Legacy tokens retained for secondary routes
        'deep-evergreen': '#0F221A',
        'on-deep-evergreen': '#F2F0E8',
        'evergreen-tint': '#162B22',
        'terracotta-cta': '#B86B43',
        'terracotta-deep': '#9B5633',
        'terracotta-soft': '#F5E7DD',
        'terracotta-glow': '#D99B78',
        'on-terracotta': '#FAF9F5',
        'sage-leaf': '#6B9470',
        'sage-dark': '#1F3B2E',
        'on-sage-dark': '#FAF9F5',
        'alabaster-oat': '#F2F0E8',
        'on-alabaster-oat': '#131C17',
        'warm-stone': '#EBE8DF',
        'oat-sand': '#E2DDD1',
        'surface-lowest': '#FAF9F5',
        'charcoal-ink': '#131C17',
        'muted-slate': '#526058',
        'soft-border': '#DDD8CB',
        error: '#BA1A1A',
        'on-error': '#FFFFFF',
        'stock-in': '#3B7A57',
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta-sans)', 'Plus Jakarta Sans', 'sans-serif'],
        body: ['var(--font-plus-jakarta-sans)', 'Plus Jakarta Sans', 'sans-serif'],
        display: ['var(--font-plus-jakarta-sans)', 'Plus Jakarta Sans', 'sans-serif'],
        serif: ['var(--font-instrument-serif)', 'Instrument Serif', 'Georgia', 'serif'],
        condensed: ['var(--font-barlow-condensed)', 'Barlow Condensed', 'sans-serif'],
        label: ['var(--font-plus-jakarta-sans)', 'Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        xl: '24px',
        '2xl': '32px',
      },
    },
  },
  plugins: [forms, containerQueries],
};

export default config;
