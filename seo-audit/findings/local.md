# Local SEO findings - visione.com.ar (Visione Publicidad)
Date: 2026-12-10. Free/on-page signals only. No DataForSEO / Maps API / live GBP data supplied: GBP category, review count/rating, posts, photos, Yelp/BBB/directory presence NOT verified.

## Score: 46/100
| Dimension | Weight | Score | Pts |
|---|---|---|---|
| GBP signals | 25 | 12/25 | Maps embed with real place ID (`!2sVisione Publicidad`, cid 0xbadc5a9c36254ab4) proves a GBP listing exists; no GBP link/review link/"how to get there" link; nothing else verifiable |
| Reviews & reputation | 20 | 9/20 | 3 named testimonials (Todo Tartas, Hus Realty, Salaya Romera) in a carousel, no rating, no count, no source link (look copied from Google reviews but unlinked), no aggregateRating |
| Local on-page | 20 | 9/20 | Address/hours/WhatsApp in footer on every page + contact; but no neighbourhood/city copy, no service-area page(s), no city+service landing pages, canonical/sitemap on wrong host |
| NAP & citations | 15 | 8/15 | NAP consistent in visible text, JSON-LD, llms.txt; citations unverified; no sameAs |
| Local schema | 10 | 4/10 | LocalBusiness present with name/address/phone/hours; missing geo, hasMap, sameAs, priceRange, postalCode; generic subtype; all URLs on netlify.app |
| Local links/authority | 10 | 4/10 | Instagram + Facebook linked (contact page only, JS buttons not <a>); no local press/chamber/directory links visible |

Business type: HYBRID (visible street address + Maps embed + "Contacto & Planta" footer heading + areaServed Argentina / "locales de todo el país"). Proximity/pack ranking is outside our control (~55% of variance); showroom is not clearly customer-facing ("Planta" = plant/workshop, hours 10-17 only), so confirm whether GBP should show address or be set as SAB with hidden address.
Vertical: Home/commercial services variant - signage manufacturer/installer (B2B: comercios, empresas, edificios). Not in the 6 standard verticals; treat as commercial home-services.

