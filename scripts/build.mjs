import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
export const pageSlugs = ['', 'about', 'darshan', 'facilities', 'dharamshala', 'bhojanshala', 'gallery', 'visit'];

export function normalizeSiteUrl(value) {
  let url;
  try { url = new URL(value); } catch {
    throw new Error('Supply your public HTTPS URL: npm run build -- --site-url https://your-domain');
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
      !url.hostname.includes('.') || url.hostname.endsWith('.localhost') ||
      url.hostname.endsWith('.local') || /^[\d.]+$/.test(url.hostname) || url.hostname.includes(':')) {
    throw new Error('Use a public HTTPS hostname, without credentials, query parameters or fragments.');
  }
  url.pathname = url.pathname.replace(/\/+$/, '') + '/';
  return url.href;
}

const escapeMarkup = value => value.replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);

export async function buildSite(siteUrl, outputDirectory = path.join(projectRoot, 'dist')) {
  if (siteUrl === undefined) {
    siteUrl = JSON.parse(await readFile(path.join(projectRoot, 'site.config.json'), 'utf8')).siteUrl;
  }
  const canonical = normalizeSiteUrl(siteUrl);
  const assetUrl = name => new URL(`assets/${name}`, canonical).href;
  const image = assetUrl('temple-exterior.jpg');
  const imageAlt = 'Entrance to the 108 Parshwanath Bhaktivihar Jain Tirth campus in Shankheshwar';
  const urlBlock = /<!-- SEO_URLS_START -->[\s\S]*?<!-- SEO_URLS_END -->/;
  const schemaPattern = /<script type="application\/ld\+json" id="temple-schema">([\s\S]*?)<\/script>/;
  const homeSource = await readFile(path.join(projectRoot, 'index.html'), 'utf8');
  const temple = JSON.parse(homeSource.match(schemaPattern)[1]);
  temple['@id'] = canonical + '#tirth';
  temple.image = ['temple-courtyard.jpg', 'temple-corridor.jpg', 'temple-exterior.jpg', 'temple-detail.jpg'].map(assetUrl);
  delete temple['@context'];
  const website = {
    '@type': 'WebSite', '@id': canonical + '#website', url: canonical,
    name: '108 Parshwanath Bhaktivihar Tirth', inLanguage: ['en-IN', 'hi-IN'],
    about: { '@id': temple['@id'] }
  };
  await mkdir(outputDirectory, { recursive: true });
  await cp(path.join(projectRoot, 'assets'), path.join(outputDirectory, 'assets'), { recursive: true });
  for (const file of ['design.css', 'app.js']) {
    await cp(path.join(projectRoot, file), path.join(outputDirectory, file));
  }
  for (const slug of pageSlugs) {
    const sourcePath = path.join(projectRoot, slug, 'index.html');
    let html = slug ? await readFile(sourcePath, 'utf8') : homeSource;
    if (!urlBlock.test(html)) throw new Error(`Missing production URL metadata block in ${slug || 'home'} page.`);
    const pageUrl = new URL(slug ? `${slug}/` : '', canonical).href;
    html = html.replace(urlBlock, [
      `<link rel="canonical" href="${escapeMarkup(pageUrl)}">`,
      `<meta property="og:url" content="${escapeMarkup(pageUrl)}">`,
      `<meta property="og:image" content="${escapeMarkup(image)}">`,
      '<meta property="og:image:type" content="image/jpeg">',
      '<meta property="og:image:width" content="1233">',
      '<meta property="og:image:height" content="776">',
      `<meta property="og:image:alt" content="${imageAlt}">`,
      `<meta name="twitter:image" content="${escapeMarkup(image)}">`,
      `<meta name="twitter:image:alt" content="${imageAlt}">`
    ].join('\n  '));
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1];
    if (!title || !description || !schemaPattern.test(html)) throw new Error(`Missing SEO content on ${slug || 'home'} page.`);
    const webPage = {
      '@type': 'WebPage', '@id': pageUrl + '#webpage', url: pageUrl,
      name: title, description, inLanguage: ['en-IN', 'hi-IN'],
      isPartOf: { '@id': website['@id'] }, about: { '@id': temple['@id'] }
    };
    if (!slug) webPage.mainEntity = { '@id': temple['@id'] };
    const graph = [temple, website, webPage];
    if (slug) graph.push({
      '@type': 'BreadcrumbList', '@id': pageUrl + '#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonical },
        { '@type': 'ListItem', position: 2, name: html.match(/<h1>(.*?)<\/h1>/)?.[1] || title, item: pageUrl }
      ]
    });
    const schema = { '@context': 'https://schema.org', '@graph': graph };
    html = html.replace(schemaPattern, `<script type="application/ld+json" id="temple-schema">\n${JSON.stringify(schema, null, 2).replace(/</g, '\\u003c')}\n  </script>`);
    const target = path.join(outputDirectory, slug, 'index.html');
    if (slug) await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html);
  }
  const sitemapImages = temple.image.map(url => `    <image:image><image:loc>${escapeMarkup(url)}</image:loc></image:image>`).join('\n');
  const sitemapEntries = pageSlugs.map(slug => `  <url>\n    <loc>${escapeMarkup(new URL(slug ? `${slug}/` : '', canonical).href)}</loc>${slug ? '' : `\n${sitemapImages}`}\n  </url>`).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemapEntries}\n</urlset>\n`;
  const robots = (await readFile(path.join(projectRoot, 'robots.txt'), 'utf8')).replace(/^Sitemap:.*(?:\r?\n|$)/gmi, '').trimEnd() +
    `\n\nSitemap: ${new URL('sitemap.xml', canonical).href}\n`;

  await writeFile(path.join(outputDirectory, 'robots.txt'), robots);
  await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap);
  return canonical;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const flagIndex = process.argv.indexOf('--site-url');
    if (flagIndex !== -1 && !process.argv[flagIndex + 1]) throw new Error('--site-url requires a public HTTPS URL.');
    const canonical = await buildSite(flagIndex === -1 ? process.env.SITE_URL : process.argv[flagIndex + 1]);
    console.log(`Built dist/ for ${canonical}. Upload the contents of dist/ to your static host.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
