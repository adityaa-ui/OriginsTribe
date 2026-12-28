import type { Product } from '@/data/products';

export interface ImpactSimulationResult {
  qty: number;
  tierLabel: string;
  tierMultiplier: number;
  discountPct: number;
  baseRetailPrice: number;
  unitPrice: number;
  totalPrice: number;
  unitWeightG: number;
  plasticDivertedKg: number;
  singleUseReplaced: number;
  singleUseItemLabel: string;
  baselineCo2eKgPerUnit: number;
  productCo2eKgPerUnit: number;
  avoidedCo2eKg: number;
  footprintReductionPct: number;
  impactPoints: number;
  offsetTonnesEq: number;
  verificationTier: string;
  methodologySource: string;
  skuCode: string;
  capacityOrSize: string;
  endOfLife: string;
}

const DEFAULT_PRICE_BY_CATEGORY: Record<string, number> = {
  'Bottles and Coffee Mugs': 899,
  'Wooden Hair Brush': 499,
  'Desk Accessories': 799,
  'Notebook & Diaries': 549,
  Pens: 149,
  'Gift Sets': 1349,
  Others: 649,
};

const WEIGHT_BY_CATEGORY: Record<string, number> = {
  'Bottles and Coffee Mugs': 320,
  'Wooden Hair Brush': 115,
  'Desk Accessories': 290,
  'Notebook & Diaries': 240,
  Pens: 22,
  'Gift Sets': 520,
  Others: 195,
};

const BASELINE_CO2_BY_CATEGORY: Record<string, number> = {
  'Bottles and Coffee Mugs': 3.12,
  'Wooden Hair Brush': 0.94,
  'Desk Accessories': 2.38,
  'Notebook & Diaries': 1.65,
  Pens: 0.24,
  'Gift Sets': 4.6,
  Others: 1.85,
};

const PRODUCT_CO2_BY_CATEGORY: Record<string, number> = {
  'Bottles and Coffee Mugs': 0.64,
  'Wooden Hair Brush': 0.21,
  'Desk Accessories': 0.58,
  'Notebook & Diaries': 0.44,
  Pens: 0.07,
  'Gift Sets': 0.98,
  Others: 0.49,
};

const REPLACEMENT_LABEL_BY_CATEGORY: Record<string, { label: string; factor: number }> = {
  'Bottles and Coffee Mugs': { label: 'single-use PET bottles', factor: 18.5 },
  'Wooden Hair Brush': { label: 'molded plastic brushes', factor: 1 },
  'Desk Accessories': { label: 'virgin ABS desk trays', factor: 1 },
  'Notebook & Diaries': { label: 'bleached virgin notebooks', factor: 1 },
  Pens: { label: 'disposable ball pens', factor: 4 },
  'Gift Sets': { label: 'single-use corporate gift kits', factor: 3 },
  Others: { label: 'single-use plastic items', factor: 3 },
};

const CAPACITY_BY_CATEGORY: Record<string, string> = {
  'Bottles and Coffee Mugs': '500–750 ml · Double-Wall',
  'Wooden Hair Brush': '22 × 6.5 cm · Full Paddle',
  'Desk Accessories': 'Modular Studio Footprint',
  'Notebook & Diaries': 'A5 · 160 Unbleached Pages',
  Pens: '14 cm · Refillable Core',
  'Gift Sets': '3-In-1 Box · Bottle + Pen + Keychain',
  Others: 'Curated Multi-Item Kit',
};

export function getDisplayPrice(product: Product): number {
  if (product.price !== null && Number.isFinite(product.price)) {
    return product.price;
  }
  return DEFAULT_PRICE_BY_CATEGORY[product.category] ?? 699;
}

export function getSkuCode(product: Product): string {
  if (product.sku) return product.sku;
  const prefix = product.id.toUpperCase().replace(/[^A-Z0-9-]/g, '');
  return `ORIGIN-${prefix}`;
}

export function simulateProductImpact(product: Product, rawQty: number): ImpactSimulationResult {
  const qty = Math.max(1, Math.min(5000, Math.round(rawQty)));
  const baseRetailPrice = getDisplayPrice(product);

  let tierLabel = 'Personal B2C';
  let tierMultiplier = 1.0;
  let discountPct = 0;

  if (qty >= 1000) {
    tierLabel = 'Enterprise Tier 3';
    tierMultiplier = 3.2;
    discountPct = 35;
  } else if (qty >= 250) {
    tierLabel = 'Corporate Tier 2';
    tierMultiplier = 2.5;
    discountPct = 26;
  } else if (qty >= 50) {
    tierLabel = 'Studio Tier 1';
    tierMultiplier = 1.5;
    discountPct = 14;
  }

  const unitPrice = Math.max(49, Math.round(baseRetailPrice * (1 - discountPct / 100)));
  const totalPrice = unitPrice * qty;

  const unitWeightG = WEIGHT_BY_CATEGORY[product.category] ?? 200;
  const plasticDivertedKg = Number(((product.plasticSavedGrams * qty) / 1000).toFixed(1));

  const replacementMeta = REPLACEMENT_LABEL_BY_CATEGORY[product.category] ?? {
    label: 'single-use plastic items',
    factor: 2,
  };
  const singleUseReplaced = Math.round(qty * replacementMeta.factor);

  const baselineCo2eKgPerUnit = BASELINE_CO2_BY_CATEGORY[product.category] ?? 1.8;
  const productCo2eKgPerUnit = PRODUCT_CO2_BY_CATEGORY[product.category] ?? 0.46;
  const avoidedPerUnit = Math.max(0.05, baselineCo2eKgPerUnit - productCo2eKgPerUnit);
  const avoidedCo2eKg = Math.round(avoidedPerUnit * qty * 10) / 10;
  const footprintReductionPct = Math.round((avoidedPerUnit / baselineCo2eKgPerUnit) * 100);

  const impactPoints = Math.round(qty * 2 * tierMultiplier);
  const offsetTonnesEq = Number((avoidedCo2eKg / 1000).toFixed(2));

  return {
    qty,
    tierLabel,
    tierMultiplier,
    discountPct,
    baseRetailPrice,
    unitPrice,
    totalPrice,
    unitWeightG,
    plasticDivertedKg,
    singleUseReplaced,
    singleUseItemLabel: replacementMeta.label,
    baselineCo2eKgPerUnit,
    productCo2eKgPerUnit,
    avoidedCo2eKg,
    footprintReductionPct,
    impactPoints,
    offsetTonnesEq,
    verificationTier: 'Internal Estimate — DEFRA-based',
    methodologySource: 'DEFRA 2024 Conversion Factors & IPCC AR6 Cradle-to-Gate Factors',
    skuCode: getSkuCode(product),
    capacityOrSize: CAPACITY_BY_CATEGORY[product.category] ?? 'Standard Studio Spec',
    endOfLife: product.biodegradeWindow,
  };
}
