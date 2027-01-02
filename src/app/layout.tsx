import type { Metadata } from 'next';
import { Instrument_Serif, Barlow_Condensed, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { PageTransitionProvider } from '@/components/motion/PageTransitionProvider';
import { ViewMoreCursor } from '@/components/motion/ViewMoreCursor';
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from '@vercel/speed-insights/next';
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Origins Tribe — Sustainable Bamboo & Eco-Living Essentials',
  description:
    'Chennai-based sustainable bamboo and eco-living brand where product utility and sustainability are permanently fused. Explore bottles, wooden hair brushes, notebooks, desk accessories, pens, and corporate eco gifting.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-ot-theme="cedar"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${barlowCondensed.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ot-theme-v1');if(t==='obsidian'||t==='linen'||t==='cedar'){document.documentElement.setAttribute('data-ot-theme',t);}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-stone-mist text-pine-ink font-sans antialiased selection:bg-aged-cedar selection:text-alabaster">
        <ThemeProvider>
          <CartProvider>
            <PageTransitionProvider>
              {children}
              <ViewMoreCursor />
            </PageTransitionProvider>
          </CartProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
