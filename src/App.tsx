import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Header } from './components/navigation/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { BackToTop } from './components/ui/BackToTop';
import { VisitCounter } from './components/ui/VisitCounter';
import { CartProvider } from './context/CartContext';
import { useSeasonalTheme } from './hooks/useSeasonalTheme';
import { SnowEffect } from './components/seasonal';
import { legacyHashToPath } from './routes/paths';
import { Seo } from './seo/Seo';
import NotFoundPage from './pages/NotFoundPage';

// Code-splitting por ruta: cada vista se descarga solo cuando se visita.
// El pre-render espera a que carguen, así que el HTML estático sale completo.
const HomePage = lazy(() => import('./pages/HomePage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const CustomizerPage = lazy(() => import('./pages/CustomizerPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
import './styles/global.css';
import './components/seasonal/seasonal.css';
import './views/views.css';

const HEADER_OFFSET = 90;

/** Redirige URLs antiguas con hash (#/catalogo?col=navidad, #contacto) a las rutas nuevas. */
const LegacyHashRedirect: React.FC = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const target = legacyHashToPath(hash, pathname);
    if (target) navigate(target, { replace: true });
  }, [hash, pathname, navigate]);
  return null;
};

/**
 * Al cambiar de ruta: scroll al inicio. Si la URL trae ancla (/servicios#empresas),
 * scroll suave a esa sección descontando el header fijo.
 */
const ScrollManager: React.FC = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (!hash || hash.startsWith('#/')) {
      window.scrollTo({ top: 0 });
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer: number | undefined;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, behavior: 'smooth' });
      } else if (tries++ < 15) {
        timer = window.setTimeout(tryScroll, 80);
      }
    };
    timer = window.setTimeout(tryScroll, 80);
    return () => window.clearTimeout(timer);
  }, [pathname, hash, key]);
  return null;
};

/** Primer segmento de la ruta: la animación de entrada se repite solo al cambiar de vista. */
const viewKey = (pathname: string) => pathname.split('/')[1] || 'inicio';

const Layout: React.FC = () => {
  const { pathname } = useLocation();
  const { isChristmas } = useSeasonalTheme();
  // La nieve es decorativa: arranca después de la carga para no competir con el LCP.
  const [snowReady, setSnowReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setSnowReady(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className={`app-root ${isChristmas ? 'theme-christmas' : ''}`}>
      <LegacyHashRedirect />
      <Seo />
      <ScrollManager />
      {/*
        LoadingScreen desactivado: tapaba la página ~2,3 s (1600 ms + fade) y retrasaba el LCP
        aunque el HTML ya estaba pre-renderizado. Para reactivarlo, importa
        ./components/ui/LoadingScreen y vuelve a renderizarlo aquí.
      */}
      {isChristmas && snowReady && <SnowEffect active={snowReady} />}

      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header />

      <main id="contenido" tabIndex={-1} key={viewKey(pathname)} className="view-enter">
        <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <CartDrawer />
      <BackToTop />
      <VisitCounter />
    </div>
  );
};

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="catalogo" element={<CatalogPage />} />
      <Route path="catalogo/:coleccion" element={<CatalogPage />} />
      <Route path="personalizador" element={<CustomizerPage />} />
      <Route path="servicios" element={<ServicesPage />} />
      <Route path="nosotros" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export const App: React.FC = () => (
  <CartProvider>
    <AppRoutes />
  </CartProvider>
);

export default App;
