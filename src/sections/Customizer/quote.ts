import type { DesignDoc, Asset } from './editor/types';
import type { Mockup } from './mockups';
import { TEXT_FONTS } from './editor/assets';

export interface QuoteChoice { size: string; quantity: number }

const EXTENSIONS: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg' };

const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');
const round = (n: number) => Math.round(n * 1000) / 1000;

/**
 * Guarda en el servidor la imagen final, los archivos originales y la configuración.
 * Devuelve el enlace único del diseño. La configuración se sube al final: si algo falla antes, el enlace no existe.
 */
export async function saveDesign(
  doc: DesignDoc, mockup: Mockup, choice: QuoteChoice, assets: Map<string, Asset>, preview: Blob
): Promise<string> {
  const { upload } = await import('@vercel/blob/client');
  const id = randomId();
  const put = (name: string, body: Blob, contentType: string) =>
    upload(`disenos/${id}/${name}`, body, { access: 'private', handleUploadUrl: '/api/disenos-subir', contentType });

  const used = [...new Set(doc.layers.flatMap((l) => (l.kind === 'image' ? [l.assetId] : [])))]
    .map((a) => assets.get(a))
    .filter((a): a is Asset & { file: File } => Boolean(a?.file));
  const files = used.map((a, i) => ({ asset: a, name: `original-${i}.${EXTENSIONS[a.file.type]}` }));

  await Promise.all([
    put('vista.jpg', preview, 'image/jpeg'),
    ...files.map((f) => put(f.name, f.asset.file, f.asset.file.type))
  ]);

  const config = {
    version: 1,
    creado: new Date().toISOString(),
    producto: mockup.name,
    productoId: mockup.id,
    color: mockup.colors.find((c) => c.id === doc.colorId)?.name ?? '',
    colorId: doc.colorId,
    talla: choice.size,
    cantidad: choice.quantity,
    archivos: files.map((f) => ({ archivo: f.name, nombre: f.asset.name.slice(0, 120), tipo: f.asset.file.type })),
    // Posición y tamaño en una cuadrícula de 1000 x 1000 sobre la foto; giro en grados
    capas: doc.layers.map((l) => ({
      tipo: l.kind === 'text' ? 'texto' : l.demo ? 'colibri' : 'imagen',
      x: round(l.x), y: round(l.y), ancho: round(l.w), alto: round(l.h), giro: round((l.rot * 180) / Math.PI),
      ...(l.kind === 'text'
        ? { texto: l.text, color: l.color, fuente: TEXT_FONTS.find((f) => f.css === l.font)?.name ?? '' }
        : { archivo: files.find((f) => f.asset.id === l.assetId)?.name })
    }))
  };
  await put('config.json', new Blob([JSON.stringify(config)], { type: 'application/json' }), 'application/json');
  return `${window.location.origin}/d/${id}`;
}
