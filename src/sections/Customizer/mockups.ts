/**
 * Productos del personalizador.
 * Las fotos viven en public/images/personalizador/<carpeta>/:
 *   <color>.webp    foto del producto en ese color (todas con el mismo encuadre)
 *   mascara.webp    zona donde se puede ver el estampado (recorta el diseño al producto)
 *   relieve.webp    pliegues y brillos que se ponen encima del diseño para que parezca impreso
 * Para cambiar una foto basta con reemplazar el archivo con el mismo nombre.
 * Todas las medidas están en una cuadrícula de 1000 x 1000 sobre la foto.
 */
export interface MockupColor { id: string; name: string; hex: string; hex2?: string }

/** Superficie curva: centro y radio en pantalla; `sagTop`/`sagBottom` = curvatura de los anillos arriba y abajo. */
export interface Cylinder { cx: number; r: number; sagTop: number; sagBottom: number }

export interface Mockup {
  id: string; // id del producto en el catálogo
  folder: string;
  name: string;
  sizes: string[];
  colors: MockupColor[];
  /** Rectángulo que ocupa la zona imprimible */
  area: { x0: number; y0: number; x1: number; y1: number };
  /** Dónde y de qué ancho aparece un diseño nuevo */
  start: { x: number; y: number; w: number };
  cylinder?: Cylinder;
}

const PATH = '/images/personalizador';
export const mockupImage = (m: Mockup, colorId: string) => `${PATH}/${m.folder}/${colorId}.webp`;
export const mockupMask = (m: Mockup) => `${PATH}/${m.folder}/mascara.webp`;
export const mockupRelief = (m: Mockup) => `${PATH}/${m.folder}/relieve.webp`;
export const DEMO_LOGO = { src: `${PATH}/colibri.webp`, w: 1157, h: 994, name: 'Colibrí ARTTMANIA' };

const SML = ['S', 'M', 'L'];

