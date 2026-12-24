export interface HeroStory {
  index: string;
  label: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  image: string;
  categoryFilter: string;
}

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  isDynamicSkuCount?: boolean;
}

export interface TraceabilityNode {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  biodegradeWindow: string;
  origin: string;
  position: { x: number; y: number };
}

export interface DistributionChannel {
  id: string;
  name: string;
  shortLabel: string;
  metricValue: number;
  metricSuffix: string;
  metricLabel: string;
  description: string;
  href: string;
  tint: string;
  accent: string;
  type: 'marketplace' | 'quick' | 'b2b' | 'direct';
}

export interface LedgerRow {
  partner: string;
  product: string;
  category: string;
  units: number;
  plasticSavedKg: number;
}

export interface JournalPost {
  id: string;
  title: string;
  excerpt: string;
  category: 'Craft' | 'Sustainability' | 'Product Story' | 'Press';
  date: string;
  image: string;
  offsetClass?: string;
}

export interface EditorialCard {
  id: string;
  tag: string;
  title: string;
  snippet: string;
  href: string;
  panelColor: string;
  image: string;
}

export interface MarketplaceLinkItem {
  id: 'amazon' | 'flipkart' | 'blinkit' | 'indiamart';
  name: string;
  subtitle: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  href: string;
}

export interface HeroImpactPill {
  id: string;
  label: string;
  value: string;
  tone: 'sage' | 'cedar';
}

// TODO: paste exact Origins Tribe storefront URLs for each marketplace
export const MARKETPLACE_LINKS: MarketplaceLinkItem[] = [
  {
    id: 'amazon',
    name: 'Amazon',
    subtitle: 'Official Storefront',
    badgeText: 'a',
    badgeBg: '#232F3E',
    badgeColor: '#F5B041',
    href: 'https://www.amazon.in/', // TODO: paste exact Amazon storefront URL
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    subtitle: 'Flipkart & Minutes',
    badgeText: 'f',
    badgeBg: '#1C4B82',
    badgeColor: '#FFE066',
    href: 'https://www.flipkart.com/', // TODO: paste exact Flipkart storefront URL
  },
  {
    id: 'blinkit',
    name: 'Blinkit',
    subtitle: 'Quick Delivery',
    badgeText: 'b',
    badgeBg: '#2D3A1C',
    badgeColor: '#C4E57A',
    href: 'https://blinkit.com/', // TODO: paste exact Blinkit storefront URL
  },
  {
    id: 'indiamart',
    name: 'IndiaMART',
    subtitle: 'B2B & Bulk Orders',
    badgeText: 'IM',
    badgeBg: '#6B3424',
    badgeColor: '#FAF9F5',
    href: 'https://www.indiamart.com/', // TODO: paste exact IndiaMART supplier URL
  },
];

// TODO: Replace with audited Origins Tribe figures
export const HERO_IMPACT_PILLS: HeroImpactPill[] = [
  { id: 'trees', label: 'Trees Protected', value: 'Fast-Regrow Bamboo', tone: 'sage' },
  { id: 'plastic', label: 'Plastic Displaced', value: '184K+ g Baseline', tone: 'cedar' },
  { id: 'co2', label: 'CO₂ Avoided', value: 'Low-Impact Craft', tone: 'sage' },
  { id: 'homes', label: 'Conscious Homes', value: '42+ Partners', tone: 'cedar' },
];

export const HERO_STORIES: HeroStory[] = [
  {
    index: '01',
    label: 'Daily Bamboo Essentials',
    headline: 'Crafted from bamboo, built for tomorrow.',
    subtitle:
      'Chennai-born everyday essentials where refined tactile utility and measurable sustainability are permanently fused.',
    ctaLabel: 'Explore Catalog',
    image: '/images/fusion-image_1.png',
    categoryFilter: 'Bottles and Coffee Mugs',
  },
  {
    index: '02',
    label: 'Desk, Pens & Diaries',
    headline: 'Quiet tools for focused, plastic-free work.',
    subtitle:
      'Tactile bamboo desk accessories, kraft notebooks, and refillable writing instruments designed for modern workspaces.',
    ctaLabel: 'Shop Desk & Pens',
    image: '/images/fusion-image_2.png',
    categoryFilter: 'Desk Accessories',
  },
  {
    index: '03',
    label: 'Corporate Eco Gifting',
    headline: 'Thoughtful kits that leave zero plastic behind.',
    subtitle:
      'Custom-engraved bamboo welcome boxes and bulk event essentials fulfilled directly from Chennai across India.',
    ctaLabel: 'Plan Bulk Order',
    image: '/images/fusion-image_3.png',
    categoryFilter: 'Others',
  },
];

