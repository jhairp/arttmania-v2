// Catálogo publicado desde el Administrador (src/data/catalog.json).
// NO editar catalog.json a mano: se sobrescribe cada vez que se pulsa "Publicar" en el administrador.
import catalogJson from './catalog.json';

export interface PricingTier {
  minQty: number;
  discountPercent: number;
}
export interface PricingBundle {
  size: number; // cada cuántas unidades (ej. 2 = "par")
  price: number; // precio del par / pack
  upToQty: number; // vale hasta esta cantidad; después aplican los descuentos por volumen
}
export interface ProductPricing {
  tiers: PricingTier[];
  bundle: PricingBundle | null;
  techniquePrices: Record<string, number>; // precio fijo por unidad según técnica
}
export interface PurchaseLimits {
  min: number;
  max: number | null; // null = sin límite
  step: number; // solo múltiplos de este número
}

export interface CatalogProduct {
  id: string;
  name: string;
  collection: string; // 'normal' o el id de una temporada (navidad, halloween...)
  category: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  originalPrice?: number;
  unit: string;
  available: boolean;
  featured: boolean;
  badge: string;
  popularity: number;
  rating: number;
  reviewsCount: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  techniques: string[];
  specs: { label: string; value: string }[];
  image: string;
  gallery: string[];
  limits: PurchaseLimits;
  pricing: ProductPricing;
}

export interface CatalogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  accentColor: string;
}

export interface Catalog {
  version: number;
  updatedAt: string;
  collections: { id: string; name: string }[];
  categories: CatalogCategory[];
  products: CatalogProduct[];
}

export const CATALOG = catalogJson as unknown as Catalog;
