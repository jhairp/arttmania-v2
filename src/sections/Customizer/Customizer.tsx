import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BringToFront, Copy, ImageUp, Loader2, MessageCircle, Minus, Pencil, Plus, Redo2, Replace, Trash2, Type, Undo2, Upload } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { clampQuantity, getLimits, stepQuantity } from '../../data/promotions';
import { buildDesignQuoteUrl } from '../../services/whatsapp';
import { ACCEPTED_TYPES, assetFromFile, ensureFonts, newId, TEXT_FONTS } from './editor/assets';
import { EditorStage } from './editor/EditorStage';
import { clampScale, keepOnProduct } from './editor/geometry';
import { loadImage, MockupMaps, measureText, renderFinal, textSize } from './editor/render';
import type { Asset, DesignDoc, Layer, TextLayer } from './editor/types';
import { useHistory } from './editor/useHistory';
import { DEMO_LOGO, Mockup, MOCKUPS, mockupImage, mockupMask, mockupRelief } from './mockups';
import { QuoteDialog, QuoteState } from './QuoteDialog';
import { saveDesign } from './quote';
import './Customizer.css';

// Si un producto se oculta o elimina en el administrador, deja de ofrecerse aquí.
// La camisa todavía no está en el catálogo, así que se muestra siempre.
const AVAILABLE = MOCKUPS.filter((m) => m.id === 'camisa' || PRODUCTS.some((p) => p.id === m.id));
const PRODUCT_LIST = AVAILABLE.length ? AVAILABLE : MOCKUPS;

const DEMO_ASSET = 'colibri';
const TEXT_COLORS = ['#FFFFFF', '#141517', '#C4161F', '#F7C816', '#12854A', '#0F4FC4', '#E600A9'];
const NEW_TEXT = 'Tu texto';

const findMockup = (id: string) => MOCKUPS.find((m) => m.id === id) ?? PRODUCT_LIST[0];

const demoLayer = (m: Mockup): Layer => ({
  id: 'colibri', kind: 'image', assetId: DEMO_ASSET, demo: true, rot: 0, ...m.start, h: (m.start.w * DEMO_LOGO.h) / DEMO_LOGO.w
});

/** Un diseño nuevo entra con un tamaño parecido al del colibrí, sea ancho o alto. */
const fitNew = (m: Mockup, ratio: number) => {
  const w = Math.min(m.start.w, m.start.w * 1.05 * ratio);
  return { x: m.start.x, y: m.start.y, w, h: w / ratio, rot: 0 };
};

/** Al cambiar de producto, cada diseño conserva su lugar y tamaño relativos. */
const moveToMockup = (l: Layer, from: Mockup, to: Mockup): Layer => {
  const k = to.start.w / from.start.w;
  const c = keepOnProduct(to, { x: to.start.x + (l.x - from.start.x) * k, y: to.start.y + (l.y - from.start.y) * k });
  return { ...l, ...c, w: l.w * k, h: l.h * k };
};

const initialDoc: DesignDoc = {
  mockupId: PRODUCT_LIST[0].id, colorId: PRODUCT_LIST[0].colors[0].id, layers: [demoLayer(PRODUCT_LIST[0])]
};

