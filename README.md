# 108 Parshwanath Bhaktivihar Tirth

A responsive, dependency-free visitor website for the Shankheshwar tirth. It has eight working pages: Home, About, Darshan, Facilities, Dharamshala, Bhojanshala, Gallery and Visit. The site includes a mobile menu, photo viewer, Google Maps link, WhatsApp contact, visit-note download and visitor FAQs.

## Preview and build

```powershell
npm start
npm run check
npm test
npm run build
node server.js --dist
```

Open http://localhost:3000 for the local preview. `npm run build` writes the production site to `dist/`; deploy the contents of that folder. The build runs `scripts/create-pages.mjs` to generate the seven inner source pages, then adds production metadata and copies the assets. No package installation is needed.

## SEO and publishing

The public domain is set in `site.config.json`. Each page has a unique title and description, its own canonical URL, sharing metadata and structured data. The generated sitemap lists all eight pages and four temple photographs. `robots.txt` points to the sitemap. The old `108web.vercel.app` host redirects to the primary domain through `vercel.json` after deployment.

For a domain change, update `site.config.json`, the homepage URL metadata in `index.html`, the base URL in `scripts/create-pages.mjs`, `sitemap.xml`, `robots.txt`, the redirect in `vercel.json` and the domain assertion in `tests/seo.test.mjs`. Then run the build and tests again. `--site-url` or `SITE_URL` can override the build URL for a separate deployment; source metadata continues to use the configured primary domain.

After deployment, check all eight page URLs, `sitemap.xml`, `robots.txt` and the sharing image. Submit the sitemap to Google Search Console if you manage the domain. Local checks cannot establish indexing, rankings or field Core Web Vitals.

## Visitor information

The office number `7849865324` was supplied by the user. It appears as footer text and is used by the WhatsApp button. The site does not process reservations or payments. Public listings disagree about opening hours, so visitors are asked to confirm timings, rooms and meals with the office. Temple photographs are credited to the [Stavan temple directory](https://jainstavan.in/temple/shri-108-parshvnath-bhaktivihar-jain-tirth-shankheshwar-district-patan-gujarat); confirm image reuse permission before public launch. Earlier content and design decisions are recorded in `PLAN.MD`.
