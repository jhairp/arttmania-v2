import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
// @ts-ignore - plain JS serverless helper shared with Vite dev server
import { checkTikTokLiveStatus } from './api/tiktok-live.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HERO_CAROUSEL_DIR = path.resolve(__dirname, 'public/images/hero-carousel');
const VIRTUAL_HERO_ID = 'virtual:hero-carousel';
const RESOLVED_VIRTUAL_HERO_ID = '\0' + VIRTUAL_HERO_ID;
const IMAGE_EXT_RE = /\.(webp|png|jpe?g|avif|gif)$/i;

const KNOWN_HERO_SLIDES: Record<string, { name: string; order: number }> = {
  'santa-cool': { name: 'Santa Cool', order: 0 },
  grinch: { name: 'Modo Grinch Navideño', order: 1 },
  'reno-gafas': { name: 'Reno con Gafas', order: 2 },
  'muneco-negra': { name: 'Muñeco de Nieve', order: 3 },
  'santa-rockero': { name: 'Santa Rockero', order: 4 },
  'reno-elegante': { name: 'Reno Elegante', order: 5 },
  'grinch-verde': { name: 'Grinch Verde', order: 6 },
  'muneco-roja': { name: 'Muñeco de Nieve Festivo', order: 7 },
  'reno-verde': { name: 'Reno Navideño', order: 8 }
};

function formatHeroSlideName(baseName: string): string {
  const known = KNOWN_HERO_SLIDES[baseName];
  if (known) return known.name;
  const cleaned = baseName.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return 'Diseño Personalizado';
  if (cleaned === cleaned.toLowerCase()) {
    return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function getHeroCarouselSlides() {
  if (!fs.existsSync(HERO_CAROUSEL_DIR)) return [];
  const files = fs.readdirSync(HERO_CAROUSEL_DIR).filter((file) => IMAGE_EXT_RE.test(file));

  const entries = files.map((file) => {
    const base = file.replace(IMAGE_EXT_RE, '');
    const fullPath = path.join(HERO_CAROUSEL_DIR, file);
    const stat = fs.statSync(fullPath);
    const known = KNOWN_HERO_SLIDES[base];
    return {
      img: base,
      src: `/images/hero-carousel/${encodeURIComponent(file)}`,
      name: formatHeroSlideName(base),
      isKnown: Boolean(known),
      knownOrder: known ? known.order : -1,
      mtimeMs: stat.mtimeMs
    };
  });

  // Nuevas imágenes agregadas a la carpeta aparecen primero (ordenadas por más reciente),
  // seguidas por los diseños base en su orden curado.
  entries.sort((a, b) => {
    if (!a.isKnown && b.isKnown) return -1;
    if (a.isKnown && !b.isKnown) return 1;
    if (!a.isKnown && !b.isKnown) return b.mtimeMs - a.mtimeMs;
    return a.knownOrder - b.knownOrder;
  });

  return entries.map(({ img, src, name }) => ({ img, src, name }));
}

function heroCarouselPlugin(): Plugin {
  return {
    name: 'hero-carousel-auto-loader',
    resolveId(id) {
      if (id === VIRTUAL_HERO_ID) return RESOLVED_VIRTUAL_HERO_ID;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_HERO_ID) {
        return `export default ${JSON.stringify(getHeroCarouselSlides())};`;
      }
    },
    configureServer(server) {
      server.watcher.add(HERO_CAROUSEL_DIR);
      let debounceTimer: ReturnType<typeof setTimeout> | null = null;

      const notifyIfCarouselFile = (filePath: string) => {
        const normalized = path.resolve(filePath);
        if (!normalized.startsWith(HERO_CAROUSEL_DIR) || !IMAGE_EXT_RE.test(normalized)) return;

        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_HERO_ID);
          if (mod) server.moduleGraph.invalidateModule(mod);
          server.ws.send({
            type: 'custom',
            event: 'hero-carousel:update',
            data: getHeroCarouselSlides()
          });
        }, 80);
      };

      server.watcher.on('add', notifyIfCarouselFile);
      server.watcher.on('unlink', notifyIfCarouselFile);
      server.watcher.on('change', notifyIfCarouselFile);
    }
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    heroCarouselPlugin(),
    {
      name: 'tiktok-live-status-middleware',
      configureServer(server) {
        server.middlewares.use('/api/tiktok-live', async (req, res) => {
          try {
            const url = new URL(req.url || '/', 'http://localhost');
            const user = url.searchParams.get('user') || 'artt.mania';
            const data = await checkTikTokLiveStatus(user);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify(data));
          } catch {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                username: 'artt.mania',
                isLive: false,
                roomId: null,
                checkedAt: Date.now()
              })
            );
          }
        });
      }
    }
  ],
  server: {
    port: 3000,
    open: false,
    host: true
  }
});