export const Customizer: React.FC<{ titleAs?: 'h1' | 'h2' }> = ({ titleAs: TitleTag = 'h2' }) => {
  const history = useHistory<DesignDoc>(initialDoc);
  const { state: doc, current, live, commit, set } = history;
  const mockup = findMockup(doc.mockupId);
  const color = mockup.colors.find((c) => c.id === doc.colorId) ?? mockup.colors[0];

  const assets = useRef(new Map<string, Asset>());
  const [maps, setMaps] = useState<{ id: string; maps: MockupMaps } | null>(null);
  const [paintKey, setPaintKey] = useState(0);
  const repaint = useCallback(() => setPaintKey((n) => n + 1), []);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = doc.layers.find((l) => l.id === selectedId) ?? null;
  const [size, setSize] = useState(mockup.sizes[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [reading, setReading] = useState(false);
  const [quote, setQuote] = useState<QuoteState | null>(null);
  const savedQuote = useRef<{ key: string; link: string } | null>(null);

  const fileInput = useRef<HTMLInputElement>(null);
  const textInput = useRef<HTMLTextAreaElement>(null);
  const replaceId = useRef<string | null>(null);

  const limitsOf = useMemo(() => PRODUCTS.find((p) => p.id === mockup.id) ?? { price: 0 }, [mockup]);
  const safeQuantity = clampQuantity(limitsOf, quantity);

  useEffect(() => {
    loadImage(DEMO_LOGO.src).then((img) => {
      assets.current.set(DEMO_ASSET, { id: DEMO_ASSET, name: DEMO_LOGO.name, drawable: img, w: DEMO_LOGO.w, h: DEMO_LOGO.h });
      repaint();
    }).catch(() => {});
  }, [repaint]);

  useEffect(() => {
    let alive = true;
    Promise.all([loadImage(mockupMask(mockup)), loadImage(mockupRelief(mockup))])
      .then(([mask, relief]) => { if (alive) setMaps({ id: mockup.id, maps: { mask, relief } }); })
      .catch(() => {});
    return () => { alive = false; };
  }, [mockup]);

  // Deshacer puede cambiar de producto: la talla y la cantidad se ajustan al que quedó
  useEffect(() => {
    setSize((s) => (mockup.sizes.includes(s) ? s : mockup.sizes[0] ?? ''));
    setQuantity((q) => clampQuantity(PRODUCTS.find((p) => p.id === mockup.id) ?? { price: 0 }, q));
  }, [mockup]);

  const setLayers = useCallback((layers: Layer[]) => set({ ...current.current, layers }), [set, current]);
  const liveLayer = useCallback((layer: Layer) => {
    const d = current.current;
    live({ ...d, layers: d.layers.map((l) => (l.id === layer.id ? layer : l)) });
  }, [live, current]);

  const chooseProduct = (next: Mockup) => {
    if (next.id === mockup.id) return;
    commit();
    const sameColor = next.colors.find((c) => c.id === doc.colorId) ?? next.colors[0];
    set({ mockupId: next.id, colorId: sameColor.id, layers: current.current.layers.map((l) => moveToMockup(l, mockup, next)) });
  };

  // ---- Imágenes ----------------------------------------------------------
  const pickFile = (replacing: string | null) => { replaceId.current = replacing; fileInput.current?.click(); };

  const addFile = useCallback(async (file: File, replacing: string | null) => {
    setError('');
    setReading(true);
    try {
      const asset = await assetFromFile(file);
      assets.current.set(asset.id, asset);
      const d = current.current;
      const m = findMockup(d.mockupId);
      const ratio = asset.w / asset.h;
      const old = d.layers.find((l) => l.id === replacing) ?? d.layers.find((l) => l.kind === 'image' && l.demo);
      if (old) {
        // Ocupa el lugar del anterior: mismo centro, giro y tamaño aproximado
        const k = Math.sqrt((old.w * old.h) / ratio);
        const layer: Layer = { id: newId(), kind: 'image', assetId: asset.id, x: old.x, y: old.y, rot: old.rot, w: k * ratio, h: k };
        const f = clampScale(layer, Math.min(1, (m.area.x1 - m.area.x0) / layer.w, (m.area.y1 - m.area.y0) / layer.h));
        const fitted = { ...layer, w: layer.w * f, h: layer.h * f };
        setLayers(d.layers.map((l) => (l === old ? fitted : l)));
        setSelectedId(fitted.id);
      } else {
        const layer: Layer = { id: newId(), kind: 'image', assetId: asset.id, ...fitNew(m, ratio) };
        setLayers([...d.layers, layer]);
        setSelectedId(layer.id);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No pudimos abrir esa imagen. Prueba con otro archivo.');
    } finally {
      setReading(false);
    }
  }, [current, setLayers]);

  // ---- Texto -------------------------------------------------------------
  const addText = async () => {
    const font = TEXT_FONTS[0].css;
    await ensureFonts();
    const d = current.current;
    const m = findMockup(d.mockupId);
    const fs = m.start.w * 0.2;
    // Debajo del diseño principal para que no lo tape
    const below = d.layers.length ? Math.max(...d.layers.map((l) => l.y + l.h / 2)) + fs * 0.8 : m.start.y;
    const layer: TextLayer = {
      id: newId(), kind: 'text', text: NEW_TEXT, font, rot: 0,
      color: lightColor(color.hex) ? '#141517' : '#FFFFFF',
      ...keepOnProduct(m, { x: m.start.x, y: Math.min(below, m.area.y1 - fs) }), ...measureText(NEW_TEXT, font, fs)
    };
    setLayers([...d.layers, layer]);
    setSelectedId(layer.id);
    window.setTimeout(() => { textInput.current?.focus(); textInput.current?.select(); }, 30);
  };

  const editText = (patch: Partial<Pick<TextLayer, 'text' | 'color' | 'font'>>, save = true) => {
    if (selected?.kind !== 'text') return;
    const next = { ...selected, ...patch };
    liveLayer({ ...next, ...measureText(next.text, next.font, textSize(selected)) });
    if (save) commit();
  };

  // ---- Acciones sobre el diseño seleccionado -------------------------------
  const removeSelected = () => { if (selected) { setLayers(doc.layers.filter((l) => l !== selected)); setSelectedId(null); } };
  const duplicateSelected = () => {
    if (!selected) return;
    const copy: Layer = { ...selected, id: newId(), ...keepOnProduct(mockup, { x: selected.x + 32, y: selected.y + 32 }) };
    setLayers([...doc.layers, copy]);
    setSelectedId(copy.id);
  };
  const bringToFront = () => { if (selected) setLayers([...doc.layers.filter((l) => l !== selected), selected]); };

  const onKey = (e: React.KeyboardEvent) => {
    const mod = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();
    if (mod && key === 'z') { e.preventDefault(); (e.shiftKey ? history.redo : history.undo)(); return; }
    if (mod && key === 'y') { e.preventDefault(); history.redo(); return; }
    if (e.key === 'Escape') { setSelectedId(null); return; }
    if (!selected) return;
    if (mod && key === 'd') { e.preventDefault(); duplicateSelected(); return; }
    if (mod) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removeSelected(); return; }
    const step = e.shiftKey ? 20 : 4;
    const move: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    let next: Layer | null = null;
    if (move[e.key]) next = { ...selected, ...keepOnProduct(mockup, { x: selected.x + move[e.key][0], y: selected.y + move[e.key][1] }) };
    else if (e.key === '+' || e.key === '-') { const f = clampScale(selected, e.key === '+' ? 1.05 : 1 / 1.05); next = { ...selected, w: selected.w * f, h: selected.h * f }; }
    else if (e.key === ',' || e.key === '.') next = { ...selected, rot: selected.rot + ((e.key === ',' ? -1 : 1) * Math.PI) / 36 };
    if (next) { e.preventDefault(); liveLayer(next); commit(); }
  };

  // ---- Cotización ----------------------------------------------------------
  const quoteNow = async () => {
    if (quote) return;
    commit();
    setSelectedId(null);
    const d = current.current;
    const info = { product: mockup.name, color: color.name, size: size || undefined, quantity: safeQuantity };
    setQuantity(safeQuantity);
    setQuote({ status: 'saving' });
    let preview: QuoteState['preview'];
    try {
      const [photo, mask, relief] = await Promise.all([
        loadImage(mockupImage(mockup, color.id)), loadImage(mockupMask(mockup)), loadImage(mockupRelief(mockup))
      ]);
      const blob = await renderFinal(mockup, photo, { mask, relief }, d.layers, assets.current);
      preview = { blob, url: URL.createObjectURL(blob) };
      setQuote({ status: 'saving', preview });
      const key = JSON.stringify([d, size, safeQuantity]);
      const link = savedQuote.current?.key === key
        ? savedQuote.current.link
        : await saveDesign(d, mockup, { size, quantity: safeQuantity }, assets.current, blob);
      savedQuote.current = { key, link };
      const whatsappUrl = buildDesignQuoteUrl({ ...info, link });
      setQuote((q) => q && { status: 'ready', preview, link, whatsappUrl });
      // Si el navegador bloquea la ventana, queda el botón «Abrir WhatsApp»
      window.open(whatsappUrl, '_blank', 'noopener');
    } catch (e) {
      console.error('No se pudo guardar el diseño', e);
      setQuote((q) => q && { status: 'failed', preview, whatsappUrl: buildDesignQuoteUrl(info) });
    }
  };
  const closeQuote = () => { if (quote?.preview) URL.revokeObjectURL(quote.preview.url); setQuote(null); };

  const hasDemo = doc.layers.some((l) => l.kind === 'image' && l.demo);
  const limits = getLimits(limitsOf);

  return (
    <section id="personalizador" className="section-padding pz">
      <div className="container">
        <header className="pz-head">
          <TitleTag className="section-title">Personaliza tu producto</TitleTag>
          <p>Sube tu diseño, acomódalo sobre el producto y pide tu cotización por WhatsApp.</p>
        </header>

        <div className="pz-products" role="group" aria-label="Producto">
          {PRODUCT_LIST.map((m) => (
            <button key={m.id} type="button" className="pz-product" aria-pressed={m.id === mockup.id} onClick={() => chooseProduct(m)}>
              <img src={mockupImage(m, m.colors[0].id)} alt="" width={72} height={72} loading="lazy" />
              <span>{m.name}</span>
            </button>
          ))}
        </div>

        <div className="pz-layout">
          <div className="pz-main">
            <div className="pz-bar">
              <div className="pz-bar-group">
                <button type="button" className="pz-tool" onClick={history.undo} disabled={!history.canUndo} title="Deshacer" aria-label="Deshacer"><Undo2 size={18} /></button>
                <button type="button" className="pz-tool" onClick={history.redo} disabled={!history.canRedo} title="Rehacer" aria-label="Rehacer"><Redo2 size={18} /></button>
              </div>
              {selected ? (
                <div className="pz-bar-group" role="group" aria-label="Diseño seleccionado">
                  {selected.kind === 'image'
                    ? <button type="button" className="pz-tool" onClick={() => pickFile(selected.id)}><Replace size={17} /><span>Reemplazar</span></button>
                    : <button type="button" className="pz-tool" onClick={() => textInput.current?.focus()}><Pencil size={17} /><span>Editar</span></button>}
                  <button type="button" className="pz-tool" onClick={duplicateSelected}><Copy size={17} /><span>Duplicar</span></button>
                  {doc.layers.length > 1 && <button type="button" className="pz-tool" onClick={bringToFront}><BringToFront size={17} /><span>Al frente</span></button>}
                  <button type="button" className="pz-tool is-danger" onClick={removeSelected}><Trash2 size={17} /><span>Eliminar</span></button>
                </div>
              ) : <span className="pz-hint">{doc.layers.length ? 'Toca el diseño para editarlo' : 'Sube una imagen o agrega texto'}</span>}
            </div>
            <EditorStage
              mockup={mockup} colorId={color.id} layers={doc.layers} assets={assets.current}
              maps={maps?.id === mockup.id ? maps.maps : null} paintKey={paintKey} selectedId={selected?.id ?? null}
              onSelect={setSelectedId} onLive={liveLayer} onCommit={commit} onKey={onKey}
              onEditText={() => textInput.current?.focus()} onFiles={(f) => addFile(f[0], null)}
            />
          </div>

          <div className="pz-panel">
            <div className="pz-add">
              <button type="button" className="btn btn-primary" onClick={() => pickFile(null)} disabled={reading}>
                {reading ? <Loader2 className="pz-spin" size={18} /> : <Upload size={18} />}<span>Sube tu diseño</span>
              </button>
              <button type="button" className="btn btn-secondary" onClick={addText}><Type size={18} /><span>Agregar texto</span></button>
              <input
                ref={fileInput} type="file" accept={ACCEPTED_TYPES.join(',')} hidden
                onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) addFile(f, replaceId.current); }}
              />
            </div>
            {error ? <p className="pz-error" role="alert">{error}</p>
              : hasDemo && <p className="pz-note"><ImageUp size={15} /> El colibrí es una muestra. Tu imagen ocupará su lugar.</p>}

            {selected?.kind === 'text' && (
              <div className="pz-text">
                <textarea
                  ref={textInput} rows={2} maxLength={120} aria-label="Texto" value={selected.text}
                  onChange={(e) => editText({ text: e.target.value }, false)} onBlur={commit}
                />
                <div className="pz-fonts" role="group" aria-label="Tipografía">
                  {TEXT_FONTS.map((f) => (
                    <button key={f.id} type="button" aria-pressed={selected.font === f.css} style={{ fontFamily: f.css }} onClick={() => editText({ font: f.css })}>{f.name}</button>
                  ))}
                </div>
                <div className="pz-swatches is-small" role="group" aria-label="Color del texto">
                  {TEXT_COLORS.map((c) => (
                    <button key={c} type="button" className="pz-swatch" aria-pressed={selected.color.toUpperCase() === c} aria-label={`Color ${c}`} style={{ background: c }} onClick={() => editText({ color: c })} />
                  ))}
                  <label className="pz-swatch is-custom" title="Otro color">
                    <input type="color" aria-label="Otro color" value={selected.color} onChange={(e) => editText({ color: e.target.value }, false)} onBlur={commit} />
                  </label>
                </div>
              </div>
            )}

            <div className="pz-field">
              <div className="pz-label"><span>Color</span><strong>{color.name}</strong></div>
              <div className="pz-swatches" role="group" aria-label="Color del producto">
                {mockup.colors.map((c) => (
                  <button
                    key={c.id} type="button" className="pz-swatch" aria-pressed={c.id === color.id} aria-label={c.name} title={c.name}
                    style={{ background: c.hex2 ? `linear-gradient(135deg, ${c.hex} 50%, ${c.hex2} 50%)` : c.hex }}
                    onClick={() => c.id !== color.id && set({ ...current.current, colorId: c.id })}
                  />
                ))}
              </div>
            </div>

            {mockup.sizes.length > 0 && (
              <div className="pz-field">
                <div className="pz-label"><span>{mockup.sizes.includes('S') ? 'Talla' : 'Tamaño'}</span></div>
                <div className="pz-sizes" role="group" aria-label="Talla">
                  {mockup.sizes.map((s) => <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>)}
                </div>
                {mockup.sizes.includes('S') && <p className="pz-note">¿Necesitas XL o XXL? Consúltanos por WhatsApp.</p>}
              </div>
            )}

            <div className="pz-field">
              <div className="pz-label"><label htmlFor="pz-qty">Cantidad</label></div>
              <div className="pz-qty">
                <button type="button" aria-label="Menos" disabled={safeQuantity <= limits.min} onClick={() => setQuantity(stepQuantity(limitsOf, quantity, -1))}><Minus size={17} /></button>
                <input
                  id="pz-qty" type="number" inputMode="numeric" min={limits.min} max={limits.max} step={limits.step} value={quantity || ''}
                  onChange={(e) => setQuantity(Math.min(limits.max, Math.max(0, parseInt(e.target.value, 10) || 0)))} onBlur={() => setQuantity(safeQuantity)}
                />
                <button type="button" aria-label="Más" disabled={safeQuantity >= limits.max} onClick={() => setQuantity(stepQuantity(limitsOf, quantity, 1))}><Plus size={17} /></button>
              </div>
            </div>

            <button type="button" className="btn btn-whatsapp pz-quote" onClick={quoteNow}><MessageCircle size={19} /><span>Cotizar por WhatsApp</span></button>
          </div>
        </div>
      </div>
      {quote && <QuoteDialog state={quote} onClose={closeQuote} />}
    </section>
  );
};

function lightColor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 150;
}