export const MOCKUPS: Mockup[] = [
  {
    id: 'polera-personalizada', folder: 'polera', name: 'Polera', sizes: SML,
    colors: [
      { id: 'negro', name: 'Negro', hex: '#1E1F22' },
      { id: 'blanco', name: 'Blanco', hex: '#F4F4F5' },
      { id: 'rojo', name: 'Rojo', hex: '#C4161F' },
      { id: 'marino', name: 'Azul marino', hex: '#1A2847' },
      { id: 'rey', name: 'Azul rey', hex: '#0F4FC4' },
      { id: 'verde', name: 'Verde', hex: '#12854A' },
      { id: 'bosque', name: 'Verde bosque', hex: '#0E3B29' },
      { id: 'amarillo', name: 'Amarillo', hex: '#F7C816' },
      { id: 'gris', name: 'Gris', hex: '#A3A6AB' },
      { id: 'guindo', name: 'Guindo', hex: '#6E1426' }
    ],
    area: { x0: 51, y0: 81, x1: 948, y1: 922 }, start: { x: 500, y: 410, w: 330 }
  },
  {
    id: 'sudadera-hoodie', folder: 'canguro', name: 'Canguro', sizes: SML,
    colors: [
      { id: 'gris', name: 'Gris jaspe', hex: '#A3A6AB' },
      { id: 'negro', name: 'Negro', hex: '#1E1F22' },
      { id: 'petroleo', name: 'Azul petróleo', hex: '#1B3049' },
      { id: 'blanco', name: 'Blanco', hex: '#F4F4F5' },
      { id: 'rojo', name: 'Rojo', hex: '#C4161F' },
      { id: 'bosque', name: 'Verde bosque', hex: '#0E3B29' }
    ],
    area: { x0: 57, y0: 197, x1: 942, y1: 958 }, start: { x: 500, y: 575, w: 215 }
  },
  {
    id: 'taza-blanca', folder: 'taza', name: 'Taza 11 oz', sizes: [],
    colors: [{ id: 'blanco', name: 'Blanco', hex: '#F4F4F5' }],
    area: { x0: 131, y0: 205, x1: 606, y1: 823 }, start: { x: 372, y: 508, w: 300 },
    cylinder: { cx: 381, r: 252, sagTop: 0.03, sagBottom: 0.16 }
  },
  {
    id: 'taza-colores', folder: 'bicolor', name: 'Taza bicolor', sizes: [],
    colors: [
      { id: 'verde', name: 'Interior verde', hex: '#F4F4F5', hex2: '#12854A' },
      { id: 'rey', name: 'Interior azul', hex: '#F4F4F5', hex2: '#0F4FC4' },
      { id: 'magenta', name: 'Interior magenta', hex: '#F4F4F5', hex2: '#E600A9' },
      { id: 'amarillo', name: 'Interior amarillo', hex: '#F4F4F5', hex2: '#F7C816' },
      { id: 'negro', name: 'Interior negro', hex: '#F4F4F5', hex2: '#1E1F22' }
    ],
    area: { x0: 131, y0: 224, x1: 631, y1: 837 }, start: { x: 382, y: 545, w: 300 },
    cylinder: { cx: 388, r: 257, sagTop: 0.16, sagBottom: 0.2 }
  },
  {
    id: 'termos', folder: 'termo', name: 'Termo', sizes: ['500 ml', '750 ml'],
    colors: [
      { id: 'negro', name: 'Negro mate', hex: '#1E1F22' },
      { id: 'plata', name: 'Plata acero', hex: '#C9CBCE' },
      { id: 'marino', name: 'Azul noche', hex: '#1A2847' }
    ],
    area: { x0: 358, y0: 215, x1: 641, y1: 828 }, start: { x: 500, y: 510, w: 185 },
    cylinder: { cx: 500, r: 143, sagTop: 0.04, sagBottom: 0.2 }
  },
  {
    id: 'tomatodos', folder: 'tomatodo', name: 'Tomatodo', sizes: [],
    colors: [
      { id: 'blanco', name: 'Blanco', hex: '#F4F4F5' },
      { id: 'plata', name: 'Aluminio plata', hex: '#B5B9BE' }
    ],
    area: { x0: 321, y0: 275, x1: 622, y1: 915 }, start: { x: 471, y: 590, w: 195 },
    cylinder: { cx: 471, r: 151, sagTop: 0.03, sagBottom: 0.12 }
  },
  {
    id: 'gorra-trucker', folder: 'gorra', name: 'Gorra', sizes: [],
    colors: [
      { id: 'blanconegro', name: 'Frente blanco, malla negra', hex: '#F4F4F5', hex2: '#1E1F22' },
      { id: 'blancoazul', name: 'Frente blanco, malla azul', hex: '#F4F4F5', hex2: '#0C2D5C' },
      { id: 'negro', name: 'Negro total', hex: '#1E1F22' }
    ],
    area: { x0: 253, y0: 245, x1: 711, y1: 649 }, start: { x: 490, y: 455, w: 225 }
  },
  {
    id: 'bolsas-ecologicas', folder: 'bolsa', name: 'Bolsa de tela', sizes: [],
    colors: [
      { id: 'crudo', name: 'Crudo natural', hex: '#E8DDCB' },
      { id: 'negro', name: 'Negro', hex: '#1E1F22' }
    ],
    area: { x0: 232, y0: 378, x1: 767, y1: 949 }, start: { x: 500, y: 655, w: 330 }
  },
  {
    id: 'almohadas', folder: 'almohada', name: 'Almohada', sizes: [],
    colors: [
      { id: 'blanco', name: 'Blanco satén', hex: '#F4F4F5' },
      { id: 'lino', name: 'Lino natural', hex: '#DDD6CC' }
    ],
    area: { x0: 81, y0: 116, x1: 919, y1: 884 }, start: { x: 500, y: 500, w: 440 }
  },
  {
    id: 'uniformes-empresariales', folder: 'polo', name: 'Polera polo', sizes: SML,
    colors: [
      { id: 'marino', name: 'Azul marino', hex: '#1A2847' },
      { id: 'grafito', name: 'Grafito', hex: '#2C2F35' },
      { id: 'blanco', name: 'Blanco', hex: '#F4F4F5' }
    ],
    area: { x0: 66, y0: 87, x1: 934, y1: 939 }, start: { x: 500, y: 520, w: 270 }
  },
  {
    id: 'camisa', folder: 'camisa', name: 'Camisa', sizes: SML,
    colors: [{ id: 'blanco', name: 'Blanco', hex: '#F4F4F5' }],
    area: { x0: 106, y0: 80, x1: 893, y1: 938 }, start: { x: 500, y: 440, w: 230 }
  },
  {
    id: 'polera-oversize', folder: 'oversize', name: 'Polera oversize', sizes: SML,
    colors: [
      { id: 'negrolav', name: 'Negro lavado', hex: '#26272B' },
      { id: 'carbon', name: 'Gris carbón', hex: '#3A3D42' },
      { id: 'crema', name: 'Crema', hex: '#EAE6DF' }
    ],
    area: { x0: 61, y0: 122, x1: 938, y1: 889 }, start: { x: 500, y: 420, w: 330 }
  },
  {
    id: 'polera-manga-larga', folder: 'mangalarga', name: 'Polera manga larga', sizes: SML,
    colors: [
      { id: 'negro', name: 'Negro', hex: '#1E1F22' },
      { id: 'blanco', name: 'Blanco', hex: '#F4F4F5' },
      { id: 'marino', name: 'Azul marino', hex: '#1A2847' }
    ],
    area: { x0: 61, y0: 71, x1: 939, y1: 932 }, start: { x: 500, y: 405, w: 310 }
  },
  {
    id: 'poleron-crewneck', folder: 'sudadera', name: 'Sudadera', sizes: SML,
    colors: [
      { id: 'marino', name: 'Azul marino', hex: '#1A2847' },
      { id: 'negro', name: 'Negro', hex: '#1E1F22' },
      { id: 'melange', name: 'Gris melange', hex: '#83868D' }
    ],
    area: { x0: 61, y0: 116, x1: 939, y1: 894 }, start: { x: 500, y: 420, w: 310 }
  }
];
