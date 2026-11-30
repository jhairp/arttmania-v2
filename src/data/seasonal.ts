import { Product } from './products';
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

export const SEASONAL_ITEMS: SeasonalItem[] = [
  // =================== NAVIDAD & FIN DE AÑO 2026 ===================
  // --- 1. DESTACADOS AL INICIO: CANGUROS, POLERAS Y POLERAS DÚO ---
  {
    id: 'navidad-canguro-gato-rojo',
    seasonId: 'navidad',
    name: 'Canguro Gato Navideño',
    badge: 'Frente + Espalda',
    tagline: 'Canguro abrigado con logo en pecho y estampado grande en espalda',
    description: 'Canguro hoodie navideño en algodón frisado de alto gramaje con doble estampado DTF: gatito navideño en el pecho delantero e ilustración completa en la parte trasera.',
    includes: [
      'Precio: 168 Bs. (incluye estampado delantero y trasero)',
      'Algodón frisado perchado suave con capucha y bolsillo canguro',
      'Tallas disponibles: S, M, L (arriba de L consultar para cotizar)',
      'Estampado DTF textil HD de máxima durabilidad'
    ],
    originalPrice: 200,
    promoPrice: 168,
    image: '/images/seasonal/navidad/canguro_gato_rojo_1.webp',
    backImage: '/images/seasonal/navidad/canguro_gato_rojo_2.webp',
    gallery: [
      '/images/seasonal/navidad/canguro_gato_rojo_1.webp',
      '/images/seasonal/navidad/canguro_gato_rojo_2.webp'
    ],
    techniques: ['DTF Delantera + Trasera'],
    featured: true
  },
  {
    id: 'navidad-canguro-muneco-negro',
    seasonId: 'navidad',
    name: 'Canguro Muñeco de Nieve',
    badge: 'Frente + Espalda',
    tagline: 'Canguro negro profundo con muñeco de nieve en pecho y espalda',
    description: 'Canguro hoodie negro confeccionado en frisa térmica pesada con estampado DTF frontal en el pecho y diseño navideño completo en la espalda.',
    includes: [
      'Precio: 168 Bs. (incluye estampado delantero y trasero)',
      'Algodón frisado perchado suave con capucha y bolsillo canguro',
      'Tallas disponibles: S, M, L (arriba de L consultar para cotizar)',
      'Estampado DTF textil HD de máxima durabilidad'
    ],
    originalPrice: 200,
    promoPrice: 168,
    image: '/images/seasonal/navidad/canguro_muneco_negro_1.webp',
    backImage: '/images/seasonal/navidad/canguro_muneco_negro_2.webp',
    gallery: [
      '/images/seasonal/navidad/canguro_muneco_negro_1.webp',
      '/images/seasonal/navidad/canguro_muneco_negro_2.webp'
    ],
    techniques: ['DTF Delantera + Trasera'],
    featured: true
  },
  {
    id: 'navidad-mockup-santa-cool',
    seasonId: 'navidad',
    name: 'Polera Santa Cool',
    badge: 'Más Vendido',
    tagline: 'Algodón peinado premium con Papá Noel moderno y luces festivas',
    description: 'Confección en suave algodón peinado 20/1 con estampado en DTF textil de alta elasticidad. Un clásico moderno para celebraciones navideñas familiares y de amigos.',
    includes: [
      'Precio: 65 Bs. la unidad | 120 Bs. el par',
      'Opción con Logo Mediano: 38 Bs.',
      'Tallas estándar: S, M, L (tallas superiores consultar para cotizar)',
      'Polera algodón peinado 100% con estampado DTF textil'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/mockup_santa_cool_blanco.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)'],
    featured: true
  },
  {
    id: 'navidad-mockup-mickey-minnie',
    seasonId: 'navidad',
    name: 'Poleras Dúo Mickey y Minnie',
    badge: 'Especial Parejas',
    tagline: '2 Poleras combinadas con diseño continuo y corazón rojo (120 Bs. el par)',
    description: 'Set especial para novios y matrimonios. Ilustraciones sincronizadas de Mickey y Minnie dándose un beso con gorrito de Papá Noel.',
    includes: [
      'Precio Promocional: 120 Bs. el par (2 poleras) | 65 Bs. individual',
      'Opción con Logo Mediano: 38 Bs.',
      'Tallas estándar: S, M, L (tallas superiores consultar para cotizar)',
      'Estampado DTF textil de máxima nitidez en algodón peinado'
    ],
    originalPrice: 160,
    promoPrice: 120,
    image: '/images/seasonal/navidad/mockup_pareja_mickey_minnie.webp',
    techniques: ['DTF Textil (Par 2 Poleras)', 'Logo Mediano (38 Bs.)'],
    featured: true
  },
  {
    id: 'navidad-canguro-pinguino-azul',
    seasonId: 'navidad',
    name: 'Canguro Pingüinos',
    badge: 'Frente + Espalda',
    tagline: 'Canguro azul intenso con pingüinito en pecho y arte en espalda',
    description: 'Canguro hoodie azul rey de tacto abrigado con doble personalización DTF: detalle de pingüino navideño adelante y composición completa atrás.',
    includes: [
      'Precio: 168 Bs. (incluye estampado delantero y trasero)',
      'Algodón frisado perchado suave con capucha y bolsillo canguro',
      'Tallas disponibles: S, M, L (arriba de L consultar para cotizar)',
      'Estampado DTF textil HD de máxima durabilidad'
    ],
    originalPrice: 200,
    promoPrice: 168,
    image: '/images/seasonal/navidad/canguro_pinguino_azul_1.webp',
    backImage: '/images/seasonal/navidad/canguro_pinguino_azul_2.webp',
    gallery: [
      '/images/seasonal/navidad/canguro_pinguino_azul_1.webp',
      '/images/seasonal/navidad/canguro_pinguino_azul_2.webp'
    ],
    techniques: ['DTF Delantera + Trasera'],
    featured: true
  },
  {
    id: 'navidad-canguro-snoopy-verde',
    seasonId: 'navidad',
    name: 'Canguro Snoopy Navideño',
    badge: 'Frente + Espalda',
    tagline: 'Canguro verde navideño con Snoopy en pecho y diseño en espalda',
    description: 'Canguro hoodie verde bosque en frisa premium con estampado DTF en pecho delantero y diseño grande de Snoopy navideño en la parte trasera.',
    includes: [
      'Precio: 168 Bs. (incluye estampado delantero y trasero)',
      'Algodón frisado perchado suave con capucha y bolsillo canguro',
      'Tallas disponibles: S, M, L (arriba de L consultar para cotizar)',
      'Estampado DTF textil HD de máxima durabilidad'
    ],
    originalPrice: 200,
    promoPrice: 168,
    image: '/images/seasonal/navidad/canguro_snoopy_verde_1.webp',
    backImage: '/images/seasonal/navidad/canguro_snoopy_verde_2.webp',
    gallery: [
      '/images/seasonal/navidad/canguro_snoopy_verde_1.webp',
      '/images/seasonal/navidad/canguro_snoopy_verde_2.webp'
    ],
    techniques: ['DTF Delantera + Trasera'],
    featured: true
  },
  {
    id: 'navidad-mockup-grinch-luces',
    seasonId: 'navidad',
    name: 'Polera El Grinch Luces',
    badge: 'Tendencia 2026',
    tagline: 'El personaje favorito de quienes viven la fiesta a su manera',
    description: 'Ilustración detallada y expresiva del Grinch con gorrito navideño y corona de luces brillantes sobre rojo carmesí.',
    includes: [
      'Precio: 65 Bs. la unidad | 120 Bs. el par',
      'Opción con Logo Mediano: 38 Bs.',
      'Tallas estándar: S, M, L (tallas superiores consultar para cotizar)',
      'Algodón reactivo que no despinta ni encoge'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/mockup_grinch_luces_rojo.webp',
    techniques: ['DTF Textil Full Color', 'Logo Mediano (38 Bs.)'],
    featured: true
  },
  {
    id: 'navidad-modelo-n18',
    seasonId: 'navidad',
    name: 'Poleras Dúo Regalo Pareja',
    badge: 'Catálogo N18',
    tagline: 'Set de 2 poleras divertidas con lazo dorado de obsequio (120 Bs. el par)',
    description: 'Frases sincronizadas con lazo de regalo para celebrar las fiestas en pareja.',
    includes: ['Precio Promocional: 120 Bs. el par (2 poleras) | 65 Bs. unidad', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Set de 2 poleras rojas en algodón peinado'],
    originalPrice: 160,
    promoPrice: 120,
    image: '/images/seasonal/navidad/modelo_N18.webp',
    techniques: ['DTF Textil (Par 2 Poleras)', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-mockup-arbol-dorado',
    seasonId: 'navidad',
    name: 'Polera Árbol Dorado',
    badge: 'Línea Elegante',
    tagline: 'Composición sobria con pino en cinta dorada y reno',
    description: 'Diseño minimalista y elegante en tonos oro brillante sobre tela verde bosque. Ideal para cenas navideñas de fin de año o uniformes de temporada.',
    includes: [
      'Precio: 65 Bs. la unidad | 120 Bs. el par',
      'Opción con Logo Mediano: 38 Bs.',
      'Tallas estándar: S, M, L (tallas superiores consultar para cotizar)',
      'Detalles en tinta dorada de alta definición'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/mockup_arbol_dorado_verde.webp',
    techniques: ['DTF Textil Dorado', 'Logo Mediano (38 Bs.)'],
    featured: true
  },
  {
    id: 'navidad-mockup-nacimiento-sagrado',
    seasonId: 'navidad',
    name: 'Polera Nacimiento Dorado',
    badge: 'Tradición & Fe',
    tagline: 'El verdadero sentido de la Navidad en trazo fino dorado',
    description: 'Representación artística y solemne del pesebre de Belén con la estrella guía en acabado oro sobre fondo rojo navideño.',
    includes: [
      'Precio: 65 Bs. la unidad | 120 Bs. el par',
      'Opción con Logo Mediano: 38 Bs.',
      'Tallas estándar: S, M, L (tallas superiores consultar para cotizar)',
      'Estampado dorado mate de alta finura y elegancia'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/mockup_nacimiento_sagrado_rojo.webp',
    techniques: ['DTF Textil Dorado', 'Logo Mediano (38 Bs.)'],
    featured: true
  },
  {
    id: 'navidad-mockup-familia-munecos',
    seasonId: 'navidad',
    name: 'Pack Familiar Muñecos',
    badge: 'Pack Familiar',
    tagline: 'Set temático para papá, mamá e hijos con copos de nieve',
    description: 'Colección de poleras navideñas a juego para sesiones de fotos, nochebuena y recuerdos inolvidables en familia.',
    includes: [
      '3 Poleras familiares (180 Bs. el pack de 3 | 120 Bs. el par | 65 Bs. unidad)',
      'Opción con Logo Mediano: 38 Bs.',
      'Tallas estándar: S, M, L (tallas superiores consultar para cotizar)',
      'Ilustración personalizada de muñecos de nieve con gorritos'
    ],
    originalPrice: 240,
    promoPrice: 180,
    image: '/images/seasonal/navidad/mockup_familia_munecos_verde.webp',
    techniques: ['DTF Textil', 'Sublimación Digital'],
    featured: true
  },
  {
    id: 'pack-navideno-familiar',
    seasonId: 'navidad',
    name: 'Pack Navidad en Casa',
    badge: 'Pack Estrella',
    tagline: 'Ideal para sesiones de fotos familiares y nochebuena',
    description: 'Set completo de 3 poleras de algodón peinado con estampado navideño en DTF textil + 2 adornos en madera cortados a láser para el árbol.',
    includes: [
      '3 Poleras algodón peinado (tallas S, M, L)',
      'Estampado full color navideño personalizado con apellido familiar',
      '2 Adornos navideños de madera MDF grabados con nombres',
      'Caja de regalo festiva incluida'
    ],
    originalPrice: 240,
    promoPrice: 195,
    image: '/images/seasonal/navidad/mockup_familia_munecos_verde.webp',
    techniques: ['DTF Textil', 'Grabado Láser'],
    featured: true
  },

  // --- 2. MODELOS INDIVIDUALES CATÁLOGO DIGITAL 2026 (N01 - N16) ---
  {
    id: 'navidad-modelo-n01',
    seasonId: 'navidad',
    name: 'Polera Santa Gafas',
    badge: 'Catálogo N01',
    tagline: 'Papá Noel con actitud, gafas de sol y saludo de paz',
    description: 'Polera clásica blanca con el personaje festivo favorito en versión juvenil y fresca.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Estampado DTF textil en algodón peinado'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N01.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n02',
    seasonId: 'navidad',
    name: 'Polera Reno Nariz Roja',
    badge: 'Catálogo N02',
    tagline: 'Tierno reno sonriente con astas y estrellas de nieve',
    description: 'Polera roja festiva con ilustración tierna de reno navideño en alta resolución.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Algodón peinado reactivo de tacto suave'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N02.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n03',
    seasonId: 'navidad',
    name: 'Polera El Grinch Verde',
    badge: 'Catálogo N03',
    tagline: 'El clásico antihéroe que roba sonrisas en Navidad',
    description: 'Diseño icónico del Grinch sonriendo con gorro de Santa sobre tela verde de temporada.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Tela peinada de máxima suavidad'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N03.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n04',
    seasonId: 'navidad',
    name: 'Polera Muñeco de Nieve',
    badge: 'Catálogo N04',
    tagline: 'Clásico muñeco de nieve de invierno con detalles rojos',
    description: 'Ilustración entrañable de muñeco de nieve sonriente con copos y bufanda tejida.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Confección 100% algodón peinado'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N04.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n05',
    seasonId: 'navidad',
    name: 'Polera Pesebre Dorado',
    badge: 'Catálogo N05',
    tagline: 'Silueta dorada del nacimiento con estrella de Belén',
    description: 'Diseño solemne y elegante en trazo dorado sobre fondo oscuro para quienes celebran el verdadero espíritu de la Navidad.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Fondo negro grafito con estampado dorado'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N05.webp',
    techniques: ['DTF Textil Dorado', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n06',
    seasonId: 'navidad',
    name: 'Polera Pino Dorado',
    badge: 'Catálogo N06',
    tagline: 'Pino estilizado en cinta continua dorada con estrella',
    description: 'Composición moderna de árbol de navidad abstracto en tonos dorados sobre prenda roja festiva.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Algodón peinado premium con acabado dorado'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N06.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n07',
    seasonId: 'navidad',
    name: 'Polera Galleta de Jengibre',
    badge: 'Catálogo N07',
    tagline: 'Muñeco de jengibre sonriente con moño y botones rojos',
    description: 'Diseño tradicional y simpático para niños, familias y amantes de la repostería navideña.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Tela suave 180 gramos con estampado elástico'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N07.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n08',
    seasonId: 'navidad',
    name: 'Polera Campanas Navideñas',
    badge: 'Catálogo N08',
    tagline: 'Frase tradicional con campanas doradas y lazo rojo',
    description: 'Tipografía clásica y festiva con follaje de acebo y campanas para desear felices fiestas.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Algodón peinado blanco con full color HD'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N08.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n09',
    seasonId: 'navidad',
    name: 'Polera Snoopy Navideño',
    badge: 'Catálogo N09',
    tagline: 'Snoopy abrazando su corazón festivo con gorrito de Santa',
    description: 'Diseño nostálgico y adorable del icónico perrito blanco con detalles de nieve y amor.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Algodón reactivo de alta gama'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N09.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n10',
    seasonId: 'navidad',
    name: 'Polera Reno Urbano',
    badge: 'Catálogo N10',
    tagline: 'Reno con actitud y lentes reflejantes de invierno',
    description: 'Diseño con gran personalidad para chicos, jóvenes y familias modernas.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Tela verde bosque peinada'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N10.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n11',
    seasonId: 'navidad',
    name: 'Polera Gnomos Navideños',
    badge: 'Catálogo N11',
    tagline: 'Tres gnomos nórdicos con gorros tejidos y barbas largas',
    description: 'Estética escandinava elegante y navideña en tonos rojo y gris sobre polera blanca.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Algodón 100% 20/1 con estampado nítido'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N11.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n12',
    seasonId: 'navidad',
    name: 'Polera Santa Clásico',
    badge: 'Catálogo N12',
    tagline: 'Papá Noel con gesto de silencio y gafas doradas',
    description: 'Ilustración de alta calidad artística con textura realista de barba y guantes blancos.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Algodón peinado rojo intenso en resolución HD'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N12.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n13',
    seasonId: 'navidad',
    name: 'Polera Ciervo Dorado',
    badge: 'Catálogo N13',
    tagline: 'Estética geométrica vanguardista en líneas doradas',
    description: 'Diseño sofisticado para quienes prefieren un look navideño sobrio, moderno y elegante.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Fondo negro profundo con estampado dorado'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N13.webp',
    techniques: ['DTF Textil Dorado', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n14',
    seasonId: 'navidad',
    name: 'Polera Navidad en Familia',
    badge: 'Catálogo N14',
    tagline: 'Tres pinos navideños y dedicatoria familiar cálida',
    description: 'Prenda pensada para reuniones y cenas familiares con pinos decorados y tipografía festiva.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Algodón peinado suave con opción de apellido'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N14.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n15',
    seasonId: 'navidad',
    name: 'Polera Pingüino Navideño',
    badge: 'Catálogo N15',
    tagline: 'Tierno pingüinito polar con gorro rojo y bufanda tejida',
    description: 'Modelo favorito para toda la familia, cursos escolares y regalos navideños.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Tela hipoalergénica de algodón peinado'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N15.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },
  {
    id: 'navidad-modelo-n16',
    seasonId: 'navidad',
    name: 'Polera Reno Sonriente',
    badge: 'Catálogo N16',
    tagline: 'Carita sonriente de reno con cascabel y nieve',
    description: 'Prenda festiva muy tierna para sesiones fotográficas navideñas.',
    includes: ['Precio: 65 Bs. unidad | 120 Bs. el par', 'Logos medianos a 38 Bs.', 'Tallas: S, M, L (arriba de L consultar para cotizar)', 'Algodón peinado de primera con estampado flexible'],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/navidad/modelo_N16.webp',
    techniques: ['DTF Textil', 'Logo Mediano (38 Bs.)']
  },

  // =================== HALLOWEEN · COLECCIÓN UMBRÍA DE ARTTMANIA ===================
  {
    id: 'halloween-modelo-h01',
    seasonId: 'halloween',
    name: 'Polera Crypt Demon',
    badge: 'Catálogo H01',
    tagline: 'Rostro demoníaco hiperrealista con iluminación azul eléctrica',
    description: 'Confección en algodón peinado negro intenso con estampado DTF de altísima resolución que resalta cada textura, sombra y brillo ocular.',
    includes: [
      'Polera algodón peinado 100% negro profundo (línea Umbría)',
      'Estampado DTF textil HD de alta resistencia al lavado',
      'Tallas disponibles: Infantil 2-14 y Adultos S a XXXL',
      'Precios especiales por mayor a partir de 12 unidades (desde 25 Bs.)'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H01.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h02',
    seasonId: 'halloween',
    name: 'Polera Oficial Umbría',
    badge: 'Edición Oficial',
    tagline: 'Emblema gótico en textura ósea dorada sobre cruz carmesí',
    description: 'El diseño insignia de nuestra línea oscura "Umbría de Arttmania". Tipografía metal gótica con detalles en alto contraste sobre prenda negra oversize o corte clásico.',
    includes: [
      'Algodón peinado 20/1 de tacto suave y cuello rib reforzado',
      'Estampado DTF de máxima nitidez con rojos y dorados intensos',
      'Disponible en corte clásico y oversize (tallas S a XXXL)',
      'Descuento especial para grupos, bandas y eventos de Halloween'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H02.webp',
    techniques: ['DTF Textil HD', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h03',
    seasonId: 'halloween',
    name: 'Polera Chucky',
    badge: 'Más Vendido',
    tagline: 'El muñeco diabólico con reflejo de víctima en la hoja metálica',
    description: 'Ilustración cinematográfica de Chucky con cicatrices detalladas, ojos azules penetrantes y contraste de luces cálidas y frías.',
    includes: [
      'Polera negra de algodón reactivo que no destiñe ni encoge',
      'Impresión DTF de calidad fotográfica y tacto flexible',
      'Tallas completas para niños, jóvenes y adultos',
      'Precios mayoristas por docena para fiestas y tiendas'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H03.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h04',
    seasonId: 'halloween',
    name: 'Polera Frankenstein Neón',
    badge: 'Catálogo H04',
    tagline: 'El clásico monstruo en verde flúor rodeado de energía violeta',
    description: 'Reinterpretación moderna y vibrante del monstruo de Frankenstein con saturación neón que destaca con fuerza sobre el fondo negro.',
    includes: [
      'Algodón peinado 180g de alta durabilidad',
      'Tintas DTF vibrantes con contraste verde ácido y púrpura',
      'Tallas Infantiles y Adultos S a XXXL',
      'Envíos a todo el país y atención por mayor'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H04.webp',
    techniques: ['DTF Textil Neón', 'Algodón Peinado'],
    featured: false
  },
  {
    id: 'halloween-modelo-h05',
    seasonId: 'halloween',
    name: 'Polera Freddy Krueger',
    badge: 'Clásico del Terror',
    tagline: 'Freddy con su sombrero clásico y guante de cuchillas afiladas',
    description: 'Arte hiperrealista del señor de las pesadillas con destellos verdes y rojos sobre tela negra premium de la colección Umbría.',
    includes: [
      'Polera negra 100% algodón peinado hipoalergénico',
      'Estampado DTF de gran formato en pecho',
      'Tallas S, M, L, XL, XXL y XXXL',
      'Precio promocional por campaña de Halloween'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H05.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h06',
    seasonId: 'halloween',
    name: 'Polera Gato Brujo',
    badge: 'Tendencia Halloween',
    tagline: 'Felino hechicero con sombrero violeta, aura eléctrica y dije de cráneo',
    description: 'Diseño místico y cautivador que combina la magia de Noche de Brujas con destellos neón púrpura y detalles en oro.',
    includes: [
      'Prenda suave de algodón peinado negro azabache',
      'Colores intensos resistentes a múltiples lavados',
      'Tallas disponibles desde infantil hasta XXXL',
      'Favorito para fiestas temáticas y regalo de temporada'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H06.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h07',
    seasonId: 'halloween',
    name: 'Polera Ghostface Scream',
    badge: 'Más Cotizado',
    tagline: 'El ícono del slasher con luna roja, relámpagos violetas y puñal carmesí',
    description: 'Composición atmosférica de Ghostface emergiendo entre la tormenta y la luna roja. Uno de los modelos más solicitados de la temporada.',
    includes: [
      'Algodón peinado premium con costuras reforzadas',
      'Estampado DTF de alto contraste y profundidad cromática',
      'Tallas juveniles y adultos S a XXXL',
      'Descuentos por volumen desde 12 unidades'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H07.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h08',
    seasonId: 'halloween',
    name: 'Polera Pennywise IT',
    badge: 'Catálogo H08',
    tagline: 'Mirada siniestra y sonrisa macabra sobre aura de fuego rojo',
    description: 'Retrato frontal impactante de Pennywise con maquillaje agrietado, ojos amarillos brillantes y cuello victoriano desgastado.',
    includes: [
      'Confección en algodón peinado 20/1 de primera calidad',
      'Estampado DTF de máxima definición y durabilidad',
      'Tallas S a XXXL y tallas infantiles a pedido',
      'Precios de fábrica al por mayor y menor'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H08.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h09',
    seasonId: 'halloween',
    name: 'Polera Jason Voorhees',
    badge: 'Catálogo H09',
    tagline: 'La legendaria máscara de hockey con mirada roja e iluminación neón',
    description: 'Diseño imponente de Jason Voorhees con textura desgastada de batalla y contra-luz fucsia y azul eléctrico.',
    includes: [
      'Polera negra de algodón reactivo de alto gramaje',
      'Impresión DTF full color sin límite de detalles',
      'Tallas completas para hombre y mujer',
      'Atención de pedidos individuales y corporativos'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H09.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h10',
    seasonId: 'halloween',
    name: 'Polera Tiffany Neón',
    badge: 'Especial Parejas',
    tagline: 'Estética glam rock con letras de neón fucsia/azul y ojos verdes',
    description: 'El complemento ideal del modelo Chucky (H03) para parejas en Halloween o para lucir un estilo dark pop inconfundible.',
    includes: [
      'Algodón peinado suave con caída impecable',
      'Efecto visual de luces neón rosadas y celestes en DTF',
      'Ideal para combinar en pareja con el Modelo H03 de Chucky',
      'Disponible en todas las tallas'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H10.webp',
    techniques: ['DTF Textil Neón', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h11',
    seasonId: 'halloween',
    name: 'Polera Art Terrifier',
    badge: 'Tendencia 2026',
    tagline: 'El nuevo ícono del cine de terror moderno en máxima crudeza visual',
    description: 'Estampado frontal de Art the Clown con tipografía roja sangrienta "TERRIFIER" y fondo de brasas ardientes.',
    includes: [
      'Polera negra línea Umbría en algodón 100% peinado',
      'Estampado DTF de gran formato y negros profundos',
      'Tallas S, M, L, XL, XXL y XXXL',
      'Precios especiales por docena'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H11.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h12',
    seasonId: 'halloween',
    name: 'Polera Blanka Dark',
    badge: 'Edición Gamer Dark',
    tagline: 'Versión monstruosa hiperrealista rodeada de relámpagos y fuego',
    description: 'Fusión perfecta entre cultura gamer y terror: Blanka desatando su descarga eléctrica en una ilustración llena de energía.',
    includes: [
      'Algodón peinado premium resistente al uso intensivo',
      'Gama cromática explosiva en verde, naranja y azul eléctrico',
      'Tallas infantiles, juveniles y adultos hasta XXXL',
      'Entrega inmediata y envíos a toda Bolivia'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H12.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: false
  },
  {
    id: 'halloween-modelo-h13',
    seasonId: 'halloween',
    name: 'Polera Catrina Floral',
    badge: 'Arte & Tradición',
    tagline: 'Cráneo bordado en flores multicolores con relieve visual',
    description: 'Homenaje al Día de los Muertos con una calavera artística repleta de pétalos vibrantes, pedrería simulada y contraste espectacular sobre negro.',
    includes: [
      'Polera negra de algodón peinado que realza cada color floral',
      'Estampado DTF de altísima riqueza cromática',
      'Corte unisex cómodo en tallas infantil a XXXL',
      'Descuento por cantidad para eventos culturales y comparsas'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H13.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: true
  },
  {
    id: 'halloween-modelo-h14',
    seasonId: 'halloween',
    name: 'Polera Freezer Dark',
    badge: 'Edición Anime Dark',
    tagline: 'El emperador del mal envuelto en llamas de ki púrpura y lettering',
    description: 'Para los fanáticos del anime en versión oscura: Freezer en pose desafiante con aura violeta incandescente y tipografía urbana.',
    includes: [
      'Prenda 100% algodón peinado de tacto fresco y suave',
      'Impresión DTF de alta definición con tonos violetas intensos',
      'Tallas para niños, jóvenes y adultos (S a XXXL)',
      'Precio mayorista disponible por docena'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H14.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: false
  },
  {
    id: 'halloween-modelo-h15',
    seasonId: 'halloween',
    name: 'Polera Vikingo Ragnar',
    badge: 'Catálogo H15',
    tagline: 'Mirada azul penetrante tras la batalla en estética brutal dark',
    description: 'Retrato fotorrealista de guerrero nórdico cubierto de sangre de combate con ojos azules hipnóticos sobre fondo negro.',
    includes: [
      'Algodón peinado negro profundo de 180 gramos',
      'Estampado DTF con nivel de detalle fotográfico',
      'Tallas S a XXXL con cuello reforzado',
      'Precios de campaña por unidad y al por mayor'
    ],
    originalPrice: 85,
    promoPrice: 65,
    image: '/images/seasonal/halloween/modelo_H15.webp',
    techniques: ['DTF Textil Full Color', 'Algodón Peinado'],
    featured: false
  },

  ];

// Helper to convert a seasonal item to a Product-like structure for the cart & modal
export const seasonalItemToProduct = (item: SeasonalItem, isDiscountActive: boolean = true): Product => {
  const activePrice = isDiscountActive ? item.promoPrice : item.originalPrice;
  const isCanguro = item.name.toLowerCase().includes('canguro') || item.name.toLowerCase().includes('sudadera');
  const isPoleraOnly =
    !isCanguro &&
    (item.seasonId === 'navidad' ||
      item.seasonId === 'halloween' ||
      item.name.toLowerCase().includes('polera') ||
      item.name.toLowerCase().includes('camisa') ||
      item.name.toLowerCase().includes('musculosa') ||
      item.name.toLowerCase().includes('modelo'));
  const isShirt = isPoleraOnly || isCanguro;
  const isHalloween = item.seasonId === 'halloween';
  const seasonMeta = SEASONS.find((s) => s.id === item.seasonId);

  const techniques = isPoleraOnly && !item.techniques.some((t) => t.toLowerCase().includes('38'))
    ? [...item.techniques, 'Logo Mediano (38 Bs.)']
    : item.techniques;
  
  return {
    id: item.id,
    name: item.name,
    category: 'regalos',
    categoryName: seasonMeta ? seasonMeta.name : `Colección ${item.seasonId.replace(/-/g, ' ').toUpperCase()}`,
    shortDescription: item.tagline || item.description,
    fullDescription: `${item.description}\n\nDetalles y lo que incluye:\n${item.includes.map(inc => `• ${inc}`).join('\n')}${isPoleraOnly ? '\n• Precios estándar en poleras: 65 Bs. unidad | 120 Bs. el par | Logos medianos a 38 Bs.\n• Tallas disponibles: S, M, L (Tallas superiores consultar para cotizar).' : isCanguro ? '\n• Tallas disponibles: S, M, L (Tallas superiores consultar para cotizar).' : ''}`,
    price: activePrice,
    unit: isShirt ? 'unidad' : 'pack / unidad',
    rating: 5.0,
    reviewsCount: 38,
    inStock: true,
    featured: item.featured,
    badge: item.badge,
    colors: isHalloween ? [
      { name: 'Negro Umbría', hex: '#0E0E10' },
      { name: 'Gris Carbón', hex: '#222428' }
    ] : isShirt ? [
      { name: 'Blanco Nieve', hex: '#F1F1F1' },
      { name: 'Rojo Carmesí', hex: '#B3121F' },
      { name: 'Verde Bosque', hex: '#0F6B3A' },
      { name: 'Negro Grafito', hex: '#141517' }
    ] : [{ name: 'Edición Especial', hex: '#D32F2F' }],
    sizes: isShirt ? ['S', 'M', 'L'] : ['Estándar'],
    techniques,
    minQuantity: 1,
    image: item.image,
    gallery: item.backImage ? [item.image, item.backImage] : [item.image],
    specs: [
      { label: 'Colección', value: item.badge || 'Catálogo ARTTMANIA' },
      ...(isPoleraOnly ? [
        { label: 'Estándar de Precios', value: '65 Bs. uno | 120 Bs. el par | Logos medianos a 38 Bs.' },
        { label: 'Tallas', value: 'S, M, L (Arriba de L se debe consultar para cotizar)' }
      ] : isCanguro ? [
        { label: 'Tallas', value: 'S, M, L (Arriba de L se debe consultar para cotizar)' }
      ] : []),
      ...item.includes.map((inc, i) => ({ label: `Detalle ${i + 1}`, value: inc }))
    ]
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
