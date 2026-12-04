import { Product, toProduct } from './products';
import { CATALOG, CatalogProduct } from './catalog';
import { COMPANY_INFO } from './company';

export type SeasonId =
  | 'navidad'
  | 'halloween'
  | 'dia-del-amor'
  | 'dia-del-padre'
  | 'dia-de-la-madre'
  | 'identidad-boliviana';

export interface SeasonalItem {
  id: string;
  seasonId: SeasonId;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  includes: string[];
  originalPrice: number;
  promoPrice: number;
  image: string;
  backImage?: string;
  gallery?: string[];
  techniques: string[];
  featured?: boolean;
}

export interface SeasonCategory {
  id: SeasonId;
  name: string;
  shortName: string;
  iconName:
    | 'TreePine'
    | 'Ghost'
    | 'Heart'
    | 'Award'
    | 'Flower2'
    | 'Coffee'
    | 'Shirt'
    | 'Crown'
    | 'Gift'
    | 'Flag';
  hasCountdown?: boolean;
  deadlineLabel: string;
  targetDate: string; // ISO date for countdown
  eventDateLabel: string;
  isUpcoming?: boolean;
  accentColor: string; // Keep for compatibility
  accent: string;
  accentSoft: string;
  surfaceTint: string;
  gradient: string;
  badgeText: string;
  description: string;
}

export const SEASON_EVENT_DATES: Record<
  SeasonId,
  {
    month: number;
    day: number;
    eventDateLabel: string;
    deadlineLabel: string;
  }
> = {
  'navidad': {
    month: 12,
    day: 25,
    eventDateLabel: '25 de Diciembre',
    deadlineLabel: 'Cierre de pedidos con entrega garantizada antes del 25 de Diciembre:'
  },
  'dia-del-amor': {
    month: 2,
    day: 14,
    eventDateLabel: '14 de Febrero',
    deadlineLabel: 'Cierre de pedidos especiales para el Día del Amor (14 de Febrero):'
  },
  'dia-del-padre': {
    month: 3,
    day: 19,
    eventDateLabel: '19 de Marzo',
    deadlineLabel: 'Cierre de pedidos con entrega garantizada para el Día del Padre (19 de Marzo):'
  },
  'dia-de-la-madre': {
    month: 5,
    day: 27,
    eventDateLabel: '27 de Mayo',
    deadlineLabel: 'Cierre de pedidos con entrega garantizada para el Día de la Madre (27 de Mayo):'
  },
  'identidad-boliviana': {
    month: 8,
    day: 6,
    eventDateLabel: '6 de Agosto',
    deadlineLabel: 'Cierre de pedidos para las Fiestas Patrias de Bolivia (6 de Agosto):'
  },
  'halloween': {
    month: 10,
    day: 31,
    eventDateLabel: '31 de Octubre',
    deadlineLabel: 'Cierre de pedidos con entrega garantizada antes del 31 de Octubre:'
  }
};

