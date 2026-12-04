import type { Product } from './products';
import type { ProductPricing } from './catalog';

export interface TierDiscount {
  minQty: number;
  discountPercent: number;
  label: string;
}

/** Escalas por defecto: solo se usan si un producto no trae sus propias reglas. */
export const TIER_DISCOUNTS: TierDiscount[] = [
  { minQty: 1, discountPercent: 0, label: 'Precio Minorista' },
  { minQty: 12, discountPercent: 10, label: '10% OFF (Docena)' },
  { minQty: 50, discountPercent: 18, label: '18% OFF (50+ uds)' },
  { minQty: 100, discountPercent: 25, label: '25% OFF (100+ uds)' },
  { minQty: 500, discountPercent: 35, label: '35% OFF (Producción Mayorista)' }
];

/** Tope de seguridad cuando un producto no define cantidad máxima. */
export const DEFAULT_MAX_QTY = 10000;

type Priced = Pick<Product, 'price'> & Partial<Pick<Product, 'pricing' | 'limits' | 'minQuantity'>>;

// ---------------------------------------------------------------------------
// Límites de compra (mínimo, máximo y múltiplos), definidos por producto
// ---------------------------------------------------------------------------
export const getLimits = (p: Priced): { min: number; max: number; step: number } => {
  const step = Math.max(1, Math.floor(p.limits?.step ?? 1));
  const rawMin = Math.max(1, Math.floor(p.limits?.min ?? p.minQuantity ?? 1));
  const min = Math.ceil(rawMin / step) * step; // el mínimo siempre es múltiplo válido
  const rawMax = p.limits?.max ?? DEFAULT_MAX_QTY;
  const max = Math.max(min, Math.floor(rawMax / step) * step);
  return { min, max, step };
};

/** Ajusta una cantidad a lo permitido: dentro de [mínimo, máximo] y múltiplo del paso. */
export const clampQuantity = (p: Priced, quantity: number): number => {
  const { min, max, step } = getLimits(p);
  const n = Number.isFinite(quantity) ? quantity : min;
  const snapped = Math.round(n / step) * step;
  return Math.min(max, Math.max(min, snapped));
};

/** Sube o baja una cantidad un "paso" (dir = 1 o -1). */
export const stepQuantity = (p: Priced, quantity: number, dir: number): number => {
  const { step } = getLimits(p);
  return clampQuantity(p, clampQuantity(p, quantity) + Math.sign(dir) * step);
};

/** Texto corto con las reglas de compra, ej. "Mínimo 6 · Máximo 48 · De 6 en 6". */
export const describeLimits = (p: Priced): string => {
  const { min, max, step } = getLimits(p);
  const parts = [`Mínimo ${min}`];
  if (p.limits?.max != null) parts.push(`Máximo ${max}`);
  if (step > 1) parts.push(`De ${step} en ${step}`);
  return parts.join(' · ');
};

// ---------------------------------------------------------------------------
// Precio según cantidad, usando las reglas del producto
// ---------------------------------------------------------------------------
export const calculateDiscountedPrice = (
  product: Priced,
  quantity: number,
  selectedTechnique?: string
): {
  unitPrice: number;
  total: number;
  discountPercent: number;
  savings: number;
} => {
  const basePrice = product.price;
  const rules: ProductPricing = product.pricing ?? {
    tiers: TIER_DISCOUNTS.filter((t) => t.discountPercent > 0),
    bundle: null,
    techniquePrices: {}
  };
  const originalTotal = basePrice * quantity;

  // 1) Técnica con precio fijo por unidad (ej. Logo Mediano a 38 Bs.)
  const fixed = selectedTechnique ? rules.techniquePrices?.[selectedTechnique] : undefined;
  if (fixed != null) {
    const total = fixed * quantity;
    const savings = Math.max(0, originalTotal - total);
    const discountPercent = originalTotal > 0 ? Math.round((savings / originalTotal) * 100) : 0;
    return { unitPrice: fixed, total, discountPercent, savings };
  }

  // 2) Precio por par / pack (ej. 120 Bs. el par) hasta la cantidad indicada
  const b = rules.bundle;
  if (b && quantity >= b.size && quantity <= b.upToQty) {
    const groups = Math.floor(quantity / b.size);
    const remainder = quantity % b.size;
    const total = groups * b.price + remainder * basePrice;
    const unitPrice = Math.round(total / quantity);
    const savings = originalTotal - total;
    const discountPercent = originalTotal > 0 ? Math.round((savings / originalTotal) * 100) : 0;
    return { unitPrice, total, discountPercent, savings };
  }

  // 3) Descuento por volumen
  let discountPercent = 0;
  for (const tier of [...(rules.tiers ?? [])].sort((a, c) => c.minQty - a.minQty)) {
    if (quantity >= tier.minQty) {
      discountPercent = tier.discountPercent;
      break;
    }
  }
  const unitPrice = Math.round(basePrice * (1 - discountPercent / 100));
  const total = unitPrice * quantity;
  return { unitPrice, total, discountPercent, savings: originalTotal - total };
};

/** Nota de precios especiales para mostrar en el producto, o null si no tiene. */
export const describePricingNote = (p: Priced): string | null => {
  const rules = p.pricing;
  if (!rules) return null;
  const parts: string[] = [];
  if (rules.bundle) {
    const unit = rules.bundle.size === 2 ? 'el par' : `por ${rules.bundle.size}`;
    parts.push(`${p.price} Bs. uno`, `${rules.bundle.price} Bs. ${unit}`);
  }
  for (const [name, price] of Object.entries(rules.techniquePrices ?? {})) {
    parts.push(/bs/i.test(name) ? name : `${name} a ${price} Bs.`);
  }
  return parts.length ? parts.join(' • ') : null;
};
