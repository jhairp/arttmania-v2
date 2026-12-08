import sizes from '../data/imageSizes.json';

const SIZES = sizes as unknown as Record<string, [number, number]>;

/**
 * width/height intrínsecos de una imagen de public/ (generados por `npm run images`).
 * Con `img { height: auto }` global solo fijan la proporción y evitan saltos de diseño (CLS).
 * Devuelve {} si la imagen no está registrada (p. ej. un diseño subido por el usuario).
 */
export function imgSize(src?: string | null): { width?: number; height?: number } {
  if (!src) return {};
  const s = SIZES[src] ?? SIZES[src.split('?')[0]];
  return s ? { width: s[0], height: s[1] } : {};
}
