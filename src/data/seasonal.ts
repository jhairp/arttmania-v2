import { Product, toProduct } from './products';
import { CATALOG, CatalogProduct } from './catalog';
import { COMPANY_INFO } from './company';

export type SeasonId =
  | 'doomsday'
  | 'ano-nuevo'
  | 'alasitas'
  | 'carnavales'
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
  | 'Flag'
  | 'Skull'
  | 'Sparkles'
  | 'PartyPopper';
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
  'doomsday': {
    month: 12,
    day: 21,
    eventDateLabel: 'Colección especial',
    deadlineLabel: 'Colección especial Doomsday:'
  },
  'ano-nuevo': {
    month: 1,
    day: 1,
    eventDateLabel: '1 de Enero',
    deadlineLabel: 'Especial de Año Nuevo:'
  },
  'alasitas': {
    month: 1,
    day: 24,
    eventDateLabel: '24 de Enero',
    deadlineLabel: 'Especial de Alasitas:'
  },
  'carnavales': {
    month: 2,
    day: 1,
    eventDateLabel: 'Fecha variable',
    deadlineLabel: 'Especial de Carnavales:'
  },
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
    id: 'doomsday',
    name: 'Doomsday',
    shortName: 'Doomsday',
    iconName: 'Skull',
    deadlineLabel: 'Colección especial Doomsday:',
    targetDate: '2099-12-21T23:59:59',
    eventDateLabel: 'Colección especial',
    isUpcoming: false,
    accentColor: '#00A878',
    accent: '#00A878',
    accentSoft: 'rgba(0, 168, 120, 0.16)',
    surfaceTint: 'rgba(0, 168, 120, 0.10)',
    gradient: 'linear-gradient(135deg, #073B2B 0%, #00A878 100%)',
    badgeText: 'Edición Doomsday',
    description: 'Polera negra y canguro de edición Doomsday.'
  },
  {
    id: 'ano-nuevo',
    name: 'Año Nuevo',
    shortName: 'Año Nuevo',
    iconName: 'Sparkles',
    hasCountdown: true,
    deadlineLabel: 'Especial de Año Nuevo:',
    targetDate: '2027-01-01T23:59:59',
    eventDateLabel: '1 de Enero',
    isUpcoming: true,
    accentColor: '#D4AF37',
    accent: '#D4AF37',
    accentSoft: 'rgba(212, 175, 55, 0.16)',
    surfaceTint: 'rgba(212, 175, 55, 0.10)',
    gradient: 'linear-gradient(135deg, #8A6D1D 0%, #D4AF37 100%)',
    badgeText: 'Año Nuevo',
    description: 'Estamos preparando la colección especial de Año Nuevo.'
  },
  {
    id: 'alasitas',
    name: 'Alasitas',
    shortName: 'Alasitas',
    iconName: 'Gift',
    hasCountdown: true,
    deadlineLabel: 'Especial de Alasitas:',
    targetDate: '2027-01-24T23:59:59',
    eventDateLabel: '24 de Enero',
    isUpcoming: true,
    accentColor: '#00A878',
    accent: '#00A878',
    accentSoft: 'rgba(0, 168, 120, 0.16)',
    surfaceTint: 'rgba(0, 168, 120, 0.10)',
    gradient: 'linear-gradient(135deg, #087F5B 0%, #F5B800 100%)',
    badgeText: 'Feria de Alasitas',
    description: 'Estamos preparando la colección especial de Alasitas.'
  },
  {
    id: 'carnavales',
    name: 'Carnavales',
    shortName: 'Carnavales',
    iconName: 'PartyPopper',
    hasCountdown: true,
    deadlineLabel: 'Especial de Carnavales:',
    targetDate: '2027-02-09T23:59:59',
    eventDateLabel: 'Fecha variable',
    isUpcoming: true,
    accentColor: '#E8590C',
    accent: '#E8590C',
    accentSoft: 'rgba(232, 89, 12, 0.16)',
    surfaceTint: 'rgba(232, 89, 12, 0.10)',
    gradient: 'linear-gradient(135deg, #E8590C 0%, #F5B800 100%)',
    badgeText: 'Carnavales',
    description: 'Estamos preparando la colección especial de Carnavales.'
  },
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
  if (seasonId === 'doomsday') return new Date(2099, 11, 21, 23, 59, 59, 999);
  const year = now.getFullYear();
  if (seasonId === 'carnavales') {
    const findCarnivalTuesday = (eventYear: number) => {
      const a = eventYear % 19;
      const b = Math.floor(eventYear / 100);
      const c = eventYear % 100;
      const d = Math.floor(b / 4);
      const e = b % 4;
      const f = Math.floor((b + 8) / 25);
      const g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4);
      const k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7;
      const m = Math.floor((a + 11 * h + 22 * l) / 451);
      const month = Math.floor((h + l - 7 * m + 114) / 31);
      const day = ((h + l - 7 * m + 114) % 31) + 1;
      const easter = new Date(eventYear, month - 1, day);
      easter.setDate(easter.getDate() - 47);
      return new Date(eventYear, easter.getMonth(), easter.getDate(), 23, 59, 59, 999);
    };
    let target = findCarnivalTuesday(year);
    if (now.getTime() > target.getTime()) target = findCarnivalTuesday(year + 1);
    return target;
  }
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
        eventDateLabel: s.id === 'carnavales'
          ? target.toLocaleDateString('es-BO', { day: 'numeric', month: 'long' })
          : info?.eventDateLabel || '',
        deadlineLabel: info?.deadlineLabel || s.deadlineLabel
      };
    })
    .sort((a, b) => {
      if (a.id === 'doomsday') return b.id === 'doomsday' ? 0 : -1;
      if (b.id === 'doomsday') return 1;
      const diffA = new Date(a.targetDate).getTime() - now.getTime();
      const diffB = new Date(b.targetDate).getTime() - now.getTime();
      return diffA - diffB;
    });
}

