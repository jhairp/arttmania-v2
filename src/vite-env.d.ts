/// <reference types="vite/client" />

/** Fecha ISO del build (definida en vite.config.ts). Se usa para que el HTML pre-renderizado y la hidratación coincidan. */
declare const __BUILD_DATE__: string;

declare module 'virtual:hero-carousel' {
  export interface HeroSlide {
    img: string;
    src: string;
    name: string;
  }

  const slides: HeroSlide[];
  export default slides;
}