export const BASE_SEASONS: SeasonCategory[] = [
  {
    id: 'navidad',
    name: 'Navidad & Fin de Año',
    shortName: 'Navidad',
    iconName: 'TreePine',
    hasCountdown: true,
    deadlineLabel: 'Cierre de pedidos con entrega garantizada antes del 25 de Diciembre:',
    targetDate: '2026-12-25T23:59:59',
    eventDateLabel: '25 de Diciembre',
    isUpcoming: false,
    accentColor: '#D32F2F',
    accent: '#D32F2F',
    accentSoft: 'rgba(211, 47, 47, 0.15)',
    surfaceTint: 'rgba(179, 38, 46, 0.10)',
    gradient: 'linear-gradient(135deg, #B3262E 0%, #D4AF37 100%)',
    badgeText: 'Campaña Navideña Activa',
    description: 'Regalos corporativos, adornos grabados a láser, poleras familiares navideñas y canastas personalizadas con identidad propia.'
  },
  {
    id: 'halloween',
    name: 'Halloween & Noche de Brujas · Línea Umbría',
    shortName: 'Halloween',
    iconName: 'Ghost',
    hasCountdown: true,
    deadlineLabel: 'Cierre de pedidos con entrega garantizada antes del 31 de Octubre:',
    targetDate: '2027-10-31T23:59:59',
    eventDateLabel: '31 de Octubre',
    isUpcoming: false,
    accentColor: '#E8590C',
    accent: '#E8590C',
    accentSoft: 'rgba(232, 89, 12, 0.16)',
    surfaceTint: 'rgba(75, 29, 107, 0.12)',
    gradient: 'linear-gradient(135deg, #E8590C 0%, #7B2CBF 100%)',
    badgeText: 'Colección Umbría Activa',
    description: 'Colección exclusiva "Umbría de Arttmania": poleras negras de algodón peinado premium con estampados DTF de alta definición de íconos del terror, cultura dark y edición Halloween.'
  },
  {
    id: 'dia-del-amor',
    name: 'Día del Amor & la Amistad',
    shortName: 'Día del amor',
    iconName: 'Heart',
    hasCountdown: true,
    deadlineLabel: 'Cierre de pedidos especiales para el Día del Amor (14 de Febrero):',
    targetDate: '2027-02-14T23:59:59',
    eventDateLabel: '14 de Febrero',
    isUpcoming: true,
    accentColor: '#E91E63',
    accent: '#E91E63',
    accentSoft: 'rgba(233, 30, 99, 0.16)',
    surfaceTint: 'rgba(233, 30, 99, 0.10)',
    gradient: 'linear-gradient(135deg, #C2185B 0%, #FF6090 100%)',
    badgeText: 'Especial Parejas & Amistad',
    description: 'Packs dobles de poleras y canguros para parejas, tazas mágicas termosensibles, cojines con código Spotify y regalos románticos personalizados.'
  },
  {
    id: 'dia-del-padre',
    name: 'Especial Día del Padre',
    shortName: 'Día del padre',
    iconName: 'Award',
    hasCountdown: true,
    deadlineLabel: 'Cierre de pedidos con entrega garantizada para el Día del Padre (19 de Marzo):',
    targetDate: '2027-03-19T23:59:59',
    eventDateLabel: '19 de Marzo',
    isUpcoming: true,
    accentColor: '#0B63E5',
    accent: '#0B63E5',
    accentSoft: 'rgba(11, 99, 229, 0.16)',
    surfaceTint: 'rgba(11, 99, 229, 0.10)',
    gradient: 'linear-gradient(135deg, #0B63E5 0%, #D4AF37 100%)',
    badgeText: 'Homenaje a Papá',
    description: 'Kits ejecutivos grabados a láser, combos parrilleros con mandil bordado, poleras edición papá, gorras 3D y vasos térmicos personalizados.'
  },
  {
    id: 'dia-de-la-madre',
    name: 'Especial Día de la Madre',
    shortName: 'Día de la madre',
    iconName: 'Flower2',
    hasCountdown: true,
    deadlineLabel: 'Cierre de pedidos con entrega garantizada para el Día de la Madre (27 de Mayo):',
    targetDate: '2027-05-27T23:59:59',
    eventDateLabel: '27 de Mayo',
    isUpcoming: true,
    accentColor: '#D81B60',
    accent: '#D81B60',
    accentSoft: 'rgba(216, 27, 96, 0.16)',
    surfaceTint: 'rgba(216, 27, 96, 0.10)',
    gradient: 'linear-gradient(135deg, #D81B60 0%, #D4AF37 100%)',
    badgeText: 'Homenaje a Mamá',
    description: 'Detalles únicos para mamá: termos digitales grabados, sets de cojín y taza floral, cuadros conmemorativos, mandiles bordados y cajas de regalo.'
  },
  {
    id: 'identidad-boliviana',
    name: 'Colección Identidad Boliviana',
    shortName: 'Identidad Boliviana',
    iconName: 'Flag',
    hasCountdown: true,
    deadlineLabel: 'Cierre de pedidos para las Fiestas Patrias de Bolivia (6 de Agosto):',
    targetDate: '2027-08-06T23:59:59',
    eventDateLabel: '6 de Agosto',
    isUpcoming: true,
    accentColor: '#D32F2F',
    accent: '#D32F2F',
    accentSoft: 'rgba(211, 47, 47, 0.16)',
    surfaceTint: 'rgba(0, 168, 120, 0.10)',
    gradient: 'linear-gradient(135deg, #D32F2F 0%, #F5B800 50%, #00A878 100%)',
    badgeText: 'Orgullo & Cultura de Bolivia',
    description: 'Diseños exclusivos inspirados en la cultura, fauna andina, símbolos patrios y tradiciones de Bolivia en poleras, gorras, termos y souvenirs.'
  }
];

