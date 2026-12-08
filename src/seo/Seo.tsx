import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageMeta } from './meta';
import { headTags, jsonForScript } from './head';

/**
 * Actualiza <title>, meta, canonical, Open Graph y JSON-LD al navegar en el cliente.
 * El HTML pre-renderizado ya trae las mismas etiquetas (marcadas con data-seo);
 * aquí solo se reemplazan cuando cambia la ruta.
 */
export const Seo: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.title = meta.title;
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());

    const frag = document.createDocumentFragment();
    for (const t of headTags(meta)) {
      const el = document.createElement(t.tag);
      Object.entries(t.attrs).forEach(([k, v]) => el.setAttribute(k, v));
      el.setAttribute('data-seo', '');
      frag.appendChild(el);
    }
    for (const data of meta.jsonLd) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-seo', '');
      s.textContent = jsonForScript(data);
      frag.appendChild(s);
    }
    document.head.appendChild(frag);
  }, [pathname]);

  return null;
};
