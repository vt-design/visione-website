# Action Plan: visione.com.ar

Surface: **Code** = this repo · **Off-site** = GBP, socials, directories · **Hosting** = Netlify/DNS. Finding IDs refer to [FULL-AUDIT-REPORT.md](FULL-AUDIT-REPORT.md) §8.

## Quick wins (days 1–7)

| # | Task | Priority | Surface | Effort | Unblocks / depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 1 | Replace `euphonious-biscochitos-aa2e71.netlify.app` with `https://visione.com.ar` in `src/app/seo.ts:5`, `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `public/.well-known/ard.json`, `public/skills/pedir-presupuesto/SKILL.md`, then rebuild and deploy (T1) | Critical | Code | Low | Unblocks 3, 4, 8 and all schema/social work | `curl -s https://visione.com.ar/ \| grep canonical` shows visione.com.ar; no "euphonious" in `dist/` | GSC "Google-selected canonical" matches |
| 2 | Create the 2 missing `-800w.webp` hero files (carteleria, grafica) or guard `heroSrcSet` (I1) | High | Code | Low | none | All 51 local image URLs return 200; mobile screenshot shows the hero | none |
| 3 | Submit `https://visione.com.ar/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and request indexing for the 7 URLs | High | Off-site | Low | Depends on 1 | GSC sitemap status "Success", 7 discovered | Indexed pages in GSC Coverage |
| 4 | Deploy [fixes/01-organization-schema.jsonld](fixes/01-organization-schema.jsonld), replacing `index.html:50-77` (L1) | High | Code | Low | Depends on 1. Fill TO CONFIRM items when known | Rich Results Test: LocalBusiness valid, no errors | Knowledge panel / GBP association |
| 5 | Fixed, keyword-led home H1; demote slide headlines; fix span spacing (O1) | High | Code | Low | none | Raw HTML has exactly one H1 with "cartelería" and "CABA" | none |
| 6 | Apply titles and descriptions from [fixes/04-titles-and-descriptions.csv](fixes/04-titles-and-descriptions.csv) | Medium | Code | Low | none | Titles ≤60, descriptions ≤155 | GSC CTR per page |
| 7 | Preload the first home hero image in `<head>` (keeps eager loading) (P1) | High | Code | Low | none | Mobile LCP median < 2.5 s (PSI or Playwright) | CrUX LCP p75 |
| 8 | Link the GBP from the site (`hasMap`, review link, directions); set the GBP website to visione.com.ar; footer social `<a>` links (L1, E1) | High | Code + Off-site | Low | Depends on 1 | GBP website field correct; footer anchors crawlable | GBP website clicks |
| 9 | `netlify.toml` `[[headers]]`: security headers plus `immutable` cache for `/assets/*`, `/images/*`, `/fonts/*` (T3, P2) | Medium | Hosting/Code | Low | none | `curl -I` shows headers; securityheaders.com grade ≥ A | Repeat-view transfer size |
| 10 | Add `Claude-SearchBot` and correct `Sitemap:` to robots.txt per [fixes/03-robots-or-llms.txt](fixes/03-robots-or-llms.txt) (A1) | Medium | Code | Low | Part of 1 | robots.txt validates; sitemap URL returns 200 | none |
| 11 | Fix typos (`servicios.json:122` "galuanizada", "Corporeos", "acrilico", "contínuo") (C5) | Low | Code | Low | none | grep shows none remaining | none |

## Strategic investments (weeks 2–8)

| # | Task | Priority | Surface | Effort | Depends on | Verify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 12 | Five service landing pages: letras corpóreas, marquesinas/salientes, carteles LED, revestimiento ACM/chapa, ploteo de vehículos/flotas. Each 600–1,000 words, local project photos, FAQ, `Service` + `BreadcrumbList` JSON-LD ([fixes/02-service-schema.jsonld](fixes/02-service-schema.jsonld), [fixes/02b-breadcrumb-templates.jsonld](fixes/02b-breadcrumb-templates.jsonld)). Add the routes to `scripts/prerender.mjs:15-21` and the sitemap (C1) | High | Code | High | 1 | Each page indexed; unique title and H1 | Impressions for "letras corpóreas", "marquesinas", "revestimiento ACM" |
| 13 | Per-route JSON-LD injection (Service and Breadcrumb per page) through `usePageMeta`/prerender instead of the single global block | Medium | Code | Medium | 4 | Rich Results Test per URL | Rich result impressions |
| 14 | 3–5 case studies (client, barrio, materials, timeline, photos); about-page history and team; confirm the "25 años" wording (C2, C3) | Medium | Code + owner input | Medium | Owner facts | Claims match the registry and owner records | Time on page; conversions |
| 15 | Guides: "Permisos de cartelería en CABA" (verify against Ley 2936 official text), "Factores de precio: letras corpóreas / frente ACM" (no invented prices) (C4) | Medium | Code | Medium | 12 | Indexed; answers the §4 questions | Informational impressions |
| 16 | Citations: Bing Places, Apple Business Connect, Páginas Amarillas, trade directories, all with identical NAP + postal code + visione.com.ar. Review-collection routine (E1) | Medium | Off-site | Medium | 1, 8 | NAP audit shows consistency | GBP review count and velocity |
| 17 | Build-time guard: generate robots, sitemap, llms and ard from `SITE_URL`, with real `lastmod`. Fail the build on missing srcset files or a foreign host in `dist/` (S1) | Low | Code | Medium | 1 | CI fails on a regression | none |

## 30-day recheck protocol (target date: 2027-01-09)

1. Re-run `/seo audit https://visione.com.ar`. Target health score ≥ 70.
2. Re-run the 5 grounding queries (see [findings/geo.md](findings/geo.md)). Success means the domain appears for the brand query.
3. GSC: sitemap read OK, 7+ URLs indexed, canonical = visione.com.ar on URL Inspection.
4. Rich Results Test on `/` and `/soluciones/carteleria`: LocalBusiness and Service valid.
5. PSI mobile on `/`: LCP < 2.5 s, CLS < 0.1. Check CrUX if traffic is enough.
6. `curl -I https://visione.com.ar/` shows the security headers. `/assets/*.js` has `immutable`.
7. The Facebook Sharing Debugger shows the OG image for home and one service page.
