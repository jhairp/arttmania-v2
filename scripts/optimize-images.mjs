/**
 * Optimiza las imágenes de public/ (ejecútalo a mano cuando agregues fotos nuevas):
 *   npm run images
 *
 * - PNG/JPG de public/images -> WebP (y actualiza las rutas en src/).
 * - WebP pesados (> 250 KB) -> se re-comprimen y se limitan a 1200 px (productos/temporadas)
 *   o 1600 px (resto). Solo se reemplazan si el resultado pesa menos. Conserva la fecha del
 *   archivo (el carrusel del hero ordena por fecha).
 * - Genera public/og/og-arttmania.jpg (1200x630) si no existe.
 * - Escribe src/data/imageSizes.json (ancho/alto de cada imagen, para width/height en <img>).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const DRY = process.argv.includes('--dry');
const MIN_BYTES = 250 * 1024;
const QUALITY = 80;

const walk = (d) =>
  fs.existsSync(d)
    ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
    : [];
const toUrl = (abs) => '/' + path.relative(pub, abs).split(path.sep).join('/');
const maxSideFor = (url) => (/^\/images\/(products|seasonal)\//.test(url) ? 1200 : 1600);
const kb = (n) => `${Math.round(n / 1024)} KB`;

async function encodeWebp(file, url) {
  const max = maxSideFor(url);
  return sharp(file)
    .rotate()
    .resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toBuffer();
}

let before = 0;
let after = 0;
const renamed = {};

for (const file of walk(path.join(pub, 'images'))) {
  const ext = path.extname(file).toLowerCase();
  if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) continue;
  const url = toUrl(file);
  const size = fs.statSync(file).size;
  const stat = fs.statSync(file);

  if (ext !== '.webp') {
    const out = file.slice(0, -ext.length) + '.webp';
    if (fs.existsSync(out)) { console.warn(`  ! ya existe ${toUrl(out)}, se omite ${url}`); continue; }
    const buf = await encodeWebp(file, url);
    before += size; after += buf.length;
    console.log(`  png->webp ${url}: ${kb(size)} -> ${kb(buf.length)}`);
    if (!DRY) {
      fs.writeFileSync(out, buf);
      fs.utimesSync(out, stat.atime, stat.mtime);
      fs.rmSync(file);
    }
    renamed[url] = toUrl(out);
    continue;
  }

  if (size < MIN_BYTES) continue;
  const buf = await encodeWebp(file, url);
  if (buf.length >= size * 0.9) continue;
  before += size; after += buf.length;
  console.log(`  webp ${url}: ${kb(size)} -> ${kb(buf.length)}`);
  if (!DRY) {
    fs.writeFileSync(file, buf);
    fs.utimesSync(file, stat.atime, stat.mtime);
  }
}

// Actualiza referencias a los archivos renombrados (.png/.jpg -> .webp)
if (Object.keys(renamed).length && !DRY) {
  for (const file of walk(path.join(root, 'src'))) {
    if (!/\.(ts|tsx|json|css)$/.test(file)) continue;
    let s = fs.readFileSync(file, 'utf8');
    let changed = false;
    for (const [from, to] of Object.entries(renamed)) {
      if (s.includes(from)) { s = s.split(from).join(to); changed = true; }
    }
    if (changed) { fs.writeFileSync(file, s); console.log(`  rutas actualizadas en ${path.relative(root, file)}`); }
  }
}

// Imagen para compartir en redes (Open Graph / Twitter), 1200x630. TEMPORAL hasta tener una de marca.
const ogFile = path.join(pub, 'og', 'og-arttmania.jpg');
if (!fs.existsSync(ogFile) && !DRY) {
  fs.mkdirSync(path.dirname(ogFile), { recursive: true });
  const logo = await sharp(path.join(pub, 'logo', 'art_mania.webp')).resize({ width: 520, height: 420, fit: 'inside' }).png().toBuffer();
  const heroDir = path.join(pub, 'images', 'hero-carousel');
  const shirtFile = ['santa-cool.webp', 'reno-gafas.webp'].map((f) => path.join(heroDir, f)).find((f) => fs.existsSync(f));
  const layers = [{ input: logo, left: 70, top: Math.round((630 - (await sharp(logo).metadata()).height) / 2) }];
  if (shirtFile) {
    const shirt = await sharp(shirtFile).resize({ width: 520, height: 560, fit: 'inside' }).png().toBuffer();
    const meta = await sharp(shirt).metadata();
    layers.push({ input: shirt, left: 1200 - meta.width - 60, top: Math.round((630 - meta.height) / 2) });
  }
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#080909' } })
    .composite(layers)
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(ogFile);
  console.log('  og/og-arttmania.jpg generado (1200x630, temporal)');
}

// Imagen para compartir el catálogo general (/catalogo), 1200x630. PROVISIONAL: logo + 4 productos.
const ogCatalogFile = path.join(pub, 'og', 'og-catalogo.jpg');
if (!fs.existsSync(ogCatalogFile) && !DRY) {
  fs.mkdirSync(path.dirname(ogCatalogFile), { recursive: true });
  const logo = await sharp(path.join(pub, 'logo', 'art_mania.webp')).resize({ width: 520, height: 420, fit: 'inside' }).png().toBuffer();
  const layers = [{ input: logo, left: 60, top: Math.round((630 - (await sharp(logo).metadata()).height) / 2) }];
  const picks = ['polera-oversize.webp', 'taza-colores.webp', 'gorra-trucker-argentina-10.webp', 'termos.webp']
    .map((f) => path.join(pub, 'images', 'products', f)).filter((f) => fs.existsSync(f));
  const T = 265, G = 10, x0 = 1200 - 2 * T - G - 50, y0 = Math.round((630 - 2 * T - G) / 2);
  const mask = Buffer.from(`<svg width="${T}" height="${T}"><rect width="${T}" height="${T}" rx="18" fill="#fff"/></svg>`);
  for (const [i, f] of picks.entries()) {
    const tile = await sharp(f).resize(T, T, { fit: 'cover' }).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    layers.push({ input: tile, left: x0 + (i % 2) * (T + G), top: y0 + Math.floor(i / 2) * (T + G) });
  }
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#080909' } })
    .composite(layers)
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(ogCatalogFile);
  console.log('  og/og-catalogo.jpg generado (1200x630, provisional)');
}

// Tamaños intrínsecos para width/height en <img> (evita saltos de diseño / CLS)
const sizes = {};
for (const file of [...walk(path.join(pub, 'images')), ...walk(path.join(pub, 'logo'))]) {
  if (!/\.(webp|png|jpe?g|avif)$/i.test(file)) continue;
  try {
    const m = await sharp(file).metadata();
    const url = toUrl(file);
    sizes[url] = [m.width, m.height];
    // también por la ruta codificada (el carrusel del hero usa encodeURIComponent)
    const encoded = url.split('/').map(encodeURIComponent).join('/');
    if (encoded !== url) sizes[encoded] = [m.width, m.height];
  } catch { /* archivo no legible: se omite */ }
}
if (!DRY) fs.writeFileSync(path.join(root, 'src', 'data', 'imageSizes.json'), JSON.stringify(sizes, null, 0) + '\n');

console.log(`\nTotal optimizado: ${kb(before)} -> ${kb(after)} (${Object.keys(sizes).length} tamaños registrados)`);
