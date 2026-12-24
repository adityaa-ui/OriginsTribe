export type CategoryName =
  | 'Bottles and Coffee Mugs'
  | 'Wooden Hair Brush'
  | 'Desk Accessories'
  | 'Notebook & Diaries'
  | 'Pens'
  | 'Others';

export interface MarketplaceLinks {
  amazon: string;
  blinkit: string;
  flipkartMinutes: string;
  indiamart: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryName;
  categorySlug: string;
  tagline: string;
  description: string;
  /** Real pricing pending from Origins Tribe catalog sheet; null = Quote / Check Marketplace */
  price: number | null;
  priceNote: string;
  sku: string | null;
  images: string[];
  materials: string[];
  /** Baseline plastic-saved estimate; replace with audited SKU figure */
  plasticSavedGrams: number;
  biodegradeWindow: string;
  originRegion: string;
  impactBadge: string;
  marketplaceLinks: MarketplaceLinks;
  b2bEligible: boolean;
  ritualTags: ('morning' | 'desk' | 'travel' | 'gifting')[];
}

export interface CategoryMeta {
  name: CategoryName;
  slug: string;
  shortLabel: string;
  color: string;
  driveFileCount: number;
  materialNote: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    name: 'Bottles and Coffee Mugs',
    slug: 'bottles-coffee-mugs',
    shortLabel: 'Bottles & Mugs',
    color: '#1F3B2E',
    driveFileCount: 27,
    materialNote: 'Borosilicate glass, bamboo lid & stainless steel',
  },
  {
    name: 'Wooden Hair Brush',
    slug: 'wooden-hair-brush',
    shortLabel: 'Hair Brushes',
    color: '#3B5240',
    driveFileCount: 13,
    materialNote: 'Natural bamboo paddle & static-free wooden pins',
  },
  {
    name: 'Desk Accessories',
    slug: 'desk-accessories',
    shortLabel: 'Desk Accessories',
    color: '#6B5340',
    driveFileCount: 37,
    materialNote: 'Seasoned bamboo desk organizers & stands',
  },
  {
    name: 'Notebook & Diaries',
    slug: 'notebook-diaries',
    shortLabel: 'Notebooks',
    color: '#8F6044',
    driveFileCount: 36,
    materialNote: 'Recycled kraft & bamboo-cover bound journals',
  },
  {
    name: 'Pens',
    slug: 'pens',
    shortLabel: 'Bamboo Pens',
    color: '#2C4A42',
    driveFileCount: 57,
    materialNote: 'Refillable bamboo barrels & recycled paper craft',
  },
  {
    name: 'Others',
    slug: 'others',
    shortLabel: 'Others & Kits',
    color: '#494238',
    driveFileCount: 75,
    materialNote: 'F-series & K-series curated eco-living essentials',
  },
];

const DEFAULT_LINKS: MarketplaceLinks = {
  amazon: 'https://www.amazon.in/',
  blinkit: 'https://blinkit.com/',
  flipkartMinutes: 'https://www.flipkart.com/',
  indiamart: 'https://www.indiamart.com/',
};

