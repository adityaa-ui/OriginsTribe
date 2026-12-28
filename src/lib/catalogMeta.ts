import type { CategoryName, Product } from '@/data/products';
import { getDisplayPrice } from '@/lib/impactEngine';

export interface DerivedSkuMeta {
  price: number;
  compareAtPrice: number | null;
  discountPct: number | null;
  stockCount: number;
  stockLabel: string;
  inStock: boolean;
  isNew: boolean;
  sizeLabel: string;
  materialTags: string[];
  impactTags: string[];
  categoryFilterSlug: string;
}

export const SHOP_CATEGORY_OPTIONS: { slug: string; label: string; category?: CategoryName }[] = [
  { slug: 'bottles-coffee-mugs', label: 'Bottles & Mugs', category: 'Bottles and Coffee Mugs' },
  { slug: 'wooden-hair-brush', label: 'Wooden Hair Brush', category: 'Wooden Hair Brush' },
  { slug: 'notebook-diaries', label: 'Notebook & Diaries', category: 'Notebook & Diaries' },
  { slug: 'desk-accessories', label: 'Desk Accessories', category: 'Desk Accessories' },
  { slug: 'pens', label: 'Pens', category: 'Pens' },
  { slug: 'gift-sets', label: '3-In-1 Bamboo Gift Sets', category: 'Gift Sets' },
  { slug: 'corporate-gifting', label: 'Corporate Gifting', category: 'Gift Sets' },
  { slug: 'others', label: 'All Kits & Others', category: 'Others' },
];

export const SHOP_IMPACT_OPTIONS: { slug: string; label: string; note: string }[] = [
  {
    slug: 'material-and-source',
    label: 'Material and Source',
    note: 'Rapidly renewable bamboo, borosilicate glass, natural jute, and recycled kraft stock.',
  },
  {
    slug: 'craft-and-process',
    label: 'Craft & Process',
    note: 'Low-impact finishing, turned woodgrain lids, and durable reusable joinery.',
  },
  {
    slug: 'circularity',
    label: 'Circularity',
    note: 'Refillable ink cores, long-life steel/glass vessels, and biodegradable handles.',
  },
  {
    slug: 'health-and-safety',
    label: 'Health and Safety',
    note: 'BPA-free, food-grade contact materials and unbleached paper goods.',
  },
  {
    slug: 'labour-and-ethics',
    label: 'Labour & Ethics',
    note: 'Curated with vetted Indian craft clusters and transparent batch sourcing.',
  },
  {
    slug: 'packaging',
    label: 'Packaging',
    note: 'Rigid keepsake boxes and plastic-free protective sleeves designed to be reused.',
  },
  {
    slug: 'energy-and-resource-use',
    label: 'Energy and Resource Use',
    note: 'Replacing hundreds of single-use PET bottles, disposable pens, and paper cups.',
  },
  {
    slug: 'plastic-free-packaging',
    label: 'Plastic-Free Packaging',
    note: 'Shipped without bubble wrap, poly mailers, or single-use plastic tape.',
  },
  {
    slug: 'low-impact-craft',
    label: 'Low-Impact Craft',
    note: 'Thoughtfully finished everyday essentials built for multi-year reuse.',
  },
  {
    slug: 'biodegradable',
    label: 'Biodegradable',
    note: 'Natural wood, bamboo, jute, and unbleached paper components that return to earth.',
  },
];

export const SHOP_MATERIAL_OPTIONS = [
  'Bamboo',
  'Borosilicate Glass',
  'Stainless Steel',
  'Jute',
  'Agro-Waste Paper',
] as const;

export const SHOP_SIZE_OPTIONS = [
  '450 mL',
  '500 mL',
  '750 mL',
  'A5',
  'Standard',
] as const;

