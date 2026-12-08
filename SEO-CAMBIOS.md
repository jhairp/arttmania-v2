# ART MANIA: SEO técnico, rutas reales y pre-render (fases 1 a 4)

Fecha: 8 de diciembre de 2026. `npm run build` termina sin errores de TypeScript y genera 16 páginas HTML.

## 1. Qué cambió, en resumen

| Antes | Ahora |
|---|---|
| Una sola URL con vistas por hash (`#/catalogo?col=navidad`) | URLs reales: `/`, `/catalogo`, `/catalogo/<coleccion>`, `/personalizador`, `/servicios`, `/nosotros` y 404 |
| `<div id="root">` vacío: Google veía solo el título genérico | Cada ruta tiene su `dist/<ruta>/index.html` con h1, textos, productos y enlaces ya renderizados |
| 93 botones y 17 enlaces | Header, menú móvil, footer, hero, chips de colección, "Ver catálogo" y poleras del hero son `<a href>` reales |
| Sin canonical, OG ni JSON-LD | Título y descripción únicos por ruta, canonical, Open Graph, Twitter Card, LocalBusiness, WebSite, BreadcrumbList, ItemList/Product en BOB |
| Sin sitemap ni robots | `sitemap.xml` y `robots.txt` generados en cada build |
| Imágenes: 97 MB las que se optimizaron (hasta 3 MB cada una) | 12,5 MB (unos 60 a 180 KB cada una), sin PNG en productos |
| LoadingScreen tapaba la página unos 2,3 s | Desactivado: el contenido se ve de inmediato |
| Un bundle JS de 551 KB | Bundle principal de 504 KB más un fragmento por vista (9 a 31 KB) |

El diseño, la paleta, el carrito, la cotización por WhatsApp, el personalizador, los carruseles y el tema navideño se mantienen. Lo comparé con capturas antes y después y lo probé en Chrome.

## 2. Archivos cambiados

**Nuevos**
- `vercel.json`: URLs limpias, sin barra final. Las rutas desconocidas reciben `404.html` con estado 404 real.
- `src/routes/paths.ts`: rutas, enlaces y traducción de los hashes antiguos.
- `src/pages/` (`HomePage`, `CatalogPage`, `CustomizerPage`, `ServicesPage`, `AboutPage`, `NotFoundPage`).
- `src/entry-server.tsx`: render en el build (no corre en producción).
- `scripts/prerender.mjs`: escribe el HTML por ruta, el sitemap y robots.
- `scripts/optimize-images.mjs` (`npm run images`): convierte y comprime imágenes y registra sus tamaños.
- `src/seo/` (`site.ts`, `meta.ts`, `structuredData.ts`, `head.ts`, `Seo.tsx`): metadatos y JSON-LD.
- `src/hooks/useClientNow.ts`, `useIsMobile.ts`, `useReducedMotion.ts`.
- `src/utils/imageSize.ts` y `src/data/imageSizes.json`: atributos width/height.
- `public/og/og-arttmania.jpg`: imagen para compartir de 1200x630. **Es temporal** (logo y polera del hero).
- `.gitignore`.

**Modificados**
- `index.html`: `lang="es-BO"`, marcadores de head y espacios comentados para Search Console y Analytics.
- `package.json` y `package-lock.json`: `react-router-dom` 7, `sharp` (solo desarrollo) y los scripts `build`, `build:spa` e `images`.
- `vite.config.ts`: fecha de build, manifest, y `npm run preview` que se comporta como Vercel (HTML por ruta y 404 real).
- `src/App.tsx` (router, scroll, redirección de hashes, Seo, code-splitting) y `src/main.tsx` (BrowserRouter e hidratación).
- Navegación: `Header.tsx`, `Footer.tsx`, `CatalogView.tsx`, `Hero.tsx`, `Showcase.tsx`, `Seasonal.tsx` y `ChristmasBanner.tsx`.
- h1 por página (prop `titleAs`): `Products.tsx`, `Seasonal.tsx`, `Customizer.tsx`, `Services.tsx` y `About.tsx`. Las filas del inicio y el footer pasan a h2 con el mismo estilo.
- Compatibilidad con el pre-render: `CartContext.tsx` (lee localStorage después de montar), `useSeasonalTheme.ts`, `config/seasonal.ts`, `data/seasonal.ts` y `Products.tsx`.
- Imágenes y movimiento: `ProductCard.tsx`, `ProductDetailModal.tsx`, `Portfolio.tsx`, `Services.tsx` y `About.tsx`.
- `src/styles/global.css`: foco visible, enlace "Saltar al contenido" y estilo de h1.
- `src/data/company.ts`: se agregó `siteUrl: 'https://arttmania.com'`.
- `src/data/catalog.json`: solo cambian las rutas de 7 imágenes de `.png` a `.webp`.
- `README.md`: nueva sección al final.

