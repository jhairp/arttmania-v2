import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { Mockup, mockupImage } from '../mockups';
import { clampScale, handlePoint, HANDLES, insideLayer, keepOnProduct, layerPoint, outline, project, rotatePoint, unproject } from './geometry';
import { MockupMaps, paintDesign } from './render';
import type { Asset, Layer, Point } from './types';

interface Props {
  mockup: Mockup;
  colorId: string;
  layers: Layer[];
  assets: Map<string, Asset>;
  maps: MockupMaps | null;
  selectedId: string | null;
  /** Cambia cuando terminan de cargar tipografías o imágenes, para volver a pintar */
  paintKey: number;
  onSelect: (id: string | null) => void;
  onLive: (layer: Layer) => void;
  onCommit: () => void;
  onEditText: () => void;
  onFiles: (files: FileList) => void;
  onKey: (e: React.KeyboardEvent) => void;
}

type Gesture =
  | { type: 'move'; pointer: number; start: Point; layer: Layer }
  | { type: 'scale'; pointer: number; layer: Layer; anchor: Point; dir: Point; d0: number }
  | { type: 'rotate'; pointer: number; layer: Layer; a0: number }
  | { type: 'pinch'; layer: Layer; dist: number; angle: number; mid: Point };

const TOUCH = 24; // radio de toque de los controles, en px
const MOUSE = 13;
const ROTATE_GAP = 34;
const SNAP = 7; // unidades de la cuadrícula
const RIGHT = Math.PI / 2;

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const snapAngle = (a: number, free = false) => {
  const near = Math.round(a / RIGHT) * RIGHT;
  return !free && Math.abs(a - near) < 0.07 ? near : a;
};

