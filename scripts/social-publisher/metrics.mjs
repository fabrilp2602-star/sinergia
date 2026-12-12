import fs from 'node:fs/promises';
import path from 'node:path';

const page = process.env.META_PAGE_ID;
const token = process.env.META_PAGE_ACCESS_TOKEN;
const version = process.env.META_GRAPH_VERSION;
const dir = path.resolve(process.env.SOCIAL_DATA_DIR || '.data/social-publisher');

async function graph(route, params = {}) {
  const url = new URL(`https://graph.facebook.com/${version}/${route}`);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(30000) });
  const body = await response.json();
  if (!response.ok) throw new Error(`Meta devolvió código ${body.error?.code ?? response.status}`);
  return body;
}

function csvCell(value) {
  const text = String(value ?? '');
  const safe = /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}

async function main() {
  if (!/^\d+$/.test(page || '') || !token || !/^v\d+\.\d+$/.test(version || '')) {
    throw new Error('Configura META_PAGE_ID, META_PAGE_ACCESS_TOKEN y META_GRAPH_VERSION.');
  }
  const state = JSON.parse(await fs.readFile(path.join(dir, 'state.json'), 'utf8'));
  const posts = state.posts.filter((item) => item.status === 'published' && item.postId);
  const rows = [];
  for (const post of posts) {
    const row = { id: post.id, postId: post.postId, fecha: post.at, visualizaciones: null, clics: null, errores: [] };
    for (const [metric, field] of [['post_media_view', 'visualizaciones'], ['post_clicks', 'clics']]) {
      try {
        const result = await graph(`${encodeURIComponent(post.postId)}/insights`, { metric });
        const value = result.data?.[0]?.values?.at(-1)?.value;
        if (typeof value === 'number') row[field] = value;
        else row.errores.push(`${metric}: sin dato`);
      } catch (error) { row.errores.push(`${metric}: ${error.message}`); }
    }
    rows.push(row);
  }
  rows.sort((a, b) => (b.clics ?? -1) - (a.clics ?? -1) || (b.visualizaciones ?? -1) - (a.visualizaciones ?? -1));
  const header = ['id', 'postId', 'fecha', 'visualizaciones', 'clics', 'errores'];
  const csv = [header.join(','), ...rows.map((row) => header.map((key) => csvCell(Array.isArray(row[key]) ? row[key].join('; ') : row[key])).join(','))].join('\r\n');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'metricas.csv'), `\uFEFF${csv}\r\n`, 'utf8');
  console.log(`Informe creado con ${rows.length} publicaciones. Métricas sin permiso o no disponibles quedan vacías.`);
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
