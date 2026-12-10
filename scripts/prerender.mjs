// Prerender: después de `vite build` (cliente) y `vite build --ssr` (servidor),
// escribe un HTML estático por ruta con el contenido y el <head> de esa página.
// El navegador muestra ese HTML de inmediato y React lo "hidrata" al cargar el JS.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildLlmsFull } from "./llms-full.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const { render } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

const servicios = JSON.parse(fs.readFileSync(path.join(root, "src", "data", "servicios.json"), "utf8"));
const subservicios = JSON.parse(fs.readFileSync(path.join(root, "src", "data", "subservicios.json"), "utf8"));

const ROUTES = [
  "/",
  "/sobre-nosotros",
  "/proyectos",
  "/contacto",
  ...Object.keys(servicios).map((s) => `/soluciones/${s}`),
  ...Object.keys(subservicios).map((s) => `/soluciones/${s}`),
  "/guias/permisos-carteles-caba",
];

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const scriptJson = (data) => JSON.stringify(data).replace(/</g, "\\u003c");
const escapeAttr = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escapeText = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function setTag(html, regex, replacement) {
  if (!regex.test(html)) throw new Error(`No se encontró ${regex} en index.html`);
  return html.replace(regex, replacement);
}

function applyMeta(html, meta, site) {
  if (!meta) return html;
  const url = meta.path !== undefined ? site + meta.path : null;
  const image = meta.image ? (meta.image.startsWith("http") ? meta.image : site + meta.image) : null;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${escapeText(meta.title)}</title>`);
  html = setTag(html, /<meta name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeAttr(meta.description)}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeAttr(meta.title)}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeAttr(meta.description)}" />`);
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`);
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`);
  // Imagen para redes: la de la página o la general (1200x630, scripts/og-images.mjs).
  const ogImage = image ?? site + DEFAULT_IMAGE;
  const ogAlt = meta.imageAlt ?? (meta.image ? meta.title : null);
  for (const [re, tag] of [
    [/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${escapeAttr(ogImage)}" />`],
    [/<meta property="og:image:secure_url" content="[^"]*" \/>/, `<meta property="og:image:secure_url" content="${escapeAttr(ogImage)}" />`],
    [/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`],
  ]) html = setTag(html, re, tag);
  if (ogAlt) {
    html = setTag(html, /<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${escapeAttr(ogAlt)}" />`);
    html = setTag(html, /<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${escapeAttr(ogAlt)}" />`);
  }
  if (url) {
    html = setTag(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeAttr(url)}">`);
    html = html.replace(/<link rel="alternate" hreflang="(es-AR|x-default)" href="[^"]*">/g, (_, lang) => `<link rel="alternate" hreflang="${lang}" href="${escapeAttr(url)}">`);
    html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${escapeAttr(url)}" />`);
  } else {
    html = setTag(html, /\s*<link rel="canonical" href="[^"]*">/, "");
    html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*">/g, "");
    html = setTag(html, /\s*<meta property="og:url" content="[^"]*" \/>/, "");
  }
  if (meta.jsonLd) {
    // Mismo id que usa usePageMeta en el navegador, para que lo reemplace al hidratar.
    html = html.replace("</head>", `  <script type="application/ld+json" id="page-jsonld">${scriptJson(meta.jsonLd)}</script>\n</head>`);
  }
  if (meta.noindex) {
    html = html.replace("</title>", `</title>\n  <meta name="robots" content="noindex, follow" />`);
  }
  return html;
}

const DEFAULT_IMAGE = "/og/visione.jpg";
const site = (template.match(/<link rel="canonical" href="([^"]+?)\/?">/) || [])[1];
if (!site) throw new Error("No se encontró el canonical base en index.html");

// Primeras imágenes de la galería para incluir en el HTML de /proyectos.
// Usa la misma función de Netlify (credenciales de Cloudinary del build) y, si no
// están disponibles, la versión publicada del sitio. Si nada responde, la galería
// se carga como antes, desde el navegador.
async function loadGallery() {
  try {
    const { handler } = await import(pathToFileURL(path.join(root, "netlify", "functions", "galeria.cjs")).href);
    if (process.env.CLOUDINARY_CLOUD_NAME) {
      const res = await handler({ queryStringParameters: {} });
      if (res.statusCode === 200) return JSON.parse(res.body);
    }
  } catch (error) {
    console.warn("prerender: Cloudinary no disponible en el build:", error.message);
  }
  try {
    const res = await fetch(`${site}/.netlify/functions/galeria?`, { signal: AbortSignal.timeout(15000) });
    if (res.ok) return await res.json();
  } catch (error) {
    console.warn("prerender: no se pudo leer la galería publicada:", error.message);
  }
  return null;
}


async function writeRoute(route, file) {
  let gallery = null;
  if (route === "/proyectos") {
    gallery = await loadGallery();
    globalThis.__GALLERY__ = gallery ?? undefined;
    console.log(`prerender: galería con ${gallery?.images?.length ?? 0} imágenes`);
  }
  const { html, meta } = await render(route);
  delete globalThis.__GALLERY__;
  let page = setTag(template, /<div id="root"><\/div>/, `<div id="root">${html}</div>`);
  page = applyMeta(page, meta, site);
  if (route === "/") {
    // Primera foto del hero (HERO_SLIDES[0] en Home.tsx, con el mismo srcset): pedirla
    // antes de leer el resto del HTML, porque es el elemento más grande de la pantalla.
    page = page.replace(
      "</title>",
      `</title>
  <link rel="preload" as="image" href="/images/imagen-hero-1-uca.webp" imagesrcset="/images/imagen-hero-1-uca-800w.webp 800w, /images/imagen-hero-1-uca.webp 1600w" imagesizes="100vw" fetchpriority="high" />`,
    );
  }
  if (route === "/proyectos") {
    // La galería pide sus imágenes a la función de Netlify: se adelanta ese pedido
    // (misma URL que el primer fetch de GalleryPage) y la conexión a Cloudinary.
    page = page.replace(
      "</title>",
      `</title>
  <link rel="preload" href="/.netlify/functions/galeria?" as="fetch" crossorigin />
  <link rel="preconnect" href="https://res.cloudinary.com" />`,
    );
    if (gallery) {
      page = page.replace("</title>", `</title>
  <script>window.__GALLERY__=${scriptJson(gallery)}</script>`);
    }
  }
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page);
  console.log(`prerender ${route.padEnd(28)} -> dist/${file}`);
  return { html, meta };
}

const rendered = [];
for (const route of ROUTES) {
  // "/contacto" -> dist/contacto.html: Netlify la sirve en /contacto sin redirigir
  // (con contacto/index.html redirige con 301 a /contacto/).
  const { html, meta } = await writeRoute(route, route === "/" ? "index.html" : `${route.slice(1)}.html`);
  rendered.push({ url: site + route, title: meta?.title ?? route, description: meta?.description ?? "", html });
}
// Netlify sirve dist/404.html (con estado 404) para cualquier ruta inexistente.
await writeRoute("/404", "404.html");

// llms-full.txt: el índice de public/llms.txt seguido del texto completo de cada página.
const llmsFull = buildLlmsFull({
  site,
  intro: fs.readFileSync(path.join(root, "public", "llms.txt"), "utf8"),
  pages: rendered,
});
fs.writeFileSync(path.join(dist, "llms-full.txt"), llmsFull);
console.log(`prerender llms-full.txt (${llmsFull.length} caracteres) -> dist/llms-full.txt`);