/**
 * Fecha del build. El HTML pre-renderizado y el primer render del cliente usan esta fecha
 * para que la hidratación coincida; después del montaje se re-ordena con la fecha real
 * (ver useSeasons / useClientNow).
 */
export const BUILD_DATE = new Date(typeof __BUILD_DATE__ !== 'undefined' ? __BUILD_DATE__ : Date.now());

export const SEASONS: SeasonCategory[] = getSortedSeasons(BUILD_DATE);

const doomsdayProductSources = [
  { sourceId: 'polera-personalizada', id: 'doomsday-polera-negra', name: 'Polera Negra Doomsday', price: 100, image: '/images/products/polera-personalizada-mx8c966j0.webp' },
  { sourceId: 'sudadera-hoodie', id: 'doomsday-canguro', name: 'Canguro Doomsday', price: 189, image: '/images/products/sudadera-hoodie-mx8c8xm80.webp' }
] as const;

const DOOMSDAY_PRODUCTS: CatalogProduct[] = doomsdayProductSources.flatMap((item) => {
  const source = CATALOG.products.find((product) => product.id === item.sourceId);
  if (!source) return [];
  return [{
    ...source,
    id: item.id,
    name: item.name,
    collection: 'doomsday',
    shortDescription: 'Edición especial Doomsday en color negro.',
    fullDescription: 'Prenda negra de edición especial Doomsday.',
    price: item.price,
    originalPrice: item.price,
    techniques: ['DTF Textil'],
    pricing: { ...source.pricing, bundle: null, techniquePrices: {} },
    image: item.image,
    gallery: [item.image],
    colors: source.colors.filter((color) => /negro/i.test(color.name)).slice(0, 1),
    available: true,
    featured: false,
    badge: 'Doomsday',
    specs: [{ label: 'Colección', value: 'Doomsday' }, { label: 'Color', value: 'Negro' }]
  }];
});

const navidadProductSources = [
  { id: 'navidad-polera-ciervo-dorado', name: 'Polera Negra con Ciervo Dorado', image: '/images/seasonal/navidad/polera-ciervo-dorado.webp', color: 'Negro', hex: '#111111' },
  { id: 'navidad-polera-roja-snoopy', name: 'Polera Roja Navideña de Snoopy', image: '/images/seasonal/navidad/polera-roja-snoopy.webp', color: 'Rojo', hex: '#C62828' },
  { id: 'navidad-polera-verde-reno', name: 'Polera Verde con Reno Navideño', image: '/images/seasonal/navidad/polera-verde-reno.webp', color: 'Verde', hex: '#176B3A' },
  { id: 'navidad-polera-blanca-santa', name: 'Polera Blanca Navideña de Santa', image: '/images/seasonal/navidad/polera-blanca-santa.webp', color: 'Blanco', hex: '#F1F1F1' }
] as const;

