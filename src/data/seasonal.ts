import { Product, toProduct } from './products';
import { CATALOG, CatalogProduct } from './catalog';
import { COMPANY_INFO } from './company';
import { NAVIDAD_MATERIAL_PRODUCTS, navidadTipo } from './navidadMaterial';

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
  /** Precio sin descuento: tachado durante la temporada y el que se cobra cuando termina. */
  originalPrice: number;
  /** Precio con el descuento de temporada. */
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
    isUpcoming: false,
    accentColor: '#D4AF37',
    accent: '#D4AF37',
    accentSoft: 'rgba(212, 175, 55, 0.16)',
    surfaceTint: 'rgba(212, 175, 55, 0.10)',
    gradient: 'linear-gradient(135deg, #8A6D1D 0%, #D4AF37 100%)',
    description: 'Poleras de Año Nuevo 2027 con diseños dorados, divertidos y de fiesta, estampadas en DTF.'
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
    isUpcoming: false,
    accentColor: '#00A878',
    accent: '#00A878',
    accentSoft: 'rgba(0, 168, 120, 0.16)',
    surfaceTint: 'rgba(0, 168, 120, 0.10)',
    gradient: 'linear-gradient(135deg, #087F5B 0%, #F5B800 100%)',
    description: 'Poleras de Alasitas con Ekeko, alpacas, miniaturas y diseños de La Paz: chakana, Illimani, teleférico y cholita paceña.'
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
    description: 'Diseños exclusivos inspirados en la cultura, fauna andina, símbolos patrios y tradiciones de Bolivia en poleras, gorras, termos y souvenirs.'
  }
];

// Bolivia es UTC-4 todo el año (sin horario de verano)
const BOLIVIA_OFFSET_MS = 4 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
/** Último instante del día en hora de Bolivia, sin depender de la zona del navegador ni del servidor. */
const endOfDayBolivia = (year: number, monthIndex: number, day: number): Date =>
  new Date(Date.UTC(year, monthIndex, day) + DAY_MS + BOLIVIA_OFFSET_MS - 1);

/** Fin del día del evento: hasta aquí duran la rebaja y el orden de las temporadas. */
export function getSeasonTargetDate(seasonId: SeasonId, now = new Date()): Date {
  const info = SEASON_EVENT_DATES[seasonId];
  if (!info) return new Date();
  if (seasonId === 'doomsday') return endOfDayBolivia(2099, 11, 21);
  const year = new Date(now.getTime() - BOLIVIA_OFFSET_MS).getUTCFullYear();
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
      return endOfDayBolivia(eventYear, month - 1, day - 47);
    };
    let target = findCarnivalTuesday(year);
    if (now.getTime() > target.getTime()) target = findCarnivalTuesday(year + 1);
    return target;
  }
  let target = endOfDayBolivia(year, info.month - 1, info.day);
  if (now.getTime() > target.getTime()) {
    target = endOfDayBolivia(year + 1, info.month - 1, info.day);
  }
  return target;
}

export function isSeasonCountdownActive(seasonId: SeasonId, now = new Date()): boolean {
  const target = getSeasonTargetDate(seasonId, now);
  const startWindow = new Date(target);
  startWindow.setUTCMonth(startWindow.getUTCMonth() - 1);
  return now >= startWindow && now <= target;
}

