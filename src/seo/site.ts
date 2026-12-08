import { COMPANY_INFO } from '../data/company';

/** Dominio público, sin barra final (fuente: company.ts). */
export const SITE_URL = COMPANY_INFO.siteUrl.replace(/\/+$/, '');
export const SITE_NAME = COMPANY_INFO.name;
export const SITE_LOCALE = 'es-BO';
export const OG_LOCALE = 'es_BO';

/**
 * Imagen para compartir (Open Graph / Twitter), 1200x630.
 * TEMPORAL: generada con el logo y una polera del hero (scripts/optimize-images.mjs).
 * Reemplázala por una imagen de marca definitiva con el mismo nombre y tamaño.
 */
export const OG_IMAGE = { path: '/og/og-arttmania.jpg', width: 1200, height: 630 };

export const absoluteUrl = (pathOrUrl: string): string =>
  /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${encodeURI(decodeURI(pathOrUrl))}`;
