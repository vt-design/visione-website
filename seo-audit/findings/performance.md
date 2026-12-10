# Performance findings - visione.com.ar (lab, measured 2026-12-10)

Method: bundled Playwright/Chromium (claude-seo venv), 3 cold runs per page/profile (fresh context each), PerformanceObserver for LCP/CLS/longtasks.
Mobile = 412x823 DPR 2.625, CPU 4x slowdown, 150ms RTT, ~1.6 Mbps down (approximation of Lighthouse mobile, NOT Lighthouse itself). Desktop = 1350x940, no throttling (fast network, so times are optimistic).
TBT is an INP proxy only (longtasks after FCP minus 50ms). No INP/field data: PSI quota exhausted, no CrUX creds. No Lighthouse score available, so no 0-100 performance score is reported.
Browser sandbox: not checked via render_page.py; custom script launched default headless Chromium.

## Results (median of 3; range in parentheses)
| Page | Profile | LCP ms | CLS | TBT ms | FCP ms | Requests | Transfer KB |
|---|---|---|---|---|---|---|---|
| / | mobile | 5256 (3400-7968) | 0 | 19 (3-27) | 2908 (1516-5680) | 42 | 1110 |
| /proyectos | mobile | 2512 (2156-2552) | 0 | 34 (18-55) | 2244 | 19 | 823 |
| /soluciones/carteleria | mobile | 1976 (1976-1984) | 0 | 11 | 1796 | 28 | 575 |
| / | desktop | 292 (268-348) | 0 | 0 | 292 | 41-42 | 1110 |
| /proyectos | desktop | 592 (260-656) | 0 | 0 | 524 | 30 | 800 |
| /soluciones/carteleria | desktop | 272 (272-396) | 0 | 0 | 272 | 28 | 1714 |

## CWV status (lab, indicative only)
- CLS: PASS everywhere (0.000 in all 18 runs, zero layout-shift entries).
- INP proxy (TBT): PASS. Max longtask 112ms (mobile, carteleria); typical TBT 3-55ms under 4x CPU throttle. DOM 533 nodes home, 161-260 elsewhere.
- LCP: mobile home FAIL/volatile (3.4-8.0s; median 5.3s, over 4.0s); mobile /proyectos borderline (2.2-2.6s); mobile carteleria PASS-edge (1.98s); all desktop PASS (<0.7s).

## Findings
1. Mobile home LCP = hero `<img imagen-hero-1-uca.webp>` (fetchpriority="high", srcset 800w/1600w, sizes=100vw). On DPR 2.625 the 1600w (169,892 B) variant is chosen. Fonts are preloaded but the hero image is not (fetchpriority on the tag only helps after HTML parse). It competes with 36 other eager images (37 image requests, ~970 KB) on a throttled link. Run 1 had a 2.9s TTFB outlier (cold edge), explaining the 7.97s sample; runs 2-3 had TTFB ~215ms, LCP 5.3s and 3.4s. The spread shows LCP is bandwidth-contention sensitive.
2. Eager-loading tradeoff (user decision, not a regression to undo): home = 70 <img>, 0 loading=lazy, 37 image requests, ~970 KB images of 1.11 MB total on first load. Cost measured: mobile home load event ~5.2-7.9s and LCP median 5.3s; desktop unaffected (load ~0.3-0.65s). Options that keep eager loading: keep hero first in bandwidth priority via `<link rel=preload as=image imagesrcset imagesizes fetchpriority=high>` in the prerendered head, and/or set fetchpriority="low" on below-the-fold images. Not tested (no code changes allowed).
3. 68/70 home imgs lack width/height, yet CLS = 0 with 0 shifts and no zero-height images after load: layout is reserved by CSS (e.g. absolute inset-0 w-full h-full containers / aspect-ratio wrappers). Currently safe; adding width/height remains optional hygiene. /proyectos 1/12 and carteleria 6/7 lack dimensions, also CLS 0.
4. Static assets: hero has Cache-Control public,max-age=0,must-revalidate (Netlify default); repeat visits revalidate each image. Fingerprinted/immutable long cache would help repeat visits (only the hero header was checked).
5. Fonts: 2 woff2 preloaded, 43.8 KB total; no CLS observed. JS 93.5 KB (home) to 134 KB (proyectos) transferred; CSS 19.7 KB.
6. Desktop /soluciones/carteleria transfers ~1.7 MB images (vs 420 KB on mobile): desktop gets larger variants.
7. TTFB ~100ms desktop / ~215ms (throttled) typical; below the 0.8s guideline.
8. /proyectos LCP element is the intro paragraph on mobile (text), and a Cloudinary image (w_400, f_auto) on desktop.

Raw data: scratchpad out.json (not in repo); script C:/Users/etern/AppData/Local/Temp/claude/s/642248557769/scratchpad/perf.py
