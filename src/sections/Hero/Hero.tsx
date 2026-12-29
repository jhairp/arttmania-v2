import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { imgSize } from '../../utils/imageSize';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import INITIAL_SLIDES, { HeroSlide } from 'virtual:hero-carousel';
import { SantaHatIcon } from '../../components/seasonal/ChristmasSVGs';
import { PATHS, collectionPath } from '../../routes/paths';
import './Hero.css';
import './HeroXmas.css';

const XMAS_CATALOG = collectionPath('navidad');
const NEW_YEAR_CATALOG = collectionPath('ano-nuevo');

export const Hero: React.FC = () => {
  const [slides, setSlides] = useState<HeroSlide[]>(INITIAL_SLIDES);
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const dragDistance = useRef(0);
  const n = slides.length;
  const safeIndex = n > 0 ? index % n : 0;

  // Actualiza en tiempo real en desarrollo cuando se agregan o quitan imágenes en public/images/hero-carousel
  useEffect(() => {
    if (!import.meta.hot) return;
    const handleCarouselUpdate = (nextSlides: HeroSlide[]) => {
      setSlides(nextSlides);
      setIndex(0);
    };
    import.meta.hot.on('hero-carousel:update', handleCarouselUpdate);
    return () => {
      import.meta.hot?.off('hero-carousel:update', handleCarouselUpdate);
    };
  }, []);

  // Movimiento automático continuo (no se detiene al pasar el mouse por encima ni en celulares)
  // Solo se suspende temporalmente en los milisegundos en que el usuario mantiene presionado y arrastra
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (isDragging || n <= 1 || reducedMotion) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % n);
    }, 3800);
    return () => clearInterval(t);
  }, [isDragging, safeIndex, n, reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // La captura del puntero se activa recién al arrastrar (ver handlePointerMove):
    // si se captura aquí, el clic/tap no llega al enlace de la polera.
    setIsDragging(true);
    startX.current = e.clientX;
    dragDistance.current = 0;
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const delta = e.clientX - startX.current;
    dragDistance.current = Math.abs(delta);
    if (dragDistance.current > 8 && !e.currentTarget.hasPointerCapture(e.pointerId)) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {}
    }
    setDragOffset(delta);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
    setIsDragging(false);

    if (n > 0) {
      if (dragOffset < -40) {
        // Deslizar a la izquierda -> siguiente polera
        setIndex((i) => (i + 1) % n);
      } else if (dragOffset > 40) {
        // Deslizar a la derecha -> polera anterior
        setIndex((i) => (i - 1 + n) % n);
      }
    }
    setDragOffset(0);
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleSlideClick = (e: React.MouseEvent) => {
    // Si fue arrastre/swipe (> 8px), ignorar el clic de redirección
    if (dragDistance.current > 8) {
      e.preventDefault();
      e.stopPropagation();
    }
    // Si fue un clic normal, el <Link> navega a /catalogo/navidad
  };

  const prevSlide = () => n > 0 && setIndex((i) => (i - 1 + n) % n);
  const nextSlide = () => n > 0 && setIndex((i) => (i + 1) % n);

  return (
    <section id="hero" className="hero-section hero-xmas">
      <div className="xmas-snow xmas-snow--a" aria-hidden="true" />
      <div className="xmas-snow xmas-snow--b" aria-hidden="true" />

      <div className="container xmas-grid">
        <div className="hero-content">
          <div className="hero-badge-container">
            <SantaHatIcon size={18} color="#D4AF37" />
            <span className="hero-badge-text" style={{ color: '#F3E5AB' }}>Edición Especial Fin de Año • 2026</span>
          </div>
          <h1 className="hero-title">
            Personalizamos tus ideas.{' '}
            <span className="text-metallic">Producimos calidad.</span>
          </h1>
          <p className="hero-description">
            Poleras navideñas DTF, sublimación, grabado láser y regalos corporativos
            con garantía de acabado profesional en Bolivia.
          </p>
          <div className="hero-actions">
            <Link to={NEW_YEAR_CATALOG} className="btn btn-primary btn-hero-primary">
              <span>Catálogo Año Nuevo</span><ArrowRight size={16} />
            </Link>
            <Link to={PATHS.catalog} className="btn btn-secondary btn-hero-secondary">
              <LayoutGrid size={16} /><span>Catálogo Oficial</span>
            </Link>
          </div>
        </div>

        <div className="xmas-carousel" role="region" aria-roledescription="carrusel" aria-label="Poleras navideñas destacadas">
          <div className="xmas-halo" aria-hidden="true" />
          <div
            className={`xmas-stage ${isDragging ? 'is-dragging' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            {slides.map((s, i) => {
              const offset = (i - safeIndex + n) % n;
              const state = offset === 0 ? 'is-active' : offset === n - 1 ? 'is-prev' : '';

              let style: React.CSSProperties | undefined = undefined;
              if (isDragging && dragOffset !== 0) {
                if (offset === 0) {
                  style = { transform: `translateX(${dragOffset}px)`, transition: 'none' };
                } else if (offset === 1 && dragOffset < 0) {
                  style = {
                    transform: `translateX(calc(75% + ${dragOffset}px))`,
                    opacity: Math.min(1, Math.abs(dragOffset) / 120),
                    transition: 'none'
                  };
                } else if (offset === n - 1 && dragOffset > 0) {
                  style = {
                    transform: `translateX(calc(-75% + ${dragOffset}px))`,
                    opacity: Math.min(1, Math.abs(dragOffset) / 120),
                    transition: 'none'
                  };
                }
              }

              return (
                <Link
                  key={s.src}
                  to={s.name.startsWith('Año Nuevo') ? collectionPath('ano-nuevo') : XMAS_CATALOG}
                  draggable={false}
                  className={`xmas-slide ${state}`}
                  style={style}
                  onClick={handleSlideClick}
                  aria-hidden={offset !== 0}
                  tabIndex={offset === 0 ? 0 : -1}
                  aria-label={`${s.name}: ver catálogo`}
                >
                  <img
                    src={s.src} {...imgSize(s.src)}
                    alt={s.name}
                    // La primera polera es el LCP: carga inmediata y prioridad alta (precargada en el <head>)
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    decoding={i === 0 ? 'sync' : 'async'}
                    draggable={false}
                  />
                </Link>
              );
            })}

            <button
              type="button"
              className="xmas-arrow xmas-arrow--prev"
              onClick={(e) => { e.stopPropagation(); prevSlide(); }}
              aria-label="Polera anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="xmas-arrow xmas-arrow--next"
              onClick={(e) => { e.stopPropagation(); nextSlide(); }}
              aria-label="Siguiente polera"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="xmas-caption">
            {slides[safeIndex] && <strong key={safeIndex}>{slides[safeIndex].name}</strong>}
            <span>Toca o arrastra la polera para ver la colección</span>
          </div>
          <div className="xmas-dots" role="group" aria-label="Elegir polera">
            {slides.map((s, i) => (
              <button key={s.src} type="button" aria-pressed={i === safeIndex}
                className={i === safeIndex ? 'on' : ''} onClick={() => setIndex(i)} aria-label={s.name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