**Imágenes:** se re-comprimieron 87 archivos en `public/images` y 7 PNG de productos pasaron a WebP (se borraron los PNG). Los originales siguen en tu carpeta local.

`dist/` en la carpeta compartida corresponde al build nuevo.

## 3. Decisiones que tomé (avísame si quieres otra cosa)

1. **Colecciones:** usé los ids reales de `src/data/seasonal.ts` (`navidad`, `halloween`, `dia-del-amor`, `dia-del-padre`, `dia-de-la-madre`, `identidad-boliviana`, `doomsday`, `ano-nuevo`, `alasitas`, `carnavales`). No existen `san-valentin`, `dia-madre-padre` ni `fiestas-patrias`. Si prefieres esos nombres en la URL, se renombran en un solo lugar.
2. **Colecciones sin productos** (todas menos navidad, halloween y doomsday): se publican con `noindex, follow` y no van al sitemap, porque son páginas con poco contenido. Se indexan solas cuando tengan productos.
3. **No hay fallback global a index.html:** con todas las rutas pre-renderizadas, una URL inventada devuelve un 404 real en vez de un 200, lo que evita los soft 404 en Search Console.
4. **LoadingScreen desactivado:** retrasaba el LCP unos 2,3 s. El componente sigue en `src/components/ui/` y el comentario en `App.tsx` explica cómo reactivarlo. La nieve navideña arranca 1,2 s después de cargar.
5. **JSON-LD sin valoraciones:** `rating` y `reviewsCount` no se publican porque no vienen de reseñas verificables.
6. **Productos con personajes o marcas de terceros** (Mickey, Snoopy, Grinch, Bob Esponja, Avengers o Doomsday, anime, FIFA) no se marcan como Product en el JSON-LD. Siguen visibles en la web.
7. **Movimiento reducido:** con `prefers-reduced-motion`, el carrusel del hero, la fila del inicio y la rotación de fotos de los productos no se mueven solos.

## 4. Cómo verificar cada mejora

```bash
npm install
npm run build            # tsc + build + pre-render (debe terminar con "Pre-render completo: 16 páginas")
npm run preview          # http://localhost:4173
```

- **HTML pre-renderizado:** abre `dist/catalogo/navidad/index.html` en un editor. Ya contiene `<h1 class="section-title">Catálogo Navidad...`, las tarjetas y los `<a href="/catalogo/...">`. Desde la terminal: `curl -s https://arttmania.com/servicios | grep -o "<h1[^<]*"`.
- **Rutas y hashes antiguos:** visita `https://arttmania.com/#/catalogo?col=navidad`, que debe terminar en `/catalogo/navidad`, y `/#contacto`, que debe ir a `/nosotros#contacto`.
- **404:** `curl -I https://arttmania.com/no-existe` debe responder `404` y la página debe traer `noindex`.
- **Meta y JSON-LD:** prueba cada URL en https://search.google.com/test/rich-results y en https://validator.schema.org.
- **Open Graph:** pega la URL en https://developers.facebook.com/tools/debug/ o en un chat de WhatsApp.
- **Sitemap y robots:** abre `https://arttmania.com/sitemap.xml` y `/robots.txt`.
- **Lighthouse:** en Chrome, abre DevTools, pestaña Lighthouse, modo móvil, y marca Performance, Accessibility y SEO. Revisa en particular LCP, CLS y "Document has a meta description".
- **Search Console:** usa la inspección de URL con `/`, `/catalogo` y `/catalogo/navidad`, luego "Probar URL publicada" y "Ver página probada". El HTML debe mostrar el contenido y los enlaces.
- **Funcionalidad:** agrega un producto al carrito, recarga (debe conservarse) y envía la cotización a WhatsApp. Prueba el personalizador, los carruseles y el menú móvil con temporadas. Con `?theme=christmas` o `?theme=normal` puedes forzar el tema.

## 5. Datos con marcador o sin verificar