// TODO: Replace baseline plasticSavedGrams, prices, and SKUs with audited Origins Tribe catalog sheet
export const PRODUCTS: Product[] = [
  {
    id: 'ot-whb-01',
    slug: 'bamboo-hair-brush-stripe-design',
    name: 'Bamboo Hair Brush, Stripe Design',
    category: 'Wooden Hair Brush',
    categorySlug: 'wooden-hair-brush',
    tagline: 'Anti-static rounded bamboo bristles for gentle daily detangling.',
    description:
      'Mapped from Drive folder: Wooden Hair Brush / Bamboo Hair Brush, Stripe Design. Crafted with a natural striped bamboo handle and smooth cushion pins designed to replace molded plastic paddle brushes.',
    price: null,
    priceNote: 'Check marketplace or request B2B quote',
    sku: null,
    images: [
      '/images/products/wooden-hair-brush/stripe-01.png',
      '/images/products/wooden-hair-brush/stripe-02.jpeg',
      '/images/products/wooden-hair-brush/stripe-03.jpeg',
    ],
    materials: ['Natural Bamboo', 'Natural Rubber Cushion', 'Beeswax Oil Finish'],
    plasticSavedGrams: 110,
    biodegradeWindow: '18–24 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Plastic-Free Grooming',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['morning', 'travel', 'gifting'],
  },
  {
    id: 'ot-whb-02',
    slug: 'oval-shape-bamboo-hair-brush-large',
    name: 'Oval Shape Bamboo Hair Brush, Large',
    category: 'Wooden Hair Brush',
    categorySlug: 'wooden-hair-brush',
    tagline: 'Wide oval paddle for scalp massage and breakage-free brushing.',
    description:
      'Mapped from Drive folder: Wooden Hair Brush / Oval Shape Bamboo Hair Brush, Large. Wide ergonomic grip crafted from mature bamboo with air-cushioned wooden bristles.',
    price: null,
    priceNote: 'Check marketplace or request B2B quote',
    sku: null,
    images: [
      '/images/products/wooden-hair-brush/oval-01.jpeg',
      '/images/products/wooden-hair-brush/oval-02.jpeg',
      '/images/products/wooden-hair-brush/oval-03.jpeg',
    ],
    materials: ['Mature Bamboo', 'Natural Rubber Base'],
    plasticSavedGrams: 125,
    biodegradeWindow: '18–24 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Static-Free Craft',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['morning', 'gifting'],
  },
  {
    id: 'ot-bcm-01',
    slug: 'insulated-flask-bamboo-lid-500ml',
    name: 'Insulated Flask with Bamboo Lid, 500 ml',
    category: 'Bottles and Coffee Mugs',
    categorySlug: 'bottles-coffee-mugs',
    tagline: 'Double-wall stainless steel core crowned with a turned bamboo lid.',
    description:
      'Mapped from Drive folder: Bottles and Coffee Mugs / Insulated Flask with Bamboo Lid, 500 ml. Keeps beverages hot or cold for hours with a plastic-free exterior touchpoint.',
    price: null,
    priceNote: 'Check marketplace or request B2B quote',
    sku: null,
    images: [
      '/images/products/bottles-coffee-mugs/insulated-flask-01.jpeg',
      '/images/products/bottles-coffee-mugs/insulated-flask-02.jpeg',
      '/images/products/bottles-coffee-mugs/insulated-flask-03.jpeg',
    ],
    materials: ['304 Stainless Steel', 'Natural Bamboo Lid', 'Food-Grade Silicone Seal'],
    plasticSavedGrams: 260,
    biodegradeWindow: '5+ year reusable body',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Zero-Plastic Lid',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['morning', 'travel', 'desk', 'gifting'],
  },
  {
    id: 'ot-bcm-02',
    slug: 'glass-bottle-dori-bamboo-lid-jute-cover',
    name: 'Glass Bottle with Dori Bamboo Lid & Jute Cover',
    category: 'Bottles and Coffee Mugs',
    categorySlug: 'bottles-coffee-mugs',
    tagline: 'Borosilicate clarity wrapped in breathable hand-woven jute.',
    description:
      'Mapped from Drive folder: Bottles and Coffee Mugs / Glass Bottle with Dori Bamboo Lid and Fine Jute Cover. Combines pure glass taste with natural grip insulation.',
    price: null,
    priceNote: 'Check marketplace or request B2B quote',
    sku: null,
    images: [
      '/images/products/bottles-coffee-mugs/jute-glass-bottle-01.png',
      '/images/products/bottles-coffee-mugs/jute-glass-bottle-02.png',
      '/images/products/bottles-coffee-mugs/jute-glass-bottle-03.png',
    ],
    materials: ['Borosilicate Glass', 'Bamboo Dori Lid', 'Fine Natural Jute Sleeve'],
    plasticSavedGrams: 270,
    biodegradeWindow: 'Sleeve: 6–12 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Woven Jute Wrap',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['morning', 'travel', 'gifting'],
  },
  {
    id: 'ot-bcm-03',
    slug: 'double-wall-tea-water-separate-bottle',
    name: 'Double Wall Tea Water Separate Bottle',
    category: 'Bottles and Coffee Mugs',
    categorySlug: 'bottles-coffee-mugs',
    tagline: 'Brew loose-leaf tea on the move with dual-chamber separation.',
    description:
      'Mapped from Drive folder: Bottles and Coffee Mugs / Double Wall Tea Water Separate Bottle_. Engineered for calm tea rituals without disposable tea bags or plastic bottles.',
    price: null,
    priceNote: 'Check marketplace or request B2B quote',
    sku: null,
    images: [
      '/images/products/bottles-coffee-mugs/double-wall-tea-01.jpeg',
      '/images/products/bottles-coffee-mugs/double-wall-tea-02.png',
    ],
    materials: ['Double-Wall Glass', 'Stainless Infuser Mesh', 'Bamboo Cap'],
    plasticSavedGrams: 240,
    biodegradeWindow: '5+ year reusable body',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Tea Bag Free',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['morning', 'desk', 'travel'],
  },
  {
    id: 'ot-bcm-04',
    slug: 'double-wall-tea-water-separate-glass-bottle',
    name: 'Double Wall Tea Water Separate Glass Bottle',
    category: 'Bottles and Coffee Mugs',
    categorySlug: 'bottles-coffee-mugs',
    tagline: 'Refined clear glass infuser vessel for desks and daily commutes.',
    description:
      'Mapped from Drive folder: Bottles and Coffee Mugs / Double Wall Tea Water Separate Glass Bottle. Insulates fingers from heat while keeping tea leaves crisp.',
    price: null,
    priceNote: 'Check marketplace or request B2B quote',
    sku: null,
    images: [
      '/images/products/bottles-coffee-mugs/double-wall-glass-01.jpeg',
      '/images/products/bottles-coffee-mugs/double-wall-glass-02.png',
    ],
    materials: ['Borosilicate Glass', 'Stainless Strainer'],
    plasticSavedGrams: 235,
    biodegradeWindow: '5+ year reusable body',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Infuser Ready',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['morning', 'desk'],
  },
  {
    id: 'ot-bcm-05',
    slug: 'glass-cup-tea-infuser-glass-lid',
    name: 'Glass Cup with Tea Infuser & Glass Lid',
    category: 'Bottles and Coffee Mugs',
    categorySlug: 'bottles-coffee-mugs',
    tagline: 'Minimal studio desk cup with precision steeping basket.',
    description:
      'Mapped from Drive folder: Bottles and Coffee Mugs / Glass cup with tea infuser and glass lid. Built for slow morning brews without paper cups or microplastic bags.',
    price: null,
    priceNote: 'Check marketplace or request B2B quote',
    sku: null,
    images: [
      '/images/products/bottles-coffee-mugs/glass-tea-cup-01.png',
      '/images/products/bottles-coffee-mugs/glass-tea-cup-02.jpeg',
    ],
    materials: ['Heat-Safe Glass', 'Removable Infuser'],
    plasticSavedGrams: 190,
    biodegradeWindow: '5+ year reusable body',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Paper-Cup Saver',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['morning', 'desk'],
  },
  {
    id: 'ot-bcm-06',
    slug: 'glass-infuser-bottle-silicone-sleeve',
    name: 'Glass Infuser Bottle with Silicone Sleeve',
    category: 'Bottles and Coffee Mugs',
    categorySlug: 'bottles-coffee-mugs',
    tagline: 'Single-wall clear infuser protected by a matte tactile sleeve.',
    description:
      'Mapped from Drive folder: Bottles and Coffee Mugs / Glass Infuser Bottle with Silicon Sleev, Single Wall_. Lightweight everyday hydration for fruit or herbal infusions.',
    price: null,
    priceNote: 'Check marketplace or request B2B quote',
    sku: null,
    images: [
      '/images/products/bottles-coffee-mugs/silicone-infuser-01.jpeg',
      '/images/products/bottles-coffee-mugs/silicone-infuser-02.jpeg',
    ],
    materials: ['Borosilicate Glass', 'Food-Grade Silicone Grip', 'Bamboo Lid'],
    plasticSavedGrams: 220,
    biodegradeWindow: '5+ year reusable body',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Reusable Hydration',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['travel', 'desk'],
  },
  {
    id: 'ot-nb-01',
    slug: 'kraft-bamboo-notebook-edition-a',
    name: 'Kraft & Bamboo Notebook (Series A)',
    category: 'Notebook & Diaries',
    categorySlug: 'notebook-diaries',
    tagline: 'Unbleached recycled pages framed in warm tactile cover stock.',
    description:
      'Mapped from Drive folder: Notebook & Diaries (36 product images). Naming & pricing pending catalog sheet — ideal for daily journaling, studio notes, and corporate welcome boxes.',
    price: null,
    priceNote: 'Name/price pending Drive catalog sheet',
    sku: null,
    images: [
      '/images/products/notebook-diaries/notebook-01.jpeg',
      '/images/products/notebook-diaries/notebook-02.jpeg',
      '/images/products/notebook-diaries/notebook-03.jpg',
    ],
    materials: ['Recycled Kraft Cover', 'Unbleached Inner Pages'],
    plasticSavedGrams: 85,
    biodegradeWindow: '6–12 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Tree-Light Paper',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['desk', 'gifting'],
  },
  {
    id: 'ot-nb-02',
    slug: 'eco-spiral-diary-edition-b',
    name: 'Eco Spiral Diary (Series B)',
    category: 'Notebook & Diaries',
    categorySlug: 'notebook-diaries',
    tagline: 'Lay-flat binding built for mindful planning and custom branding.',
    description:
      'Mapped from Drive folder: Notebook & Diaries (36 product images). Naming & pricing pending catalog sheet — custom logo embossing available for bulk orders.',
    price: null,
    priceNote: 'Name/price pending Drive catalog sheet',
    sku: null,
    images: [
      '/images/products/notebook-diaries/notebook-04.png',
      '/images/products/notebook-diaries/notebook-05.png',
      '/images/products/notebook-diaries/notebook-06.png',
    ],
    materials: ['Recycled Paperboard', 'Cotton-Blend Sheets'],
    plasticSavedGrams: 95,
    biodegradeWindow: '6–12 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'B2B Custom Ready',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['desk', 'gifting'],
  },
  {
    id: 'ot-da-01',
    slug: 'bamboo-desk-accessory-series-q1',
    name: 'Bamboo Desk Accessory (Series Q)',
    category: 'Desk Accessories',
    categorySlug: 'desk-accessories',
    tagline: 'Clean architectural desk utility milled from seasoned bamboo.',
    description:
      'Mapped from Drive folder: Desk Accessories (37 Q-series images). Exact SKU names and pricing pending catalog sheet.',
    price: null,
    priceNote: 'Name/price pending Drive catalog sheet',
    sku: null,
    images: [
      '/images/products/desk-accessories/desk-01.png',
      '/images/products/desk-accessories/desk-02.jpg',
      '/images/products/desk-accessories/desk-03.jpg',
    ],
    materials: ['Seasoned Bamboo', 'Zero-Plastic Finish'],
    plasticSavedGrams: 280,
    biodegradeWindow: '24–36 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Workspace Upgrade',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['desk', 'gifting'],
  },
  {
    id: 'ot-da-02',
    slug: 'bamboo-workspace-organizer-series-q2',
    name: 'Bamboo Workspace Set (Series Q)',
    category: 'Desk Accessories',
    categorySlug: 'desk-accessories',
    tagline: 'Warm woodgrain trays and stands that calm cluttered desks.',
    description:
      'Mapped from Drive folder: Desk Accessories (37 Q-series images). Exact SKU names and pricing pending catalog sheet.',
    price: null,
    priceNote: 'Name/price pending Drive catalog sheet',
    sku: null,
    images: [
      '/images/products/desk-accessories/desk-04.jpg',
      '/images/products/desk-accessories/desk-05.jpg',
      '/images/products/desk-accessories/desk-06.jpg',
    ],
    materials: ['Natural Bamboo', 'Water-Based Matte Coat'],
    plasticSavedGrams: 310,
    biodegradeWindow: '24–36 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Artisan Finished',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['desk', 'gifting'],
  },
  {
    id: 'ot-pen-01',
    slug: 'bamboo-ball-pen-series-p1',
    name: 'Bamboo Writing Pen (Series P)',
    category: 'Pens',
    categorySlug: 'pens',
    tagline: 'Featherlight bamboo barrel designed to replace disposable pens.',
    description:
      'Mapped from Drive folder: Pens (57 P-series images). Exact SKU names and pricing pending catalog sheet.',
    price: null,
    priceNote: 'Name/price pending Drive catalog sheet',
    sku: null,
    images: [
      '/images/products/pens/pen-01.png',
      '/images/products/pens/pen-02.png',
      '/images/products/pens/pen-03.jpg',
    ],
    materials: ['Bamboo Barrel', 'Refillable Ink Core'],
    plasticSavedGrams: 32,
    biodegradeWindow: '12–18 months (barrel)',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Refillable Barrel',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['desk', 'travel', 'gifting'],
  },
  {
    id: 'ot-pen-02',
    slug: 'craft-eco-pen-series-p2',
    name: 'Craft Eco Pen Pack (Series P)',
    category: 'Pens',
    categorySlug: 'pens',
    tagline: 'Laser-engravable barrels crafted for conferences and teams.',
    description:
      'Mapped from Drive folder: Pens (57 P-series images). Exact SKU names and pricing pending catalog sheet.',
    price: null,
    priceNote: 'Name/price pending Drive catalog sheet',
    sku: null,
    images: [
      '/images/products/pens/pen-04.png',
      '/images/products/pens/pen-05.png',
      '/images/products/pens/pen-06.png',
    ],
    materials: ['Bamboo & Kraft Composite', 'Metal Clip'],
    plasticSavedGrams: 40,
    biodegradeWindow: '12–18 months (barrel)',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Logo Engraving Ready',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['desk', 'gifting'],
  },
  {
    id: 'ot-oth-01',
    slug: 'eco-living-essential-series-f',
    name: 'Eco-Living Essential (F-Series)',
    category: 'Others',
    categorySlug: 'others',
    tagline: 'Thoughtful everyday swap from the Origins Tribe F-series.',
    description:
      'Mapped from Drive folder: Others (75 F-series & K-series images). Exact SKU names and pricing pending catalog sheet.',
    price: null,
    priceNote: 'Name/price pending Drive catalog sheet',
    sku: null,
    images: [
      '/images/products/others/other-01.jpg',
      '/images/products/others/other-02.png',
      '/images/products/others/other-03.jpg',
    ],
    materials: ['Natural Bamboo / Kraft', 'Plastic-Free Finish'],
    plasticSavedGrams: 145,
    biodegradeWindow: '12–24 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'Everyday Swap',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['morning', 'travel', 'gifting'],
  },
  {
    id: 'ot-oth-02',
    slug: 'curated-eco-kit-series-k',
    name: 'Curated Eco Essential (K-Series)',
    category: 'Others',
    categorySlug: 'others',
    tagline: 'Versatile bamboo & natural-fiber addition for zero-waste kits.',
    description:
      'Mapped from Drive folder: Others (75 F-series & K-series images). Exact SKU names and pricing pending catalog sheet.',
    price: null,
    priceNote: 'Name/price pending Drive catalog sheet',
    sku: null,
    images: [
      '/images/products/others/other-04.jpg',
      '/images/products/others/other-05.png',
      '/images/products/others/other-06.jpg',
    ],
    materials: ['Natural Fibers', 'Unbleached Packaging'],
    plasticSavedGrams: 165,
    biodegradeWindow: '12–24 months',
    originRegion: 'Curated in Chennai, India',
    impactBadge: 'B2B Kit Ready',
    marketplaceLinks: DEFAULT_LINKS,
    b2bEligible: true,
    ritualTags: ['desk', 'gifting'],
  },
];
