import React from 'react';
import {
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
  return (
    <div className="catalog-view">
      <nav className="container collections-bar" aria-label="Colecciones">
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
      {season ? <Seasonal seasonId={season.id} hideTabs titleAs="h1" /> : <Products titleAs="h1" />}
    </div>
  );
};
