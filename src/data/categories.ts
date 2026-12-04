import { CATALOG } from './catalog';
import { PRODUCTS } from './products';

export interface Category {
  id: string;
  name: string;
  slug: 'poleras' | 'tazas' | 'gorras' | 'regalos' | 'sublimacion' | 'textiles' | 'merchandising';
  description: string;
  itemCount: number;
  image: string;
  accentColor: string;
}

/**
 * Categorías del catálogo, editables desde el Administrador.
 * El número de productos se calcula solo.
 */
export const CATEGORIES: Category[] = CATALOG.categories.map((c) => ({
  id: c.id,
  name: c.name,
  slug: c.slug as Category['slug'],
  description: c.description,
  itemCount: PRODUCTS.filter((p) => p.category === c.slug).length,
  image: c.image,
  accentColor: c.accentColor
}));
