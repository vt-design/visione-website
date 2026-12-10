# Agent readiness: visione.com.ar (2026-12-10)

## Lighthouse Agentic Browsing
Not measurable: PSI returned HTTP 429 (daily quota, no API key) for mobile and desktop. Fraction X/N unavailable. Existing raw/psi-home-*.json were not used for this fraction.

## Agent-UX heuristic (/contacto): 100/100, complete
225 a11y nodes, 26 interactive, 0 unnamed interactive, 6 landmarks. Note: html scan found 2 inputs without aria attributes (non-blocking). Kept separate from the Lighthouse fraction. Browser sandbox status not flagged.

## Access policy (robots.txt, public/robots.txt:1-18)
- Training (GPTBot, ClaudeBot, Google-Extended): allowed (explicit Allow: /)
- Search (OAI-SearchBot, PerplexityBot, *): allowed
- User-triggered (ChatGPT-User, Claude-User, Perplexity-User): not blocked; vendors differ on honouring robots.txt
- Content-Signal: none declared (draft, checked 2026-09-23)

## Findings
P0/P1 (high): netlify.app host leaks into agent-facing files
- public/robots.txt:20 Sitemap -> netlify.app
- public/llms.txt:7-9, 13-16, 27-28 (all links)
- public/.well-known/ard.json:4 (urn:air identifier), :7 (url)
- public/skills/pedir-presupuesto/SKILL.md:25 (form URL)
- Live llms-full.txt: 16 netlify refs; live sitemap.xml: 7; /contacto canonical is netlify.
- Impact: agents follow links to a different origin; ard.json entry does not match its serving host. Fix: replace with https://visione.com.ar (draft: seo-audit/fixes/03-robots-or-llms.txt); fix the build site-URL so canonical/sitemap follow.

Passing: server-rendered (303 words without JS), robots reachable, llms.txt 200 text/plain (Lighthouse rule pass), llms-full.txt 200, ard.json 200 application/json, SKILL.md 200 text/markdown, real 404s.

P2/P3 (opportunities): no Content-Signal; no Markdown delivery (index.md 404, no Vary: Accept); no WebMCP (0 registerTool, 0 static forms; /contacto form builds a WhatsApp message via JS); llms.txt Contacto section has non-link items (llms.txt:18-23, info only); no api-catalog/OAuth well-known (n/a).

## Standards status (checked 2026-09-23 per vendor-matrix)
WebMCP, Content-Signal, ai-catalog/ard.json: drafts/proposals. llms.txt: community proposal; Google Search ignores it. No ranking/citation effect is promised.
