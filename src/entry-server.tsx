/**
 * Entrada de servidor usada SOLO en el build para pre-renderizar cada ruta a HTML estático
 * (scripts/prerender.mjs). No se ejecuta en producción: Vercel sirve los .html generados.
 */
import React from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
  // prerender espera a que se resuelvan los componentes lazy/Suspense antes de devolver el HTML
  return new Response(prelude).text();
}

export { getPrerenderRoutes } from './seo/meta';
export { getShareProducts, renderSharePage } from './seo/productShare';
export { renderHead, renderSitemap, renderRobots } from './seo/head';

import heroSlides from 'virtual:hero-carousel';
/** Primera polera del carrusel del inicio: es el LCP, se precarga en el <head> de "/". */
export const heroLcpImage: string | undefined = heroSlides[0]?.src;
