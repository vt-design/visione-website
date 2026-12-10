# Copy and off-site edits (borrador, es-AR)

## H1s

| Page | Current | Proposed |
|---|---|---|
| `/` (`src/app/Home.tsx:30`) | MÁS DE 25 AÑOS DE EXPERIENCIA (changes with the carousel) | **Cartelería, letras corpóreas y revestimientos de frentes en CABA**. Keep the slide headlines as `<p>`/`<h2>`. |
| `/soluciones/revestimientos` | Revestimientos | **Revestimientos de frentes en ACM y chapa** |
| `/soluciones/carteleria` | Cartelería y Corpóreos | **Cartelería y letras corpóreas** |
| `/soluciones/grafica` | Gráfica Corporativa & Vinilos | **Gráfica corporativa, vinilos y ploteo de vehículos** |
| `/proyectos` | Galería | **Proyectos de cartelería y revestimientos** |

## Experience claim (TO CONFIRM with the owner)

The current text is "Más de 25 años de experiencia". If it refers to the founders' track record rather than the company (the SRL was incorporated in 2018), use:

> Más de 25 años de trayectoria en el rubro de la cartelería, ahora como Visione Publicidad.

Also add a short history paragraph to /sobre-nosotros with verifiable dates.

## Local body copy (example for the home intro; confirm the barrio)

> Somos un taller de cartelería en Av. Triunvirato 3686, CABA. Diseñamos, fabricamos e instalamos letras corpóreas, marquesinas, carteles luminosos y revestimientos de frentes en ACM para comercios y empresas de Buenos Aires y de todo el país.

## Off-site

- **Google Business Profile:** set the website to `https://visione.com.ar`. Name "Visione Publicidad", address "Av. Triunvirato 3686, CABA" plus postal code, phone +54 9 11 4889 7180, hours Mon–Fri 10–17. Primary category: "Empresa de rótulos" / sign shop (pick the closest available). Add project photos monthly and ask recent clients for reviews.
- **Instagram / Facebook bios:** link to `https://visione.com.ar` (not netlify.app) with the same NAP.
- **Directories:** Bing Places, Apple Business Connect, Páginas Amarillas, signage trade directories. Use identical NAP, the domain, and the same one-line description:
  > Visione Publicidad: diseño, fabricación e instalación de cartelería, letras corpóreas, marquesinas y revestimientos de frentes en CABA.
- **Site footer:** add crawlable `<a href>` links to Instagram, Facebook and the GBP. Today they are `window.open` buttons on /contacto only (`src/app/ContactPage.tsx:243-250`).
