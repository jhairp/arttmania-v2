/**
 * Título, descripción, robots, migas de pan y JSON-LD por ruta.
 * Lo usan el pre-render (HTML estático) y el componente <Seo> (navegación en el cliente).
 */
import { BASE_SEASONS, SEASONAL_ITEMS, SeasonCategory, isSeasonCountdownActive, seasonalItemToProduct } from '../data/seasonal';
import { PRODUCTS } from '../data/products';
import { PATHS, collectionPath } from '../routes/paths';
import { CUSTOMIZER_OG_IMAGE, OgImage, SEASON_OG_IMAGES, SITE_NAME } from './site';
import {
  JsonLd,
  breadcrumbJsonLd,
  catalogItemListJsonLd,
  localBusinessJsonLd,
  websiteJsonLd,
  CatalogEntry
} from './structuredData';

export interface Crumb { name: string; path: string }

export interface PageMeta {
  path: string;
  title: string;        // ≤ 60 caracteres
  description: string;  // ≤ 155 caracteres
  robots: string;
  /** false = no va al sitemap (404, colecciones sin productos) */
  indexable: boolean;
  breadcrumbs: Crumb[];
  jsonLd: JsonLd[];
  /** Imagen al compartir (Open Graph / Twitter). Si falta, se usa OG_IMAGE. */
  image?: OgImage;
}

const HOME_CRUMB: Crumb = { name: 'Inicio', path: PATHS.home };
const CATALOG_CRUMB: Crumb = { name: 'Catálogo', path: PATHS.catalog };

const INDEX = 'index, follow, max-image-preview:large';
const NOINDEX = 'noindex, follow';

