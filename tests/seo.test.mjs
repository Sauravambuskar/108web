import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { buildSite, normalizeSiteUrl, pageSlugs } from '../scripts/build.mjs';

test('production URL rejects local or ambiguous targets', () => {
  for (const value of [undefined, '', 'http://example.com', 'https://localhost',
    'https://127.0.0.1', 'https://preview.local', 'https://user:pass@example.com',
    'https://example.com/?test=1', 'https://example.com/#home']) {
    assert.throws(() => normalizeSiteUrl(value));
  }
  assert.equal(normalizeSiteUrl('https://example.com'), 'https://example.com/');
  assert.equal(normalizeSiteUrl('https://example.com/tirth'), 'https://example.com/tirth/');
});

test('all eight published pages have unique metadata, valid links and assets', async () => {
  const output = await mkdtemp(path.join(os.tmpdir(), 'bhaktivihar-seo-'));
  try {
    for (const canonical of ['https://example.com/', 'https://example.com/tirth/']) {
      await buildSite(canonical, output);
      const titles = new Set();
      const descriptions = new Set();
      const sitemap = await readFile(path.join(output, 'sitemap.xml'), 'utf8');
      assert.equal((sitemap.match(/<loc>/g) || []).length, 8);
      assert.equal((sitemap.match(/<image:loc>/g) || []).length, 4);
      for (const slug of pageSlugs) {
        const pageUrl = new URL(slug ? `${slug}/` : '', canonical).href;
        const html = await readFile(path.join(output, slug, 'index.html'), 'utf8');
        assert.ok(sitemap.includes(`<loc>${pageUrl}</loc>`));
        assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
        assert.ok(html.includes(`rel="canonical" href="${pageUrl}"`));
        assert.ok(html.includes(`property="og:url" content="${pageUrl}"`));
        assert.ok(html.includes(`property="og:image" content="${canonical}assets/temple-exterior.jpg"`));
        assert.equal((html.match(/<h1\b/g) || []).length, 1);
        assert.ok(!html.includes('noindex'));
        assert.ok(!html.includes('SEO_URLS'));
        assert.ok(!html.includes('108web.vercel.app'));
        const title = html.match(/<title>(.*?)<\/title>/)?.[1];
        const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
        assert.ok(title && description, `Missing metadata: ${slug}`);
        titles.add(title);
        descriptions.add(description);
        const schema = JSON.parse(html.match(/id="temple-schema">([\s\S]*?)<\/script>/)[1]);
        const temple = schema['@graph'].find(node => node['@type'] === 'PlaceOfWorship');
        const webPage = schema['@graph'].find(node => node['@type'] === 'WebPage');
        assert.equal(temple['@id'], canonical + '#tirth');
        assert.equal(webPage.url, pageUrl);
        assert.equal(webPage.name, title);
        assert.ok(!('openingHours' in temple));
        assert.ok(!('aggregateRating' in temple));
        if (slug) assert.ok(schema['@graph'].some(node => node['@type'] === 'BreadcrumbList'));
        const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
        for (const match of html.matchAll(/(?:src|href)="([^\"]+)"/g)) {
          const value = match[1];
          if (value.startsWith('#')) {
            assert.ok(ids.has(value.slice(1)), `Broken section link on ${slug}: ${value}`);
            continue;
          }
          if (/^(https?:|data:|mailto:|tel:)/.test(value)) continue;
          const resolved = new URL(value, pageUrl);
          assert.equal(resolved.origin, new URL(canonical).origin);
          assert.ok(resolved.pathname.startsWith(new URL(canonical).pathname), `Link leaves site path: ${value}`);
          const relative = decodeURIComponent(resolved.pathname.slice(new URL(canonical).pathname.length));
          const target = path.join(output, relative, relative.endsWith('/') || relative === '' ? 'index.html' : '');
          assert.ok((await stat(target)).isFile(), `Missing target on ${slug}: ${value}`);
        }
      }
      assert.equal(titles.size, 8);
      assert.equal(descriptions.size, 8);
      const robots = await readFile(path.join(output, 'robots.txt'), 'utf8');
      assert.ok(robots.includes(`Sitemap: ${canonical}sitemap.xml`));
      assert.equal((robots.match(/^Sitemap:/gm) || []).length, 1);
      assert.ok(!robots.includes('Disallow: /'));
      assert.deepEqual((await readdir(output)).sort(),
        ['about', 'app.js', 'assets', 'bhojanshala', 'darshan', 'design.css', 'dharamshala', 'facilities', 'gallery', 'index.html', 'robots.txt', 'sitemap.xml', 'visit']);
    }
  } finally {
    assert.equal(path.dirname(path.resolve(output)), path.resolve(os.tmpdir()));
    assert.ok(path.basename(output).startsWith('bhaktivihar-seo-'));
    await rm(output, { recursive: true, force: true });
  }
});

test('default build and checked-in crawler files use the configured domain', async () => {
  const output = await mkdtemp(path.join(os.tmpdir(), 'bhaktivihar-seo-'));
  try {
    const canonical = await buildSite(undefined, output);
    const config = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url), 'utf8'));
    assert.equal(config.siteUrl, 'https://www.bhaktiviharjainshwetambartirth.in/');
    assert.equal(canonical, config.siteUrl);
    for (const name of ['robots.txt', 'sitemap.xml']) {
      const source = await readFile(new URL('../' + name, import.meta.url), 'utf8');
      const built = await readFile(path.join(output, name), 'utf8');
      assert.equal(built.replace(/\r\n/g, '\n').trim(), source.replace(/\r\n/g, '\n').trim());
    }
    for (const slug of pageSlugs) {
      const source = await readFile(new URL(`../${slug ? slug + '/' : ''}index.html`, import.meta.url), 'utf8');
      assert.ok(source.includes(`rel="canonical" href="${canonical}${slug ? slug + '/' : ''}"`));
    }
    const deployment = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
    assert.equal(deployment.buildCommand, 'npm run build');
    assert.equal(deployment.outputDirectory, 'dist');
    const oldHostRedirect = deployment.redirects.find(rule =>
      rule.has?.some(condition => condition.type === 'host' && condition.value === '108web.vercel.app'));
    assert.ok(oldHostRedirect);
    assert.equal(oldHostRedirect.destination, canonical + ':path*');
    assert.equal(oldHostRedirect.permanent, true);
  } finally {
    assert.equal(path.dirname(path.resolve(output)), path.resolve(os.tmpdir()));
    assert.ok(path.basename(output).startsWith('bhaktivihar-seo-'));
    await rm(output, { recursive: true, force: true });
  }
});
