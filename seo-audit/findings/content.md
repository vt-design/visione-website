# Content Quality Audit - visione.com.ar (2026-12-10)

Source: raw/ HTML + crawl-summary.json (10 URLs, all 200). Scripts: content_quality.py (advisory, not an AI detector), metadata_template.py.

## Score: 58/100
Content is accurate, specific and not AI-generic, but thin and with little proof.

## Deterministic metrics (extracted text incl. chrome; chrome adds about 60 shared words/page)
| Page | Words (crawl) | overall_quality | density | repetition | flags |
|---|---|---|---|---|---|
| / | 231 | 90 | 0.945 | 6 | thin-content |
| /soluciones/carteleria | 324 | 79 | 0.482 | 13 | none (repeats "iluminación LED/materiales") |
| /soluciones/revestimientos | 160 | 88 | 0.866 | 6 | thin-content |
| /soluciones/grafica | 144 | 91 | 1.0 | 7 | thin-content |
| /sobre-nosotros | 249 | 91 | 0.949 | 6 | none |
| /contacto | 129 | 89 | 1.0 | 16 | thin-content |
| /proyectos (+3 ?filtro=) | 69 | n/a | n/a | n/a | thin (gallery) |
filler_score 0 and ai_pattern_score 0 on all pages: no filler or AI-boilerplate phrasing. The problem is volume, not style. Floors (homepage 500, service 800) are missed by 50-80%.

## metadata_template.py
site_risk low, templated_ratio 0, no shared CTA phrases. Only low-severity brand_suffix_in_description on /proyectos (+3 filter URLs; GalleryPage.tsx:113 repeats "Visione Publicidad" in the description). Duplicate title/description/H1 across the 4 /proyectos?filtro= URLs (crawl) is a canonical matter, see below.

## Critical (technical, impacts content indexing)
C1. Every page declares canonical, hreflang, og:url, og:image and JSON-LD @id/url pointing to https://euphonious-biscochitos-aa2e71.netlify.app (index.html:17-19,36-59; src/app/seo.ts:5 SITE_URL; public/llms.txt). Canonical on visione.com.ar tells Google the real content lives on the Netlify host. Fix SITE_URL and index.html when the domain is final (the code comment at seo.ts:3-4 already says so). Pass to technical/schema agents.

## E-E-A-T (internal model, not Google weights)
| Factor | Score | Notes |
|---|---|---|
| Experience 20% | 11/20 | Before/after sliders (Kawasaki, Tedesco Neumáticos, Fontenla; BeforeAfterSection.tsx:18-31), 1200+ map, process steps. No dated case studies, no photos of the team/plant, no measurements/timelines. |
| Expertise 25% | 12/25 | Good material specificity (ACM, chapa galvanizada, acrílico termoformado, LED). No named author/owner, no certifications, no technical specs (espesores, garantía en años). |
| Authoritativeness 25% | 9/25 | One testimonial (Todo Tartas). No client logo wall, no reviews link (Google Business Profile), no press. |
| Trustworthiness 30% | 20/30 | Address, phone, email, hours consistent on all pages. Missing: razón social/CUIT, garantía terms, legal/privacy page, no named person (testimonial mentions "Cristian"). |
Weighted E-E-A-T about 52/100.

## Thin content and structure
- Service pages: 144-324 words; no FAQ, no process, no pricing factors, no use cases. Revestimientos has 2 materials; grafica 3 blurbs of 1 sentence each.
- /proyectos: 69 words of text; content is images (12 images, alt present). Filter URLs duplicate the page; they canonicalize to /proyectos (OK once domain fixed).
- /contacto 129 words, functional (form to WhatsApp). Fine as utility page but no map text/how-to-arrive/zonas.
- No FAQ anywhere; no FAQ schema (none recommended for rich results now, but FAQ copy helps AI citation).
- Typos in visible copy: "Exclente" (testimonial, verbatim quote, consider leaving), "Chapa galuanizada" (servicios.json:122, also visible H3), "acrilico", "Corporeos", "CORPOREOS" without accent (Home.tsx:104; footer). "contínuo" (sobre-nosotros) should be "continuo". Typos hurt trust and keyword matching for "corpóreas".

