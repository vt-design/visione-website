# Cluster / Keyword Gap Findings: visione.com.ar

Mode: Audit (WebSearch zero-paid-tool fallback, ~10 queries, no autocomplete). Volume, difficulty score and position are null; difficulty/opportunity are qualitative. Full structured data in cluster.json.

## Keyword Opportunity Table
| # | Keyword | Cluster | Intent | Est. difficulty | Opportunity | Action | Target URL |
|---|---|---|---|---|---|---|---|
| 1 | letras corpóreas | carteleria | commercial | high | high | New page | /soluciones/carteleria/letras-corporeas |
| 2 | carteles corpóreos Buenos Aires | carteleria | commercial | medium | high | Same page (geo) | idem |
| 3 | cuánto cuesta un cartel con letras corpóreas | carteleria | commercial | low | high | New guide | /blog/precio-letras-corporeas |
| 4 | fábrica de carteles luminosos LED Buenos Aires | LED | commercial | medium | high | New page | /soluciones/carteleria/carteles-luminosos-led |
| 5 | carteles luminosos | LED | commercial | high | medium | Same page | idem |
| 6 | marquesinas publicitarias | marquesinas | commercial | medium | high | New page | /soluciones/carteleria/marquesinas |
| 7 | cartel saliente | marquesinas | commercial | medium | medium | New page | /soluciones/carteleria/carteles-salientes |
| 8 | permiso anuncio publicitario CABA | normativa | informational | medium | high | New guide | /blog/permiso-carteles-caba |
| 9 | tótem publicitario | tótems | commercial | medium | high | New page | /soluciones/carteleria/totems |
| 10 | revestimiento de frentes ACM | revestimientos | commercial | medium | high | New page | /soluciones/revestimientos/acm |
| 11 | revestimiento de frente comercial precio | revestimientos | commercial | low | high | New guide | /blog/precio-revestimiento-frente-acm |
| 12 | frente de local aluminio compuesto | revestimientos | commercial | low | medium | Same as 10 | idem |
| 13 | revestimiento de chapa para frentes | revestimientos | commercial | medium | medium | New page | /soluciones/revestimientos/chapa |
| 14 | ploteo de vehículos | vehículos | commercial | medium | high | New page | /soluciones/grafica/ploteo-vehiculos |
| 15 | ploteo de flotas empresas | vehículos | commercial | low | high | Same as 14 | idem |
| 16 | vinilos para vidrieras y locales | vinilos | commercial | medium | medium | New page | /soluciones/grafica/vinilos |
| 17 | gráfica corporativa | vinilos | commercial | high | low | Keep/refine title | /soluciones/grafica |
| 18 | empresa de cartelería CABA | general | commercial | high | high | Optimize home + GBP + LocalBusiness schema | / |
| 19 | visione publicidad | brand | navigational | low | low | Brand SERP hygiene | / |

All current_ranking: unknown (not measured). SERP observations: queries returned mostly directories (argentino.com.ar), MercadoLibre, GCBA regulatory pages and Spain price guides; few true Argentine signage manufacturers ranked, which suggests a modest barrier for well-built service pages.

## PAA / Questions
Data source: question-mining fallback (live PAA not visible in WebSearch). None answered on site.
| Question | source_type | Intent | Funnel | Target URL | SERP format |
|---|---|---|---|---|---|
| ¿Cuánto cuesta un cartel con letras corpóreas? | inferred_question | commercial | MOFU | /blog/precio-letras-corporeas | guide |
| ¿Qué permisos necesito para un cartel en CABA? | autocomplete_or_forum (gov/tramite SERP) | informational | TOFU | /blog/permiso-carteles-caba | steps |
| Diferencia entre cartel saliente y marquesina | inferred_question | informational | TOFU | /preguntas-frecuentes | definition |
| ¿Marquesinas en zonas APH? | inferred_question | informational | MOFU | /blog/permiso-carteles-caba | short answer |
| Vigencia del permiso de cartel | inferred_question | informational | MOFU | idem | short answer |
| ¿Qué es el ACM y cuánto dura? | inferred_question | informational | TOFU | /soluciones/revestimientos/acm | definition |
| ¿Cuánto cuesta revestir un frente con ACM? | inferred_question | commercial | MOFU | /blog/precio-revestimiento-frente-acm | price guide |
| Acrílico, inox o polyfan: cuál conviene | inferred_question | commercial | MOFU | /blog/materiales-letras-corporeas | comparison |
| ¿Cuánto dura un ploteo vehicular? | inferred_question | informational | MOFU | /soluciones/grafica/ploteo-vehiculos | short answer |
| ¿Instalan en todo el país? | inferred_question | commercial | BOFU | /preguntas-frecuentes | FAQ (partial on site) |
| ¿Qué póliza exige el permiso de cartel? | autocomplete_or_forum (gov SERP) | informational | MOFU | /blog/permiso-carteles-caba | checklist |

## Competitor Snapshot
Selection: businesses surfaced in BA/GBA signage SERPs (directories/LinkedIn). Competitor sites were not fetched; treat as low confidence.
- Plotter7 (Ramos Mejía): letras corpóreas polyfan, gigantografías, vinilos, vidrieras.
- Ensamble Publicidad (Morón): carteles, luminosos, marquesinas, back light, letras corpóreas.
- Verdad Publicidad SA (Avellaneda): letras corpóreas metálicas.

| Dimension | Visione | Competitors (observed) |
|---|---|---|
| Landing pages | 3 broad service pages | Granular service lists in listings; own-site depth unverified |
| Depth | 69-324 words/page | Not measured |
| Pricing clarity | None | None surfaced; no Argentine price guide in SERP |
| Proof | Gallery only, no case studies | Not measured |
| Permit expertise | None | None surfaced (gov/tramite sites own it) |
| Local presence | CABA mentioned; GBP/schema unverified | Present in local directories with NAP |

## Content Gap Matrix
| Topic | Gap type | Funnel | Format | Priority | Effort |
|---|---|---|---|---|---|
| Letras corpóreas | missing service page | MOFU | service page + material table | P1 | M |
| Marquesinas / carteles salientes | missing service pages | MOFU | 2 pages + rule summary | P1 | M |
| Carteles LED | missing service page | MOFU | service page | P1 | M |
| Revestimiento ACM / chapa | missing service page | MOFU | service page + before/after | P1 | M |
| Ploteo de flotas | missing service page | MOFU | service page, B2B | P1 | L |
| Permisos CABA | informational | TOFU | guide (verify vs Ley 2936) | P2 | M |
| Precios (letras, ACM) | commercial | MOFU | cost-factor guides, no invented prices | P2 | M |
| FAQ | format | MOFU/BOFU | /preguntas-frecuentes | P2 | L |
| Case studies | proof | BOFU | 3-5 cases | P2 | H |
| Tótems | missing page | MOFU | service page | P3 | L |

## Hub/Spoke and Cannibalization
Hubs: /soluciones/carteleria (letras, LED, marquesinas, salientes, tótems), /soluciones/revestimientos (ACM, chapa), /soluciones/grafica (ploteo, vinilos); guides link to the relevant spokes. Cannibalization: /proyectos and its 3 ?filtro= URLs share title/H1/description (canonicalize or differentiate); "letras corpóreas" is spread across home/proyectos/carteleria, so assign it to a single page.
