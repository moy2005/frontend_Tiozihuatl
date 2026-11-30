import { createHash } from 'node:crypto';

if (!process.argv[2]) throw new Error('Uso: npm run verify:pwa:deployed -- https://<proyecto>.pages.dev');
const base = new URL(process.argv[2]);
const local = base.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(base.hostname);
if ((!local && base.protocol !== 'https:') || base.username || base.password || base.pathname !== '/' || base.search || base.hash) throw new Error('Indica únicamente el origen HTTPS del frontend o el origen local de Pages.');
const read = async (path) => {
  const url = new URL(path, base);
  if (url.origin !== base.origin) throw new Error('Recurso fuera del origen: ' + path);
  url.searchParams.set('ngsw-cache-bust', String(Date.now()));
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000), cache: 'no-store' });
  if (!response.ok || new URL(response.url).origin !== base.origin) throw new Error(path + ': HTTP ' + response.status);
  return Buffer.from(await response.arrayBuffer());
};
const manifest = JSON.parse((await read('/ngsw.json')).toString());
const urls = [...new Set(manifest.assetGroups.filter(group => group.installMode === 'prefetch').flatMap(group => group.urls))];
if (!urls.includes(manifest.index) || !manifest.hashTable[manifest.index]) throw new Error('Manifiesto sin HTML de arranque versionado.');
let cursor = 0;
const errors = [];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < urls.length) {
    const path = urls[cursor++];
    try {
      const body = await read(path);
      const actual = createHash('sha1').update(body).digest('hex');
      if (actual !== manifest.hashTable[path]) {
        const clean = body.toString().replace(/<!-- This site is hosted on Netlify\.[\s\S]*?-->\n/, '');
        const injection = createHash('sha1').update(clean).digest('hex') === manifest.hashTable[path];
        errors.push(path + ': contenido distinto al build' + (injection ? ' (comentario de Netlify inyectado después de compilar)' : ''));
      }
    } catch (error) { errors.push(path + ': ' + error.message); }
  }
}));
// Deep links to client-rendered pages must return the versioned shell.
for (const path of ['/sin-conexion?volver=%2Fmateriales', '/materiales']) {
  try {
    const actual = createHash('sha1').update(await read(path)).digest('hex');
    if (actual !== manifest.hashTable[manifest.index]) errors.push(path + ': la navegación no entrega el HTML versionado');
  } catch (error) { errors.push(path + ': ' + error.message); }
}
if (errors.length) {
  console.error(errors.join('\n'));
  console.error('La versión publicada no supera la integridad PWA. Revisa transformaciones del hosting y publica el build completo.');
  process.exitCode = 1;
} else console.log('PWA publicada íntegra: ' + urls.length + ' recursos de precarga y 2 rutas SPA verificadas.');
