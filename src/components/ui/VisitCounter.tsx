import React, { useEffect, useState } from 'react';
import './VisitCounter.css';

const STORAGE_KEY = 'arttmania_visitado';

/**
 * Contador de visitantes únicos en la esquina inferior izquierda.
 * Cada navegador suma solo una vez (marca en localStorage).
 * Solo corre en el cliente: el pre-render no lo incluye y, si la API falla, no se muestra nada.
 */
export const VisitCounter: React.FC = () => {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    let firstVisit = false;
    try {
      firstVisit = !window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // localStorage bloqueado: solo se lee el total, sin sumar.
    }

    fetch('/api/visits', { method: firstVisit ? 'POST' : 'GET' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const value = data && typeof data.count === 'number' ? data.count : null;
        if (value === null || cancelled) return;
        if (firstVisit) {
          try {
            window.localStorage.setItem(STORAGE_KEY, '1');
          } catch {
            /* sin acceso a localStorage */
          }
        }
        setCount(value);
      })
      .catch(() => {
        /* el servicio no respondió: el contador queda oculto */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null) return null;

  return (
    <div className="visit-counter" aria-hidden="true">
      {count.toLocaleString('es-BO')}
    </div>
  );
};
