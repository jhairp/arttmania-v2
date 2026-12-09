// Endpoint serverless de Vercel (/api/visits): contador de visitantes únicos.
// GET  -> devuelve el total actual.
// POST -> suma 1 (el navegador solo lo llama la primera vez que visita el sitio).
// Guarda el número en Upstash Redis (integración gratuita del Marketplace de Vercel).
// Si no hay base de datos configurada o falla, responde { count: null } y el contador no se muestra.

const KEY = 'arttmania:visitas';

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(command) {
  const response = await fetch(`${REDIS_URL}/${command}/${KEY}`, {
    headers: { Authorization: `Bearer ${REDIS_TOKEN}` }
  });
  if (!response.ok) throw new Error(`Redis ${response.status}`);
  const data = await response.json();
  return Number(data.result) || 0;
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (!REDIS_URL || !REDIS_TOKEN) {
    res.status(200).json({ count: null });
    return;
  }

  try {
    const count = await redis(req.method === 'POST' ? 'incr' : 'get');
    res.status(200).json({ count });
  } catch {
    res.status(200).json({ count: null });
  }
}