const NAVIDAD_PRODUCTS: CatalogProduct[] = navidadProductSources.flatMap((item) => {
  const source = CATALOG.products.find((product) => product.id === 'polera-personalizada');
  if (!source) return [];
  return [{
    ...source,
    id: item.id,
    name: item.name,
    collection: 'navidad',
    shortDescription: 'Polera navideña con logo de 15 × 15 cm.',
    fullDescription: `Polera ${item.color.toLowerCase()} con logo navideño de 15 × 15 cm. Precio unitario: Bs. 30.`,
    price: 30,
    originalPrice: 30,
    techniques: ['DTF Textil'],
    pricing: { ...source.pricing, bundle: null, techniquePrices: {} },
    image: item.image,
    gallery: [item.image],
    colors: [{ name: item.color, hex: item.hex }],
    available: true,
    featured: true,
    badge: 'Logo 15 × 15 cm',
    specs: [{ label: 'Tamaño del logo', value: '15 × 15 cm' }, { label: 'Color', value: item.color }]
  }];
});

const navidad45ProductSources = [
  { id: 'navidad-polera-blanca-feliz-navidad', name: 'Polera Blanca Feliz Navidad', image: '/images/seasonal/navidad/polera-blanca-feliz-navidad.webp', color: 'Blanco', hex: '#F1F1F1' },
  { id: 'navidad-polera-verde-santa-chimenea', name: 'Polera Verde Santa en la Chimenea', image: '/images/seasonal/navidad/polera-verde-santa-chimenea.webp', color: 'Verde', hex: '#176B3A' },
  { id: 'navidad-polera-negra-paz-esperanza', name: 'Polera Negra Paz, Amor y Esperanza', image: '/images/seasonal/navidad/polera-negra-paz-esperanza.webp', color: 'Negro', hex: '#111111' },
  { id: 'navidad-polera-roja-oso-polar', name: 'Polera Roja Oso Polar Navideño', image: '/images/seasonal/navidad/polera-roja-oso-polar.webp', color: 'Rojo', hex: '#C62828' }
] as const;

const NAVIDAD_45_PRODUCTS: CatalogProduct[] = navidad45ProductSources.flatMap((item) => {
  const source = CATALOG.products.find((product) => product.id === 'polera-personalizada');
  if (!source) return [];
  return [{
    ...source,
    id: item.id,
    name: item.name,
    collection: 'navidad',
    shortDescription: 'Polera navideña con diseño estampado.',
    fullDescription: `Polera ${item.color.toLowerCase()} con diseño navideño estampado. Precio unitario: Bs. 45.`,
    price: 45,
    originalPrice: 45,
    techniques: ['DTF Textil'],
    pricing: { ...source.pricing, bundle: null, techniquePrices: {} },
    image: item.image,
    gallery: [item.image],
    colors: [{ name: item.color, hex: item.hex }],
    available: true,
    featured: true,
    badge: 'Nuevo',
    specs: [{ label: 'Diseño', value: 'Navideño estampado' }, { label: 'Color', value: item.color }]
  }];
});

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
  .map(toSeasonalItem)
  .concat(DOOMSDAY_PRODUCTS.map(toSeasonalItem), NAVIDAD_PRODUCTS.map(toSeasonalItem), NAVIDAD_45_PRODUCTS.map(toSeasonalItem));

// Convierte un producto de temporada al formato del carrito y del modal
export const seasonalItemToProduct = (item: SeasonalItem, isDiscountActive: boolean = true): Product => {
  const catalogProduct = CATALOG.products.find((p) => p.id === item.id)
    || DOOMSDAY_PRODUCTS.find((p) => p.id === item.id)
    || NAVIDAD_PRODUCTS.find((p) => p.id === item.id)
    || NAVIDAD_45_PRODUCTS.find((p) => p.id === item.id);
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