// Deterministic stock figures keyed by product id so SSR & client always match
const STOCK_MAP: Record<string, number> = {
  'ot-whb-01': 24,
  'ot-whb-02': 14,
  'ot-bcm-01': 32,
  'ot-bcm-02': 18,
  'ot-bcm-03': 9,
  'ot-bcm-04': 0,
  'ot-bcm-05': 27,
  'ot-bcm-06': 16,
  'ot-nb-01': 45,
  'ot-nb-02': 38,
  'ot-da-01': 12,
  'ot-da-02': 8,
  'ot-pen-01': 190,
  'ot-pen-02': 140,
  'ot-oth-01': 22,
  'ot-oth-02': 15,
  'ot-gs14-a': 40,
  'ot-gs14-b': 35,
  'ot-gs14-c': 28,
  'ot-gs14-d': 30,
  'ot-gs14-p': 20,
};

const COMPARE_AT_MAP: Record<string, number> = {
  'ot-bcm-01': 1199,
  'ot-bcm-02': 1099,
  'ot-whb-01': 649,
  'ot-da-01': 999,
  'ot-gs14-a': 1599,
  'ot-gs14-b': 1699,
  'ot-gs14-c': 1649,
  'ot-gs14-d': 1499,
  'ot-gs14-p': 1899,
};

export function getDerivedSkuMeta(product: Product): DerivedSkuMeta {
  const price = getDisplayPrice(product);
  const compareAtPrice = COMPARE_AT_MAP[product.id] ?? null;
  const discountPct =
    compareAtPrice && compareAtPrice > price
      ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
      : null;

  const stockCount = STOCK_MAP[product.id] ?? 18;
  const inStock = stockCount > 0;
  let stockLabel = 'Made to Order';
  if (inStock) {
    stockLabel =
      product.category === 'Gift Sets'
        ? 'In Stock — B2B Ready'
        : `${stockCount} in stock`;
  }

  const hay = `${product.name} ${product.description} ${product.tagline} ${product.materials.join(' ')}`.toLowerCase();

  let sizeLabel = 'Standard';
  if (hay.includes('450 ml') || hay.includes('450ml')) sizeLabel = '450 mL';
  else if (hay.includes('500 ml') || hay.includes('500ml')) sizeLabel = '500 mL';
  else if (hay.includes('750 ml') || hay.includes('750ml')) sizeLabel = '750 mL';
  else if (product.category === 'Notebook & Diaries') sizeLabel = 'A5';

  const materialTags: string[] = [];
  if (hay.includes('bamboo')) materialTags.push('Bamboo');
  if (hay.includes('glass')) materialTags.push('Borosilicate Glass');
  if (hay.includes('steel')) materialTags.push('Stainless Steel');
  if (hay.includes('jute')) materialTags.push('Jute');
  if (hay.includes('kraft') || hay.includes('paper') || hay.includes('cotton') || hay.includes('notebook')) {
    materialTags.push('Agro-Waste Paper');
  }
  if (materialTags.length === 0) materialTags.push('Bamboo');

  const impactTags: string[] = ['material-and-source', 'plastic-free-packaging', 'low-impact-craft'];
  if (hay.includes('bamboo') || hay.includes('jute') || hay.includes('kraft') || hay.includes('paper')) {
    impactTags.push('biodegradable');
  }
  if (product.category === 'Desk Accessories' || product.category === 'Gift Sets' || product.category === 'Wooden Hair Brush') {
    impactTags.push('craft-and-process');
  }
  if (product.category === 'Pens' || product.category === 'Bottles and Coffee Mugs' || product.category === 'Wooden Hair Brush') {
    impactTags.push('circularity');
  }
  if (product.category === 'Bottles and Coffee Mugs' || product.category === 'Notebook & Diaries') {
    impactTags.push('health-and-safety');
  }
  if (product.category === 'Notebook & Diaries' || product.category === 'Gift Sets' || product.category === 'Desk Accessories') {
    impactTags.push('labour-and-ethics');
  }
  if (product.category === 'Others' || product.category === 'Gift Sets') {
    impactTags.push('packaging');
  }
  if (product.category === 'Bottles and Coffee Mugs' || product.category === 'Pens') {
    impactTags.push('energy-and-resource-use');
  }

  return {
    price,
    compareAtPrice,
    discountPct,
    stockCount,
    stockLabel,
    inStock,
    isNew: product.category === 'Gift Sets',
    sizeLabel,
    materialTags,
    impactTags,
    categoryFilterSlug: product.categorySlug,
  };
}