- **Imagen OG:** `public/og/og-arttmania.jpg` es temporal. Reemplázala por una de marca de 1200x630 con el mismo nombre.
- **Dirección:** "Calle Los Andes #931 Modulo 4", sin zona ni código. El JSON-LD la usa tal cual, con La Paz y BO.
- **Instagram** `arttmania.62838829_` y **Facebook** `Artemaniaserigrafic`: confirma que son las cuentas oficiales, porque van en `sameAs`.
- **Nombre:** el código usa "ARTTMANIA". Elige un solo nombre para la web, Google y las redes.
- **Correo** `arttmania1@gmail.com`: confirma que está vigente.
- **Horario:** se interpretó "Lunes a Sabado: 09:00 - 20:00" como lunes a sábado de 9:00 a 20:00. Si cambias el texto en `company.ts`, el JSON-LD se actualiza solo.
- **Rango de precios, código postal y feriados:** no existen en el código y no se inventaron.

## 6. Tareas fuera del código (tuyas)

1. **Vercel:** despliega. El preset de Vite usa `npm run build` y `dist`, igual que en `vercel.json`. Agrega el dominio `arttmania.com` y redirige `www` al dominio sin www (o al revés, pero que coincida con `siteUrl`).
2. **Google Search Console:** crea la propiedad de dominio, verifícala por DNS (o pega la meta en `index.html`), envía `https://arttmania.com/sitemap.xml` y solicita indexación de `/`, `/catalogo` y `/catalogo/navidad`.
3. **Google Business Profile:** reclámalo o créalo con exactamente el mismo nombre, dirección, teléfono (+591 62838829), horario y web. Agrega fotos del taller y de los productos, y categorías como "Servicio de impresión", "Tienda de regalos" y "Serigrafía".
4. **Reseñas:** pide reseñas en Google a tus clientes con el enlace corto del perfil, por ejemplo por WhatsApp después de cada entrega, y respóndelas.
5. **Consistencia de nombre, dirección y teléfono:** usa los mismos datos en TikTok, Instagram, Facebook, WhatsApp Business y en directorios como Páginas Amarillas Bolivia.
6. **Analytics:** cuando tengas el ID de GA4, descomenta el bloque en `index.html`.
7. Reemplaza la imagen OG temporal.

## 7. Propuestas de la Fase 5 y riesgos detectados (no aplicadas)

- **Páginas de producto** `/producto/<id>` con título, foto y Product en BOB. Es la mayor ganancia pendiente: hoy los productos solo se abren en un modal.
- **Páginas por servicio** (`/servicios/dtf-textil`, `/servicios/sublimacion`, `/servicios/grabado-laser`, etc.) con texto único y FAQ.
- **Migas de pan visibles** en catálogo y servicios. Hoy solo existen en el JSON-LD.
- **Orden del carrusel del hero:** las imágenes nuevas se ordenan por fecha del archivo. En Vercel, clonado desde git, esa fecha es la del clonado, así que el orden de "Camisetas Avengers" y "Hoodies Avengers" puede variar entre despliegues, y la primera es el LCP. Conviene un orden fijo en `KNOWN_HERO_SLIDES` (`vite.config.ts`).
- **Bundle principal de 504 KB:** incluye `catalog.json` (247 KB) porque el Header, el carrito y el SEO lo importan. Separar las definiciones de temporadas del catálogo lo reduciría bastante.
- **Derechos de autor:** las poleras con Mickey y Minnie, Snoopy, Grinch, Bob Esponja, Avengers Doomsday (que además es la primera imagen del inicio), anime y FIFA usan personajes con licencia. Hay riesgo de reclamos, y Google o Meta pueden limitar anuncios.
- **"Impresión UV":** sigue como técnica en 4 productos de `catalog.json` (llaveros MDF, pines, cuadros y power bank), y la imagen `public/images/services/impresion-uv.webp` no se usa. No cambié textos comerciales.
- **Código y archivos sin uso:** `components/mascot/MascotGuide.tsx`, `components/seasonal/ChristmasBanner.tsx`, `ChristmasSectionDivider.tsx`, `components/ui/LoadingScreen.tsx` (desactivado), la carpeta `netlify/` (el hosting es Vercel), la dependencia `canvas-confetti`, `public/favicon/*.png` (2,1 MB), los logos PNG duplicados en `public/logo/` y la carpeta `webp/` (herramienta de Windows). No los borré.
- **Datos del catálogo:** las especificaciones como "CE, FCC, RoHS" del power bank y las valoraciones ficticias son afirmaciones comerciales que conviene revisar.
