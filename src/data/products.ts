import { CATALOG, CatalogProduct, ProductPricing, PurchaseLimits } from './catalog';

export interface Product {
  id: string;
  name: string;
  category: 'poleras' | 'tazas' | 'gorras' | 'regalos' | 'sublimacion' | 'textiles' | 'merchandising';
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  price: number; // in Bolivianos (Bs.)
  unit: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  featured?: boolean;
  badge?: string;
  popularity?: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  techniques: string[];
  minQuantity: number;
  image: string;
  gallery: string[];
  specs: { label: string; value: string }[];
  // Datos que vienen del Administrador:
  collection?: string;
  originalPrice?: number;
  limits?: PurchaseLimits;
  pricing?: ProductPricing;
  /** Precio y reglas antes de la rebaja de temporada (para mostrarlos tachados). */
  before?: { price: number; pricing: ProductPricing };
}

/** Convierte un producto del catálogo al formato que usa la página. */
export const toProduct = (c: CatalogProduct, priceOverride?: number): Product => ({
  id: c.id,
  name: c.name,
  category: c.category as Product['category'],
  categoryName: c.categoryName,
  shortDescription: c.shortDescription,
  fullDescription: c.fullDescription,
  price: priceOverride ?? c.price,
  unit: c.unit,
  rating: c.rating,
  reviewsCount: c.reviewsCount,
  inStock: c.available,
  featured: c.featured,
  badge: c.badge || undefined,
  popularity: c.popularity,
  colors: c.colors,
  sizes: c.sizes,
  techniques: c.techniques,
  minQuantity: c.limits?.min || 1,
  image: c.image,
  gallery: c.gallery?.length ? c.gallery : [c.image],
  specs: c.specs,
  collection: c.collection,
  originalPrice: c.originalPrice,
  limits: c.limits,
  pricing: c.pricing
});

/** Catálogo normal. Los productos marcados "No disponible" en el administrador no se muestran. */
export const PRODUCTS: Product[] = CATALOG.products
  .filter((p) => p.collection === 'normal' && p.available)
  .map((p) => toProduct(p));

/** Busca un producto del catálogo (normal o de temporada) por id, sin importar si está disponible. */
export const findCatalogProduct = (id: string): CatalogProduct | undefined =>
  CATALOG.products.find((p) => p.id === id);
