import { useEffect, useState } from 'react';

/**
 * true si el viewport es < 768px. Devuelve false durante el pre-render y la hidratación
 * (no existe window en el servidor) y se actualiza después del montaje.
 */
export function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);
  return isMobile;
}
