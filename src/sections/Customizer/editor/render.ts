import type { Mockup } from '../mockups';
import type { Asset, Layer, TextLayer } from './types';

export const LINE_HEIGHT = 1.22;

export interface MockupMaps { mask: HTMLImageElement; relief: HTMLImageElement }

const imageCache = new Map<string, Promise<HTMLImageElement>>();
export function loadImage(src: string): Promise<HTMLImageElement> {
  let p = imageCache.get(src);
  if (!p) {
    p = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => { imageCache.delete(src); reject(new Error(`No se pudo cargar ${src}`)); };
      img.src = src;
    });
    imageCache.set(src, p);
  }
  return p;
}

const newCanvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};

/** Ancho y alto de un texto para una altura de letra dada. */
let measureCtx: CanvasRenderingContext2D | null = null;
export function measureText(text: string, font: string, size: number): { w: number; h: number } {
  measureCtx ??= newCanvas(1, 1).getContext('2d')!;
  measureCtx.font = `700 100px ${font}`;
  const lines = text.split('\n');
  const w = Math.max(...lines.map((t) => measureCtx!.measureText(t || ' ').width));
  return { w: ((w + 12) * size) / 100, h: lines.length * LINE_HEIGHT * size };
}
export const textSize = (l: TextLayer) => l.h / (l.text.split('\n').length * LINE_HEIGHT);

function drawLayer(ctx: CanvasRenderingContext2D, l: Layer, assets: Map<string, Asset>) {
  ctx.save();
  ctx.translate(l.x, l.y);
  ctx.rotate(l.rot);
  if (l.kind === 'image') {
    const a = assets.get(l.assetId);
    if (a) ctx.drawImage(a.drawable, -l.w / 2, -l.h / 2, l.w, l.h);
  } else {
    const size = textSize(l);
    ctx.font = `700 ${size}px ${l.font}`;
    ctx.fillStyle = l.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    l.text.split('\n').forEach((t, i) => ctx.fillText(t, 0, -l.h / 2 + (i + 0.5) * LINE_HEIGHT * size));
  }
  ctx.restore();
}

const scratch: Record<string, HTMLCanvasElement> = {};
function scratchCanvas(key: string, w: number, h: number) {
  const c = (scratch[key] ??= newCanvas(w, h));
  if (c.width !== Math.round(w) || c.height !== Math.round(h)) { c.width = Math.round(w); c.height = Math.round(h); }
  const ctx = c.getContext('2d')!;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.imageSmoothingQuality = 'high';
  return ctx;
}

/** Dibuja capas proyectadas sobre el producto (plano o cilindro) en un lienzo de px x px. */
function paintProjected(key: string, m: Mockup, layers: Layer[], assets: Map<string, Asset>, px: number, step: number) {
  const k = px / 1000;
  const out = scratchCanvas(`${key}-out`, px, px);
  const c = m.cylinder;
  if (!c) {
    out.setTransform(k, 0, 0, k, 0, 0);
    layers.forEach((l) => drawLayer(out, l, assets));
    out.setTransform(1, 0, 0, 1, 0, 0);
    return out;
  }
  // Plano desenrollado: media circunferencia visible del cilindro
  const x0 = c.cx - (c.r * Math.PI) / 2;
  const flat = scratchCanvas(`${key}-flat`, c.r * Math.PI * k, px);
  flat.setTransform(k, 0, 0, k, -x0 * k, 0);
  layers.forEach((l) => drawLayer(flat, l, assets));
  const src = flat.canvas;
  const from = Math.ceil((c.cx - c.r) * k), to = Math.floor((c.cx + c.r) * k);
  const flatX = (x: number) => (c.cx + c.r * Math.asin(Math.max(-1, Math.min(1, (x / k - c.cx) / c.r))) - x0) * k;
  for (let x = from; x < to; x += step) {
    const a = flatX(x), b = flatX(Math.min(x + step, to));
    const cos = Math.sqrt(Math.max(0, 1 - ((x + step / 2) / k - c.cx) ** 2 / c.r ** 2));
    const bend = c.r * (1 - cos);
    const top = -c.sagTop * bend * k;
    const height = px * (1 - ((c.sagBottom - c.sagTop) * bend) / 1000);
    out.drawImage(src, a, 0, Math.max(0.01, b - a), px, x, top, Math.min(step, to - x), height);
  }
  return out;
}

export interface PaintOptions { px: number; selectedId?: string | null; fast?: boolean }

/** Pinta el estampado (sin la foto) en `target`. */
export function paintDesign(
  target: CanvasRenderingContext2D, m: Mockup, layers: Layer[], assets: Map<string, Asset>, maps: MockupMaps | null, opt: PaintOptions
) {
  const { px } = opt;
  const step = opt.fast ? 2 : 1;
  const selected = opt.selectedId ? layers.find((l) => l.id === opt.selectedId) : undefined;
  // La parte que queda fuera del producto se ve tenue mientras se edita; en la imagen final no aparece.
  if (selected) {
    const ghost = paintProjected('ghost', m, [selected], assets, px, step);
    target.globalAlpha = 0.2;
    target.drawImage(ghost.canvas, 0, 0);
    target.globalAlpha = 1;
  }
  const art = paintProjected('art', m, layers, assets, px, step);
  if (maps) {
    art.globalCompositeOperation = 'source-atop';
    art.drawImage(maps.relief, 0, 0, px, px);
    art.globalCompositeOperation = 'destination-in';
    art.drawImage(maps.mask, 0, 0, px, px);
  }
  target.drawImage(art.canvas, 0, 0);
}

/** Imagen final: foto + estampado, sin ningún elemento de edición. */
export async function renderFinal(
  m: Mockup, photo: HTMLImageElement, maps: MockupMaps, layers: Layer[], assets: Map<string, Asset>, px = 1400
): Promise<Blob> {
  const canvas = newCanvas(px, px);
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(photo, 0, 0, px, px);
  paintDesign(ctx, m, layers, assets, maps, { px });
  // WhatsApp no muestra la foto del enlace si pesa más de 600 KB: se baja la calidad solo si hace falta
  let blob: Blob | null = null;
  for (const quality of [0.9, 0.8, 0.7, 0.55]) {
    blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
    if (!blob) throw new Error('No se pudo crear la imagen');
    if (blob.size <= 560 * 1024) break;
  }
  return blob!;
}
