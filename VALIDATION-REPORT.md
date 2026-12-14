# Domain and sitemap correction

Checked on 14 December 2026. Primary website supplied by the owner: https://www.bhaktiviharjainshwetambartirth.in/.

## Live findings before deployment

| Check | Observed result | Local correction |
| --- | --- | --- |
| `/sitemap.xml` | HTTP 200, but page and image URLs reference `108web.vercel.app` | Use the supplied www domain for every sitemap URL |
| Homepage | HTTP 200; canonical, social metadata and JSON-LD reference the old host | Correct source metadata and the production build default |
| `/robots.txt` | HTTP 200; Sitemap directive references the old host | Point to the sitemap on the primary domain |
| Old production host | HTTP 200, serving another copy of the homepage | Add a permanent host-specific redirect in `vercel.json`, preserving the path |
| Bare custom domain | HTTP 308 to the www domain | Already correct |
| `/index.html` | HTTP 308 to `/` | Already correct |
| Three sitemap photographs on the primary domain | HTTP 200, image/jpeg | Assets available |
| Deliberately nonexistent page | HTTP 404 | Already correct |

The current website is one HTML page. About, facilities, gallery and visitor information are sections within that page, so the sitemap retains one page URL and its three photographs. No modification dates or separate page URLs were invented.

## Validation and limitations

- `npm run check`: passed.
- `npm test`: all three tests passed, including stronger assertions for the owner's domain, generated schema, social metadata, crawler files and old-host redirect.
- The production builder completed successfully in `C:\Users\ambus\AppData\Local\Temp\bhaktivihar-production-kZR5UK`. Building in the workspace failed with `ENOSPC`; only the newly created incomplete `dist` directory was removed. No user files were removed.
- Public URLs were fetched directly with curl after the web tool could not retrieve them. The sitemap skill's discovery helper was unavailable in the installed skills; XML was checked with PowerShell's XML parser instead. This was a focused domain correction, not a complete search-index audit.
- Vercel redirect fields were checked against https://openapi.vercel.sh/vercel.json. Redirect execution must still be verified after deployment.

## Deployment follow-through

Deploy the updated project to its existing Vercel project. Ensure a `SITE_URL` environment variable, if configured there, does not override the new primary domain with the old alias. After deployment, verify the live canonical, robots file, sitemap and old-host redirect; then submit https://www.bhaktiviharjainshwetambartirth.in/sitemap.xml in the appropriate Google Search Console property. No deployment or Search Console submission was performed in this session.