// TODO: Replace with audited Origins Tribe figure
export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'plastic-displaced',
    value: 184,
    suffix: 'K+',
    label: 'Grams of single-use plastic displaced',
    sublabel: 'Cumulative baseline estimate (replace with audited ledger)',
  },
  {
    id: 'sku-count',
    value: 16,
    suffix: '',
    label: 'Curated sustainable SKUs',
    sublabel: 'Spanning all 6 verified Drive product collections',
    isDynamicSkuCount: true,
  },
  {
    id: 'partners',
    value: 42,
    suffix: '+',
    label: 'Retail, artisan & corporate partners',
    sublabel: 'Across Chennai, Bengaluru, Mumbai & IndiaMART B2B',
  },
];

export const TRACEABILITY_NODES: TraceabilityNode[] = [
  {
    id: 'bamboo-culm',
    title: 'Raw Bamboo Culm',
    subtitle: 'Rapidly regenerating grass harvested without uprooting.',
    badge: 'Verified',
    biodegradeWindow: '18–24 months (compostable)',
    origin: 'Northeast & South India',
    position: { x: 16, y: 20 },
  },
  {
    id: 'seed-paper',
    title: 'Plantable Seed Paper',
    subtitle: 'Recycled cotton-rag sheets embedded with hardy herb seeds.',
    badge: 'Verified',
    biodegradeWindow: '4–8 weeks in moist soil',
    origin: 'Artisan Paper Units, TN',
    position: { x: 84, y: 22 },
  },
  {
    id: 'plastic-free-seal',
    title: 'Plastic-Free Seal',
    subtitle: 'Food-grade silicone rings & stainless steel cores only.',
    badge: 'Verified',
    biodegradeWindow: 'Reusable for 5+ years',
    origin: 'Chennai QA Studio',
    position: { x: 18, y: 80 },
  },
  {
    id: 'bio-packaging',
    title: 'Biodegradable Packaging',
    subtitle: 'Unbleached kraft sleeves, jute wraps, and soy-ink stamps.',
    badge: 'Verified',
    biodegradeWindow: '60–90 days home compost',
    origin: 'Zero-Tape Fulfillment',
    position: { x: 82, y: 78 },
  },
];

export const DISTRIBUTION_CHANNELS: DistributionChannel[] = [
  {
    id: 'amazon',
    name: 'Amazon India',
    shortLabel: 'Amazon',
    metricValue: 18,
    metricSuffix: 'k+',
    metricLabel: 'monthly Prime reach',
    description: 'Pan-India delivery on everyday bamboo bottles, brushes, and pen packs.',
    href: 'https://www.amazon.in/',
    tint: '#232F3E',
    accent: '#D99B78',
    type: 'marketplace',
  },
  {
    id: 'blinkit',
    name: 'Blinkit',
    shortLabel: 'Blinkit',
    metricValue: 10,
    metricSuffix: 'm',
    metricLabel: 'avg quick delivery',
    description: 'Instant eco-swap replenishment in select metropolitan pin codes.',
    href: 'https://blinkit.com/',
    tint: '#2E3B1E',
    accent: '#9EC485',
    type: 'quick',
  },
  {
    id: 'flipkart-minutes',
    name: 'Flipkart Minutes',
    shortLabel: 'Flipkart',
    metricValue: 15,
    metricSuffix: 'm',
    metricLabel: 'express dispatch',
    description: 'Fast doorstep arrival for bamboo gift kits and daily desk essentials.',
    href: 'https://www.flipkart.com/',
    tint: '#1C2F40',
    accent: '#82B1D9',
    type: 'quick',
  },
  {
    id: 'indiamart',
    name: 'IndiaMART B2B',
    shortLabel: 'IndiaMART',
    metricValue: 500,
    metricSuffix: '+',
    metricLabel: 'custom MOQ capacity',
    description: 'Verified wholesale supplier listing for bulk orders and corporate branding.',
    href: 'https://www.indiamart.com/',
    tint: '#3D2722',
    accent: '#B86B43',
    type: 'b2b',
  },
  {
    id: 'corporate',
    name: 'Corporate Gifting',
    shortLabel: 'Gifting',
    metricValue: 7,
    metricSuffix: 'd',
    metricLabel: 'logo engraving SLA',
    description: 'Curated employee onboarding boxes with laser-etched bamboo finishes.',
    href: '#collaborate',
    tint: '#1F3B2E',
    accent: '#6B9470',
    type: 'b2b',
  },
  {
    id: 'chennai-direct',
    name: 'Chennai Direct',
    shortLabel: 'Direct',
    metricValue: 24,
    metricSuffix: 'h',
    metricLabel: 'studio dispatch',
    description: 'Direct-from-studio orders packed plastic-free in unbleached kraft mailers.',
    href: '#catalog-field',
    tint: '#2C3A32',
    accent: '#9EC485',
    type: 'direct',
  },
];

