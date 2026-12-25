# Bhaktivihar website

Current contact number: 7849865324, supplied by the user. It appears as small, normal-weight text in the footer, and the WhatsApp button reads this same number. Browser telephone autodetection is disabled; the number is excluded from downloaded visit notes. Earlier contact and design notes below describe previous iterations.

Build a lightweight, dependency-free pilgrimage website grounded in the named Shankheshwar tirth. Palette: marble #fffdf9, burgundy #651f2c, brass #ad8545, ink #322b29, muted stone #736c65. Use Georgia display typography with system sans-serif supporting text. Desktop layout: quiet navigation, generous left-aligned hero with actual carved-corridor photograph in an architectural arch, practical visitor strip, introduction, facilities, gallery, visit information and FAQ. Mobile stacks naturally.

Design review: use the actual temple corridor as the distinctive element; avoid invented trust claims, visitor counts, reviews, donation collection or confirmed booking flows. Use phone shown on photographed temple signage and corroborated by Bharatibiz. Timings conflict between sources, so direct visitors to confirm with the office. Build working gallery, responsive navigation and downloadable visit note.

Sources accessed 12 December 2026:
- https://jainstavan.in/temple/shri-108-parshvnath-bhaktivihar-jain-tirth-shankheshwar-district-patan-gujarat (location, photographs, directory hours)
- https://www.bharatibiz.com/parshwanath-bhaktivihar-jain-shwetambar-02733-273-325 (phone and address)
- https://www.108parshwanathbhaktivihar.in/ (search-indexed overview and facilities; live website could not be retrieved)

Photos are attributed to the public Stavan directory. Confirm image reuse permission and all operational details with the trust before public launch. This is a local website preview, not a published official trust site.

Second UI pass: retained the temple-inspired burgundy and brass palette; added an entrance-photo inset, custom SVG facility icons, sticky navigation, editorial gallery, clearer facility and FAQ panels, and mobile call/directions actions. Added a keyboard-accessible three-tab guide for day visits, overnight stays and group yatras, using preparation advice rather than unverified operational claims. Verified headless Edge at 320/390/600/768/820/1024/1440px, including tabs, mobile menu, gallery, FAQs and downloads.

Fourth design pass: replaced the earlier layered CSS with design.css. Deep plum #48222d, warm white #fffefb, sandstone #c5a471; local Cormorant Garamond display and Manrope body fonts. New split hero names the actual tirth, real corridor photography fills half the opening screen. Removed decorative badges, arched picture insets and repeated cards. Facilities use quiet columns; visitor planning remains interactive. Reviewed desktop/mobile screenshots and passed interaction and responsive checks at seven widths. At that stage, contact was plain text with no tel or WhatsApp links.

Editorial finishing pass: replaced slogan headings with factual section titles, removed the visitor strip, oversized 108 statistic, decorative prayer/quote footer and repeated photographs. The main temple entrance is now the hero; corridor and campus entrance appear once in the gallery with understated captions. Simplified facility descriptions and combined practical preparation into one compact panel. White background, consistent subdued accents and quieter type scale. Preserved footer-only number and disabled all contact shortcuts. Desktop and mobile screenshots reviewed; responsive and interaction checks passed.

Traditional design requested by user: introduced local Noto Serif Devanagari, a centered Hindi temple masthead, full-width maroon navigation, ivory and sandstone surfaces, restrained lotus divider and a thin gold architectural photo frame. Bilingual section headings and subtle interactive transitions retain readability. Restored one-column mobile introduction after visual review. Phone remains small footer-only text with no copy, call or WhatsApp controls. Browser checks passed after changes.


Domain correction ? 14 December 2026: the user identified https://www.bhaktiviharjainshwetambartirth.in/ as the primary website. Direct HTTP checks confirmed that its live homepage, sitemap and robots.txt still referenced 108web.vercel.app. Updated the build default and source metadata/crawler files to the supplied www domain. Added a permanent, path-preserving old-host redirect in vercel.json and strengthened the existing domain regression test. The bare custom domain already redirects to www. No visual redesign was needed for this verified configuration defect. Deployment remains separate from the local correction. See VALIDATION-REPORT.md for findings.
