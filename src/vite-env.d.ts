/// <reference types="vite/client" />

declare module 'virtual:hero-carousel' {
  export interface HeroSlide {
    img: string;
    src: string;
    name: string;
  }

  const slides: HeroSlide[];
  export default slides;
}
