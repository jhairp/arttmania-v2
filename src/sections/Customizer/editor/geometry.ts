import type { Cylinder, Mockup } from '../mockups';
import type { Layer, Point } from './types';

const HALF_PI = Math.PI / 2;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * El diseño se edita en un plano "desenrollado" y se proyecta sobre la foto.
 * En productos planos ambos coinciden; en tazas y termos el plano envuelve un cilindro.
 */
const sag = (c: Cylinder, y: number) => c.sagTop + ((c.sagBottom - c.sagTop) * y) / 1000;

export function project(m: Mockup, p: Point): Point {
  const c = m.cylinder;
  if (!c) return p;
  const t = clamp((p.x - c.cx) / c.r, -HALF_PI, HALF_PI);
  return { x: c.cx + c.r * Math.sin(t), y: p.y - sag(c, p.y) * c.r * (1 - Math.cos(t)) };
}

export function unproject(m: Mockup, p: Point): Point {
  const c = m.cylinder;
  if (!c) return p;
  const t = Math.asin(clamp((p.x - c.cx) / c.r, -0.98, 0.98));
  const k = c.r * (1 - Math.cos(t));
  return { x: c.cx + c.r * t, y: (p.y + c.sagTop * k) / (1 - ((c.sagBottom - c.sagTop) * k) / 1000) };
}

export function rotate(p: Point, a: number): Point {
  const cos = Math.cos(a), sin = Math.sin(a);
  return { x: p.x * cos - p.y * sin, y: p.x * sin + p.y * cos };
}

/** Punto de la capa: u y v van de -1 a 1 (esquinas) en el plano del diseño. */
export function layerPoint(l: Layer, u: number, v: number, extraY = 0): Point {
  const r = rotate({ x: (u * l.w) / 2, y: (v * l.h) / 2 + extraY }, l.rot);
  return { x: l.x + r.x, y: l.y + r.y };
}

export function insideLayer(l: Layer, p: Point, pad = 0): boolean {
  const r = rotate({ x: p.x - l.x, y: p.y - l.y }, -l.rot);
  return Math.abs(r.x) <= l.w / 2 + pad && Math.abs(r.y) <= l.h / 2 + pad;
}

/** Contorno de la capa ya proyectado (con puntos intermedios para seguir la curva). */
export function outline(m: Mockup, l: Layer): string {
  const n = m.cylinder ? 12 : 1;
  const corners: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const pts: string[] = [];
  corners.forEach(([u, v], i) => {
    const [u2, v2] = corners[(i + 1) % 4];
    for (let k = 0; k < n; k++) {
      const p = project(m, layerPoint(l, u + ((u2 - u) * k) / n, v + ((v2 - v) * k) / n));
      pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
    }
  });
  return pts.join(' ');
}

export type HandleId = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';
export const HANDLES: { id: HandleId; u: number; v: number }[] = [
  { id: 'nw', u: -1, v: -1 }, { id: 'n', u: 0, v: -1 }, { id: 'ne', u: 1, v: -1 }, { id: 'e', u: 1, v: 0 },
  { id: 'se', u: 1, v: 1 }, { id: 's', u: 0, v: 1 }, { id: 'sw', u: -1, v: 1 }, { id: 'w', u: -1, v: 0 }
];

/** Los controles nunca salen de la foto, para que siempre se puedan tocar. */
const keepIn = (p: Point): Point => ({ x: clamp(p.x, 14, 986), y: clamp(p.y, 14, 986) });

export const handlePoint = (m: Mockup, l: Layer, u: number, v: number) => keepIn(project(m, layerPoint(l, u, v)));

/** Control de giro: encima del diseño, o debajo si arriba no entra. `gap` en unidades de la cuadrícula. */
export function rotatePoint(m: Mockup, l: Layer, gap: number): { p: Point; side: 1 | -1 } {
  const top = project(m, layerPoint(l, 0, -1, -gap));
  if (top.x > 14 && top.x < 986 && top.y > 14 && top.y < 986) return { p: top, side: -1 };
  return { p: keepIn(project(m, layerPoint(l, 0, 1, gap))), side: 1 };
}

export const MIN_SIDE = 28;
export const MAX_SIDE = 1500;

/** Limita el factor de escala para que el lado mayor quede entre el mínimo y el máximo. */
export const clampScale = (l: Layer, f: number) => {
  const side = Math.max(l.w, l.h);
  return clamp(f, MIN_SIDE / side, MAX_SIDE / side);
};

/** El centro del diseño no puede salir de la zona del producto. */
export function keepOnProduct(m: Mockup, p: Point): Point {
  const { x0, y0, x1, y1 } = m.area;
  const a = unproject(m, { x: x0, y: y0 }), b = unproject(m, { x: x1, y: y1 });
  return { x: clamp(p.x, a.x, b.x), y: clamp(p.y, y0, y1) };
}
