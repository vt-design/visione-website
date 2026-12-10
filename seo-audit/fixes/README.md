# Ready-to-paste fix kit: visione.com.ar

Nothing here has been applied to the site. These are drafts for review.

| File | Target | Impact | Effort | Ready to paste |
|---|---|---|---|---|
| `01-organization-schema.jsonld` | Replace the `<script type="application/ld+json">` in `index.html:50-77` | High | Low | Yes. Add the TO CONFIRM fields when known. |
| `02-service-schema.jsonld` | One `Service` node per `/soluciones/*` page (inject per route) | Medium | Medium | Yes (split per page) |
| `02b-breadcrumb-templates.jsonld` | `BreadcrumbList` per route | Low | Medium | Template |
| `03-robots-or-llms.txt` | `public/robots.txt` (replace), plus host-replacement notes for llms.txt, ard.json and SKILL.md. Also add `User-agent: Claude-SearchBot` / `Allow: /`. | Critical (Sitemap line) | Low | Yes |
| `04-titles-and-descriptions.csv` | `usePageMeta` calls: `Home.tsx:206`, `components/ServicePage.tsx:132` (via `servicios.json`), `GalleryPage.tsx:111`, `AboutPage.tsx:33`, `ContactPage.tsx:39` | Medium | Low | Yes |
| `05-copy-and-offsite.md` | H1s, claims wording, off-site profile updates | Medium | Low | Partly (TO CONFIRM) |

## Deployment checklist

1. Domain fix first (report §7 fix 1). Everything else depends on it.
2. Generate `public/images/soluciones/{carteleria,grafica}/*-foto-principal-800w.webp`.
3. Paste the schema and robots fixes, rebuild with `pnpm run build`, and check `dist/` contains no `euphonious` string.
4. Deploy, then test with the Rich Results Test, the Facebook Sharing Debugger, and a GSC sitemap submit.

## TO CONFIRM (omitted from the live JSON-LD and copy)

- Postal code for Av. Triunvirato 3686 (`postalCode`)
- `geo` coordinates. The Maps embed suggests about -34.58203, -58.47591. Verify against the GBP pin.
- Google Business Profile URL (for `hasMap` and `sameAs`), plus any LinkedIn or YouTube profiles
- Whether the Instagram and Facebook profiles (from `src/app/ContactPage.tsx:244-245`) are active
- `foundingDate` and legal name. The registry shows an SRL incorporated 2018. A testimonial mentions working together "desde 2009".
- The "Más de 25 años de experiencia", "+1200 obras" and "100% fabricación propia" claims
- Neighbourhood wording (Villa Urquiza / Villa Ortúzar)
- Registry legal address (Talcahuano 833) vs. fiscal address (Av. Triunvirato 3686): confirm it is the same entity
- Ratings and reviews: do **not** add `aggregateRating` from on-site testimonials
