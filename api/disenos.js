// Página de cada diseño del personalizador: /d/<id> (vercel.json la dirige aquí).
//   /d/<id>             página con la imagen final y los datos del pedido
//   /d/<id>/vista.jpg   imagen final (también es la vista previa en WhatsApp)
//   /d/<id>/original/N  archivo original del cliente: solo con la clave del equipo (DISENOS_CLAVE)
import { createHmac, timingSafeEqual } from 'node:crypto';
import { Readable } from 'node:stream';
import { get } from '@vercel/blob';
import { tooMany } from './disenos-subir.js';

const COOKIE = 'arttmania_equipo';
const DAYS = 30;
const TYPES = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml' };

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const same = (a, b) => {
  const [x, y] = [a, b].map((v) => createHmac('sha256', 'comparar').update(String(v)).digest());
  return timingSafeEqual(x, y);
};
const sign = (expires) => createHmac('sha256', process.env.DISENOS_CLAVE).update(`equipo:${expires}`).digest('hex');

function isTeam(req) {
  if (!process.env.DISENOS_CLAVE) return false;
  const value = (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const [expires, signature] = (value || '').split('.');
  return Number(expires) > Date.now() && same(signature, sign(expires));
}

const read = (id, file) => get(`disenos/${id}/${file}`, { access: 'private' });

async function send(res, id, file, headers) {
  const blob = await read(id, file);
  if (!blob?.stream) return notFound(res);
  res.statusCode = 200;
  for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  await new Promise((resolve, reject) => {
    Readable.fromWeb(blob.stream).on('error', reject).pipe(res).on('finish', resolve).on('error', reject);
  });
}

function html(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
  res.end(`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<style>
*{box-sizing:border-box}body{margin:0;background:#191A1C;color:#F1F1F1;font:16px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
main{max-width:1040px;margin:0 auto;padding:1.25rem;display:grid;gap:1.75rem}
.logo{display:block;width:170px;height:auto}.foto{width:100%;height:auto;display:block;border-radius:16px;background:#E4E5E8}
h1{font-size:1.6rem;line-height:1.2;margin:0 0 1rem}h2{font-size:1.05rem;margin:2rem 0 .6rem}p{margin:.4rem 0;color:#C6C8CB}
dl{display:grid;grid-template-columns:auto 1fr;gap:.5rem 1.25rem;margin:0}dt{color:#A3A7AC}dd{margin:0;font-weight:600;overflow-wrap:anywhere;white-space:pre-line}
a.b,button{display:inline-block;padding:.75rem 1.1rem;margin:.3rem .4rem .3rem 0;border-radius:8px;border:1px solid #55585d;background:#242629;color:#F1F1F1;font:600 .95rem/1.2 inherit;text-decoration:none;cursor:pointer;overflow-wrap:anywhere}
input{width:100%;max-width:280px;padding:.7rem .8rem;border-radius:8px;border:1px solid #55585d;background:#080909;color:#F1F1F1;font-size:1rem}
label{display:block;margin-bottom:.35rem}summary{cursor:pointer;color:#C6C8CB;padding:.5rem 0}.error{color:#FF8A8A;font-weight:600}
.dot{display:inline-block;width:.85em;height:.85em;border-radius:50%;border:1px solid #888;vertical-align:-.08em;margin-right:.35em}
@media(min-width:800px){.cols{display:grid;grid-template-columns:1.25fr 1fr;gap:2.25rem;align-items:start}}
@media(max-width:799px){.cols{display:grid;gap:1.5rem}}
</style>${body}</main></body></html>`);
}

const notFound = (res) => html(res, 404, `<title>Diseño no encontrado | ARTTMANIA</title></head><body><main>
<a href="/"><img class="logo" src="/logo/art_mania.webp" alt="ARTTMANIA"></a><div><h1>No encontramos este diseño</h1>
<p>Revisa que el enlace esté completo o crea uno nuevo.</p><a class="b" href="/personalizador">Ir al personalizador</a></div>`);

function page(req, res, id, config, { wrongKey = false, status = 200 } = {}) {
  const origin = `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
  const list = (v) => (Array.isArray(v) ? v : []);
  const files = list(config.archivos).filter((f) => /^original-\d{1,2}\.(png|jpg|webp|svg)$/.test(f?.archivo));
  const texts = list(config.capas).filter((c) => c?.tipo === 'texto');
  const title = `Diseño personalizado: ${config.producto}`;
  // Texto corto que WhatsApp muestra junto a la foto del enlace
  const summary = [config.color && `Color: ${config.color}`, config.talla && `Talla: ${config.talla}`, config.cantidad && `Cantidad: ${config.cantidad}`]
    .filter(Boolean).join(' · ');
  const row = (k, v) => (v ? `<dt>${k}</dt><dd>${esc(v)}</dd>` : '');
  const created = new Date(config.creado);
  const date = Number.isNaN(+created) ? '' : created.toLocaleString('es-BO', { timeZone: 'America/La_Paz', dateStyle: 'long', timeStyle: 'short' });
  const color = (c) => (/^#[0-9a-f]{6}$/i.test(c) ? `<span class="dot" style="background:${c}"></span>${c}` : '');

  const team = isTeam(req)
    ? `<h2>Para producción</h2>
${files.length ? files.map((f, i) => `<a class="b" href="/d/${id}/original/${i}">Descargar ${esc(f.nombre)}</a>`).join('') : '<p>El cliente no subió imágenes propias.</p>'}
${texts.length ? `<dl>${texts.map((t) => `<dt>Texto</dt><dd>${esc(t.texto)}</dd><dt>Letra</dt><dd>${esc(t.fuente)} ${color(t.color)}</dd>`).join('')}</dl>` : ''}
<details><summary>Posición y tamaño exactos</summary><p>En una cuadrícula de 1000 x 1000 sobre la foto. El giro va en grados.</p><dl>
${list(config.capas).map((c) => `<dt>${esc(c.tipo)}</dt><dd>centro ${Number(c.x) || 0}, ${Number(c.y) || 0} · ${Number(c.ancho) || 0} x ${Number(c.alto) || 0} · giro ${Number(c.giro) || 0}°</dd>`).join('')}</dl></details>`
    : `<details${wrongKey ? ' open' : ''}><summary>Acceso del equipo ARTTMANIA</summary>
${process.env.DISENOS_CLAVE ? `<form method="post" action="/d/${id}">${wrongKey ? '<p class="error">La clave no es correcta.</p>' : ''}
<label for="clave">Clave del equipo</label><input id="clave" name="clave" type="password" autocomplete="current-password" required> <button>Entrar</button></form>`
    : '<p>Falta configurar la clave del equipo (DISENOS_CLAVE) en Vercel.</p>'}</details>`;

  html(res, status, `<title>${esc(title)} | ARTTMANIA</title>
<meta property="og:type" content="website"><meta property="og:site_name" content="ARTTMANIA"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(summary)}. Creado en el personalizador de ARTTMANIA."><meta property="og:url" content="${esc(origin)}/d/${id}">
<meta property="og:image" content="${esc(origin)}/d/${id}/vista.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1400"><meta property="og:image:height" content="1400">
<meta name="twitter:card" content="summary_large_image"></head><body><main>
<a href="/"><img class="logo" src="/logo/art_mania.webp" alt="ARTTMANIA"></a>
<div class="cols"><img class="foto" src="/d/${id}/vista.jpg" width="1400" height="1400" alt="${esc(title)}">
<div><h1>${esc(title)}</h1><dl>${row('Producto', config.producto)}${row('Color', config.color)}${row('Talla', config.talla)}${row('Cantidad', config.cantidad)}${row('Creado', date)}</dl>
<p><a class="b" href="/d/${id}/vista.jpg" download="diseno-${id.slice(0, 6)}.jpg">Descargar imagen final</a></p>
${team}</div></div>`);
}

const field = (req, name) => {
  const body = req.body;
  if (body && typeof body === 'object') return body[name];
  return new URLSearchParams(String(body || '')).get(name);
};

export default async function handler(req, res) {
  const { id, archivo } = req.query;
  if (!/^[a-f0-9]{24}$/.test(String(id))) return notFound(res);
  try {
    if (archivo === 'vista') return await send(res, id, 'vista.jpg', { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Robots-Tag': 'noindex' });

    const stored = await read(id, 'config.json');
    if (!stored?.stream) return notFound(res);
    const config = await new Response(stored.stream).json();

    if (archivo !== undefined) {
      if (!isTeam(req)) { res.statusCode = 303; res.setHeader('Location', `/d/${id}`); return res.end(); }
      const file = Array.isArray(config.archivos) && /^\d{1,2}$/.test(archivo) ? config.archivos[Number(archivo)] : null;
      const [, extension] = /^original-\d{1,2}\.(png|jpg|webp|svg)$/.exec(file?.archivo) || [];
      if (!extension) return notFound(res);
      const name = String(file.nombre || file.archivo);
      return await send(res, id, file.archivo, {
        'Content-Type': TYPES[extension],
        'Cache-Control': 'private, no-store',
        'Content-Security-Policy': "default-src 'none'; sandbox",
        // Siempre como descarga: un SVG de un desconocido nunca se abre dentro de la web
        'Content-Disposition': `attachment; filename="${name.replace(/[^\w.\- ]/g, '_')}"; filename*=UTF-8''${encodeURIComponent(name).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`
      });
    }

    if (req.method === 'POST') {
      if (await tooMany(req, 'clave', 20)) return page(req, res, id, config, { wrongKey: true, status: 429 });
      if (!process.env.DISENOS_CLAVE || !same(field(req, 'clave') || '', process.env.DISENOS_CLAVE)) {
        await new Promise((r) => setTimeout(r, 700));
        return page(req, res, id, config, { wrongKey: true, status: 401 });
      }
      const expires = Date.now() + DAYS * 86400000;
      res.setHeader('Set-Cookie', `${COOKIE}=${expires}.${sign(expires)}; Path=/d/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`);
      res.statusCode = 303;
      res.setHeader('Location', `/d/${id}`);
      return res.end();
    }
    return page(req, res, id, config);
  } catch (error) {
    console.error('disenos', error);
    if (res.headersSent) return res.destroy();
    return html(res, 500, '<title>Error | ARTTMANIA</title></head><body><main><h1>No pudimos abrir el diseño</h1><p>Vuelve a intentarlo en unos minutos.</p>');
  }
}