/** Recorta en el último espacio para no pasar del límite. */
export const clamp = (text: string, max: number): string => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:·&-]+$/, '')}…`;
};

const withJsonLd = (meta: Omit<PageMeta, 'jsonLd'>, extra: JsonLd[] = []): PageMeta => ({
  ...meta,
  jsonLd: [
    localBusinessJsonLd(),
    websiteJsonLd(),
    ...(meta.breadcrumbs.length > 1 ? [breadcrumbJsonLd(meta.breadcrumbs)] : []),
    ...extra
  ]
});

const officialCatalogEntries = (): CatalogEntry[] =>
  PRODUCTS.map((p) => ({ id: p.id, name: p.name, description: p.shortDescription, image: p.image, price: p.price, category: p.categoryName }));

const seasonEntries = (seasonId: string): CatalogEntry[] =>
  SEASONAL_ITEMS.filter((i) => i.seasonId === seasonId).map((i) => {
    // mismo precio que se ve y se cobra en la página
    const p = seasonalItemToProduct(i, isSeasonCountdownActive(i.seasonId));
    return { id: i.id, name: i.name, description: p.shortDescription, image: i.image, price: p.price };
  });

const seasonTitle = (s: SeasonCategory): string => {
  const options = [
    `Catálogo ${s.shortName} personalizado en La Paz | ${SITE_NAME}`,
    `${s.shortName}: regalos personalizados | ${SITE_NAME}`,
    `${s.shortName} | ${SITE_NAME}`
  ];
  return options.find((t) => t.length <= 60) ?? clamp(options[2], 60);
};

const STATIC_PAGES: Record<string, Omit<PageMeta, 'jsonLd'>> = {
  [PATHS.home]: {
    path: PATHS.home,
    title: `Poleras personalizadas y sublimación en La Paz | ${SITE_NAME}`,
    description: 'Poleras personalizadas, sublimación, DTF, grabado láser y regalos corporativos en La Paz, Bolivia. Cotiza tu pedido por WhatsApp.',
    robots: INDEX,
    indexable: true,
    breadcrumbs: [HOME_CRUMB]
  },
  [PATHS.catalog]: {
    path: PATHS.catalog,
    title: `Catálogo de productos personalizados en La Paz | ${SITE_NAME}`,
    description: 'Poleras, tazas, gorras, termos y regalos corporativos personalizados con precios en Bs. Sublimación, DTF y grabado láser en La Paz, Bolivia.',
    robots: INDEX,
    indexable: true,
    breadcrumbs: [HOME_CRUMB, CATALOG_CRUMB]
  },
  [PATHS.customizer]: {
    path: PATHS.customizer,
    title: `Crea tu propio diseño en línea | ${SITE_NAME}`,
    description: 'Sube tu logo, foto o texto y míralo al instante en poleras, canguros, tazas, gorras y termos. Cotiza por WhatsApp. Hecho en La Paz, Bolivia.',
    image: CUSTOMIZER_OG_IMAGE,
    robots: INDEX,
    indexable: true,
    breadcrumbs: [HOME_CRUMB, { name: 'Personalizador', path: PATHS.customizer }]
  },
  [PATHS.services]: {
    path: PATHS.services,
    title: `DTF, sublimación y grabado láser en La Paz | ${SITE_NAME}`,
    description: 'DTF textil, sublimación, grabado láser, bordado y serigrafía, más regalos corporativos para empresas en La Paz, Bolivia.',
    robots: INDEX,
    indexable: true,
    breadcrumbs: [HOME_CRUMB, { name: 'Servicios', path: PATHS.services }]
  },
  [PATHS.about]: {
    path: PATHS.about,
    title: `Nosotros y contacto: taller en La Paz | ${SITE_NAME}`,
    description: 'Conoce el taller de impresión y personalización de ARTTMANIA en La Paz, Bolivia: dirección, horario de atención y contacto por WhatsApp.',
    robots: INDEX,
    indexable: true,
    breadcrumbs: [HOME_CRUMB, { name: 'Nosotros', path: PATHS.about }]
  }
};

export const NOT_FOUND_META: PageMeta = withJsonLd({
  path: '/404',
  title: `Página no encontrada | ${SITE_NAME}`,
  description: 'La página que buscas no existe. Revisa el catálogo de productos personalizados de ARTTMANIA en La Paz, Bolivia.',
  robots: 'noindex, follow',
  indexable: false,
  breadcrumbs: []
});

const normalize = (pathname: string): string => {
  const p = pathname.replace(/\/+$/, '');
  return p === '' ? '/' : p;
};

/** Metadatos de cualquier ruta (las desconocidas devuelven los del 404). */
export function getPageMeta(pathname: string): PageMeta {
  const path = normalize(pathname);

  if (path === PATHS.catalog) {
    return withJsonLd(STATIC_PAGES[path], [catalogItemListJsonLd(path, officialCatalogEntries())].filter((ld) => (ld.numberOfItems as number) > 0));
  }

  const staticMeta = STATIC_PAGES[path];
  if (staticMeta) return withJsonLd(staticMeta);

  const season = BASE_SEASONS.find((s) => collectionPath(s.id) === path);
  if (season) {
    const entries = seasonEntries(season.id);
    const hasProducts = entries.length > 0;
    return withJsonLd(
      {
        path: collectionPath(season.id),
        title: seasonTitle(season),
        description: clamp(
          season.description.length < 100
            ? `${season.description} Poleras, tazas y regalos personalizados en La Paz, Bolivia.`
            : `${season.description} La Paz, Bolivia.`,
          155
        ),
        // Una colección sin productos es contenido escaso: no se indexa hasta que tenga productos.
        robots: hasProducts ? INDEX : NOINDEX,
        indexable: hasProducts,
        breadcrumbs: [HOME_CRUMB, CATALOG_CRUMB, { name: season.shortName, path: collectionPath(season.id) }],
        image: SEASON_OG_IMAGES[season.id]
      },
      hasProducts ? [catalogItemListJsonLd(collectionPath(season.id), entries)].filter((ld) => (ld.numberOfItems as number) > 0) : []
    );
  }

  return NOT_FOUND_META;
}

/** Rutas a pre-renderizar: url, archivo de salida y metadatos. */
export function getPrerenderRoutes(): { url: string; file: string; meta: PageMeta }[] {
  const urls = [
    PATHS.home,
    PATHS.catalog,
    ...BASE_SEASONS.map((s) => collectionPath(s.id)),
    PATHS.customizer,
    PATHS.services,
    PATHS.about
  ];
  return [
    ...urls.map((url) => ({ url, file: url === '/' ? 'index.html' : `${url.slice(1)}/index.html`, meta: getPageMeta(url) })),
    { url: '/404', file: '404.html', meta: NOT_FOUND_META }
  ];
}
