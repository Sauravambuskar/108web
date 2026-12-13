# 108 Parshwanath Bhaktivihar Tirth

Responsive, dependency-free visitor website with original editorial copy, real temple photographs, gallery viewer, mobile navigation, WhatsApp contact, Google Maps directions, FAQs and downloadable visit details.

## Preview

Run `npm start` and open http://localhost:3000. Or open `index.html` directly in a browser. Run `npm run check` for JavaScript syntax validation.

## Content and publishing

Source details and design choices are recorded in PLAN.MD. The contact number 9079306293 was supplied by the user and replaces the earlier directory number. The number is displayed as plain text in the footer and used by the WhatsApp button. Browser telephone autodetection is disabled; text selection is disabled only on the number. The number is excluded from downloaded visit notes. Online sources disagree on opening hours; the page intentionally asks visitors to confirm them. No reservations or payments are processed.

The photographs are public directory images credited on the page; confirm reuse rights with the owner before public publishing. Confirm current visitor information with the temple trust. No claim of official trust endorsement is made. The site has not been deployed.

For publishing, use the SEO build below and upload the contents of `dist/` to any static web host. The build uses Node.js built-ins; there are no packages to install. `server.js` is for local preview only.

## SEO and production publishing

The page includes a descriptive search title and description, Open Graph and Twitter sharing metadata, and `PlaceOfWorship` JSON-LD matching the visible temple information. The production build connects this to `WebSite` and `WebPage` schema. Opening hours, ratings, coordinates and official trust endorsement are not asserted. The footer-only contact presentation is preserved.

All four fonts now use WOFF2 with their full original character sets and licenses; total font transfer size is reduced from 715,892 to 196,532 bytes. Only the Hindi heading font is preloaded. The hero image retains high fetch priority and explicit dimensions; gallery images remain lazy loaded.

Build with the **actual public URL** (replace the example before publishing):

```powershell
npm run build -- --site-url https://your-domain.in
npm run check
npm test
node server.js --dist
```

The build also accepts the `SITE_URL` environment variable. A URL is required: it never guesses the domain from a directory listing or publishes a placeholder canonical. `dist/index.html` contains an absolute canonical URL, absolute sharing-image URLs and linked schema IDs. `dist/robots.txt` declares `dist/sitemap.xml`, which lists the single real page. Page sections are anchors, not separate sitemap pages. No fabricated modification dates are emitted. Source `index.html` intentionally has no canonical until the production build runs.

Upload only the contents of `dist/`, not the repository. For a subdirectory deployment, supply its full public URL and merge the generated Sitemap line into the host's root `/robots.txt` (crawlers only use the root robots file). Configure the hosting provider to redirect HTTP to HTTPS, alternate www/non-www hosts to the selected host, and `/index.html` to `/` with a permanent redirect. The local preview implements the last redirect; production redirect settings belong to the host.

After deployment, check that the canonical page, sitemap, robots file and sharing image return HTTP 200, and that unknown page URLs return HTTP 404. Submit the sitemap in Google Search Console and inspect the homepage URL. Validate structured data with Schema.org Validator; `PlaceOfWorship` describes the entity but does not guarantee a Google rich result. Check PageSpeed Insights on the real public URL for field data when available. No live rankings, indexing, Core Web Vitals or rich-result eligibility have been measured in the local checks.

Validation: Passed headless Edge checks for loaded images, gallery controls and Escape, FAQs, visit-note download, mobile navigation and horizontal overflow at 320, 390, 768 and 1440 pixels. No browser JavaScript errors. Desktop and mobile screenshots reviewed.

Design revision 4 replaces the previous stylesheets with a unified design: locally hosted Cormorant Garamond and Manrope, a temple-name-led split hero, restrained facility rows, photography gallery and integrated contact section. Font licenses are included in assets/fonts. styles.css and refinements.css are retained as unused historical files.

The visual layout uses direct informational headings, a temple-entrance hero, two gallery photographs and a compact footer. Previous checks passed for responsive layout, mobile navigation, guide tabs, gallery and visit-note download.

Current appearance follows a traditional Jain tirth direction: bilingual Hindi/English headings, local Devanagari font, maroon navigation and a restrained gold photograph frame. The Noto font license is included in assets/fonts. Desktop/mobile layouts and existing interactions have been rechecked.
