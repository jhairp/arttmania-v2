import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  TreePine,
  Ghost,
  Heart,
  Award,
  Flower2,
  Coffee,
  Shirt,
  Crown,
  Gift,
  Flag,
  Skull,
  Sparkles,
  PartyPopper
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEASONS } from '../data/seasonal';
import { useSeasons } from '../hooks/useClientNow';
import { collectionPath } from '../routes/paths';
import { Products } from '../sections/Products/Products';
import { Seasonal } from '../sections/Seasonal/Seasonal';
import './views.css';

const ICONS = {
  TreePine,
  Ghost,
  Heart,
  Award,
  Flower2,
  Coffee,
  Shirt,
  Crown,
  Gift,
  Flag,
  Skull,
  Sparkles,
  PartyPopper
} as const;

interface Props { collection: string; }

/** ids de colección válidos para /catalogo/:coleccion */
export const COLLECTION_IDS: string[] = SEASONS.map((s) => s.id);

export const CatalogView: React.FC<Props> = ({ collection }) => {
  const seasons = useSeasons();
  const season = seasons.find((s) => s.id === collection);
  const barRef = useRef<HTMLElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [more, setMore] = useState({ left: false, right: false });

  // Flechas solo hacia donde quedan categorías por ver
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const update = () => setMore({
      left: bar.scrollLeft > 4,
      right: bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 4
    });
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d.down) return;
      if (Math.abs(e.clientX - d.x) > 6) d.moved = true;
      if (d.moved) bar.scrollLeft = d.left - (e.clientX - d.x);
    };
    // el clic llega después de soltar: se borra 'moved' cuando ya pasó
    const up = () => { drag.current.down = false; setTimeout(() => { drag.current.moved = false; }); };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(bar);
    bar.addEventListener('scroll', update, { passive: true });
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      observer.disconnect();
      bar.removeEventListener('scroll', update);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [seasons]);

  // La categoría abierta siempre queda a la vista
  useEffect(() => {
    const bar = barRef.current;
    const chip = bar?.querySelector<HTMLElement>('.collection-chip.active');
    if (!bar || !chip) return;
    const b = bar.getBoundingClientRect();
    const c = chip.getBoundingClientRect();
    if (c.left < b.left + 48 || c.right > b.right - 48) bar.scrollLeft += c.left - b.left - (b.width - c.width) / 2;
  }, [collection, seasons]);

  const scrollBar = (dir: 1 | -1) =>
    barRef.current?.scrollBy({ left: dir * barRef.current.clientWidth * 0.6, behavior: 'smooth' });

  return (
    <div className="catalog-view">
      <div className="collections-wrap">
        <nav
          ref={barRef}
          className="container collections-bar"
          aria-label="Colecciones"
          onPointerDown={(e) => {
            // En celular el arrastre es nativo; aquí solo el mouse
            drag.current = { down: e.pointerType === 'mouse' && e.button === 0, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
          }}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); } }}
        >
          <Link to={collectionPath('normal')} aria-current={!season ? 'page' : undefined}
            className={`collection-chip ${!season ? 'active' : ''}`}
            style={{ ['--chip' as string]: '#0759E8' }}>
            <LayoutGrid size={16} /><span>Oficial</span>
          </Link>
          {seasons.map((s) => {
            const Icon = ICONS[s.iconName];
            return (
              <Link key={s.id} to={collectionPath(s.id)} aria-current={collection === s.id ? 'page' : undefined}
                className={`collection-chip ${collection === s.id ? 'active' : ''}`}
                style={{ ['--chip' as string]: s.accent }}>
                <Icon size={16} /><span>{s.shortName}</span>
              </Link>
            );
          })}
        </nav>
        {more.left && (
          <button type="button" className="collections-arrow collections-arrow--left" aria-label="Ver categorías anteriores" onClick={() => scrollBar(-1)}>
            <ChevronLeft size={18} />
          </button>
        )}
        {more.right && (
          <button type="button" className="collections-arrow collections-arrow--right" aria-label="Ver más categorías" onClick={() => scrollBar(1)}>
            <ChevronRight size={18} />
          </button>
        )}
      </div>
      {season ? <Seasonal seasonId={season.id} hideTabs titleAs="h1" /> : <Products titleAs="h1" />}
    </div>
  );
};