export function getSeasonTargetDate(seasonId: SeasonId, now = new Date()): Date {
  const info = SEASON_EVENT_DATES[seasonId];
  if (!info) return new Date();
  const year = now.getFullYear();
  let target = new Date(year, info.month - 1, info.day, 23, 59, 59, 999);
  if (now.getTime() > target.getTime()) {
    target = new Date(year + 1, info.month - 1, info.day, 23, 59, 59, 999);
  }
  return target;
}

export function isSeasonCountdownActive(seasonId: SeasonId, now = new Date()): boolean {
  const target = getSeasonTargetDate(seasonId, now);
  const startWindow = new Date(target);
  startWindow.setMonth(startWindow.getMonth() - 1);
  return now >= startWindow && now <= target;
}

export function getSortedSeasons(now = new Date()): SeasonCategory[] {
  return [...BASE_SEASONS]
    .map((s) => {
      const target = getSeasonTargetDate(s.id, now);
      const info = SEASON_EVENT_DATES[s.id];
      return {
        ...s,
        targetDate: target.toISOString(),
        eventDateLabel: info?.eventDateLabel || '',
        deadlineLabel: info?.deadlineLabel || s.deadlineLabel
      };
    })
    .sort((a, b) => {
      const diffA = new Date(a.targetDate).getTime() - now.getTime();
      const diffB = new Date(b.targetDate).getTime() - now.getTime();
      return diffA - diffB;
    });
}

export const SEASONS: SeasonCategory[] = getSortedSeasons();

const toSeasonalItem = (c: CatalogProduct): SeasonalItem => ({
  id: c.id,
  seasonId: c.collection as SeasonId,
  name: c.name,
  badge: c.badge,
  tagline: c.shortDescription,
  description: c.fullDescription,
  includes: c.specs.filter((s) => /^Detalle \d+/.test(s.label)).map((s) => s.value),
  originalPrice: c.originalPrice ?? c.price,
  promoPrice: c.price,
  image: c.image,
  backImage: c.gallery[1],
  gallery: c.gallery,
  techniques: c.techniques,
  featured: c.featured
});

/** Productos de temporada, administrados desde el Administrador (colecciones distintas de "normal"). */
export const SEASONAL_ITEMS: SeasonalItem[] = CATALOG.products
  .filter((p) => p.collection !== 'normal' && p.available)
  .map(toSeasonalItem);

// Convierte un producto de temporada al formato del carrito y del modal
export const seasonalItemToProduct = (item: SeasonalItem, isDiscountActive: boolean = true): Product => {
  const catalogProduct = CATALOG.products.find((p) => p.id === item.id);
  if (!catalogProduct) throw new Error(`Producto de temporada no encontrado: ${item.id}`);
  return toProduct(catalogProduct, isDiscountActive ? item.promoPrice : item.originalPrice);
};

export const buildSeasonalWhatsAppUrl = (item: SeasonalItem, seasonName: string): string => {
  const text =
    `*CONSULTA DE EDICIÓN ESPECIAL POR TEMPORADA - ARTTMANIA*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `Campaña: ${seasonName}\n` +
    `Pack / Artículo: ${item.name}\n` +
    `Colección: ${item.badge}\n` +
    `Precio Promocional: Bs. ${item.promoPrice} (Precio Regular: Bs. ${item.originalPrice})\n` +
    `Técnicas: ${item.techniques.join(', ')}\n` +
    `Incluye:\n${item.includes.map(inc => `   • ${inc}`).join('\n')}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `Hola ARTTMANIA. Deseo solicitar información y disponibilidad para encargar este combo temático.`;

  return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
};

export const buildSeasonalCatalogPdfUrl = (seasonName: string): string => {
  const text =
    `*SOLICITUD DE CATÁLOGO ESPECIAL EN PDF - ARTTMANIA*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `Hola ARTTMANIA. Quisiera solicitar el Catálogo Digital en PDF de la temporada de ${seasonName} para revisar precios de combos y cotizaciones al por mayor para mi empresa o institución.\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━`;

  return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
};