## H1 quality
| Page | H1 | Verdict |
|---|---|---|
| / | "MÁS DE 25 AÑOS DE EXPERIENCIA" (Home.tsx:30, rotating hero slide; slides 2-3: "TRANSFORMAMOS ESPACIOS POTENCIAMOS MARCAS", "UNA MARCA, LA MISMA CALIDAD...", Home.tsx:45,56) | No service/location keyword; H1 changes with the carousel (crawl sees slide 1); crawler text shows missing spaces ("MÁS DE25 AÑOS DEEXPERIENCIA") from line-split spans, check semantics. Recommend a fixed H1 e.g. "Cartelería, letras corpóreas y revestimientos de fachadas en CABA" and move the experience claim to a subtitle (once verified). |
| /soluciones/carteleria | "Cartelería y Corpóreos" | Short; ok, could be "Cartelería y letras corpóreas". |
| /soluciones/revestimientos | "Revestimientos" | Too generic; "Revestimiento de fachadas en ACM y chapa". |
| /soluciones/grafica | "Gráfica Corporativa & Vinilos" | Good. |
| /proyectos | "Galería" | Weak; "Proyectos de cartelería y revestimientos" (also GalleryPage.tsx:248). |

## Cross-page fact consistency (fact_contradictions)
Consistent: address (Av. Triunvirato 3686, CABA), phone +54 9 11 4889 7180 (matches JSON-LD), email, hours Mon-Fri 10-17 across footer, contact, schema, meta.
1. TO CONFIRM (not asserted as wrong): "Más de 25 años de experiencia" (Home.tsx:30; sobre-nosotros "25+ Años de Experiencia"; both pages) vs public registry showing the SRL incorporated in 2018. It may refer to founders' trajectory or a predecessor business. Supporting evidence on site: a testimonial states work with Visione "desde el año 2009" (home) which would be consistent with an earlier trading history. Suggested handling: ask the owner; if it is founders' experience, phrase "Más de 25 años de trayectoria de nuestros fundadores en el rubro" or cite predecessor; add a founding-year/history paragraph on /sobre-nosotros.
2. TO CONFIRM: "+1200 Obras Entregadas" and "100% Fabricación Propia" (sobre-nosotros) have no supporting list; gallery shows far fewer. Keep only if owner can back it up.
3. Naming inconsistency (minor): "Visione Publicidad" (titles, footer) vs "Visione" (body); "Corpóreos" vs "Corporeos"; "Cartelería y Letras Corpóreas" (home card) vs "Cartelería y Corpóreos" (nav/H1). No price/count contradictions found.
4. Title/H1 vs meta: home meta promises "marquesinas" and "en todo el país"; body supports both (carteleria page, about).

## Proof / case studies
Only 3 before/after items and 1 testimonial. Recommend 3-6 case studies (client, problem, materials, dimensions, plazo, city, photo, date) with permission; Google Business Profile reviews embedded/linked; client logos with permission.

## Local intent
"CABA" appears in home title/meta and carteleria title only; the body has no location copy (no barrios, zonas, GBA, visita técnica details, how to arrive, parking/loading). Add a short "Dónde estamos / A quiénes atendemos" block and a LocalBusiness sameAs (Instagram/Facebook already linked on contact). Do not invent neighborhoods; ask owner.

## AI citation readiness: 45/100
Positive: llms.txt exists, clear service definitions, specific materials. Negative: canonical points to Netlify, no FAQ/definitions, no dated facts, no authorship, short passages with few quotable facts, no founding date.

## Freshness
Footer "© 2026"; no dates on projects or posts; no blog. Add dates to case studies.

## Recommendations (priority)
1. Fix canonical/og/schema host (C1).
2. Confirm 25-year claim and add history/founding facts.
3. Expand each service page to 600-900 words: use cases, process, materials comparison (ACM vs chapa; acrílico vs acero), LED options, garantía terms, plazos typical (only if owner confirms), 5-6 FAQs.
4. Rewrite H1s (table above); fix typos.
5. 3-6 case studies + reviews.
6. Local copy block; named contact/owner.
7. Apply titles/descriptions in fixes/04-titles-and-descriptions.csv (7 rows; filter URLs inherit via canonical).

## Metadata source map
Home.tsx:206-208; AboutPage.tsx:33-35; ContactPage.tsx:39-41; GalleryPage.tsx:111-113; components/ServicePage.tsx:132 (reads seoTitle/seoDescription from src/data/servicios.json:5-6, 64-65, 105-106). No site code was modified.
