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
 * Categorías del Catálogo Oficial ordenadas por popularidad (de más vendidas a especializadas)
 */
export const CATEGORIES: Category[] = [
  {
    id: 'poleras',
    name: 'Poleras',
    slug: 'poleras',
    description: 'Poleras de algodón peinado 20/1, cuello redondo, oversize, dry-fit deportivas y manga larga.',
    itemCount: 5,
    image: '/images/products/polera-personalizada.webp',
    accentColor: '#0759E8'
  },
  {
    id: 'tazas',
    name: 'Tazas',
    slug: 'tazas',
    description: 'Tazas de cerámica AAA 11oz, tazas mágicas, peltre vintage enlozada, asa de corazón y packs corporativos.',
    itemCount: 6,
    image: '/images/products/taza-blanca.webp',
    accentColor: '#00A878'
  },
  {
    id: 'gorras',
    name: 'Gorras',
    slug: 'gorras',
    description: 'Gorras Snapback de 6 paneles, Trucker con malla transpirable y gorras clásicas curvas de gabardina.',
    itemCount: 3,
    image: '/images/products/gorras.webp',
    accentColor: '#F59E0B'
  },
  {
    id: 'regalos',
    name: 'Regalos',
    slug: 'regalos',
    description: 'Cojines personalizados, cuadros, cajas de presentación, llaveros cojín, bolsitas de recuerdo, rompecabezas y bolsas de tocuyo.',
    itemCount: 13,
    image: '/images/categories/cat-regalos.webp',
    accentColor: '#E600A9'
  },
  {
    id: 'sublimacion',
    name: 'Sublimación',
    slug: 'sublimacion',
    description: 'Termos de acero, tomatodos, cojines redondos, placas de aluminio, posavasos de lino, mousepads y tazas.',
    itemCount: 14,
    image: '/images/categories/cat-sublimacion.webp',
    accentColor: '#00A878'
  },
  {
    id: 'textiles',
    name: 'Textiles',
    slug: 'textiles',
    description: 'Indumentaria completa: canguros con capucha, sudaderas, polos piqué, chalecos, almohada-manta 2 en 1, mandiles y ropa de trabajo.',
    itemCount: 18,
    image: '/images/categories/cat-textiles.webp',
    accentColor: '#0759E8'
  },
  {
    id: 'merchandising',
    name: 'Merchandising Empresarial',
    slug: 'merchandising',
    description: 'Soluciones corporativas B2B: credenciales PVC, envases térmicos para eventos, bolígrafos metálicos y kits VIP.',
    itemCount: 7,
    image: '/images/categories/cat-merch.webp',
    accentColor: '#F5B800'
  }
];
