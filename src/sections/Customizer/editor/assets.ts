import type { Asset } from './types';

export const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
export const MAX_FILE_BYTES = 15 * 1024 * 1024;
const MAX_PREVIEW_SIDE = 2000;

export const newId = () => Math.random().toString(36).slice(2, 10);

/** Lee la imagen del cliente. El archivo original se guarda intacto; en pantalla se usa una copia liviana. */
export async function assetFromFile(file: File): Promise<Asset> {
  if (!ACCEPTED_TYPES.includes(file.type)) throw new Error('Ese formato no se puede usar. Sube una imagen PNG, JPG, WEBP o SVG.');
  if (file.size > MAX_FILE_BYTES) throw new Error('La imagen pesa más de 15 MB. Elige una más liviana.');
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error('No pudimos abrir esa imagen. Prueba con otro archivo.'));
      i.src = url;
    });
    let w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) { w = 1000; h = 1000; } // SVG sin medidas
    const svg = file.type === 'image/svg+xml';
    const k = svg ? MAX_PREVIEW_SIDE / Math.max(w, h) : Math.min(1, MAX_PREVIEW_SIDE / Math.max(w, h));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w * k));
    canvas.height = Math.max(1, Math.round(h * k));
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { id: newId(), name: file.name, file, drawable: canvas, w, h };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export const TEXT_FONTS = [
  { id: 'moderna', name: 'Moderna', css: "'Outfit', sans-serif", family: 'Outfit' },
  { id: 'impacto', name: 'Impacto', css: "'Anton', sans-serif", family: 'Anton' },
  { id: 'cursiva', name: 'Cursiva', css: "'Pacifico', cursive", family: 'Pacifico' },
  { id: 'manuscrita', name: 'Manuscrita', css: "'Caveat', cursive", family: 'Caveat' }
];

/** Descarga las tipografías solo cuando alguien agrega texto. */
let fontsRequested = false;
export async function ensureFonts(css?: string) {
  if (!fontsRequested) {
    fontsRequested = true;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@700&family=Pacifico&display=swap';
    const ready = new Promise<void>((r) => { link.onload = () => r(); link.onerror = () => r(); });
    document.head.appendChild(link);
    await ready;
  }
  const fonts = css ? [css] : TEXT_FONTS.map((f) => f.css);
  await Promise.all(fonts.map((f) => document.fonts.load(`700 40px ${f}`).catch(() => [])));
}
