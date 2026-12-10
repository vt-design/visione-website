# Full SEO Audit: visione.com.ar

**Date:** 2026-12-10 · **Tool:** [claude-seo](https://github.com/AgriciDaniel/claude-seo) v2.7.1 (`seo-audit` + 9 specialist agents) · **Business type:** hybrid local service (workshop/showroom in CABA + nationwide installation), signage and facade cladding.

> Suggested on-site copy is in Spanish. Every file:line reference points to this repo at commit `9c8b637`.

---

## 1. Executive verdict

**SEO Health Score: 49 / 100.** The site is technically clean underneath: static prerendered HTML, a real 404, single-hop HTTPS, CLS 0 and copy with no filler. One configuration error undoes most of that, though. **Every canonical, hreflang, `og:url`/`og:image`, JSON-LD `@id`/`url`/`logo`, sitemap `<loc>`, robots.txt `Sitemap:` line, llms.txt link and ard.json URL points at `https://euphonious-biscochitos-aa2e71.netlify.app`, which now returns 404.** Google is told that the real pages are duplicates of URLs that don't exist, social previews have no image, and the declared sitemap is dead.

**Biggest lever:** change `SITE_URL` to `https://visione.com.ar` in one place (plus the static files that hard-code it), rebuild, and resubmit the sitemap. It takes about 30 minutes and unblocks indexing, rich results and social previews.

**Top 3 blockers**
1. **CRITICAL:** canonical, hreflang and all structured URLs point to a dead host (§8.1-T1).
2. **HIGH:** the `/soluciones/carteleria` and `/soluciones/grafica` hero images are broken on mobile because the `-800w.webp` srcset variants don't exist (404) (§8.6-I1).
3. **HIGH:** thin content and no per-service landing pages. Service pages have 144–410 words, and there are no pages for letras corpóreas, marquesinas, LED, ACM or ploteo (§8.2, §5).

---

## 2. Coverage & data limitations

| Item | Value |
|---|---|
| Pages crawled (bundled `crawl_site.py`, robots-respecting BFS) | 10 (7 canonical routes + 3 `/proyectos?filtro=*`), 0 errors, crawl complete, not truncated |
| HTML pages in sitemap | 7 (live `/sitemap.xml` valid, but every `<loc>` is on the dead host) |
| Rendering | Prerendered HTML: content and H1 are present without JS |
| Tools used | `render_page.py`, `sitemap_discovery.py`, `crawl_site.py`, `keyword_discover.py`, `transport_check.py`, `page_checks.py`, `content_quality.py`, `metadata_template.py`, Playwright (screenshots and lab CWV), WebSearch, curl |
| **Unavailable** | **PageSpeed Insights API** (keyless daily quota exhausted, 429), **CrUX field data**, **GSC**, **GA4**, **DataForSEO**, Moz/Bing backlink APIs, a local Lighthouse run (not permitted in this session), so **no Lighthouse score and no measured INP**. |
| Performance method | Playwright lab runs, median of 3 cold runs. Mobile uses 4× CPU, 150 ms RTT and ~1.6 Mbps (approximates Lighthouse but is not Lighthouse). |
| Keyword data | WebSearch fallback only. Search volume, difficulty and positions are **not measured** (null). |
| Browser sandbox | Render JSON reported no `sandbox: false` flag. No sandbox warning was raised. |

---

## 3. Weighted score breakdown

| Category | Weight | Score | Weighted | Takeaway |
|---|---:|---:|---:|---|
| Technical SEO | 22 | 38 | 8.4 | Dead-host canonicals and sitemap. Otherwise TLS, redirects, 404 and prerendering are good. |
| Content quality | 23 | 58 | 13.3 | Specific, non-boilerplate copy, but thin (all service pages under 800 words). No FAQ or case studies. "25 años" is unverified. |
| On-page SEO | 20 | 50 | 10.0 | Titles and descriptions are good lengths. Home H1 has no keyword and rotates with the carousel. `?filtro=` duplicates. |
| Schema | 10 | 35 | 3.5 | Valid LocalBusiness, but on the dead host, generic, the same on every page, with no Service, Breadcrumb or sameAs. |
| Performance (CWV, lab) | 10 | 60 | 6.0 | Mobile home LCP 5.3 s (range 3.4–8.0). CLS 0, TBT ≤34 ms. Desktop LCP <0.6 s. |
| AI search readiness | 10 | 50 | 5.0 | AI bots allowed, llms.txt, ard.json and SKILL.md exist, but all their links are dead. Zero brand visibility in grounding checks. |
| Images | 5 | 60 | 3.0 | All alt text present, but 2 broken mobile heroes and ~970 KB of eager images on home. |
| **Total** | 100 | | **49.2 → 49** | |

---

## 4. Keyword opportunities & questions

The source is WebSearch only (fallback). Volume, difficulty score and position are **null** (not measured). The full table with 19 rows is in [findings/cluster.md](findings/cluster.md).

| Keyword | Intent | Est. difficulty | Opportunity | Recommended action / target |
|---|---|---|---|---|
| letras corpóreas | Commercial | High | High | New page `/soluciones/carteleria/letras-corporeas` |
| carteles corpóreos Buenos Aires | Commercial | Medium | High | Same page, geo variant |
| cuánto cuesta un cartel con letras corpóreas | Commercial | Low | High | Price-factor guide (no invented prices) |
| fábrica de carteles luminosos LED Buenos Aires | Commercial | Medium | High | New page `…/carteles-luminosos-led` |
| marquesinas publicitarias | Commercial | Medium | High | New page `…/marquesinas` |
| cartel saliente | Commercial | Medium | Medium | New page `…/carteles-salientes` |
| permiso anuncio publicitario CABA | Informational | Medium | High | Guide on Ley 2936 permits (verify against official text) |
| tótem publicitario | Commercial | Medium | High | New page `…/totems` |
| revestimiento de frentes ACM | Commercial | Medium | High | New page `/soluciones/revestimientos/acm` |
| revestimiento de frente comercial precio | Commercial | Low | High | Cost guide ACM vs chapa |
| revestimiento de chapa para frentes | Commercial | Medium | Medium | New page `…/chapa` |
| ploteo de vehículos / ploteo de flotas | Commercial | Low–Medium | High | New page `/soluciones/grafica/ploteo-vehiculos` |
| vinilos para vidrieras y locales | Commercial | Medium | Medium | New page `/soluciones/grafica/vinilos` |
| empresa de cartelería CABA | Commercial | High | High | Home + Google Business Profile |

**Questions** (question-mining fallback, live PAA not visible; none answered on site today): ¿Cuánto cuesta un cartel con letras corpóreas? · ¿Qué permisos necesito para colocar un cartel en CABA? · ¿Diferencia entre cartel saliente y marquesina? · ¿Se permiten marquesinas en zonas APH? · ¿Qué es el ACM y cuánto dura en un frente? · ¿Cuánto cuesta revestir un frente con ACM por m²? · ¿Acrílico, acero inoxidable o polyfan? · ¿Cuánto dura un ploteo vehicular? · ¿Hacen instalación en todo el país?

## 5. Competitor snapshot & content gaps

SERPs for these queries are dominated by directories, Mercado Libre, GCBA permit pages and Spanish (Spain) price guides. **Few Argentine manufacturers rank, so the field is open.** The surfaced competitors are Plotter7 (Ramos Mejía), Ensamble Publicidad (Morón) and Verdad Publicidad (Avellaneda). This is low-confidence evidence from directory snippets only.

| Gap | Type | Priority |
|---|---|---|
| Letras corpóreas (materials, process, gallery, FAQ) | Missing service page | High |
| Marquesinas y carteles salientes | Missing service pages | High |
| Carteles LED / luminosos | Missing service page | High |
| Revestimiento ACM / chapa (with before/after) | Missing service page | High |
| Ploteo de flotas y vehículos | Missing service page | High |
| Permisos de cartelería en CABA | Informational guide | Medium |
| Precio de cartel / frente ACM (cost factors) | Commercial guide | Medium |
| FAQ section | Format gap | Medium |
| 3–5 case studies (client, location, materials, timeline) | Proof gap | Medium |
| Tótems | Missing service page | Low |

---

## 6. AI / agentic readiness & entity grounding

- **Crawlers:** `public/robots.txt:1-18` allows everything, plus explicit rules for GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended. Good. Add `Claude-SearchBot` explicitly (it is currently allowed only by the wildcard).
- **llms.txt / llms-full.txt / ard.json / SKILL.md:** all present and served with correct types, but every link uses the dead host (`public/llms.txt:7-28`, `public/.well-known/ard.json:4,7`, `public/skills/pedir-presupuesto/SKILL.md:25`). `llms-full.txt` is generated from the same `site` value (`scripts/prerender.mjs:71,142-147`).
- **Agent UX on /contacto:** 100/100 (all interactive elements named). The Lighthouse Agentic Browsing fraction couldn't be measured (PSI quota).
- **Search & Entity Grounding Check (WebSearch proxy), 5 queries:** `visione.com.ar` appeared in **0/5**. For brand queries, only a company-registry listing (indicadores.ar) showed up. This is a directional snapshot; recheck on 2027-01-09.
- **Off-site entity:** the site has no `sameAs`. Instagram and Facebook are linked only from `/contacto`, through `window.open` buttons rather than crawlable `<a>` tags (`src/app/ContactPage.tsx:244-245`). The footer has no social links. The Contact page's Maps embed points to a real "Visione Publicidad" place, so a GBP listing exists, but the site never links to it. The registry shows legal address Talcahuano 833 versus fiscal address Av. Triunvirato 3686. **TO CONFIRM** that the listing is the same entity.

---

## 7. Top inline copy-paste fixes

Full files are in [fixes/](fixes/). Start with [fixes/README.md](fixes/README.md).

**1. One-line domain fix** ([src/app/seo.ts:5](../src/app/seo.ts)):
```ts
export const SITE_URL = "https://visione.com.ar";
```
Then replace the host in `index.html:17-19,36-37,42,47,54,57-59`. The prerender reads the base from the canonical in `index.html` (`scripts/prerender.mjs:71`), so this also fixes every route, `llms-full.txt` and the gallery fallback fetch (`scripts/prerender.mjs:89`). Also replace it in `public/robots.txt:20`, `public/sitemap.xml` (all `<loc>`), `public/llms.txt`, `public/.well-known/ard.json:4,7` and `public/skills/pedir-presupuesto/SKILL.md:25`. Check with:
```powershell
Select-String -Path index.html,src\app\seo.ts,public\* -Pattern "euphonious" -SimpleMatch
```

**2. Generate the missing mobile hero variants** (`public/images/soluciones/carteleria/carteleria-foto-principal-800w.webp`, `public/images/soluciones/grafica/grafica-foto-principal-800w.webp`). Or make `heroSrcSet` (`src/app/components/ServicePage.tsx:97`) emit a srcset only when the file exists.

**3. robots.txt:** [fixes/03-robots-or-llms.txt](fixes/03-robots-or-llms.txt). It keeps the owner's allow-all policy, uses the correct `Sitemap:` line and adds a Content-Signal line.

**4. JSON-LD:** [fixes/01-organization-schema.jsonld](fixes/01-organization-schema.jsonld) (`LocalBusiness` + `HomeAndConstructionBusiness`, `WebSite`, `sameAs`), [fixes/02-service-schema.jsonld](fixes/02-service-schema.jsonld) (one `Service` per /soluciones page) and [fixes/02b-breadcrumb-templates.jsonld](fixes/02b-breadcrumb-templates.jsonld).

**5. Titles and descriptions:** [fixes/04-titles-and-descriptions.csv](fixes/04-titles-and-descriptions.csv) (7 rows, verified facts only).

---

## 8. Prioritized findings

### CRITICAL

**T1. Canonical, hreflang, OG, schema, sitemap and robots point at a dead host.** Category: Technical, On-page, Schema, AI.
- *Evidence:* live `https://visione.com.ar/` serves `<link rel="canonical" href="https://euphonious-biscochitos-aa2e71.netlify.app/">`. That host returns 404 for `/`, `/og/visione.jpg` and `/sitemap.xml`. `sitemap_discovery.py` rejects the robots-declared sitemap (404, cross-host). The same is true on all 7 routes.
- *Code:* `src/app/seo.ts:5` (`SITE_URL`). `index.html:17-19` (canonical, hreflang), `:36-37,42,47` (og:image, og:url, twitter:image), `:54,57-59` (JSON-LD @id, url, logo, image). `scripts/prerender.mjs:71` derives `site` from that canonical, so every prerendered route inherits it, along with `llms-full.txt` (`:142-147`) and the gallery fallback fetch (`:89`). `public/robots.txt:20`, `public/sitemap.xml` (all 7 `<loc>`), `public/llms.txt:7-28`, `public/.well-known/ard.json:4,7`, `public/skills/pedir-presupuesto/SKILL.md:25`.
- *Impact:* Google may ignore the canonical or treat the pages as duplicates of non-existent URLs, which hurts indexing and consolidation. Social shares have no image because `og:image` returns 404. Rich results tie the business to a dead URL. AI agents following llms.txt hit 404s.
- *Fix:* set `SITE_URL` and every hard-coded instance to `https://visione.com.ar`. Better still, derive `index.html`, robots, sitemap and llms from one constant at build time so this can't drift again. Redeploy, then submit `https://visione.com.ar/sitemap.xml` in Search Console and request indexing for the 7 URLs.
- *Verify:* `curl -s https://visione.com.ar/ | grep canonical` shows visione.com.ar. Run the Rich Results Test and the Facebook Sharing Debugger. GSC URL Inspection should show "User-declared canonical = Google-selected canonical".

### HIGH

**I1. Broken hero image on mobile for `/soluciones/carteleria` and `/soluciones/grafica`.**
- *Evidence:* of the 51 local image URLs referenced across the crawled HTML, exactly 2 return 404: `carteleria-foto-principal-800w.webp` and `grafica-foto-principal-800w.webp`. The mobile screenshot shows a dark block with a broken-image icon ([screenshots/carteleria_mobile.png](screenshots/carteleria_mobile.png)).
- *Code:* `src/app/components/ServicePage.tsx:91-99`. `heroSrcSet` assumes a `-800w.webp` sibling exists for every `.webp`. Only `revestimientos` (and the home slides, `src/app/Home.tsx:150`) have one.
- *Fix:* generate the two 800w files (same pipeline as the others), or check for existence at build time. Add a build check that fails on missing srcset files.

**C1. Thin content and no per-service landing pages.**
- *Evidence:* body word counts are home ~342, carteleria ~410, revestimientos ~247, grafica ~234, proyectos ~166, contacto ~190. `content_quality.py` flags home, revestimientos, gráfica and contacto as thin. There are 3 broad /soluciones pages covering about 12 distinct commercial services.
- *Fix:* build the 5 high-priority service pages from §5 (letras corpóreas, marquesinas/salientes, LED, ACM/chapa, ploteo). Each should have 600–1,000 words, a materials comparison, 4–8 local project photos with captions (client, barrio, material), a process section, an FAQ block and its own `Service` JSON-LD. Data lives in `src/data/servicios.json`, and routes come from `scripts/prerender.mjs:15-21`.

**O1. Homepage H1 has no topic keyword and rotates with the carousel.**
- *Evidence:* the H1 is "MÁS DE 25 AÑOS DE EXPERIENCIA" (`src/app/Home.tsx:30`), and the other slides change it (`:45,56`). Crawled text concatenates the spans ("MÁS DE25 AÑOS DEEXPERIENCIA"), so line-split spans lose their spaces.
- *Fix:* use one fixed H1, such as "Cartelería, letras corpóreas y revestimientos de frentes en CABA", and make the slide headlines `<p>` or `<h2>`. Add real spaces or `<br>` between spans. Also make the generic H1s specific: "Revestimientos" → "Revestimientos de frentes en ACM y chapa"; "Galería" → "Proyectos de cartelería y revestimientos".

**L1. Google Business Profile isn't connected to the site, and the local schema is incomplete.**
- *Evidence:* a Maps embed exists on /contacto, but there's no GBP, review or directions link. The JSON-LD (`index.html:50-77`) lacks `geo`, `hasMap`, `sameAs`, `postalCode` and `contactPoint`, and uses the generic `LocalBusiness` type. No postal code appears anywhere on the site.
- *Fix:* apply [fixes/01-organization-schema.jsonld](fixes/01-organization-schema.jsonld). Add the GBP URL as `hasMap` and `sameAs`. Add postal code and `geo` once confirmed. Set the GBP website field to `https://visione.com.ar`. Add a "Dejanos tu reseña en Google" link.

**E1. Entity and visibility: the brand doesn't surface in search.**
- *Evidence:* 0/5 grounding queries surfaced the domain. There's no `sameAs`, and the socials are linked only through JS buttons.
- *Fix:* fix T1 first. Then add crawlable `<a href>` social links in the footer, list the business in Bing Places, Apple Business Connect, Páginas Amarillas and signage trade directories with identical NAP, and submit the sitemap to Bing Webmaster Tools and IndexNow.

**P1. Mobile homepage LCP 5.3 s (lab), range 3.4–8.0 s.**
- *Evidence:* the LCP element is the hero `imagen-hero-1-uca.webp` (170 KB). The home page makes 37 eager image requests (~970 KB of 1.11 MB), and they compete with the hero. Desktop LCP is under 0.6 s. CLS is 0.000 in all 18 runs, and TBT is 11–34 ms.
- *Context:* eager loading was a deliberate choice. This is the measured cost, not a request to revert.
- *Fix that keeps eager loading:* add `<link rel="preload" as="image" imagesrcset=… imagesizes=… fetchpriority="high">` for the first hero slide in the prerendered `<head>` (`index.html` or `scripts/prerender.mjs` for `/`). Mark below-fold images `fetchpriority="low"`, and/or delay the carousel's non-first slides until after `load`. Verify with PSI or CrUX once the quota resets.

### MEDIUM

- **T2. `/proyectos?filtro=*` URLs** (3 found by the crawler) return 200 with the same title, description and H1, and canonicalize to `/proyectos` on the dead host. Fixing T1 resolves the consolidation. Optionally, give each filter its own title or H1 if you want them indexed.
- **T3. Security headers:** only `Strict-Transport-Security: max-age=31536000` is present. `netlify.toml` has no `[[headers]]` block. Add `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` (or CSP `frame-ancestors`), `Permissions-Policy`, and HSTS `includeSubDomains`. This is a trust and Best-Practices signal rather than a ranking factor.
- **P2. Caching:** hashed `/assets/*.js` and images are served `Cache-Control: public,max-age=0,must-revalidate`, so every repeat visit revalidates. Add `[[headers]] for = "/assets/*"` with `Cache-Control = "public, max-age=31536000, immutable"`, and a long max-age on `/images/*` and `/fonts/*` in `netlify.toml`.
- **T4. hreflang:** single-language site with `es-AR` and `x-default` both pointing to the same URL (`index.html:18-19`, `src/app/seo.ts:49-50`). Harmless once T1 is fixed. You can also remove it.
- **T5. `http://www.visione.com.ar`** takes 2 hops (http→https www→apex). Add a direct Netlify redirect `http://www.visione.com.ar/* → https://visione.com.ar/:splat 301!` in `public/_redirects`.
- **C2. "Más de 25 años de experiencia" is unverified** (`src/app/Home.tsx:30`, /sobre-nosotros). The public registry shows the SRL incorporated in 2018, and a home testimonial says "desde el año 2009". This is **TO CONFIRM**, not an accusation. If it refers to the founders' track record, phrase it that way ("Más de 25 años de trayectoria en el rubro") and add a short history paragraph to /sobre-nosotros. "+1200 obras" and "100% fabricación propia" also have no supporting evidence on the site.
- **C3. Proof and E-E-A-T:** 3 testimonials with no source, rating or link, 3 before/after items, no named team, no case studies. Add 3–5 case studies, a team or workshop photo section, and link testimonials to Google reviews.
- **C4. No FAQ content** answering the questions in §4. Add an FAQ block per service page. FAQPage rich results are restricted for commercial sites, but the content still helps users and AI answers.
- **A1. Add `Claude-SearchBot`** to `public/robots.txt`. Fix all agent-facing URLs (covered by T1).
- **V1. Visual:** the home carousel dots are about 7 px (below the WCAG 2.2 24 px target size). The WhatsApp float overlaps the heading on carteleria mobile. The /contacto name placeholder ("Martín") renders a replacement glyph (check font subset or encoding). The carteleria CTA label differs between desktop and mobile.

### LOW

- **S1. Sitemap hygiene:** `changefreq` and `priority` are ignored by Google, and every `lastmod` is `2026-11-21`. Generate `lastmod` from the real content change date at build.
- **I2. Width/height:** 68/70 home images have no `width`/`height` attributes. CLS is 0 because CSS reserves the space, so this is low priority. Add the attributes anyway for robustness.
- **C5. Typos:** "Chapa galuanizada" (`src/data/servicios.json:122`), "Corporeos", "acrilico", "contínuo". There are also naming inconsistencies ("Cartelería y Corpóreos" vs "Cartelería y Letras Corpóreas").
- **O2. `/proyectos` meta description** repeats the brand (`src/app/GalleryPage.tsx:113`). Minor.
- **T6.** One homepage container has 63 direct children (the gallery strip). The DOM is 533 nodes in total. Fine.
- **A2. Opportunities, not defects:** Markdown delivery of pages and WebMCP aren't implemented.

---

## 9. What's working

- Prerendered static HTML per route: content, H1 and meta are visible without JS. True 404s with `noindex` (`/no-existe` → 404).
- HTTPS enforced in one hop. TLS 1.3. The certificate covers www and the alternate domains. `public/_redirects` correctly 301s the alternate domains (path-preserving) and redirects only the root of the hacked domain, so old spam URLs return 404.
- Titles 35–58 characters and descriptions 142–155 characters, unique per page. All images have `alt`.
- NAP is consistent across the footer, /contacto, JSON-LD and llms.txt.
- CLS 0, TBT low, small JS (94–134 KB), self-hosted preloaded fonts, desktop LCP under 0.6 s.
- An AI-friendly policy and discovery files are already in place (llms.txt, llms-full.txt, ard.json, an agent skill). They only need the domain fix.
- Copy is specific: `content_quality.py` scores filler 0 and AI-pattern 0 on every page.

## 10. Recheck (2027-01-09)

Re-run `/seo audit https://visione.com.ar` and the 5 grounding queries. In Search Console, confirm the sitemap was read with 7 discovered URLs and canonicals match. Run the Rich Results Test on home and one service page. Run PSI mobile on home (target LCP < 2.5 s). Run the Facebook Sharing Debugger on home.

Specialist details: [findings/](findings/) · Screenshots: [screenshots/](screenshots/) · Raw corpus: [raw/](raw/)
