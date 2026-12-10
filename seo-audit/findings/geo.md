# GEO Audit - visione.com.ar (heuristic checklist, not a predicted citation rate)

## GEO Readiness Score: 46/100
| Dimension | Weight | Score | Notes |
|---|---|---|---|
| Citability | 25 | 12/25 | Clear service descriptions, but no Q&A headings, no stats, no FAQ, thin per-page prose (to verify passage lengths on /soluciones/*) |
| Structural Readability | 20 | 13/20 | Single H1, logical H2s, SSR/prerendered HTML (curl shows H1 + #root content). Headings are all-caps stylistic, not question-based |
| Multi-Modal | 15 | 8/15 | Image gallery (Cloudinary) present; no video/YouTube; alt text not audited here |
| Authority & Brand | 20 | 5/20 | No sameAs, no author/dates, no external profiles verified, no brand search presence, testimonials unsourced |
| Technical Accessibility | 20 | 8/20 | Crawlable and SSR, but canonical/hreflang/JSON-LD/sitemap/llms.txt all point at a dead Netlify host |
(Scores are heuristic.)

## Critical finding: entity/host split
Production host visione.com.ar serves HTML whose canonical, hreflang (es-AR, x-default), JSON-LD @id/url/logo/image, robots.txt `Sitemap:`, public/sitemap.xml `<loc>`s, llms.txt, llms-full.txt, and /.well-known/ard.json (urn:air + url) all reference https://euphonious-biscochitos-aa2e71.netlify.app. Every machine-readable signal tells AI/search systems the canonical entity lives on a different (reportedly dead) host. This likely explains zero brand visibility. Fix = replace host everywhere with https://visione.com.ar (Codebase, ~30 min, build-time env var).

## AI crawler access (robots.txt)
| Bot | Status | Capability governed |
|---|---|---|
| OAI-SearchBot | Allowed (explicit) | ChatGPT Search citability |
| PerplexityBot | Allowed (explicit) | Perplexity search |
| Claude-SearchBot | Not listed; falls to `User-agent: *` Allow -> allowed | Claude search citability (add explicit rule) |
| GPTBot | Allowed | OpenAI training only (not evidence for ChatGPT Search) |
| ClaudeBot | Allowed | Anthropic training only |
| Google-Extended | Allowed | Gemini/Vertex training+grounding; no effect on Search/AIO (those follow Googlebot, allowed via *) |
| Applebot / Applebot-Extended, CCBot, cohere-ai | Not listed -> allowed by * | Applebot-Extended = Apple Intelligence training only |
Issue: robots.txt `Sitemap:` points to the Netlify host. No Crawl blocks otherwise. Stale comment says the bots "index contenido para respuestas" - GPTBot/ClaudeBot/Google-Extended are training, a policy decision to confirm with owner.

## llms.txt / llms-full.txt
Present (HTTP 200 on visione.com.ar/llms.txt), well-formed Markdown (H1, blockquote summary, Soluciones/Paginas/Contacto/Optional). Defect: ALL links point at the dead Netlify host, so the file sends agents off-domain/to 404s. It also links a SKILL.md "pedir presupuesto" and ard.json (agent-skills discovery), same dead host. llms.txt has no Google Search ranking weight and unproven AI-citation impact; low priority beyond fixing the host. RSL 1.0: no licensing file found/seen (optional). Contact in file: WhatsApp +54 9 11 4889 7180, info@visione.com.ar, L-V 10-17, Av. Triunvirato 3686 (consistent with homepage JSON-LD).

## Structured data
Homepage: one LocalBusiness JSON-LD (name, address, phone, email, hours). Missing: sameAs, geo, priceRange, Organization/WebSite, foundingDate, hasOfferCatalog/Service, per-page Service/BreadcrumbList. All URLs on dead host.

## Passage citability
Home/solution pages describe services in short marketing blocks. Missing: question-style headings ("Que son las letras corporeas?", "Cuanto cuesta..."), materials/process/time-frame facts, price ranges, quantified claims, dated case studies with client names. Recommend 3-5 self-contained Spanish answer blocks per solution page (~100-170 words, direct answer in first 40-60 words), FAQ section, and project pages with location/material/year.

## Search & Entity Grounding Check (WebSearch Proxy)
Point-in-time; results vary by model/session/location. Recheck date: 2027-01-09.
| # | query | query_type | appeared | domain_cited | sources_cited | factual_errors |
|---|---|---|---|---|---|---|
| 1 | Visione Publicidad Buenos Aires | brand | No (registry only) | No | indicadores.ar/empresa/30716146940; boletinoficial.gob.ar; cancilleria.gob.ar directories | Registry entry reports legal address Talcahuano 833 vs site's Av. Triunvirato 3686 (prior check: fiscal address Triunvirato 3686). Match of entity TO CONFIRM; also surfaces credit-history data (2 rejected cheques, paid) - reputational risk |
| 2 | visione.com.ar | brand/domain | No | No | indicadores.ar (unrelated "X Vision"), mercadolibre, diariodecuyo | Domain not recognized at all |
| 3 | letras corporeas CABA | category | No | No | mercadolibre.com.ar listings, academic PDFs | none; competitors = Mercado Libre sellers |
| 4 | revestimiento ACM frentes Buenos Aires | category | No | No | buenosaires.gob.ar PDFs, paint/waterproofing retail | Query intent mismatched (paint); consider "paneles compuestos de aluminio fachadas" |
| 5 | marquesinas Buenos Aires empresa | category | No | No | indicadores.ar, arqa.com, interempresas, orsi aluminio (cancilleria dir.) | none |
Conclusion: zero visibility for brand and category queries; only third-party registry data represents the entity. (Prior quick checks agreed.) No paid assistant data was provided; no Live Assistant Visibility Snapshot.

## Off-Site Entity Consistency Matrix
All profiles below were NOT verified (no profile URLs declared on site; no sameAs; no social links in homepage HTML except wa.me/5491148897180).
| platform | url | links_to_site | name_match | facts_status | notes |
|---|---|---|---|---|---|
| Site JSON-LD / ard.json / llms.txt | visione.com.ar | n/a | Yes | Host mismatch (Netlify) | Critical, see above |
| Google Business Profile | TO CONFIRM | TO CONFIRM | TO CONFIRM | TO CONFIRM | Highest-value off-site asset; match NAP: Av. Triunvirato 3686, +54 9 11 4889 7180, L-V 10-17 |
| Instagram | TO CONFIRM | TO CONFIRM | TO CONFIRM | TO CONFIRM | Not linked from site |
| Facebook | TO CONFIRM | TO CONFIRM | TO CONFIRM | TO CONFIRM | Not linked from site |
| LinkedIn company | TO CONFIRM | TO CONFIRM | TO CONFIRM | TO CONFIRM | Not found in search |
| YouTube | TO CONFIRM | - | - | - | Strongest brand-mention correlate; none known |
| indicadores.ar (registry) | https://indicadores.ar/empresa/30716146940 | No | Yes (SRL, 2018) | Address differs: Talcahuano 833 vs Triunvirato 3686 | fact_contradiction; entity link TO CONFIRM |
| Directories (Paginas Amarillas, Cylex, Mercado Libre store, Argentina Creativa, Wikidata) | TO CONFIRM | TO CONFIRM | - | - | None surfaced for brand queries |
fact_contradictions: (1) registry legal address Talcahuano 833 vs Av. Triunvirato 3686 (legal vs operating address may differ; align or explain); (2) all on-site entity URLs on Netlify vs visione.com.ar.

## Platform readiness (qualitative; no paid-tool numbers)
- Google AIO: crawlable/SSR but canonical points to another host -> likely consolidation problem; Poor until fixed.
- ChatGPT Search: OAI-SearchBot allowed; no indexed presence found. Poor/unknown.
- Perplexity: PerplexityBot allowed; no presence. Poor.
- Bing Copilot: needs Bing Webmaster verification + IndexNow + correct sitemap. Unknown.

## Top 5 changes
1. Replace euphonious-biscochitos host with https://visione.com.ar in canonical, hreflang, JSON-LD, sitemap.xml, robots.txt Sitemap, llms.txt, llms-full.txt, ard.json, skills links. Surface: Codebase. Effort: 30-60 min. Then submit sitemap in GSC and Bing.
2. Claim/optimize Google Business Profile with identical NAP and link to visione.com.ar; add reviews. Surface: Off-Site. 1-2 h.
3. Create/align Instagram, Facebook, LinkedIn (+ YouTube project videos); link to site; add them to JSON-LD sameAs (only verified URLs). Off-Site + Codebase. 2-3 h.
4. Enrich JSON-LD (Organization+LocalBusiness with geo, sameAs, Service per solution, BreadcrumbList) and add Spanish FAQ/answer blocks with materials, process, lead times on /soluciones/*. Codebase/CMS. 4-6 h.
5. Resolve address discrepancy with registry (confirm which entity indicadores.ar lists) and list in business directories (Paginas Amarillas, Cylex, Argentina Creativa, ML). Off-Site. 2 h. Also add Claude-SearchBot and Applebot rules explicitly (5 min).

No hidden AI-directed instructions found on site; llms.txt/skills files are descriptive. Browser sandbox: not applicable (cached HTML, curl).
