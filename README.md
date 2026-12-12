# 108 Parshwanath Bhaktivihar Tirth

Responsive, dependency-free visitor website with original editorial copy, real temple photographs, gallery viewer, mobile navigation, plain-text contact number, Google Maps directions, FAQs and downloadable visit details.

## Preview

Run `npm start` and open http://localhost:3000. Or open `index.html` directly in a browser. Run `npm run check` for JavaScript syntax validation.

## Content and publishing

Source details and design choices are recorded in PLAN.MD. The contact number 9079306293 was supplied by the user and replaces the earlier directory number. It appears only once, as small plain text in the footer. There are no copy, telephone or WhatsApp actions. Browser telephone autodetection is disabled; text selection is disabled only on the number. The number is excluded from downloaded visit notes. Online sources disagree on opening hours; the page intentionally asks visitors to confirm them. No reservations or payments are processed.

The photographs are public directory images credited on the page; confirm reuse rights with the owner before public publishing. Confirm current visitor information with the temple trust. No claim of official trust endorsement is made. The site has not been deployed.

Upload index.html, design.css, app.js and the assets folder to any static web host. No build step or external runtime dependency is needed. server.js is for local preview only.

Validation: Passed headless Edge checks for loaded images, gallery controls and Escape, FAQs, visit-note download, mobile navigation and horizontal overflow at 320, 390, 768 and 1440 pixels. No browser JavaScript errors. Desktop and mobile screenshots reviewed.

Design revision 4 replaces the previous stylesheets with a unified design: locally hosted Cormorant Garamond and Manrope, a temple-name-led split hero, restrained facility rows, photography gallery and integrated contact section. Font licenses are included in assets/fonts. styles.css and refinements.css are retained as unused historical files.

Latest visual pass uses direct informational headings, a temple-entrance hero, two non-repeated gallery photographs and a compact footer. The phone appears only in the footer; no telephone, WhatsApp or copy action exists. Browser telephone autodetection and selection of that number are disabled. Final checks passed for responsive layout, mobile navigation, guide tabs, gallery and visit-note download.

Current appearance follows a traditional Jain tirth direction: bilingual Hindi/English headings, local Devanagari font, maroon navigation and a restrained gold photograph frame. The Noto font license is included in assets/fonts. Desktop/mobile layouts and existing interactions have been rechecked.
