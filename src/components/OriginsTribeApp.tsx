'use client';

import { useState } from 'react';
import type { CategoryName, Product } from '@/data/products';
import { LenisProvider } from '@/components/motion/LenisProvider';
import { SplitNavbar } from '@/components/layout/SplitNavbar';
import { ProductQuickViewDrawer } from '@/components/layout/ProductQuickViewDrawer';
import { CorporateInquiryModal } from '@/components/layout/CorporateInquiryModal';
import { RitualFinderDrawer } from '@/components/layout/RitualFinderDrawer';
import { IntroLoader } from '@/components/sections/IntroLoader';
import { HeroBand } from '@/components/sections/HeroBand';
import { TopProductShowcase } from '@/components/sections/TopProductShowcase';
import { BotanicalStoryBand } from '@/components/sections/BotanicalStoryBand';
import { TelemetryBand } from '@/components/sections/TelemetryBand';
import { EcosystemBentoBand } from '@/components/sections/EcosystemBentoBand';
import { ParallaxProductCloud } from '@/components/sections/ParallaxProductCloud';
import { LiveDataBentoBand } from '@/components/sections/LiveDataBentoBand';
import { JournalBand } from '@/components/sections/JournalBand';
import { ManifestoArchBand } from '@/components/sections/ManifestoArchBand';
import { CurtainFooterBand } from '@/components/sections/CurtainFooterBand';

export function OriginsTribeApp() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | 'All'>('All');
  const [b2bOpen, setB2bOpen] = useState(false);
  const [b2bProduct, setB2bProduct] = useState('');
  const [finderOpen, setFinderOpen] = useState(false);
  const [introPhase, setIntroPhase] = useState<'loading' | 'flying' | 'done'>('done');

  const openB2B = (productName?: string) => {
    setB2bProduct(productName || '');
    setB2bOpen(true);
  };

  return (
    <LenisProvider>
      <div className="relative min-h-screen w-full bg-obsidian">
        <IntroLoader onPhaseChange={setIntroPhase} />
        <SplitNavbar
          onOpenB2B={() => openB2B()}
          logoHidden={introPhase === 'loading' || introPhase === 'flying'}
        />

        <main className="relative z-10 w-full bg-obsidian">
          {/* Band 1: Full-Bleed Dual-Purpose Hero */}
          <HeroBand
            onSelectProduct={setSelectedProduct}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onOpenB2B={() => openB2B()}
          />

          {/* Band 1.5: Shop By Category, Explore by Sustainability & GS14 Gift Sets */}
          <TopProductShowcase onOpenB2B={openB2B} />

          {/* Band 2: Photo Cross-Fade -> Scroll-Scrubbed Botanical SVG Storytelling */}
          <BotanicalStoryBand />

          {/* Band 3: Forest Obsidian Telemetry & 32-Bar Sweeping Visualizer */}
          <TelemetryBand />

          {/* Band 4: Dark Ecosystem Bento Trio */}
          <EcosystemBentoBand onOpenB2B={() => openB2B()} />

          {/* Band 5: Floating Depth-of-Field Product Field + Ritual Quiz CTA */}
          <ParallaxProductCloud
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onSelectProduct={setSelectedProduct}
            onOpenFinder={() => setFinderOpen(true)}
          />

          {/* Band 6: Light Dual Live Data Showcase Bento */}
          <LiveDataBentoBand onSelectProduct={setSelectedProduct} />

          {/* Band 7: Sticky-Left Editorial Journal Grid */}
          <JournalBand />

          {/* Band 8: Curved Bowl Arch -> Atmospheric Painterly Manifesto */}
          <ManifestoArchBand onOpenB2B={() => openB2B()} />
        </main>

        {/* Band 9: Rounded-Bottom Editorial Sheet + Cedar Lip + Fixed Curtain Footer */}
        <CurtainFooterBand onOpenB2B={() => openB2B()} />

        {/* Drawers & Modals */}
        <ProductQuickViewDrawer
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onOpenB2B={openB2B}
        />

        <CorporateInquiryModal
          open={b2bOpen}
          initialProduct={b2bProduct}
          onClose={() => setB2bOpen(false)}
        />

        <RitualFinderDrawer
          open={finderOpen}
          onClose={() => setFinderOpen(false)}
          onSelectProduct={setSelectedProduct}
        />
      </div>
    </LenisProvider>
  );
}
