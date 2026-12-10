# Schema audit - visione.com.ar

## Detected
- 1 JSON-LD block (LocalBusiness) on all 8 raw pages, identical (source: index.html:50-77). No Microdata/RDFa.
- Block is syntactically valid; context https, ISO-style hours OK.

## Validation errors
- CRITICAL: @id (index.html:54), url (:57), logo (:58), image (:59) point to dead netlify host (404). Also canonical/hreflang/og:url/og:image (index.html:17-19,36-37,42,47) use the same host; fix together.
- Same block, same @id repeated on every page (no page-specific entity).
- logo should be ImageObject (recommended); generic LocalBusiness type; no sameAs; no geo; no priceRange/ratings (fine to omit).
- Hours are static in index.html head; JSON-LD is inside the SPA shell so it is not page-specific.

## Recommendations
1. Org: type ["LocalBusiness","HomeAndConstructionBusiness"] (closest fit; alternative "ProfessionalService" is not better). See fixes/01-organization-schema.jsonld (includes WebSite, sameAs from ContactPage.tsx:244-245).
2. Service x3 on /soluciones/* pages, one per page (fixes/02-service-schema.jsonld; emit only the matching node on each page, provider references #empresa).
3. BreadcrumbList on inner pages (template fixes/03-breadcrumb-templates.jsonld; "Soluciones" has no URL, so item omitted; confirm there is no /soluciones index page). Adjust name/URL per page.
4. Per-page JSON-LD requires per-route injection (react-helmet or prerender); /sobre-nosotros could be AboutPage, /contacto ContactPage (optional).
5. Do not add FAQPage/HowTo. No Review/AggregateRating without verified data.

## TO CONFIRM (omitted from files)
- geo coordinates for Av. Triunvirato 3686
- foundingDate, legal name, CUIT/taxID
- priceRange, aggregateRating/review (src/app has review images but no verified counts)
- additional sameAs (LinkedIn, YouTube, Google Business Profile); Instagram/Facebook taken from ContactPage.tsx:244-245, confirm still active
- whether hours include weekends/holiday exceptions; Saturday closed
- whether CABA addressLocality/region wording and postalCode (add postalCode once verified)
- image choice: hero UCA image used; logo file verified in public/images/logos