export const EditorStage: React.FC<Props> = (props) => {
  const { mockup, colorId, layers, assets, maps, selectedId, paintKey } = props;
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState(0);
  const [busy, setBusy] = useState(false);
  const [guides, setGuides] = useState<{ x?: number; y?: number }>({});
  const [dropping, setDropping] = useState(false);
  const gesture = useRef<Gesture | null>(null);
  const pointers = useRef(new Map<number, Point>());
  const latest = useRef(props);
  latest.current = props;

  const selected = layers.find((l) => l.id === selectedId) ?? null;
  const unit = size ? 1000 / size : 1; // unidades de cuadrícula por px

  useEffect(() => {
    const el = stage.current!;
    const ro = new ResizeObserver(() => setSize(el.clientWidth));
    ro.observe(el);
    setSize(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // Pintado: una vez por cuadro como máximo
  useIsoLayoutEffect(() => {
    if (!size) return;
    const frame = requestAnimationFrame(() => {
      const c = canvas.current;
      if (!c) return;
      const px = Math.round(size * Math.min(2, window.devicePixelRatio || 1));
      if (c.width !== px) { c.width = px; c.height = px; }
      const ctx = c.getContext('2d')!;
      ctx.clearRect(0, 0, px, px);
      paintDesign(ctx, mockup, layers, assets, maps, { px, selectedId, fast: busy });
    });
    return () => cancelAnimationFrame(frame);
  }, [size, mockup, layers, assets, maps, selectedId, busy, paintKey]);

  const toStage = useCallback((e: { clientX: number; clientY: number }): Point => {
    const r = stage.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 1000, y: ((e.clientY - r.top) / r.height) * 1000 };
  }, []);

  /** Qué hay debajo del dedo o del mouse. */
  const hit = useCallback((p: Point, touch: boolean) => {
    const { mockup: m, layers: ls, selectedId: sel } = latest.current;
    const u = 1000 / (stage.current?.clientWidth || 1000);
    const reach = (touch ? TOUCH : MOUSE) * u;
    const cur = ls.find((l) => l.id === sel);
    const flat = unproject(m, p);
    if (cur) {
      const near = (q: Point) => Math.hypot(q.x - p.x, q.y - p.y);
      if (near(rotatePoint(m, cur, ROTATE_GAP * u).p) <= reach) return { kind: 'rotate' as const, layer: cur };
      // Gana el control más cercano; en diseños chicos el centro queda libre para mover
      const best = HANDLES.map((h) => ({ h, d: near(handlePoint(m, cur, h.u, h.v)) })).sort((a, b) => a.d - b.d)[0];
      const center = near(project(m, cur));
      if (best.d <= reach && best.d < center) return { kind: 'scale' as const, layer: cur, h: best.h };
      if (insideLayer(cur, flat)) return { kind: 'layer' as const, layer: cur };
    }
    for (let i = ls.length - 1; i >= 0; i--) if (insideLayer(ls[i], flat, touch ? 8 * u : 0)) return { kind: 'layer' as const, layer: ls[i] };
    return null;
  }, []);

  // En celulares: si el toque cae en un diseño, la página no se desplaza. Fuera de él, se desplaza normal.
  useEffect(() => {
    const el = stage.current!;
    const stop = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t || (e.target as HTMLElement).closest('button')) return;
      if ((e.touches.length > 1 && latest.current.selectedId) || hit(toStage(t), true)) e.preventDefault();
    };
    const move = (e: TouchEvent) => { if (gesture.current && e.cancelable) e.preventDefault(); };
    el.addEventListener('touchstart', stop, { passive: false });
    el.addEventListener('touchmove', move, { passive: false });
    return () => { el.removeEventListener('touchstart', stop); el.removeEventListener('touchmove', move); };
  }, [hit, toStage]);

  const startPinch = (layer: Layer) => {
    const [a, b] = [...pointers.current.values()];
    gesture.current = {
      type: 'pinch', layer, dist: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), angle: Math.atan2(b.y - a.y, b.x - a.x),
      mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
    };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const p = toStage(e);
    const touch = e.pointerType !== 'mouse';
    stage.current!.dataset.pointer = ''; // el borde de foco solo se muestra con teclado
    pointers.current.set(e.pointerId, p);
    const capture = () => stage.current!.setPointerCapture(e.pointerId);

    if (pointers.current.size === 2) {
      const cur = latest.current.layers.find((l) => l.id === latest.current.selectedId);
      if (cur) { capture(); startPinch(cur); setBusy(true); }
      return;
    }
    if (pointers.current.size > 2) return;

    const target = hit(p, touch);
    if (!target) { props.onSelect(null); return; }
    capture();
    stage.current!.focus({ preventScroll: true });
    const { layer } = target;
    const flat = unproject(mockup, p);
    if (target.kind === 'rotate') {
      gesture.current = { type: 'rotate', pointer: e.pointerId, layer, a0: Math.atan2(flat.y - layer.y, flat.x - layer.x) - layer.rot };
    } else if (target.kind === 'scale') {
      const anchor = layerPoint(layer, -target.h.u, -target.h.v);
      const corner = layerPoint(layer, target.h.u, target.h.v);
      const len = Math.hypot(corner.x - anchor.x, corner.y - anchor.y);
      const dir = { x: (corner.x - anchor.x) / len, y: (corner.y - anchor.y) / len };
      const d0 = Math.max(6, (flat.x - anchor.x) * dir.x + (flat.y - anchor.y) * dir.y);
      gesture.current = { type: 'scale', pointer: e.pointerId, layer, anchor, dir, d0 };
    } else {
      if (layer.id !== selectedId) props.onSelect(layer.id);
      gesture.current = { type: 'move', pointer: e.pointerId, start: flat, layer };
    }
    setBusy(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const p = toStage(e);
    const g = gesture.current;
    if (!pointers.current.has(e.pointerId)) {
      if (e.pointerType === 'mouse') {
        const t = hit(p, false);
        stage.current!.style.cursor = !t ? '' : t.kind === 'rotate' ? 'grab' : t.kind === 'layer' ? 'move' : cursorFor(mockup, t.layer, t.h);
      }
      return;
    }
    pointers.current.set(e.pointerId, p);
    if (!g) return;

    if (g.type === 'pinch') {
      if (pointers.current.size < 2) return;
      const [a, b] = [...pointers.current.values()];
      const f = clampScale(g.layer, Math.hypot(b.x - a.x, b.y - a.y) / g.dist);
      const rot = snapAngle(g.layer.rot + Math.atan2(b.y - a.y, b.x - a.x) - g.angle);
      const from = unproject(mockup, g.mid), to = unproject(mockup, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
      const c = keepOnProduct(mockup, { x: g.layer.x + to.x - from.x, y: g.layer.y + to.y - from.y });
      props.onLive({ ...g.layer, ...c, w: g.layer.w * f, h: g.layer.h * f, rot });
      return;
    }
    if (g.pointer !== e.pointerId) return;
    const flat = unproject(mockup, p);
    if (g.type === 'move') {
      const c = keepOnProduct(mockup, { x: g.layer.x + flat.x - g.start.x, y: g.layer.y + flat.y - g.start.y });
      const { x, y } = mockup.start;
      const next: { x?: number; y?: number } = {};
      if (!e.altKey) {
        if (Math.abs(c.x - x) < SNAP) next.x = c.x = x;
        if (Math.abs(c.y - y) < SNAP) next.y = c.y = y;
      }
      setGuides(next);
      props.onLive({ ...g.layer, ...c });
    } else if (g.type === 'scale') {
      const d = (flat.x - g.anchor.x) * g.dir.x + (flat.y - g.anchor.y) * g.dir.y;
      const f = clampScale(g.layer, d / g.d0);
      props.onLive({
        ...g.layer, w: g.layer.w * f, h: g.layer.h * f,
        x: g.anchor.x + (g.layer.x - g.anchor.x) * f, y: g.anchor.y + (g.layer.y - g.anchor.y) * f
      });
    } else {
      const a = Math.atan2(flat.y - g.layer.y, flat.x - g.layer.x) - g.a0;
      props.onLive({ ...g.layer, rot: snapAngle(a, e.altKey) });
    }
  };

  const endPointer = (e: React.PointerEvent) => {
    if (!pointers.current.delete(e.pointerId)) return;
    const g = gesture.current;
    if (!g) return;
    if (g.type === 'pinch' && pointers.current.size === 1) {
      // Queda un dedo: sigue moviendo sin saltos
      const cur = latest.current.layers.find((l) => l.id === g.layer.id);
      const [[id, p]] = [...pointers.current.entries()];
      if (cur) gesture.current = { type: 'move', pointer: id, start: unproject(mockup, p), layer: cur };
      return;
    }
    if (pointers.current.size) return;
    gesture.current = null;
    setBusy(false);
    setGuides({});
    // Al agrandar desde una esquina el centro pudo salir del producto: se devuelve a la zona visible
    const cur = latest.current.layers.find((l) => l.id === g.layer.id);
    if (cur) {
      const c = keepOnProduct(mockup, cur);
      if (c.x !== cur.x || c.y !== cur.y) props.onLive({ ...cur, ...c });
    }
    props.onCommit();
  };

  const rot = selected && rotatePoint(mockup, selected, ROTATE_GAP * unit);
  const rotBase = selected && rot && project(mockup, layerPoint(selected, 0, rot.side));

  return (
    <div
      ref={stage}
      className={`pz-stage ${busy ? 'is-busy' : ''} ${dropping ? 'is-dropping' : ''}`}
      tabIndex={0}
      role="application"
      aria-label={`Editor sobre ${mockup.name}. Selecciona un diseño para moverlo, agrandarlo o girarlo. Con teclado: flechas para mover, más y menos para el tamaño, coma y punto para girar, Suprimir para eliminar.`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      onDoubleClick={() => selected?.kind === 'text' && props.onEditText()}
      onKeyDown={(e) => { delete stage.current!.dataset.pointer; props.onKey(e); }}
      onBlur={() => { delete stage.current!.dataset.pointer; }}
      onDragOver={(e) => { e.preventDefault(); setDropping(true); }}
      onDragLeave={() => setDropping(false)}
      onDrop={(e) => { e.preventDefault(); setDropping(false); if (e.dataTransfer.files.length) props.onFiles(e.dataTransfer.files); }}
    >
      {mockup.colors.map((c) => (
        <img
          key={`${mockup.id}-${c.id}`}
          src={mockupImage(mockup, c.id)}
          alt={c.id === colorId ? `${mockup.name}, ${c.name}` : ''}
          aria-hidden={c.id !== colorId}
          className={`pz-photo ${c.id === colorId ? 'is-active' : ''}`}
          fetchPriority={c.id === colorId ? 'high' : 'low'}
          draggable={false}
        />
      ))}
      <canvas ref={canvas} className="pz-art" aria-hidden="true" />

      <svg className="pz-overlay" viewBox="0 0 1000 1000" aria-hidden="true">
        {guides.x !== undefined && <line className="pz-guide" x1={project(mockup, { x: guides.x, y: 0 }).x} x2={project(mockup, { x: guides.x, y: 0 }).x} y1={mockup.area.y0} y2={mockup.area.y1} />}
        {guides.y !== undefined && <line className="pz-guide" x1={mockup.area.x0} x2={mockup.area.x1} y1={guides.y} y2={guides.y} />}
        {selected && <polygon className="pz-frame" points={outline(mockup, selected)} />}
        {rot && rotBase && <line className="pz-stem" x1={rotBase.x} y1={rotBase.y} x2={rot.p.x} y2={rot.p.y} />}
        {selected && HANDLES.map((h) => {
          const p = handlePoint(mockup, selected, h.u, h.v);
          const corner = h.u !== 0 && h.v !== 0;
          // Los laterales se ocultan si el diseño es muy chico, para no tapar las esquinas
          if (!corner && Math.min(selected.w, selected.h) < 60 * unit) return null;
          return <circle key={h.id} className="pz-handle" data-handle={h.id} cx={p.x} cy={p.y} r={(corner ? 7.5 : 5.5) * unit} />;
        })}
      </svg>
      {rot && (
        <span className="pz-rotate" data-handle="rotate" style={{ left: `${rot.p.x / 10}%`, top: `${rot.p.y / 10}%` }} aria-hidden="true">
          <RotateCw size={14} strokeWidth={2.5} />
        </span>
      )}
      {dropping && <div className="pz-drop">Suelta tu imagen aquí</div>}
    </div>
  );
};

/** Flecha del mouse según la dirección real del control (con giro y curva incluidos). */
function cursorFor(m: Mockup, l: Layer, h: { u: number; v: number }) {
  const a = handlePoint(m, l, h.u, h.v), b = handlePoint(m, l, -h.u, -h.v);
  const deg = ((Math.atan2(a.y - b.y, a.x - b.x) * 180) / Math.PI + 360) % 180;
  return deg < 22.5 || deg >= 157.5 ? 'ew-resize' : deg < 67.5 ? 'nwse-resize' : deg < 112.5 ? 'ns-resize' : 'nesw-resize';
}
