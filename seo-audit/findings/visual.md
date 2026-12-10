# Visual findings - visione.com.ar (2026-12-10)
Screenshots: seo-audit/screenshots/{home,carteleria,contacto}_{desktop,mobile}.png (1920x1080, 375x812 @2x). Extra laptop/tablet in screenshots/<page>/. Method: visual review only; DOM touch-target measurement was not possible (managed runtime rejects custom scripts), so sizes are estimated from screenshots.

## Above the fold
- Home: H1 "Mas de 25 anos de experiencia" + CTA "SOLICITAR COTIZACION" visible on desktop and mobile; WhatsApp FAB bottom-right. Client logo strip starts right under the hero on mobile. Good. H1 is brand-claim, not service/keyword; CTA label does not say WhatsApp.
- /soluciones/carteleria desktop: strong hero, H1 "Carteleria y Corporeos", CTA "SOLICITAR PRESUPUESTO PARA ESTE SERVICIO". Good.
- /soluciones/carteleria MOBILE: hero background image does not render (flat dark block, broken-image icon at top-left corner). Hero has large empty space; CTA label differs from desktop ("CONTACTANOS"). Medium issue (lazy-load/mobile image source).
- /contacto: mobile shows H1 "Contacto & Presupuestos" and form "Enviar cotizacion por WhatsApp"; form fields start below fold (first field at ~y 590 CSS px). Clear conversion path. Placeholder "Ej: Martin Rodriguez" renders a replacement glyph (encoding/font issue on "i" with accent) - low issue.

## Mobile
- Viewport meta/responsive layout works; no horizontal scroll observed; hamburger nav present; body text approx 16px+; hero subtitle ~16-18px.
- Touch targets (estimated CSS px): primary CTA ~211x48 OK; WhatsApp FAB ~56x56 OK; form inputs ~212x42 OK (>=24, slightly <48); hamburger icon glyph ~20px (hit area unverified, check >=24); home carousel dots ~7px - below WCAG 2.2 SC 2.5.8 24px min unless spacing exception applies (fails likely, low priority).
- WhatsApp FAB overlaps content at bottom-right (e.g. covers end of "TERMINACIONES" heading on carteleria mobile) - minor.

## Recommendations
1. Fix carteleria mobile hero image (broken image/lazy-load).
2. Enlarge carousel dots hit area to >=24px.
3. Fix accent glyph in contacto placeholder.
4. Make CTA label consistent and mention WhatsApp ("Cotizar por WhatsApp").
5. Verify hamburger hit area >=44px.