// TODO: Replace with audited Origins Tribe figure
export const SUSTAINABILITY_LEDGER_SAMPLE: {
  individual: LedgerRow[];
  corporate: LedgerRow[];
} = {
  individual: [
    {
      partner: 'Direct Order · Chennai',
      product: 'Insulated Flask w/ Bamboo Lid',
      category: 'Bottles & Mugs',
      units: 2,
      plasticSavedKg: 0.42,
    },
    {
      partner: 'Quick Swap · Bengaluru',
      product: 'Oval Shape Bamboo Hair Brush',
      category: 'Wooden Hair Brush',
      units: 1,
      plasticSavedKg: 0.11,
    },
    {
      partner: 'Workspace Kit · Mumbai',
      product: 'Bamboo Desk Organizer Set',
      category: 'Desk Accessories',
      units: 1,
      plasticSavedKg: 0.28,
    },
    {
      partner: 'Daily Journal · Hyderabad',
      product: 'Craft Spiral Notebook & Pen',
      category: 'Notebook & Diaries',
      units: 3,
      plasticSavedKg: 0.19,
    },
  ],
  corporate: [
    {
      partner: 'Tech Onboarding · OMR',
      product: 'Welcome Kit (Flask + Diary + Pen)',
      category: 'Corporate Gifting',
      units: 250,
      plasticSavedKg: 62.5,
    },
    {
      partner: 'Design Studio · Indiranagar',
      product: 'Engraved Bamboo Pen Pack',
      category: 'Pens',
      units: 400,
      plasticSavedKg: 12.8,
    },
    {
      partner: 'Boutique Hotel · ECR',
      product: 'Stripe Bamboo Hair Brush',
      category: 'Wooden Hair Brush',
      units: 180,
      plasticSavedKg: 19.8,
    },
    {
      partner: 'Summit Event · Pune',
      product: 'Glass Bottle w/ Jute Cover',
      category: 'Bottles & Mugs',
      units: 320,
      plasticSavedKg: 86.4,
    },
  ],
};

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'bamboo-regeneration',
    title: 'Why bamboo regenerates faster than any hardwood on earth',
    excerpt:
      'Exploring root-system resilience, soil carbon storage, and why selective culm harvesting keeps groves thriving.',
    category: 'Sustainability',
    date: '2026-11-18',
    image: '/images/fusion-image_4.png',
    offsetClass: 'lg:mt-0',
  },
  {
    id: 'craft-of-the-brush',
    title: 'Inside the finish: shaping rounded bamboo bristles by hand',
    excerpt:
      'How static-free bamboo pins massage the scalp gently without the microplastic shedding of molded nylon combs.',
    category: 'Craft',
    date: '2026-10-29',
    image: '/images/fusion-image_5.png',
    offsetClass: 'lg:mt-12',
  },
  {
    id: 'corporate-swaps-india',
    title: 'Designing zero-plastic welcome kits teams actually keep',
    excerpt:
      'Replacing disposable swag with durable insulated flasks, kraft diaries, and refillable bamboo pens.',
    category: 'Product Story',
    date: '2026-10-04',
    image: '/images/fusion-image_6.png',
    offsetClass: 'lg:mt-4',
  },
];

export const EDITORIAL_CARDS: EditorialCard[] = [
  {
    id: 'ed-bamboo',
    tag: 'BAMBOO',
    title: 'Material Science',
    snippet: 'Why borosilicate glass, stainless steel cores, and mature bamboo outperform single-use plastics.',
    href: '#sustainability',
    panelColor: '#355543',
    image: '/images/fusion-image_1.png',
  },
  {
    id: 'ed-impact',
    tag: 'IMPACT',
    title: 'Plastic Ledger',
    snippet: 'Transparent baseline tracking for every bottle, brush, pen, and custom welcome kit dispatched.',
    href: '#telemetry',
    panelColor: '#B86B43',
    image: '/images/fusion-image_2.png',
  },
  {
    id: 'ed-gifting',
    tag: 'GIFTING',
    title: 'B2B Custom Kits',
    snippet: 'Laser-engraved bamboo sets built in Chennai for conferences, onboarding, and festive gifting.',
    href: '#collaborate',
    panelColor: '#1F3B2E',
    image: '/images/fusion-image_3.png',
  },
  {
    id: 'ed-journal',
    tag: 'JOURNAL',
    title: 'Field Notes',
    snippet: 'Dispatches from our design desk on artisan partnerships, packaging experiments, and daily rituals.',
    href: '#journal',
    panelColor: '#7C624D',
    image: '/images/fusion-image_7.png',
  },
];
