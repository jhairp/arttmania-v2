/**
 * Datos estructurados (JSON-LD, schema.org). Solo usa datos que existen en el código
 * (company.ts, catálogo). No incluye valoraciones/reseñas: los campos rating/reviewsCount
 * del catálogo no provienen de reseñas verificables y Google los penaliza.
 */
import { COMPANY_INFO } from '../data/company';
import { SITE_LOCALE, SITE_NAME, SITE_URL, OG_IMAGE, absoluteUrl } from './site';

export type JsonLd = Record<string, unknown>;

const BUSINESS_ID = `${SITE_URL}/#negocio`;
const WEBSITE_ID = `${SITE_URL}/#sitio`;

const DAY_CODES: Record<string, number> = { lunes: 0, martes: 1, miercoles: 2, jueves: 3, viernes: 4, sabado: 5, domingo: 6 };
const SCHEMA_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/**
 * Interpreta company.schedule ("Lunes a Sabado: 09:00 - 20:00").
 * Si el formato cambia y no se puede leer, se omite (no se inventan horarios).
 */
export function parseOpeningHours(schedule: string): JsonLd | null {
  const plain = schedule.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const m = plain.match(/([a-z]+)\s+a\s+([a-z]+)\s*:?\s*(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})/);
  if (!m || !(m[1] in DAY_CODES) || !(m[2] in DAY_CODES)) return null;
  const from = DAY_CODES[m[1]];
  const to = DAY_CODES[m[2]];
  if (to < from) return null;
  const pad = (t: string) => t.padStart(5, '0');
  return {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: SCHEMA_DAYS.slice(from, to + 1),
    opens: pad(m[3]),
    closes: pad(m[4])
  };
}

/** "La Paz - Bolivia" -> { locality: 'La Paz', country: 'BO' } */
const parseCity = (city: string) => {
  const [locality] = city.split(/\s*[-,]\s*/);
  return { locality: locality.trim(), country: /bolivia/i.test(city) ? 'BO' : undefined };
};

export function localBusinessJsonLd(): JsonLd {
  const { locality, country } = parseCity(COMPANY_INFO.city);
  const hours = parseOpeningHours(COMPANY_INFO.schedule);
  const sameAs = Object.values(COMPANY_INFO.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: SITE_NAME,
    description: COMPANY_INFO.description,
    url: `${SITE_URL}/`,
    logo: absoluteUrl(COMPANY_INFO.logo),
    image: [absoluteUrl(OG_IMAGE.path), absoluteUrl(COMPANY_INFO.logo)],
    telephone: COMPANY_INFO.phone.replace(/\s+/g, ''),
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY_INFO.address,
      addressLocality: locality,
      ...(country ? { addressCountry: country } : {})
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY_INFO.coords.lat,
      longitude: COMPANY_INFO.coords.lng
    },
    hasMap: COMPANY_INFO.mapUrl,
    ...(hours ? { openingHoursSpecification: [hours] } : {}),
    currenciesAccepted: 'BOB',
    areaServed: { '@type': 'City', name: locality },
    sameAs
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: SITE_LOCALE,
    publisher: { '@id': BUSINESS_ID }
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path)
    }))
  };
}

export interface CatalogEntry {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  category?: string;
}

/**
 * Productos con personajes o marcas de terceros (licencias). No se marcan como Product
 * en datos estructurados para no promocionarlos en resultados enriquecidos.
 */
export const LICENSED_RE = /mickey|minnie|disney|snoopy|grinch|bob esponja|spongebob|avengers|marvel|doomsday|anime|fifa|pok[eé]mon|stitch|hello kitty|cars |paw patrol|winnie|dragon ball|garfield|chavo|mazinger|stranger things|ugly sweater|thug life|huntrix|lado oscuro|estrella grande|bien estrella|brainrot|cappuccin|tralalero|tung|tun tun|bombard|artistas|temerarios|chalino|elizalde|luis miguel|trakas|enemigos|sin ti|rebelde/i;

export function catalogItemListJsonLd(pagePath: string, entries: CatalogEntry[]): JsonLd {
  const pageUrl = absoluteUrl(pagePath);
  const items = entries.filter((e) => !LICENSED_RE.test(`${e.id} ${e.name} ${e.description}`) && e.price > 0);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    url: pageUrl,
    numberOfItems: items.length,
    itemListElement: items.map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        '@id': `${pageUrl}#${e.id}`,
        sku: e.id,
        name: e.name,
        description: e.description,
        image: absoluteUrl(e.image),
        ...(e.category ? { category: e.category } : {}),
        brand: { '@type': 'Brand', name: SITE_NAME },
        offers: {
          '@type': 'Offer',
          price: e.price.toFixed(2),
          priceCurrency: 'BOB',
          availability: 'https://schema.org/InStock',
          url: pageUrl,
          seller: { '@id': BUSINESS_ID }
        }
      }
    }))
  };
}
