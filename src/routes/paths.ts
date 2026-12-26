/**
 * Rutas públicas del sitio (History API, sin #).
 * Fuente única para enlaces, prerender, sitemap y redirecciones de hashes antiguos.
 */
export const PATHS = {
  home: '/',
  catalog: '/catalogo',
  customizer: '/personalizador',
  services: '/servicios',
  about: '/nosotros'
} as const;

/** Colecciones cuya URL pública difiere de su id interno (la URL antigua redirige en vercel.json). */
const COLLECTION_SLUGS: Record<string, string> = { 'ano-nuevo': 'new-year' };

/** Colección 'normal' = catálogo oficial (/catalogo). Cualquier otra = /catalogo/:coleccion */
export const collectionPath = (id?: string | null): string =>
  id && id !== 'normal' ? `${PATHS.catalog}/${COLLECTION_SLUGS[id] ?? id}` : PATHS.catalog;

/** Página para compartir un producto: muestra su foto en la vista previa de WhatsApp. */
export const productSharePath = (id: string): string => `/p/${encodeURIComponent(id)}`;

/**
 * Ids de sección/vista usados por la versión anterior (#/vista o #seccion)
 * traducidos a la URL nueva (ruta + ancla opcional).
 */
export const SECTION_TARGETS: Record<string, string> = {
  inicio: PATHS.home,
  hero: PATHS.home,
  catalogo: PATHS.catalog,
  productos: PATHS.catalog,
  temporadas: collectionPath('navidad'),
  personalizar: PATHS.customizer,
  personalizador: PATHS.customizer,
  servicios: PATHS.services,
  empresas: `${PATHS.services}#empresas`,
  portafolio: `${PATHS.services}#portafolio`,
  nosotros: PATHS.about,
  contacto: `${PATHS.about}#contacto`
};

/**
 * Convierte un hash antiguo en la ruta nueva.
 *  #/catalogo?col=navidad -> /catalogo/navidad
 *  #/personalizar         -> /personalizador
 *  #contacto (en /)       -> /nosotros#contacto
 * Devuelve null si el hash no es una ruta antigua (p. ej. un ancla normal).
 */
export function legacyHashToPath(hash: string, pathname: string): string | null {
  if (!hash || hash === '#') return null;

  if (hash.startsWith('#/')) {
    const [view, query] = hash.slice(2).split('?');
    const col = new URLSearchParams(query || '').get('col');
    if (view === 'catalogo') return collectionPath(col);
    return SECTION_TARGETS[view] ?? PATHS.home;
  }

  // Anclas sueltas de la versión de una sola página (solo desde la portada)
  if (pathname === PATHS.home) {
    const id = hash.slice(1);
    const target = SECTION_TARGETS[id];
    if (target && target !== PATHS.home) return target;
  }
  return null;
}