## NAP audit
| Source | Name | Address | Phone | Hours |
|---|---|---|---|---|
| Footer (all pages) / Contact page | Visione Publicidad | Av. Triunvirato 3686, CABA, Argentina | +54 9 11 4889 7180 (WhatsApp only, wa.me) | L-V 10:00-17:00 |
| JSON-LD (index.html:50-77) | Visione Publicidad | Av. Triunvirato 3686, "Ciudad Autónoma de Buenos Aires", region "CABA", AR | +5491148897180 | Mon-Fri 10:00-17:00 |
| llms.txt | Visione Publicidad | same | +54 9 11 4889 7180 | same |
| Maps embed title | "Visione Buenos Aires" (iframe title) / place "Visione Publicidad" | pin -34.58203, -58.47591 | - | - |
Consistent in content. Issues:
- Phone is a mobile WhatsApp number only (+54 9 ...); no landline, no `tel:` link, no clickable-to-call. Schema telephone with the "9" mobile prefix is fine for WhatsApp but a dialable number (+54 11 ...) is better for GBP/citations. TO CONFIRM that GBP phone matches.
- No postal code (C1430/C1431?) anywhere - TO CONFIRM. addressLocality "Ciudad Autónoma de Buenos Aires" + region "CABA" is redundant; use locality "Ciudad Autónoma de Buenos Aires" / region "Buenos Aires" or "CABA" per GBP wording, and the same wording everywhere.
- Name in iframe title differs ("Visione Buenos Aires"); minor.
- CRITICAL host problem: rendered pages, canonical, og:url, JSON-LD @id/url/logo/image, sitemap.xml, robots Sitemap line, llms.txt links all point to euphonious-biscochitos-aa2e71.netlify.app, not visione.com.ar (verified in raw/home.html and public/*). Local entity URL in schema will not match the GBP website URL -> weakens entity matching. (Likely shared with technical agent.)

## GBP checklist
Detected: Maps embed (contact page only, lazy-loaded via LazyMap) tied to a named place; address; hours; phone (WhatsApp); photos/gallery on site (Cloudinary); testimonials.
Missing / unverifiable: link to the GBP profile (g.page / maps.app / cid) and "Dejanos una reseña" review link; Maps embed on home/footer; directions link ("Cómo llegar"); GBP primary category (TO CONFIRM - recommend "Fabricante de carteles"/Sign shop as primary; secondary: Impresión digital, Vinilo, Instalador de carteles); posts, Q&A, photo count, attributes, service list, products; whether GBP is shown as SAB or storefront; hours match (10-17 is short - consider confirming vs GBP). Embed has an old `!4v1790878845736` timestamp - harmless.
Dead code: commented-out second map block in ContactPage.tsx (a world-zoom Argentina embed) - not rendered, ignore.

## Reviews snapshot
On-site: 3 testimonials, long-term B2B clients ("desde 2009"), first names + company only; no star rating, date, platform attribution, or schema. Google rating/count/velocity/response rate: NOT AVAILABLE (needs GBP/DataForSEO). Do not add aggregateRating to schema from 3 hand-picked quotes; only add Review markup if the reviews are real, attributable, and visible (Google self-serving review policy: LocalBusiness reviews of own business are not eligible for rich results anyway).

## Location / neighbourhood relevance
Av. Triunvirato 3686 + pin (-34.58203, -58.47591) -> northern CABA; most likely Villa Urquiza / Villa Ortúzar / Agronomía area (Comuna 12 or 15) - TO CONFIRM against GBP and official barrio boundaries; Triunvirato runs along those. "VILLA URQUIZA" appears only as a project label (LUCCIANO'S - VILLA URQUIZA) in the home collage (SVG aria-label), i.e. no deliberate neighbourhood copy. No mention of CABA zonas, GBA norte/sur/oeste, provinces, or "cartelería en Buenos Aires" in headings beyond title tag ("... en CABA"). Opportunity: dedicated pages for high-intent combos (letras corpóreas Buenos Aires, marquesinas/cartelería para locales en CABA/GBA, revestimientos ACM) with real local project proof; per Whitespark dedicated service pages are the #1 local organic factor (site has 3 solution pages, no per-service pages for corpóreos, marquesinas, totems, ACM, vinilos). Avoid doorway-style town pages; only create where there is genuine project evidence.

## Schema validation
Present: @type LocalBusiness, @id, name, description, url, logo, image, telephone, email, address (street/locality/region/country), areaServed Country Argentina, openingHoursSpecification Mon-Fri 10-17.
Gaps:
- Subtype: generic LocalBusiness; no exact signage subtype exists in schema.org. Acceptable options: keep LocalBusiness and add `additionalType` (e.g. Wikidata/Google category URL) or `["LocalBusiness","ProfessionalService"]`; do not use deprecated/invalid types. Add `hasOfferCatalog` for services.
- Missing: `geo` (GeoCoordinates, 5 decimals; embed suggests lat -34.58203, lng -58.47591 - verify against the actual pin), `hasMap` (Google Maps place URL), `sameAs` (instagram.com/visione.publicidad, facebook.com/VisionePublicidad, GBP URL, LinkedIn if any), `priceRange` (recommended; quote-based business - optional/low value), `postalCode`, `knowsAbout`/`makesOffer`, `foundingDate` (testimonials imply operating since at least 2009 - TO CONFIRM), `contactPoint` (WhatsApp).
- areaServed Country-level is plausible (national installation) but unsupported by content; add City/AdministrativeArea entries for real priority areas (CABA, GBA).
- JSON-LD is in static index.html only (same on every route) so inner pages share the home entity; fine for a single location but add per-page Service schema/BreadcrumbList.
- All URLs on netlify.app domain (see NAP).
- Do NOT add aggregateRating without a verifiable source.

## llms.txt
Contains name, address, WhatsApp, email, hours - consistent with site. Links use netlify host. No neighbourhood, areas served or years in business. OK for AI citations once host is fixed.

## Citations (Tier 1)
Not verified (no site: search/directory data available in this run). Recommended checks: Google Business Profile, Bing Places, Apple Business Connect, Facebook (linked), Instagram (linked), Páginas Amarillas Argentina, Cylex/Cybo, Yelp (low usage in AR), Mercado Libre not relevant; BBB not applicable in Argentina. Industry: signage trade directories (Cámara Argentina de la Publicidad / CAP?, Guía Industrial, Proveedores de la industria gráfica, "Directorio de Cartelería") - TO CONFIRM. Ensure same NAP (with postal code) and the real visione.com.ar domain in each. Footer has no social links; contact page buttons use window.open (not crawlable anchors).

## Industry factors (signage)
- Portfolio with client names and locations is the main local trust signal: galleria exists; add captions with barrio/city + service per project (only LUCCIANO'S - VILLA URQUIZA shows a place).
- Permits/habilitaciones: mention municipal authorization handling for carteles/marquesinas (CABA requires permits for publicity), insurance and safety for work at height, warranty - strengthens E-E-A-T and local intent.
- Service-intent pages: letras corpóreas, marquesinas, tótems, carteles luminosos LED, revestimientos ACM, vinilos, rotulación de vehículos, each with FAQs.
- Visual proof (before/after, installation photos) with image alt including service+city; GBP photo upload cadence matters.
- Quote-by-WhatsApp is good for conversion; add click-to-call and tracking, plus form fallback.

## Top 10 actions
1. CRITICAL: Move canonical, og:url, sitemap, robots Sitemap, llms.txt and JSON-LD URLs to https://visione.com.ar (local entity/GBP website mismatch).
2. CRITICAL: Verify GBP (primary category = sign shop/fabricante de carteles, hours, phone, website = visione.com.ar, address vs SAB setting); supply data for follow-up audit.
3. HIGH: Add `geo`, `hasMap`, `sameAs`, `postalCode`, `contactPoint`, service catalogue to JSON-LD.
4. HIGH: Create dedicated service pages (corpóreos, marquesinas, tótems, ACM revestimientos, vinilos) with CABA/GBA context and project proof.
5. HIGH: Collect/display Google reviews: add review-link CTA, GBP review count/rating and attribution on testimonials; establish steady review cadence; respond to all.
6. HIGH: Add visible address, hours, map and "Cómo llegar" link in footer/home; make social links real <a> anchors in footer.
7. MEDIUM: Add neighbourhood/area copy (Villa Urquiza/Villa Ortúzar - TO CONFIRM) and "servicios en todo el país" section with real covered zones; label projects with location.
8. MEDIUM: Add dialable phone (tel:) and landline if one exists; confirm same number on GBP and directories.
9. MEDIUM: Build Tier 1/local citations (Bing, Apple, Páginas Amarillas, trade directories) with identical NAP.
10. LOW: Optional priceRange; foundingDate; per-page BreadcrumbList/Service schema.

## Limitations
No DataForSEO, Maps API, or live GBP/directory data: GBP category, rating, review count/velocity, response rate, posts, photos, citation presence, rankings and local pack position were not assessed. Barrio and postal code are inferred from address/pin: TO CONFIRM. Live site may differ from repo source; raw HTML (seo-audit/raw) used and agrees on canonical/NAP. Page fetch sandbox status: not applicable (raw HTML reused).
