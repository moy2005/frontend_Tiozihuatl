import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const site = 'https://iestiozihuatl.com.mx';
const deployed = process.argv.includes('--deployed');
const base = new URL(process.argv[3] || site);
const output = new URL('../dist/frontend/browser/', import.meta.url);
const preferredPages = [
  ['/', 'index.html', /Instituto de Estudios Superiores[\s\S]*?Tiozihuatl/i],
  ['/about/', 'about/index.html', /Qui[eé]nes Somos/i],
  ['/contactanos/', 'contactanos/index.html', /Cont[aá]ctanos/i],
  ['/noticias/', 'noticias/index.html', /Noticias Institucionales/i],
  ['/eventos/', 'eventos/index.html', /Eventos Institucionales/i],
];
const sitemapPaths = [
  ...preferredPages.map(([path]) => path), '/calendario', '/privacidad', '/terminos', '/seguridad',
];
const localFile = path => readFile(new URL(path, output), 'utf8');

const request = path => fetch(new URL(path, base), {
  redirect: 'manual',
  cache: 'no-store',
  signal: AbortSignal.timeout(20_000),
});

assert.ok(base.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(base.hostname));
assert.equal(base.pathname + base.search + base.hash, '/');
assert.ok(!base.username && !base.password);

const read = async (path, file, mime) => {
  if (!deployed) return localFile(file);
  const response = await request(path);
  assert.equal(response.status, 200, path);
  assert.ok(response.headers.get('content-type')?.includes(mime), path + ' tipo de contenido');
  assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /noindex/i, path);
  return response.text();
};

for (const [path, file, heading] of preferredPages) {
  const html = await read(path, file, 'text/html');
  assert.ok(html.includes(`rel="canonical" href="${site}${path}"`), path + ' canonical');
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, path);
  assert.match(html, /<title>[^<]+<\/title>/, path);
  assert.match(html, /<meta name="description" content="[^"]+"/, path);
  assert.doesNotMatch(html, /<meta[^>]+name="robots"[^>]+noindex/i, path);
  const h1 = html.match(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/i);
  assert.match(h1?.[1] ?? '', heading, path);
  assert.match(html, /<a\b[^>]*href="\/noticias"/i, path);

  const markup = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
  if (path === '/') {
    assert.match(html, /<title>IEST \| Instituto de Estudios Superiores Tiozihuatl<\/title>/);
    assert.match(html, /<meta property="og:site_name" content="IEST Tiozihuatl"/);
    assert.match(html, /<link rel="icon" type="image\/png" sizes="192x192" href="\/icons\/iest-icon-192\.png"/);
    assert.match(html, /<span data-nosnippet(?:="")?>Vocación, Fe y Esperanza<\/span>/i);
    for (const href of ['/about', '/contactanos', '/noticias', '/eventos']) {
      assert.ok(html.includes(`href="${href}"`), 'Enlace institucional ' + href);
    }
    assert.ok(markup, 'Faltan los datos institucionales');
    const graph = JSON.parse(markup[1])['@graph'];
    const website = graph.find(entity => entity['@type'] === 'WebSite');
    const institute = graph.find(entity => entity['@type'] === 'CollegeOrUniversity');
    assert.equal(website.url, site + '/');
    assert.equal(website.name, 'IEST Tiozihuatl');
    assert.equal(website.publisher['@id'], institute['@id']);
    assert.ok(website.alternateName.includes('IEST'));
    assert.equal(institute.logo, site + '/offline/logo.png');
  } else {
    assert.equal(markup, null, path + ' no debe duplicar los datos de portada');
  }
}

const robots = await read('/robots.txt', 'robots.txt', 'text/plain');
assert.match(robots, /^User-agent: \*$/m);
assert.ok(robots.includes('Sitemap: ' + site + '/sitemap.xml'));
const sitemap = await read('/sitemap.xml', 'sitemap.xml', 'xml');
assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]), sitemapPaths.map(path => site + path));

if (deployed) {
  for (const [path] of preferredPages.slice(1)) {
    const alias = await request(path.slice(0, -1));
    assert.equal(alias.status, 301, path);
    assert.equal(new URL(alias.headers.get('location'), base).pathname, path);
  }
  for (const path of ['/noticias/1', '/eventos/1', '/calendario', '/privacidad', '/terminos', '/seguridad']) {
    await read(path, '', 'text/html');
  }
  for (const path of ['/login', '/reset-password', '/admin', '/admin/usuarios', '/my-loans']) {
    const response = await request(path);
    assert.equal(response.status, 200, path + ' acceso directo');
    assert.match(response.headers.get('x-robots-tag') ?? '', /noindex/i, path);
  }

  const oldHome = await request('/inicio');
  assert.equal(oldHome.status, 301);
  assert.equal(new URL(oldHome.headers.get('location'), base).pathname, '/');
  const missing = await request('/ruta-institucional-inexistente-seo');
  assert.equal(missing.status, 404);
  const notFound = await missing.text();
  assert.match(notFound, /<app-error-404\b/);
  assert.match(notFound, /No encontramos esta página/);
  assert.match(notFound, /<meta[^>]+name="robots"[^>]+noindex/i);
}

console.log('SEO verificado: portada institucional, canónicas, HTML público, robots.txt y sitemap.xml.');
