/**
 * Páginas para compartir cada producto (/p/<id>).
 * El mensaje de WhatsApp lleva este enlace: WhatsApp lee sus etiquetas Open Graph y muestra
 * la foto del producto en el chat. Los enlaces wa.me no permiten adjuntar archivos.
 * scripts/prerender.mjs genera el HTML y la foto en JPG de cada producto en el build.
 */
import { CATALOG } from '../data/catalog';
import { SEASONAL_ITEMS } from '../data/seasonal';
import { collectionPath, productSharePath } from '../routes/paths';
import { escapeHtml as esc } from './head';
import { OG_LOCALE, SITE_NAME, absoluteUrl } from './site';

export interface ShareProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  catalogPath: string;
}

/** Quita las frases con precio: la vista previa queda guardada en el chat y el precio vigente ya va en el mensaje. */
const withoutPrice = (text: string): string =>
  text.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¡¿])/).filter((sentence) => !/\bBs\b|precio/i.test(sentence)).join(' ').trim();

/** Todos los productos que pueden estar en un pedido (incluye los no disponibles: pueden seguir en un carrito guardado). */
export function getShareProducts(): ShareProduct[] {
  const byId = new Map<string, ShareProduct>();
  for (const p of CATALOG.products) {
    byId.set(p.id, { id: p.id, name: p.name, description: p.shortDescription, image: p.image, catalogPath: collectionPath(p.collection) });
  }
  for (const item of SEASONAL_ITEMS) {
    if (byId.has(item.id)) continue;
    byId.set(item.id, { id: item.id, name: item.name, description: item.description, image: item.image, catalogPath: collectionPath(item.seasonId) });
  }
  return [...byId.values()];
}

export function renderSharePage(product: ShareProduct, photo: { path: string; width: number; height: number }): string {
  const url = absoluteUrl(productSharePath(product.id));
  const image = absoluteUrl(photo.path);
  const name = esc(product.name);
  const description = esc(withoutPrice(product.description) || `Producto del catálogo de ${SITE_NAME}`);
  return `<!DOCTYPE html>
<html lang="es-BO">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${name} | ${SITE_NAME}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="noindex, follow" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:locale" content="${OG_LOCALE}" />
    <meta property="og:title" content="${name}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="${photo.width}" />
    <meta property="og:image:height" content="${photo.height}" />
    <meta property="og:image:alt" content="${name}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="theme-color" content="#080909" />
    <link rel="icon" href="/favicon.png" />
    <style>
      body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #080909; color: #f4f4f4; font-family: system-ui, sans-serif; }
      main { width: min(100% - 32px, 480px); padding: 24px 0; text-align: center; }
      img { width: 100%; height: auto; border-radius: 12px; background: #fff; }
      h1 { font-size: 1.4rem; margin: 20px 0 8px; }
      p { margin: 0 0 24px; line-height: 1.5; color: #c4c7ca; }
      a { display: inline-block; padding: 12px 24px; border-radius: 8px; background: #00a878; color: #080909; font-weight: 700; text-decoration: none; }
    </style>
  </head>
  <body>
    <main>
      <img src="${esc(product.image)}" width="${photo.width}" height="${photo.height}" alt="${name}" />
      <h1>${name}</h1>
      <p>${description}</p>
      <a href="${product.catalogPath}">Ver catálogo</a>
    </main>
  </body>
</html>
`;
}
