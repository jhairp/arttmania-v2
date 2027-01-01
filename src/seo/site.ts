import { COMPANY_INFO } from '../data/company';

/** Dominio público, sin barra final (fuente: company.ts). */
export const SITE_URL = COMPANY_INFO.siteUrl.replace(/\/+$/, '');
export const SITE_NAME = COMPANY_INFO.name;
export const SITE_LOCALE = 'es-BO';
export const OG_LOCALE = 'es_BO';

/**
 * Imagen para compartir (Open Graph / Twitter), 1200x630: public/og/og-arttmania.jpg.
 * Imagen de marca definitiva (logo ARTTMANIA + productos). La usan todas las rutas,
 * incluido /catalogo, salvo las que definan su propia `image` en meta.ts.
 */
export interface OgImage { path: string; width: number; height: number; alt?: string }

/** Imagen por defecto al compartir (la usan todas las rutas que no tengan una propia). */
export const OG_IMAGE: OgImage = {
  path: '/og/og-arttmania.jpg',
  width: 1200,
  height: 630,
  alt: 'ARTTMANIA: poleras, tazas, gorras y regalos personalizados en La Paz, Bolivia'
};

/** Imágenes propias por colección (id de temporada → imagen). Las demás usan OG_IMAGE. */
export const SEASON_OG_IMAGES: Record<string, OgImage> = {
  navidad: {
    path: '/og/og-navidad.jpg',
    width: 1200,
    height: 630,
    alt: 'ARTTMANIA Navidad: poleras y hoodies navideños personalizados y regalos en La Paz, Bolivia'
  },
  'ano-nuevo': {
    path: '/og/og-ano-nuevo.jpg',
    width: 1200,
    height: 630,
    alt: 'ARTTMANIA Año Nuevo 2027: poleras de fiesta personalizadas en La Paz, Bolivia'
  },
  alasitas: {
    path: '/og/og-alasitas.jpg',
    width: 1200,
    height: 630,
    alt: 'ARTTMANIA Alasitas: poleras de La Paz, Ekeko y alpacas personalizadas en La Paz, Bolivia'
  }
};

/** Imagen propia del personalizador (/personalizador). */
export const CUSTOMIZER_OG_IMAGE: OgImage = {
  path: '/og/og-personalizador.jpg',
  width: 1200,
  height: 630,
  alt: 'Personalizador de ARTTMANIA: crea tu propio diseño en poleras, canguros, tazas, gorras, termos y bolsas'
};

export const absoluteUrl = (pathOrUrl: string): string =>
  /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${encodeURI(decodeURI(pathOrUrl))}`;
