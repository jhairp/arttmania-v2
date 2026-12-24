/**
 * Pre-renderizado estático: genera dist/<ruta>/index.html con el HTML ya renderizado
 * para cada ruta pública, más dist/404.html. Se ejecuta al final de `npm run build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const server = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);

const routes = server.getPrerenderRoutes();

// CSS y JS de la vista de cada ruta (code-splitting): se enlazan en el HTML para que la página
// pre-renderizada se vea bien antes de hidratar (sin parpadeo de estilos).
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite', 'manifest.json'), 'utf8'));
const pageModuleFor = (url) =>
  url === '/' ? 'src/pages/HomePage.tsx'
  : url.startsWith('/catalogo') ? 'src/pages/CatalogPage.tsx'
  : url === '/personalizador' ? 'src/pages/CustomizerPage.tsx'
  : url === '/servicios' ? 'src/pages/ServicesPage.tsx'
  : url === '/nosotros' ? 'src/pages/AboutPage.tsx'
  : null;
function assetsFor(key, seen = new Set()) {
  const out = { css: [], js: [] };
  const entry = manifest[key];
  if (!entry || seen.has(key)) return out;
  seen.add(key);
  out.js.push(entry.file);
  out.css.push(...(entry.css || []));
  for (const imp of entry.imports || []) {
    if (manifest[imp]?.isEntry) continue; // el bundle principal ya está en el HTML
    const sub = assetsFor(imp, seen);
    out.css.push(...sub.css);
    out.js.push(...sub.js);
  }
  return out;
}
function routeAssetTags(url) {
  const mod = pageModuleFor(url);
  if (!mod) return '';
  const { css, js } = assetsFor(mod);
  return [
    ...[...new Set(css)].map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
    ...[...new Set(js)].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`)
  ].join('\n    ');
}
let failures = 0;

for (const route of routes) {
  try {
    const appHtml = await server.render(route.url);
    let head = server.renderHead(route);
    if (route.url === '/' && server.heroLcpImage) {
      head += `\n    <link rel="preload" as="image" href="${server.heroLcpImage}" fetchpriority="high" />`;
    }
    const assetTags = routeAssetTags(route.url);
    const html = template
      .replace(/<!--head:start-->[\s\S]*?<!--head:end-->/, () => head)
      .replace('</head>', () => (assetTags ? `  ${assetTags}\n  </head>` : '</head>'))
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    if (!html.includes('<div id="root"><')) throw new Error('El HTML renderizado está vacío');
    fs.mkdirSync(path.dirname(path.join(dist, route.file)), { recursive: true });
    fs.writeFileSync(path.join(dist, route.file), html);
    console.log(`  ✓ ${route.url.padEnd(34)} -> dist/${route.file}`);
  } catch (err) {
    failures++;
    console.error(`  ✗ ${route.url}:`, err);
  }
}

// Páginas para compartir cada producto (/p/<id>): WhatsApp muestra su foto en el mensaje.
// La foto va en JPG de 600 px porque la vista previa exige menos de 600 KB.
const shareProducts = server.getShareProducts();
fs.mkdirSync(path.join(dist, 'p', 'img'), { recursive: true });
const shareResults = await Promise.allSettled(shareProducts.map(async (product) => {
  const photoPath = `/p/img/${product.id}.jpg`;
  const { width, height } = await sharp(path.join(dist, decodeURI(product.image)))
    .resize({ width: 600, height: 600, fit: 'inside' })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(dist, photoPath));
  fs.mkdirSync(path.join(dist, 'p', product.id), { recursive: true });
  fs.writeFileSync(path.join(dist, 'p', product.id, 'index.html'), server.renderSharePage(product, { path: photoPath, width, height }));
}));
shareResults.forEach((result, i) => {
  if (result.status === 'fulfilled') return;
  failures++;
  console.error(`  ✗ /p/${shareProducts[i].id}:`, result.reason);
});
console.log(`  ✓ ${shareProducts.length} páginas de producto para WhatsApp (/p/...)`);

// sitemap.xml y robots.txt
fs.writeFileSync(path.join(dist, 'sitemap.xml'), server.renderSitemap());
fs.writeFileSync(path.join(dist, 'robots.txt'), server.renderRobots());
console.log('  ✓ sitemap.xml y robots.txt');

fs.rmSync(serverDir, { recursive: true, force: true });
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true }); // el manifest no se publica
if (failures) {
  console.error(`Pre-render con ${failures} error(es).`);
  process.exit(1);
}
console.log(`Pre-render completo: ${routes.length} páginas.`);
