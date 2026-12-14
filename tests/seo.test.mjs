import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { buildSite, normalizeSiteUrl } from '../scripts/build.mjs';

test('production URL rejects local or ambiguous targets', () => {
  for (const value of [undefined, '', 'http://example.com', 'https://localhost',
    'https://127.0.0.1', 'https://preview.local', 'https://user:pass@example.com',
    'https://example.com/?test=1', 'https://example.com/#home']) {
    assert.throws(() => normalizeSiteUrl(value));
  }
  assert.equal(normalizeSiteUrl('https://example.com'), 'https://example.com/');
  assert.equal(normalizeSiteUrl('https://example.com/tirth'), 'https://example.com/tirth/');
});

test('published HTML, crawler files and assets use one canonical URL', async () => {
  const output = await mkdtemp(path.join(os.tmpdir(), 'bhaktivihar-seo-'));
  try {
    for (const canonical of ['https://example.com/', 'https://example.com/tirth/']) {
      await buildSite(canonical, output);
      const html = await readFile(path.join(output, 'index.html'), 'utf8');
      const robots = await readFile(path.join(output, 'robots.txt'), 'utf8');
      const sitemap = await readFile(path.join(output, 'sitemap.xml'), 'utf8');
      assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
      assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
      assert.ok(html.includes(`property="og:url" content="${canonical}"`));
      assert.ok(html.includes(`property="og:image" content="${canonical}assets/temple-exterior.jpg"`));
      assert.ok(robots.includes(`Sitemap: ${canonical}sitemap.xml`));
      assert.equal((robots.match(/^Sitemap:/gm) || []).length, 1);
      assert.ok(!robots.includes('Disallow: /'));
      assert.equal((sitemap.match(/<loc>/g) || []).length, 1);
      assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
      assert.equal((sitemap.match(/<image:loc>/g) || []).length, 3);
      assert.ok(sitemap.includes(`<image:loc>${canonical}assets/temple-courtyard.jpg</image:loc>`));
      assert.ok(!html.includes('https://108web.vercel.app'));
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      assert.ok(!html.includes('noindex'));
      assert.ok(!html.includes('SEO_URLS'));
      const schema = JSON.parse(html.match(/id="temple-schema">([\s\S]*?)<\/script>/)[1]);
      const temple = schema['@graph'].find(node => node['@type'] === 'PlaceOfWorship');
      assert.equal(temple['@id'], canonical + '#tirth');
      assert.equal(temple.address.addressLocality, 'Shankheshwar');
      assert.ok(!('openingHours' in temple));
      assert.ok(!('aggregateRating' in temple));
      for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
        if (/^https?:/.test(match[1])) continue;
        const file = match[1].split(/[?#]/)[0];
        assert.ok((await stat(path.join(output, file))).isFile(), `Missing asset: ${file}`);
      }
      const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
      for (const match of html.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(ids.has(match[1]), `Broken section link: ${match[1]}`);
      }
      assert.deepEqual((await readdir(output)).sort(), ['app.js', 'assets', 'design.css', 'index.html', 'robots.txt', 'sitemap.xml']);
    }
  } finally {
    assert.equal(path.dirname(path.resolve(output)), path.resolve(os.tmpdir()));
    assert.ok(path.basename(output).startsWith('bhaktivihar-seo-'));
    await rm(output, { recursive: true, force: true });
  }
});

test('default build publishes the configured domain and checked-in crawler files', async () => {
  const output = await mkdtemp(path.join(os.tmpdir(), 'bhaktivihar-seo-'));
  try {
    const canonical = await buildSite(undefined, output);
    const config = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url), 'utf8'));
    assert.equal(config.siteUrl, 'https://www.bhaktiviharjainshwetambartirth.in/');
    assert.equal(canonical, config.siteUrl);
    const html = await readFile(path.join(output, 'index.html'), 'utf8');
    const schema = JSON.parse(html.match(/id="temple-schema">([\s\S]*?)<\/script>/)[1]);
    assert.ok(html.includes(`property="og:url" content="${canonical}"`));
    assert.ok(html.includes(`name="twitter:image" content="${canonical}assets/temple-exterior.jpg"`));
    for (const entity of schema['@graph']) {
      assert.ok(entity['@id'].startsWith(canonical));
      if (entity.url) assert.equal(entity.url, canonical);
      for (const image of entity.image || []) assert.ok(image.startsWith(canonical));
    }
    for (const name of ['robots.txt', 'sitemap.xml']) {
      const source = await readFile(new URL('../' + name, import.meta.url), 'utf8');
      const built = await readFile(path.join(output, name), 'utf8');
      assert.equal(built.replace(/\r\n/g, '\n').trim(), source.replace(/\r\n/g, '\n').trim());
      assert.ok(!built.includes('108web.vercel.app'));
    }
    const source = await readFile(new URL('../index.html', import.meta.url), 'utf8');
    assert.ok(source.includes(`rel="canonical" href="${canonical}"`));
    const deployment = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
    assert.equal(deployment.buildCommand, 'npm run build');
    assert.equal(deployment.outputDirectory, 'dist');
    const oldHostRedirect = deployment.redirects.find(rule =>
      rule.has?.some(condition => condition.type === 'host' && condition.value === '108web.vercel.app'));
    assert.ok(oldHostRedirect, 'The old production host must redirect to the custom domain');
    assert.equal(oldHostRedirect.source, '/:path*');
    assert.equal(oldHostRedirect.destination, canonical + ':path*');
    assert.equal(oldHostRedirect.permanent, true);
    assert.ok(!html.includes('108web.vercel.app'));
  } finally {
    assert.equal(path.dirname(path.resolve(output)), path.resolve(os.tmpdir()));
    assert.ok(path.basename(output).startsWith('bhaktivihar-seo-'));
    await rm(output, { recursive: true, force: true });
  }
});
