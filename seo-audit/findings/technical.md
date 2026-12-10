# Technical SEO findings - https://visione.com.ar (2026-12-10)

Technical score: 38/100. Crawlability OK; indexability FAIL; security weak; JS rendering PASS (prerendered); sitemap FAIL.

## Critical
1. **All canonical/hreflang/og:url/sitemap/robots Sitemap/llms.txt/JSON-LD URLs point to dead host euphonious-biscochitos-aa2e71.netlify.app (404).**
   Evidence: page_checks `canonical-points-elsewhere` (High) + `hreflang-missing-self`; curl of that host returns 404; sitemap-discovery: declared sitemap 404, only common-path /sitemap.xml valid. Single source: `src/app/seo.ts:5` (SITE_URL), `index.html:17-19,36,37,42,47,54-59`, `scripts/prerender.mjs:71` (derives site from index.html canonical, so prerender propagates the wrong host to every route), `public/robots.txt:20`, `public/sitemap.xml:4-40`, `public/llms.txt:7-28`.
   Impact: Google is told every page's canonical is a 404 host; indexing/consolidation signals are broken, sitemap URLs are off-host (ignored), social previews (og:image) broken.
   Fix: replace the host with https://visione.com.ar in all files above (ideally one constant, e.g. env var read by seo.ts, prerender.mjs and a generator for sitemap/llms/robots). Redeploy, then resubmit sitemap in Search Console and request reindex.

## High
2. **/proyectos?filtro=* canonicalizes to /proyectos (good intent) but is crawled as separate pages.** Live: `?filtro=grafica` returns 200 with canonical `.../proyectos` (host wrong, see #1); crawl-summary lists 4 duplicate titles/descriptions/H1s (proyectos + 3 filtro URLs). Not in sitemap (good). Fix: once host is corrected the canonical handles it; ensure internal links to filters don't expose crawlable query URLs, or keep as-is. Optionally give each filter a distinct title/H1 only if you want them indexable (then self-canonical).
3. **No security headers beyond HSTS.** Missing CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors, Referrer-Policy, Permissions-Policy. HSTS `max-age=31536000` lacks includeSubDomains/preload. Fix in `netlify.toml` (no [[headers]] block exists): add `[[headers]] for="/*"` with `X-Content-Type-Options="nosniff"`, `X-Frame-Options="DENY"`, `Referrer-Policy="strict-origin-when-cross-origin"`, `Permissions-Policy`, a CSP (start in Report-Only; Cloudinary/analytics origins needed), and HSTS with includeSubDomains (cert covers the sibling domains; confirm before preload).

## Medium
4. **hreflang has no self-reference** (es-AR/x-default point to dead host). Single-language site: hreflang is optional; either fix host or drop the tags (`scripts/prerender.mjs:57`, `index.html:18-19`, `src/app/seo.ts:49-50`).
5. **68 of 70 homepage images lack width/height** (CLS risk; PSI files in raw/). Add intrinsic dimensions. Eager loading is the owner's choice; tradeoff only: more bytes on initial load, can hurt LCP/bandwidth on mobile.
6. **http://www.visione.com.ar/* takes 2 hops** (http www -> https www -> https apex). Minor; Netlify domain setting, not fixable in _redirects. Also `_redirects` alternate-domain rules work (visione.ar/contacto -> 301 https://visione.com.ar/contacto, one hop). Hacked domain visionepublicidad.com.ar: only root redirected, deeper URLs 404 by design - fine.
7. **404 handling** correct: /nope returns real 404 with noindex page ("Pagina no encontrada") and no SPA fallback (netlify.toml comment). Pass. Note the 404 page also carries a canonical to /proyectos? (seen in grep of /nope output only for filtro; verify 404 template has no canonical).

## Low
8. Trailing-slash: /proyectos/ -> 301 /proyectos (single hop, relative Location). Pass; make sure canonicals/sitemap use no trailing slash (consistent except homepage).
9. HSTS weak flag (transport_check `hsts-weak`). Wide DOM node: a div with 63 children on home.
10. Sitemap uses changefreq/priority (ignored by Google) and single lastmod date for all pages; make lastmod real per-page.

## Passes
TLS 1.3, Let's Encrypt cert valid to 2027-03-04 (83 days), covers www and alternates; HTTP->HTTPS 301 one hop; www resolves to apex; robots.txt allows all incl. AI bots (only the Sitemap line is wrong); title/description lengths OK, one H1, lang=es, viewport present, no mixed content, JSON-LD valid (1 block, wrong URLs), prerendered HTML (no CSR dependency), 10/10 crawled pages 200, no noindex on indexable pages.
No browser rendering was needed; no sandbox warnings.
