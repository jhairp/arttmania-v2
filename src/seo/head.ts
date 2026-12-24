/** Genera las etiquetas <head> por ruta (pre-render) y el sitemap/robots. */
import { PageMeta, getPrerenderRoutes } from './meta';
import { OG_IMAGE, OG_LOCALE, SITE_NAME, SITE_URL, absoluteUrl } from './site';
import { BUILD_DATE } from '../data/seasonal';

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const esc = escapeHtml;

/** JSON seguro dentro de <script>: evita cerrar la etiqueta con "</script>". */
export const jsonForScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export function canonicalFor(meta: PageMeta): string {
  return meta.path === '/' ? `${SITE_URL}/` : absoluteUrl(meta.path);
}

/** Lista de etiquetas gestionadas (mismo formato para pre-render y cliente). */
export function headTags(meta: PageMeta): { tag: 'meta' | 'link'; attrs: Record<string, string> }[] {
  const url = canonicalFor(meta);
  const og = meta.image ?? OG_IMAGE;
  const image = absoluteUrl(og.path);
  const tags: { tag: 'meta' | 'link'; attrs: Record<string, string> }[] = [
    { tag: 'meta', attrs: { name: 'description', content: meta.description } },
    { tag: 'meta', attrs: { name: 'robots', content: meta.robots } },
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: SITE_NAME } },
    { tag: 'meta', attrs: { property: 'og:locale', content: OG_LOCALE } },
    { tag: 'meta', attrs: { property: 'og:title', content: meta.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: meta.description } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: String(og.width) } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: String(og.height) } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: og.alt ?? `${SITE_NAME}: impresión y personalización en La Paz, Bolivia` } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: meta.title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: meta.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: image } }
  ];
  if (meta.indexable) {
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url } });
    tags.push({ tag: 'meta', attrs: { property: 'og:url', content: url } });
  }
  return tags;
}

export function renderHead(route: { meta: PageMeta }): string {
  const { meta } = route;
  const lines = [`<title>${esc(meta.title)}</title>`];
  for (const t of headTags(meta)) {
    const attrs = Object.entries(t.attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ');
    lines.push(`<${t.tag} ${attrs} data-seo />`);
  }
  for (const data of meta.jsonLd) {
    lines.push(`<script type="application/ld+json" data-seo>${jsonForScript(data)}</script>`);
  }
  return lines.join('\n    ');
}

export function renderSitemap(): string {
  const lastmod = BUILD_DATE.toISOString().slice(0, 10);
  const urls = getPrerenderRoutes()
    .filter((r) => r.meta.indexable)
    .map((r) => `  <url>\n    <loc>${esc(canonicalFor(r.meta))}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export function renderRobots(): string {
  return `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}