/** Momento en que el contador llega a cero: Año Nuevo a las 00:00 del 1 de enero; el resto, al terminar el día. */
export function getCountdownEnd(season: SeasonCategory): number {
  const target = new Date(season.targetDate).getTime();
  return season.id === 'ano-nuevo' ? target + 1 - DAY_MS : target;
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
          ? target.toLocaleDateString('es-BO', { day: 'numeric', month: 'long', timeZone: 'America/La_Paz' })
          : info?.eventDateLabel || '',
        deadlineLabel: info?.deadlineLabel || s.deadlineLabel
      };
    })
    .sort((a, b) => {
      if (a.id === 'doomsday') return b.id === 'doomsday' ? 0 : 1;
      if (b.id === 'doomsday') return -1;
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

const doomsdayPoleraSources = [
  { id: 'doomsday-polera-doom-trono', name: 'Polera Doom en el Trono', image: '/images/seasonal/doomsday/polera-doom-trono.webp' },
  { id: 'doomsday-polera-avengers-x-men', name: 'Polera Avengers y X-Men', image: '/images/seasonal/doomsday/polera-avengers-x-men.webp' },
  { id: 'doomsday-polera-ciclope-llamas', name: 'Polera Cíclope en Llamas', image: '/images/seasonal/doomsday/polera-ciclope-llamas.webp' },
  { id: 'doomsday-polera-tony-vs-doom', name: 'Polera Tony Stark vs Doom', image: '/images/seasonal/doomsday/polera-tony-vs-doom.webp' },
  { id: 'doomsday-polera-loki-verde', name: 'Polera Loki Verde', image: '/images/seasonal/doomsday/polera-loki-verde.webp' },
  { id: 'doomsday-polera-elenco-verde', name: 'Polera Elenco Doomsday Verde', image: '/images/seasonal/doomsday/polera-elenco-verde.webp' },
  { id: 'doomsday-polera-doom-sombras', name: 'Polera Doom en las Sombras', image: '/images/seasonal/doomsday/polera-doom-sombras.webp' },
  { id: 'doomsday-polera-silueta-doom', name: 'Polera Silueta de Doom', image: '/images/seasonal/doomsday/polera-silueta-doom.webp' },
  { id: 'doomsday-polera-elenco-completo', name: 'Polera Elenco Completo Doomsday', image: '/images/seasonal/doomsday/polera-elenco-completo.webp' },
  { id: 'doomsday-polera-casco-iron-man', name: 'Polera Casco de Iron Man Caído', image: '/images/seasonal/doomsday/polera-casco-iron-man.webp' },
  { id: 'doomsday-polera-doom-orbe', name: 'Polera Doom con Orbe', image: '/images/seasonal/doomsday/polera-doom-orbe.webp' },
  { id: 'doomsday-polera-rostro-dividido', name: 'Polera Rostro Dividido Doom', image: '/images/seasonal/doomsday/polera-rostro-dividido.webp' },
  { id: 'doomsday-polera-doom-tesoro', name: 'Polera Doom y su Tesoro', image: '/images/seasonal/doomsday/polera-doom-tesoro.webp' },
  { id: 'doomsday-polera-doom-tony-verde', name: 'Polera Doom y Tony Verde', image: '/images/seasonal/doomsday/polera-doom-tony-verde.webp' },
  { id: 'doomsday-polera-doom-planeta', name: 'Polera Doom en el Planeta', image: '/images/seasonal/doomsday/polera-doom-planeta.webp' },
  { id: 'doomsday-polera-doom-logo-verde', name: 'Polera Doom Logo Avengers Verde', image: '/images/seasonal/doomsday/polera-doom-logo-verde.webp' },
  { id: 'doomsday-polera-bruja-escarlata', name: 'Polera Bruja Escarlata', image: '/images/seasonal/doomsday/polera-bruja-escarlata.webp' },
  { id: 'doomsday-polera-doom-armadura', name: 'Polera Doom Armadura Brillante', image: '/images/seasonal/doomsday/polera-doom-armadura.webp' },
  { id: 'doomsday-polera-doom-logo-avengers', name: 'Polera Doom en el Logo Avengers', image: '/images/seasonal/doomsday/polera-doom-logo-avengers.webp' },
  { id: 'doomsday-polera-doom-tony-rayo', name: 'Polera Doom y Tony Rayo Verde', image: '/images/seasonal/doomsday/polera-doom-tony-rayo.webp' },
  { id: 'doomsday-polera-the-end-begins', name: 'Polera The End Begins', image: '/images/seasonal/doomsday/polera-the-end-begins.webp' },
  { id: 'doomsday-polera-the-end-begins-logo', name: 'Polera The End Begins con Logo', image: '/images/seasonal/doomsday/polera-the-end-begins-logo.webp' },
  { id: 'doomsday-polera-doom-poder-verde', name: 'Polera Doom Poder Verde', image: '/images/seasonal/doomsday/polera-doom-poder-verde.webp' },
  { id: 'doomsday-polera-duality-of-tony', name: 'Polera The Duality of Tony', image: '/images/seasonal/doomsday/polera-duality-of-tony.webp' },
  { id: 'doomsday-polera-doom-multiverso', name: 'Polera Doom Multiverso', image: '/images/seasonal/doomsday/polera-doom-multiverso.webp' },
  { id: 'doomsday-polera-doom-casco', name: 'Polera Doom con Casco', image: '/images/seasonal/doomsday/polera-doom-casco.webp' },
  { id: 'doomsday-polera-tony-mascara-doom', name: 'Polera Tony con Máscara de Doom', image: '/images/seasonal/doomsday/polera-tony-mascara-doom.webp' },
  { id: 'doomsday-polera-doom-encapuchado', name: 'Polera Doom Encapuchado', image: '/images/seasonal/doomsday/polera-doom-encapuchado.webp' },
  { id: 'doomsday-polera-capitan-carretera', name: 'Polera Capitán en Carretera', image: '/images/seasonal/doomsday/polera-capitan-carretera.webp' },
  { id: 'doomsday-polera-ciclope-rayo', name: 'Polera Cíclope Rayo Óptico', image: '/images/seasonal/doomsday/polera-ciclope-rayo.webp' },
  { id: 'doomsday-polera-doom-niebla', name: 'Polera Doom en la Niebla', image: '/images/seasonal/doomsday/polera-doom-niebla.webp' },
  { id: 'doomsday-polera-doom-salon-dorado', name: 'Polera Doom en el Salón Dorado', image: '/images/seasonal/doomsday/polera-doom-salon-dorado.webp' },
  { id: 'doomsday-polera-mascara-agrietada', name: 'Polera Máscara de Doom Agrietada', image: '/images/seasonal/doomsday/polera-mascara-agrietada.webp' },
  { id: 'doomsday-polera-doom-tormenta', name: 'Polera Doom Tormenta Roja', image: '/images/seasonal/doomsday/polera-doom-tormenta.webp' },
  { id: 'doomsday-polera-mascara-neon', name: 'Polera Máscara Doom Neón', image: '/images/seasonal/doomsday/polera-mascara-neon.webp' },
  { id: 'doomsday-polera-mascara-neon-logo', name: 'Polera Máscara Doom Neón con Logo', image: '/images/seasonal/doomsday/polera-mascara-neon-logo.webp' },
  { id: 'doomsday-polera-doom-heroes', name: 'Polera Doom y los Héroes', image: '/images/seasonal/doomsday/polera-doom-heroes.webp' },
  { id: 'doomsday-polera-elenco-fuego', name: 'Polera Elenco Doomsday en Fuego', image: '/images/seasonal/doomsday/polera-elenco-fuego.webp' },
  { id: 'doomsday-polera-doom-trono-verde', name: 'Polera Doom en el Trono Verde', image: '/images/seasonal/doomsday/polera-doom-trono-verde.webp' },
  { id: 'doomsday-polera-doom-emblema', name: 'Polera Doom Emblema A', image: '/images/seasonal/doomsday/polera-doom-emblema.webp' },
  { id: 'doomsday-polera-doom-emblema-logo', name: 'Polera Doom Emblema A con Logo', image: '/images/seasonal/doomsday/polera-doom-emblema-logo.webp' },
  { id: 'doomsday-polera-thor-bosque', name: 'Polera Thor en el Bosque', image: '/images/seasonal/doomsday/polera-thor-bosque.webp' },
  { id: 'doomsday-polera-doom-explosion', name: 'Polera Doom Explosión Cósmica', image: '/images/seasonal/doomsday/polera-doom-explosion.webp' },
  { id: 'doomsday-polera-rostro-doom', name: 'Polera Rostro de Doom', image: '/images/seasonal/doomsday/polera-rostro-doom.webp' },
  { id: 'doomsday-polera-doom-rebeldes', name: 'Polera Doom y los Rebeldes', image: '/images/seasonal/doomsday/polera-doom-rebeldes.webp' },
  { id: 'doomsday-polera-doom-nino', name: 'Polera Doom y el Niño', image: '/images/seasonal/doomsday/polera-doom-nino.webp' },
  { id: 'doomsday-polera-loki-trono', name: 'Polera Loki en el Trono', image: '/images/seasonal/doomsday/polera-loki-trono.webp' },
  { id: 'doomsday-polera-logo-avengers-doomsday', name: 'Polera Logo Avengers Doomsday', image: '/images/seasonal/doomsday/polera-logo-avengers-doomsday.webp' },
  { id: 'doomsday-polera-bruja-mascara', name: 'Polera Bruja con Máscara', image: '/images/seasonal/doomsday/polera-bruja-mascara.webp' },
  { id: 'doomsday-polera-doom-metalico', name: 'Polera Doom Metálico', image: '/images/seasonal/doomsday/polera-doom-metalico.webp' },
  { id: 'doomsday-polera-doom-hechicero', name: 'Polera Doom Hechicero', image: '/images/seasonal/doomsday/polera-doom-hechicero.webp' },
  { id: 'doomsday-polera-mascara-semitono', name: 'Polera Máscara Doom Semitono', image: '/images/seasonal/doomsday/polera-mascara-semitono.webp' },
  { id: 'doomsday-polera-doom-mitad-mascara', name: 'Polera Doom Mitad Máscara', image: '/images/seasonal/doomsday/polera-doom-mitad-mascara.webp' },
  { id: 'doomsday-polera-all-leads-to-doom', name: 'Polera All Leads to Doom', image: '/images/seasonal/doomsday/polera-all-leads-to-doom.webp' },
  { id: 'doomsday-polera-escudo-avengers-verde', name: 'Polera Escudo Avengers Verde', image: '/images/seasonal/doomsday/polera-escudo-avengers-verde.webp' },
  { id: 'doomsday-polera-doom-llamas', name: 'Polera Doom en Llamas', image: '/images/seasonal/doomsday/polera-doom-llamas.webp' },
  { id: 'doomsday-polera-hacha-thor-logo', name: 'Polera Hacha de Thor con Logo', image: '/images/seasonal/doomsday/polera-hacha-thor-logo.webp' },
  { id: 'doomsday-polera-hacha-thor', name: 'Polera Hacha de Thor', image: '/images/seasonal/doomsday/polera-hacha-thor.webp' },
  { id: 'doomsday-polera-thor-emblema', name: 'Polera Thor Emblema Avengers', image: '/images/seasonal/doomsday/polera-thor-emblema.webp' }
] as const;

const DOOMSDAY_POLERAS: CatalogProduct[] = doomsdayPoleraSources.flatMap((item) => {
  const source = CATALOG.products.find((product) => product.id === 'polera-personalizada');
  if (!source) return [];
  return [{
    ...source,
    id: item.id,
    name: item.name,
    collection: 'doomsday',
    shortDescription: 'Polera negra edición especial Doomsday.',
    fullDescription: 'Polera negra con diseño Doomsday estampado en DTF. Precio unitario: Bs. 100.',
    price: 100,
    originalPrice: 100,
    techniques: ['DTF Textil'],
    pricing: { ...source.pricing, bundle: null, techniquePrices: {} },
    image: item.image,
    gallery: [item.image],
    colors: [{ name: 'Negro', hex: '#111111' }],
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

/** Poleras de Año Nuevo 2027. El precio depende del tamaño del diseño impreso. */
const anoNuevoPoleraSources = [
  { id: 'ano-nuevo-polera-feliz-dorado', name: 'Polera Feliz Año Nuevo Dorado', image: '/images/seasonal/ano-nuevo/polera-feliz-dorado.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-hello-2027-disco', name: 'Polera Hello 2027 Bola Disco', image: '/images/seasonal/ano-nuevo/polera-hello-2027-disco.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-dejemoslo-para-enero', name: 'Polera Eso Dejémoslo para Enero', image: '/images/seasonal/ano-nuevo/polera-dejemoslo-para-enero.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-happy-new-year-mono-dorado', name: 'Polera Happy New Year Moño Dorado', image: '/images/seasonal/ano-nuevo/polera-happy-new-year-mono-dorado.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-gato-fiestero', name: 'Polera Gato Fiestero 2027', image: '/images/seasonal/ano-nuevo/polera-gato-fiestero.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-copa-champan-2027', name: 'Polera Copa de Champán 2027', image: '/images/seasonal/ano-nuevo/polera-copa-champan-2027.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-feliz-ano-nuevo-clasica', name: 'Polera Feliz Año Nuevo Clásica', image: '/images/seasonal/ano-nuevo/polera-feliz-ano-nuevo-clasica.webp', color: 'Negro', price: 48 },
  { id: 'ano-nuevo-polera-hello-2027-arbolito', name: 'Polera Hello 2027 Arbolito', image: '/images/seasonal/ano-nuevo/polera-hello-2027-arbolito.webp', color: 'Negro', price: 75 },
  { id: 'ano-nuevo-polera-brindis-dorado', name: 'Polera Brindis Dorado Happy New Year', image: '/images/seasonal/ano-nuevo/polera-brindis-dorado.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-sello-happy-new-year', name: 'Polera Sello Happy New Year 2027', image: '/images/seasonal/ano-nuevo/polera-sello-happy-new-year.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-capibara', name: 'Polera Capibara Feliz Año Nuevo', image: '/images/seasonal/ano-nuevo/polera-capibara.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-fuegos-artificiales', name: 'Polera Fuegos Artificiales Feliz Año Nuevo', image: '/images/seasonal/ano-nuevo/polera-fuegos-artificiales.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-flork-champan', name: 'Polera Flork con Champán', image: '/images/seasonal/ano-nuevo/polera-flork-champan.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-familia-feliz-ano', name: 'Polera Familia Feliz Año', image: '/images/seasonal/ano-nuevo/polera-familia-feliz-ano.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-unicornio-dorado', name: 'Polera Unicornio Dorado', image: '/images/seasonal/ano-nuevo/polera-unicornio-dorado.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-globos-dorados-2027', name: 'Polera Globos Dorados 2027', image: '/images/seasonal/ano-nuevo/polera-globos-dorados-2027.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-2027-mono-rosa-disco', name: 'Polera 2027 Moño Rosa y Bola Disco', image: '/images/seasonal/ano-nuevo/polera-2027-mono-rosa-disco.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-2027-fiesta-dorada', name: 'Polera 2027 Fiesta Dorada', image: '/images/seasonal/ano-nuevo/polera-2027-fiesta-dorada.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-este-ano-si-entro-al-gym', name: 'Polera Este Año Sí Entro al Gym', image: '/images/seasonal/ano-nuevo/polera-este-ano-si-entro-al-gym.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-perrito-sombrero-amarillo', name: 'Polera Perrito con Sombrero Amarillo', image: '/images/seasonal/ano-nuevo/polera-perrito-sombrero-amarillo.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-orejas-minnie-dorado', name: 'Polera Orejas de Minnie Doradas', image: '/images/seasonal/ano-nuevo/polera-orejas-minnie-dorado.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-2027-mono-rosa-corazones', name: 'Polera 2027 Moño Rosa y Corazones', image: '/images/seasonal/ano-nuevo/polera-2027-mono-rosa-corazones.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-2027-sombrero-disco', name: 'Polera 2027 Sombrero y Bola Disco', image: '/images/seasonal/ano-nuevo/polera-2027-sombrero-disco.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-perrito-lentes-2027', name: 'Polera Perrito con Lentes 2027', image: '/images/seasonal/ano-nuevo/polera-perrito-lentes-2027.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-hola-2027', name: 'Polera Hola 2027', image: '/images/seasonal/ano-nuevo/polera-hola-2027.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-perrito-elegante', name: 'Polera Perrito Elegante de Gala', image: '/images/seasonal/ano-nuevo/polera-perrito-elegante.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-hello-2027-azul-dorado', name: 'Polera Hello 2027 Azul y Dorado', image: '/images/seasonal/ano-nuevo/polera-hello-2027-azul-dorado.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-mickey-castillo-2027', name: 'Polera Mickey Castillo 2027', image: '/images/seasonal/ano-nuevo/polera-mickey-castillo-2027.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-new-year-dolares', name: 'Polera New Year Dólares', image: '/images/seasonal/ano-nuevo/polera-new-year-dolares.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-2027-brillo-plateado', name: 'Polera 2027 Brillo Dorado y Plateado', image: '/images/seasonal/ano-nuevo/polera-2027-brillo-plateado.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-hello-2027-rosa', name: 'Polera Hello 2027 Rosa', image: '/images/seasonal/ano-nuevo/polera-hello-2027-rosa.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-snoopy-fiesta', name: 'Polera Snoopy y Amigos de Fiesta', image: '/images/seasonal/ano-nuevo/polera-snoopy-fiesta.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-2027-rosa-flores', name: 'Polera 2027 Rosa con Flores', image: '/images/seasonal/ano-nuevo/polera-2027-rosa-flores.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-snoopy-fiesta-2027', name: 'Polera Snoopy Fiesta 2027', image: '/images/seasonal/ano-nuevo/polera-snoopy-fiesta-2027.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-snoopy-happy-new-year', name: 'Polera Snoopy Happy New Year', image: '/images/seasonal/ano-nuevo/polera-snoopy-happy-new-year.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-amigos-de-brindis', name: 'Polera Amigos de Brindis', image: '/images/seasonal/ano-nuevo/polera-amigos-de-brindis.webp', color: 'Negro', price: 48 },
  { id: 'ano-nuevo-polera-snoopy-pandilla-2027', name: 'Polera Snoopy: la Pandilla 2027', image: '/images/seasonal/ano-nuevo/polera-snoopy-pandilla-2027.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-snoopy-charlie-brown-nieve', name: 'Polera Snoopy y Charlie Brown en la Nieve', image: '/images/seasonal/ano-nuevo/polera-snoopy-charlie-brown-nieve.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-feliz-ano-nuevo-mono-rosa', name: 'Polera Feliz Año Nuevo Moño Rosa', image: '/images/seasonal/ano-nuevo/polera-feliz-ano-nuevo-mono-rosa.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-snoopy-2027-feliz-ano-nuevo', name: 'Polera Snoopy 2027 Feliz Año Nuevo', image: '/images/seasonal/ano-nuevo/polera-snoopy-2027-feliz-ano-nuevo.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-snoopy-muchos-2027', name: 'Polera Snoopy por Todas Partes 2027', image: '/images/seasonal/ano-nuevo/polera-snoopy-muchos-2027.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-ano-nuevo-nueva-yo', name: 'Polera Año Nuevo, Nueva Yo', image: '/images/seasonal/ano-nuevo/polera-ano-nuevo-nueva-yo.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-snoopy-amigos-de-gala', name: 'Polera Snoopy y Amigos de Gala', image: '/images/seasonal/ano-nuevo/polera-snoopy-amigos-de-gala.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-2027-vaquero-rojo', name: 'Polera 2027 Vaquero Rojo', image: '/images/seasonal/ano-nuevo/polera-2027-vaquero-rojo.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-nuevas-metas-nuevos-logros', name: 'Polera Año Nuevo, Nuevas Metas, Nuevos Logros', image: '/images/seasonal/ano-nuevo/polera-nuevas-metas-nuevos-logros.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-snoopy-peanuts-cuadros', name: 'Polera Snoopy Peanuts en Cuadros', image: '/images/seasonal/ano-nuevo/polera-snoopy-peanuts-cuadros.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-2027-vaquero-margaritas', name: 'Polera 2027 Vaquero con Margaritas', image: '/images/seasonal/ano-nuevo/polera-2027-vaquero-margaritas.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-reloj-y-monos', name: 'Polera Reloj y Moños Feliz Año Nuevo', image: '/images/seasonal/ano-nuevo/polera-reloj-y-monos.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-2027-mono-celeste-disco', name: 'Polera 2027 Moño Celeste y Bola Disco', image: '/images/seasonal/ano-nuevo/polera-2027-mono-celeste-disco.webp', color: 'Negro', price: 48 },
  { id: 'ano-nuevo-polera-bola-disco-dorada', name: 'Polera Bola Disco Dorada', image: '/images/seasonal/ano-nuevo/polera-bola-disco-dorada.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-2027-celeste-disco', name: 'Polera 2027 Celeste con Bola Disco', image: '/images/seasonal/ano-nuevo/polera-2027-celeste-disco.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-snoopy-2027-happy-new-year', name: 'Polera Snoopy 2027 Happy New Year', image: '/images/seasonal/ano-nuevo/polera-snoopy-2027-happy-new-year.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-fiesta-de-media-noche', name: 'Polera Fiesta de Medianoche 2027', image: '/images/seasonal/ano-nuevo/polera-fiesta-de-media-noche.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-gato-luces', name: 'Polera Gato entre Luces', image: '/images/seasonal/ano-nuevo/polera-gato-luces.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-2027-rosa-disco', name: 'Polera 2027 Rosa con Bola Disco', image: '/images/seasonal/ano-nuevo/polera-2027-rosa-disco.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-2027-camuflado', name: 'Polera 2027 Camuflado y Leopardo', image: '/images/seasonal/ano-nuevo/polera-2027-camuflado.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-gato-una-nueva-tu', name: 'Polera Gato ¿Una Nueva Tú?', image: '/images/seasonal/ano-nuevo/polera-gato-una-nueva-tu.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-feliz-ano-nuevo-leopardo', name: 'Polera Feliz Año Nuevo Leopardo', image: '/images/seasonal/ano-nuevo/polera-feliz-ano-nuevo-leopardo.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-snoopy-hora-de-brindar', name: 'Polera Snoopy Hora de Brindar', image: '/images/seasonal/ano-nuevo/polera-snoopy-hora-de-brindar.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-una-nueva-tu', name: 'Polera Año Nuevo, ¿Una Nueva Tú?', image: '/images/seasonal/ano-nuevo/polera-una-nueva-tu.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-2027-rosa-leopardo', name: 'Polera 2027 Rosa y Leopardo', image: '/images/seasonal/ano-nuevo/polera-2027-rosa-leopardo.webp', color: 'Negro', price: 59 },
  { id: 'ano-nuevo-polera-feliz-ano-nuevo-colores', name: 'Polera Feliz Año Nuevo de Colores', image: '/images/seasonal/ano-nuevo/polera-feliz-ano-nuevo-colores.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-globos-multicolor', name: 'Polera Globos Multicolor 2027', image: '/images/seasonal/ano-nuevo/polera-globos-multicolor.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-animalitos-fiesteros', name: 'Polera Animalitos Fiesteros 2027', image: '/images/seasonal/ano-nuevo/polera-animalitos-fiesteros.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-labios-leopardo', name: 'Polera Labios y Leopardo 2027', image: '/images/seasonal/ano-nuevo/polera-labios-leopardo.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-2027-rosa-diamantes', name: 'Polera 2027 Rosa con Diamantes', image: '/images/seasonal/ano-nuevo/polera-2027-rosa-diamantes.webp', color: 'Negro', price: 78 },
  { id: 'ano-nuevo-polera-corona-rosa', name: 'Polera Corona Rosa y Leopardo 2027', image: '/images/seasonal/ano-nuevo/polera-corona-rosa.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-2027-morado-plumas', name: 'Polera 2027 Morado con Plumas', image: '/images/seasonal/ano-nuevo/polera-2027-morado-plumas.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-corona-azul', name: 'Polera Corona Azul y Leopardo 2027', image: '/images/seasonal/ano-nuevo/polera-corona-azul.webp', color: 'Negro', price: 68 },
  { id: 'ano-nuevo-polera-12-capitulos-365-oportunidades', name: 'Polera 12 New Chapters, 365 New Chances', image: '/images/seasonal/ano-nuevo/polera-12-capitulos-365-oportunidades.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-goodbye-2026-leopardo', name: 'Polera Goodbye 2026 Hello 2027 Leopardo', image: '/images/seasonal/ano-nuevo/polera-goodbye-2026-leopardo.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-goodbye-2026-navideno', name: 'Polera Goodbye 2026 Hello 2027 Navideña', image: '/images/seasonal/ano-nuevo/polera-goodbye-2026-navideno.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-happy-new-year-pastel', name: 'Polera Happy New Year Pastel', image: '/images/seasonal/ano-nuevo/polera-happy-new-year-pastel.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-hello-2027-reloj', name: 'Polera Hello 2027 Reloj', image: '/images/seasonal/ano-nuevo/polera-hello-2027-reloj.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-goodbye-2026-cargando', name: 'Polera Goodbye 2026 Cargando 2027', image: '/images/seasonal/ano-nuevo/polera-goodbye-2026-cargando.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-hello-2027-mapache', name: 'Polera Hello 2027 Mapache', image: '/images/seasonal/ano-nuevo/polera-hello-2027-mapache.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-2026-vs-2027', name: 'Polera 2026 vs 2027 Boxeo', image: '/images/seasonal/ano-nuevo/polera-2026-vs-2027.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-bola-disco-mono-dorado', name: 'Polera Bola Disco y Moño Dorado', image: '/images/seasonal/ano-nuevo/polera-bola-disco-mono-dorado.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-globos-2027', name: 'Polera Globos y Listón 2027', image: '/images/seasonal/ano-nuevo/polera-globos-2027.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-2027-monos-negros', name: 'Polera 2027 Moños Negros y Dorados', image: '/images/seasonal/ano-nuevo/polera-2027-monos-negros.webp', color: 'Blanco', price: 59 },
  { id: 'ano-nuevo-polera-ninas-fiesteras', name: 'Polera Niñas Fiesteras 2027', image: '/images/seasonal/ano-nuevo/polera-ninas-fiesteras.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-meowy-new-year', name: 'Polera Meowy New Year', image: '/images/seasonal/ano-nuevo/polera-meowy-new-year.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-2027-leopardo-rosa', name: 'Polera 2027 Leopardo y Rosa', image: '/images/seasonal/ano-nuevo/polera-2027-leopardo-rosa.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-nina-y-perrito', name: 'Polera Niña y Perrito 2027', image: '/images/seasonal/ano-nuevo/polera-nina-y-perrito.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-2027-adornos-dorados', name: 'Polera 2027 Adornos Dorados', image: '/images/seasonal/ano-nuevo/polera-2027-adornos-dorados.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-sombrero-y-reloj-2027', name: 'Polera Sombrero y Reloj 2027', image: '/images/seasonal/ano-nuevo/polera-sombrero-y-reloj-2027.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-mono-negro-dorado', name: 'Polera Moño Negro y Dorado 2027', image: '/images/seasonal/ano-nuevo/polera-mono-negro-dorado.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-2027-joyas-doradas', name: 'Polera 2027 Joyas Doradas', image: '/images/seasonal/ano-nuevo/polera-2027-joyas-doradas.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-2027-joyas-rojas', name: 'Polera 2027 Joyas Rojas', image: '/images/seasonal/ano-nuevo/polera-2027-joyas-rojas.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-2027-loading', name: 'Polera 2027 Loading', image: '/images/seasonal/ano-nuevo/polera-2027-loading.webp', color: 'Blanco', price: 59 },
  { id: 'ano-nuevo-polera-goodbye-2026-rosas', name: 'Polera Goodbye 2026 Hello 2027 Rosas', image: '/images/seasonal/ano-nuevo/polera-goodbye-2026-rosas.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-destapa-el-momento', name: 'Polera Destapa el Momento', image: '/images/seasonal/ano-nuevo/polera-destapa-el-momento.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-noche-de-celebracion', name: 'Polera Noche de Celebración', image: '/images/seasonal/ano-nuevo/polera-noche-de-celebracion.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-que-suba-la-alegria', name: 'Polera Que Suba la Alegría', image: '/images/seasonal/ano-nuevo/polera-que-suba-la-alegria.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-salud-a-lo-que-viene', name: 'Polera Salud a lo que Viene', image: '/images/seasonal/ano-nuevo/polera-salud-a-lo-que-viene.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-brindis-con-brillo', name: 'Polera Brindis con Brillo', image: '/images/seasonal/ano-nuevo/polera-brindis-con-brillo.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-hoy-brindamos-en-grande', name: 'Polera Hoy Brindamos en Grande', image: '/images/seasonal/ano-nuevo/polera-hoy-brindamos-en-grande.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-brilla-el-brindis', name: 'Polera Brilla el Brindis', image: '/images/seasonal/ano-nuevo/polera-brilla-el-brindis.webp', color: 'Blanco', price: 68 },
  { id: 'ano-nuevo-polera-chispa-y-cheers', name: 'Polera Chispa y Cheers', image: '/images/seasonal/ano-nuevo/polera-chispa-y-cheers.webp', color: 'Blanco', price: 59 },
  { id: 'ano-nuevo-polera-que-reviente-la-alegria', name: 'Polera Que Reviente la Alegría', image: '/images/seasonal/ano-nuevo/polera-que-reviente-la-alegria.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-corona-de-burbujas', name: 'Polera Corona de Burbujas', image: '/images/seasonal/ano-nuevo/polera-corona-de-burbujas.webp', color: 'Blanco', price: 78 },
  { id: 'ano-nuevo-polera-azul-ciudad-2027', name: 'Polera Azul Ciudad y Fuegos 2027', image: '/images/seasonal/ano-nuevo/polera-azul-ciudad-2027.webp', color: 'Azul', price: 35 },
  { id: 'ano-nuevo-polera-amarilla-brindis-2027', name: 'Polera Amarilla Brindis 2027', image: '/images/seasonal/ano-nuevo/polera-amarilla-brindis-2027.webp', color: 'Amarillo', price: 35 },
  { id: 'ano-nuevo-polera-negra-reloj-medianoche-2027', name: 'Polera Negra Reloj de Medianoche 2027', image: '/images/seasonal/ano-nuevo/polera-negra-reloj-medianoche-2027.webp', color: 'Negro', price: 35 },
  { id: 'ano-nuevo-polera-verde-brindis-2027', name: 'Polera Verde Brindis 2027', image: '/images/seasonal/ano-nuevo/polera-verde-brindis-2027.webp', color: 'Verde', price: 35 },
  { id: 'ano-nuevo-polera-roja-brindis-2027', name: 'Polera Roja Brindis 2027', image: '/images/seasonal/ano-nuevo/polera-roja-brindis-2027.webp', color: 'Rojo', price: 35 },
  { id: 'ano-nuevo-polera-blanca-brindis-2027', name: 'Polera Blanca Brindis 2027', image: '/images/seasonal/ano-nuevo/polera-blanca-brindis-2027.webp', color: 'Blanco', price: 35 },
  { id: 'ano-nuevo-polera-roja-copas-y-mono-dorado', name: 'Polera Roja Copas y Moño Dorado', image: '/images/seasonal/ano-nuevo/polera-roja-copas-y-mono-dorado.webp', color: 'Rojo', price: 54 },
  { id: 'ano-nuevo-polera-roja-regalos-y-vela', name: 'Polera Roja Regalos y Vela', image: '/images/seasonal/ano-nuevo/polera-roja-regalos-y-vela.webp', color: 'Rojo', price: 54 },
  { id: 'ano-nuevo-polera-verde-copas-y-mono-dorado', name: 'Polera Verde Copas y Moño Dorado', image: '/images/seasonal/ano-nuevo/polera-verde-copas-y-mono-dorado.webp', color: 'Verde', price: 54 },
  { id: 'ano-nuevo-polera-verde-reloj-y-fuegos', name: 'Polera Verde Reloj y Fuegos Artificiales', image: '/images/seasonal/ano-nuevo/polera-verde-reloj-y-fuegos.webp', color: 'Verde', price: 54 },
  { id: 'ano-nuevo-polera-verde-sombrero-y-corneta', name: 'Polera Verde Sombrero y Corneta', image: '/images/seasonal/ano-nuevo/polera-verde-sombrero-y-corneta.webp', color: 'Verde', price: 54 },
  { id: 'ano-nuevo-polera-amarilla-copas-y-mono-dorado', name: 'Polera Amarilla Copas y Moño Dorado', image: '/images/seasonal/ano-nuevo/polera-amarilla-copas-y-mono-dorado.webp', color: 'Amarillo', price: 54 },
  { id: 'ano-nuevo-polera-amarilla-ciudad-y-fuegos', name: 'Polera Amarilla Ciudad y Fuegos', image: '/images/seasonal/ano-nuevo/polera-amarilla-ciudad-y-fuegos.webp', color: 'Amarillo', price: 54 },
  { id: 'ano-nuevo-polera-amarilla-reloj-y-regalos', name: 'Polera Amarilla Reloj y Regalos', image: '/images/seasonal/ano-nuevo/polera-amarilla-reloj-y-regalos.webp', color: 'Amarillo', price: 54 }
] as const;

const ANO_NUEVO_COLORES = {
  Negro: { adjetivo: 'negra', hex: '#111111' },
  Blanco: { adjetivo: 'blanca', hex: '#F1F1F1' },
  Azul: { adjetivo: 'azul', hex: '#14234F' },
  Amarillo: { adjetivo: 'amarilla', hex: '#F7D308' },
  Verde: { adjetivo: 'verde', hex: '#007A3D' },
  Rojo: { adjetivo: 'roja', hex: '#C8050F' }
} as const;

const ANO_NUEVO_POLERAS: CatalogProduct[] = anoNuevoPoleraSources.flatMap((item) => {
  const source = CATALOG.products.find((product) => product.id === 'polera-personalizada');
  if (!source) return [];
  return [{
    ...source,
    id: item.id,
    name: item.name,
    collection: 'ano-nuevo',
    shortDescription: `Polera ${ANO_NUEVO_COLORES[item.color].adjetivo} con diseño de Año Nuevo 2027.`,
    fullDescription: `Polera ${ANO_NUEVO_COLORES[item.color].adjetivo} con diseño de Año Nuevo estampado en DTF. Precio unitario: Bs. ${item.price}.`,
    price: item.price,
    originalPrice: item.price,
    techniques: ['DTF Textil'],
    pricing: { ...source.pricing, bundle: null, techniquePrices: {} },
    image: item.image,
    gallery: [item.image],
    colors: [{ name: item.color, hex: ANO_NUEVO_COLORES[item.color].hex }],
    available: true,
    featured: false,
    badge: 'Año Nuevo 2027',
    specs: [{ label: 'Colección', value: 'Año Nuevo 2027' }, { label: 'Color', value: item.color }]
  }];
});

const alasitasPoleraSources = [
  { id: 'alasitas-polera-azul-chakana-la-paz', name: 'Polera Azul Chakana La Paz', image: '/images/seasonal/alasitas/polera-azul-chakana-la-paz.webp', color: 'Azul', hex: '#0B3FA8', price: 59, tipo: 'Polera azul', diseno: 'chakana, cóndor e Illimani' },
  { id: 'alasitas-polera-gris-la-paz-en-las-nubes', name: 'Polera Gris La Paz en las Nubes', image: '/images/seasonal/alasitas/polera-gris-la-paz-en-las-nubes.webp', color: 'Gris', hex: '#5B5C60', price: 59, tipo: 'Polera gris', diseno: 'La Paz, Illimani y teleférico' },
  { id: 'alasitas-polera-larga-rosada-cholita', name: 'Cholita Power', image: '/images/seasonal/alasitas/polera-larga-rosada-cholita-y-teleferico.webp', color: 'Rosado', hex: '#EDB4B5', price: 63, tipo: 'Polera larga rosada', diseno: 'cholita paceña y teleférico' },
  { id: 'alasitas-polera-amarilla-ekeko-abundancia', name: 'Polera Amarilla Ekeko de la Abundancia', image: '/images/seasonal/alasitas/polera-amarilla-ekeko-de-la-abundancia.webp', color: 'Amarillo', hex: '#F0B323', price: 59, tipo: 'Polera amarilla', diseno: 'Ekeko con casita, vagoneta y bolsa de dinero' },
  { id: 'alasitas-polera-crema-ekeko-salud', name: 'Polera Crema Ekeko de la Salud', image: '/images/seasonal/alasitas/polera-crema-ekeko-de-la-salud.webp', color: 'Crema', hex: '#F4EFE4', price: 59, tipo: 'Polera crema', diseno: 'Ekeko cargado de salud, con botiquín y ambulancia' },
  { id: 'alasitas-polera-turquesa-alpacas', name: 'Polera Turquesa Alpacas con Aguayo', image: '/images/seasonal/alasitas/polera-turquesa-alpacas-con-aguayo.webp', color: 'Turquesa', hex: '#1F9C93', price: 59, tipo: 'Polera turquesa', diseno: 'dos alpacas con aguayo' },
  { id: 'alasitas-polera-azul-marino-miniaturas', name: 'Polera Azul Marino Miniaturas de Alasitas', image: '/images/seasonal/alasitas/polera-azul-marino-mano-con-miniaturas.webp', color: 'Azul marino', hex: '#1D2A55', price: 59, tipo: 'Polera azul marino', diseno: 'mano con miniaturas de Alasitas y alpaca' }
] as const;

const ALASITAS_POLERAS: CatalogProduct[] = alasitasPoleraSources.flatMap((item) => {
  const source = CATALOG.products.find((product) => product.id === 'polera-personalizada');
  if (!source) return [];
  return [{
    ...source,
    id: item.id,
    name: item.name,
    collection: 'alasitas',
    shortDescription: `${item.tipo} con diseño de ${item.diseno}.`,
    fullDescription: `${item.tipo} con diseño de ${item.diseno} estampado en DTF. Precio unitario: Bs. ${item.price}.`,
    price: item.price,
    originalPrice: item.price,
    techniques: ['DTF Textil'],
    pricing: { ...source.pricing, bundle: null, techniquePrices: {} },
    image: item.image,
    gallery: [item.image],
    colors: [{ name: item.color, hex: item.hex }],
    available: true,
    featured: false,
    badge: 'Alasitas',
    specs: [{ label: 'Colección', value: 'Alasitas' }, { label: 'Color', value: item.color }]
  }];
});

/**
 * Rebaja de temporada en Bs. por cada polera de Navidad y Año Nuevo. Poner 0 para apagarla.
 * También termina sola cuando pasa la fecha del evento (isSeasonCountdownActive).
 */
export const POLERA_DISCOUNT_BS: number = 5;

const isDiscountedPolera = (c: CatalogProduct): boolean =>
  POLERA_DISCOUNT_BS > 0 &&
  (c.collection === 'ano-nuevo' || (c.collection === 'navidad' && ['polera', 'duo'].includes(navidadTipo(c.id))));

// ponytail: en estos catálogos 120 es siempre el par y 180 el pack de 3; si aparece otro pack, agregarlo aquí
const POLERAS_POR_PRECIO: Record<number, number> = { 120: 2, 180: 3 };
const rebajar = (price: number): number => price - POLERA_DISCOUNT_BS * (POLERAS_POR_PRECIO[price] ?? 1);
/** Rebaja también los precios escritos dentro de un texto ("65 Bs." o "Bs. 65"). */
const rebajarTexto = (text: string): string =>
  text.replace(/(\d+)( Bs)|(Bs\. )(\d+)/g, (_, a, bs, pre, b) => (a ? `${rebajar(Number(a))}${bs}` : `${pre}${rebajar(Number(b))}`));

/** Producto con la rebaja aplicada a todos sus precios (unidad, par, técnicas y textos). */
const withPoleraDiscount = (c: CatalogProduct): CatalogProduct => {
  if (!isDiscountedPolera(c)) return c;
  const { bundle, techniquePrices } = c.pricing;
  return {
    ...c,
    price: rebajar(c.price),
    shortDescription: rebajarTexto(c.shortDescription),
    fullDescription: rebajarTexto(c.fullDescription),
    techniques: c.techniques.map(rebajarTexto),
    specs: c.specs.map((s) => ({ ...s, value: rebajarTexto(s.value) })),
    pricing: {
      ...c.pricing,
      bundle: bundle && { ...bundle, price: bundle.price - POLERA_DISCOUNT_BS * bundle.size },
      techniquePrices: Object.fromEntries(Object.entries(techniquePrices).map(([k, v]) => [rebajarTexto(k), rebajar(v)]))
    }
  };
};

// Precio de oferta -> precio normal en los productos con originalPrice del administrador (unidad, par y canguro)
const PRECIO_NORMAL: Record<number, number> = { 65: 85, 120: 160, 168: 200 };
const sinOferta = (text: string): string =>
  text
    .replace('Precio Promocional', 'Precio')
    .replace(/(\d+)(?= Bs)|(?<=Bs\. )(\d+)/g, (n) => String(PRECIO_NORMAL[Number(n)] ?? n));

/** Producto fuera de temporada: sin descuento en el precio, el par ni los textos. */
const withoutSeasonOffer = (c: CatalogProduct): CatalogProduct => {
  if (isDiscountedPolera(c) || c.originalPrice == null || c.originalPrice <= c.price) return c;
  const { bundle } = c.pricing;
  return {
    ...c,
    price: c.originalPrice,
    shortDescription: sinOferta(c.shortDescription),
    fullDescription: sinOferta(c.fullDescription),
    specs: c.specs.map((s) => ({ ...s, value: sinOferta(s.value) })),
    pricing: { ...c.pricing, bundle: bundle && { ...bundle, price: PRECIO_NORMAL[bundle.price] ?? bundle.price } }
  };
};

const toSeasonalItem = (c: CatalogProduct): SeasonalItem => ({
  id: c.id,
  seasonId: c.collection as SeasonId,
  name: c.name,
  badge: c.badge,
  tagline: c.shortDescription,
  description: c.fullDescription,
  includes: c.specs.filter((s) => /^Detalle \d+/.test(s.label)).map((s) => s.value),
  originalPrice: isDiscountedPolera(c) ? c.price : c.originalPrice ?? c.price,
  promoPrice: withPoleraDiscount(c).price,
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
  .concat(DOOMSDAY_PRODUCTS.map(toSeasonalItem), DOOMSDAY_POLERAS.map(toSeasonalItem), NAVIDAD_PRODUCTS.map(toSeasonalItem), NAVIDAD_45_PRODUCTS.map(toSeasonalItem), NAVIDAD_MATERIAL_PRODUCTS.map(toSeasonalItem), ANO_NUEVO_POLERAS.map(toSeasonalItem), ALASITAS_POLERAS.map(toSeasonalItem));

// Convierte un producto de temporada al formato del carrito y del modal
export const seasonalItemToProduct = (item: SeasonalItem, isDiscountActive: boolean = true): Product => {
  const catalogProduct = CATALOG.products.find((p) => p.id === item.id)
    || DOOMSDAY_PRODUCTS.find((p) => p.id === item.id)
    || DOOMSDAY_POLERAS.find((p) => p.id === item.id)
    || NAVIDAD_PRODUCTS.find((p) => p.id === item.id)
    || NAVIDAD_45_PRODUCTS.find((p) => p.id === item.id)
    || NAVIDAD_MATERIAL_PRODUCTS.find((p) => p.id === item.id)
    || ANO_NUEVO_POLERAS.find((p) => p.id === item.id)
    || ALASITAS_POLERAS.find((p) => p.id === item.id);
  if (!catalogProduct) throw new Error(`Producto de temporada no encontrado: ${item.id}`);
  if (!isDiscountActive) return toProduct(withoutSeasonOffer(catalogProduct));
  if (!isDiscountedPolera(catalogProduct)) return toProduct(catalogProduct, item.promoPrice);
  const { price, pricing } = catalogProduct;
  return {
    ...toProduct(withPoleraDiscount(catalogProduct)),
    before: {
      price,
      // mismas etiquetas de técnica que el producto rebajado, con su precio anterior
      pricing: { ...pricing, techniquePrices: Object.fromEntries(Object.entries(pricing.techniquePrices).map(([k, v]) => [rebajarTexto(k), v])) }
    }
  };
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
