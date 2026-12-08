import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { PATHS } from '../routes/paths';

const NotFoundPage: React.FC = () => (
  <div className="view-top-pad">
    <section className="section-padding not-found-section">
      <div className="container" style={{ textAlign: 'center', maxWidth: 640 }}>
        <div className="section-tag" style={{ justifyContent: 'center' }}>
          <span className="dot" />
          <span>Error 404</span>
        </div>
        <h1 className="section-title">Página no encontrada</h1>
        <p className="section-description" style={{ margin: '0 auto 2rem' }}>
          La dirección que buscas no existe o fue movida. Revisa nuestro catálogo o vuelve al inicio.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to={PATHS.home} className="btn btn-primary">
            <span>Ir al inicio</span><ArrowRight size={16} />
          </Link>
          <Link to={PATHS.catalog} className="btn btn-secondary">
            <LayoutGrid size={16} /><span>Ver catálogo</span>
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default NotFoundPage;
