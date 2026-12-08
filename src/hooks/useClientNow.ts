import { useEffect, useState } from 'react';
import { BUILD_DATE, SEASONS, getSortedSeasons, SeasonCategory } from '../data/seasonal';

/**
 * Devuelve la fecha del build durante el pre-render y la hidratación,
 * y la fecha real del navegador una vez montado (evita errores de hidratación).
 */
export function useClientNow(): Date {
  const [now, setNow] = useState<Date>(BUILD_DATE);
  useEffect(() => setNow(new Date()), []);
  return now;
}

/** Temporadas ordenadas por cercanía, seguras para pre-render + hidratación. */
export function useSeasons(): SeasonCategory[] {
  const [seasons, setSeasons] = useState<SeasonCategory[]>(SEASONS);
  useEffect(() => setSeasons(getSortedSeasons(new Date())), []);
  return seasons;
}
