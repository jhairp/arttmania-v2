// Endpoint serverless de Vercel (/api/disenos-subir): autoriza al navegador a subir un diseño del personalizador.
// Los archivos van directo a Vercel Blob (privado), por eso admite originales de hasta 15 MB.
// Cada diseño ocupa su carpeta: disenos/<id>/vista.jpg, original-N.<ext> y config.json. Nada se puede sobrescribir.
// Necesita BLOB_READ_WRITE_TOKEN (se crea al conectar el Blob al proyecto en Vercel).
import { createHash } from 'node:crypto';
import { handleUpload } from '@vercel/blob/client';

const MB = 1024 * 1024;
const RULES = [
  { file: /^vista\.jpg$/, types: ['image/jpeg'], max: 4 * MB },
  { file: /^original-\d{1,2}\.(png|jpg|webp|svg)$/, types: ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'], max: 15 * MB },
  { file: /^config\.json$/, types: ['application/json'], max: MB / 4 }
];
const MAX_PER_HOUR = 80; // archivos por visitante (unas 25 cotizaciones)

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

/** Límite por visitante con la misma base del contador de visitas. Si no está disponible, no bloquea. */
export async function tooMany(req, scope, max) {
  if (!REDIS_URL || !REDIS_TOKEN) return false;
  try {
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const hour = Math.floor(Date.now() / 3600000);
    const key = `arttmania:${scope}:${hour}:${createHash('sha256').update(ip).digest('hex').slice(0, 16)}`;
    const response = await fetch(`${REDIS_URL}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
      body: JSON.stringify([['INCR', key], ['EXPIRE', key, 3600]])
    });
    const [count] = await response.json();
    return Number(count?.result) > max;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).json({ error: 'El almacenamiento de diseños no está configurado' });

  // Solo desde la propia web
  try {
    if (new URL(req.headers.origin || '').host !== req.headers.host) throw new Error();
  } catch {
    return res.status(403).json({ error: 'Origen no permitido' });
  }
  if (await tooMany(req, 'subidas', MAX_PER_HOUR)) return res.status(429).json({ error: 'Demasiados envíos. Intenta más tarde.' });

  try {
    const result = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        const [, file] = /^disenos\/[a-f0-9]{24}\/([a-z0-9.-]+)$/.exec(pathname) || [];
        const rule = file && RULES.find((r) => r.file.test(file));
        if (!rule) throw new Error('Archivo no permitido');
        return {
          allowedContentTypes: rule.types,
          maximumSizeInBytes: rule.max,
          addRandomSuffix: false,
          allowOverwrite: false,
          validUntil: Date.now() + 10 * 60 * 1000
        };
      }
    });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
}
