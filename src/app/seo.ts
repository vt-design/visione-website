import { useEffect } from "react";

// Dominio público del sitio (también en index.html, robots.txt, sitemap.xml,
// llms.txt, .well-known/ard.json y skills/): cambiarlo en todos a la vez.
export const SITE_URL = "https://visione.com.ar";

// Imágenes para redes: 1200x630 JPG (generadas con scripts/og-images.mjs).
export const DEFAULT_IMAGE = "/og/visione.jpg";
export const DEFAULT_IMAGE_ALT = "Letras corpóreas UCA en el edificio de la Universidad Católica Argentina, trabajo de Visione Publicidad";

export type PageMeta = {
  title: string;
  description: string;
  /** Ruta canónica, ej. "/contacto". Si se omite no se fija canonical. */
  path?: string;
  /** Imagen para redes (ruta absoluta del sitio o URL completa). */
  image?: string;
  /** Texto alternativo de la imagen para redes. */
  imageAlt?: string;
  noindex?: boolean;
  /** Datos estructurados propios de la página (se suman al bloque general de index.html). */
  jsonLd?: object;
};

const PAGE_JSONLD_ID = "page-jsonld";

function setPageJsonLd(json: string | null) {
  let el = document.getElementById(PAGE_JSONLD_ID);
  if (!json) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.id = PAGE_JSONLD_ID;
    el.setAttribute("type", "application/ld+json");
    document.head.appendChild(el);
  }
  el.textContent = json;
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(selector: string, attrs: Record<string, string>, href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    document.head.appendChild(el);
  }
  el.href = href;
}

function setCanonical(href: string | null) {
  setLink('link[rel="canonical"]', { rel: "canonical" }, href);
  setLink('link[rel="alternate"][hreflang="es-AR"]', { rel: "alternate", hreflang: "es-AR" }, href);
  setLink('link[rel="alternate"][hreflang="x-default"]', { rel: "alternate", hreflang: "x-default" }, href);
}

/**
 * Datos estructurados de una página simple: el nodo de la página (WebPage,
 * AboutPage, ContactPage, CollectionPage) y su miga de pan desde el Inicio.
 */
export function pageJsonLd(type: string, path: string, name: string, description: string) {
  const url = SITE_URL + path;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "es-AR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#empresa` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}

export function absoluteImage(image?: string) {
  const img = image ?? DEFAULT_IMAGE;
  return img.startsWith("http") ? img : SITE_URL + img;
}

// Durante el prerender (sin `document`) la página registra acá sus metadatos,
// para que el script de build los escriba en el <head> del HTML estático.
let serverMeta: PageMeta | null = null;
export function takeServerMeta() {
  const meta = serverMeta;
  serverMeta = null;
  return meta;
}

/** Fija título, descripción, canonical y etiquetas Open Graph/Twitter de la página. */
export function usePageMeta(meta: PageMeta) {
  const { title, description, path, image, imageAlt, noindex, jsonLd } = meta;
  if (typeof document === "undefined") serverMeta = meta;
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const url = path !== undefined ? SITE_URL + path : null;
    const imageUrl = absoluteImage(image);
    const alt = imageAlt ?? (image ? title : DEFAULT_IMAGE_ALT);

    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
    setCanonical(url);

    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", imageUrl);
    setMeta("property", "og:image:alt", alt);
    if (url) setMeta("property", "og:url", url);

    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);
    setMeta("name", "twitter:image:alt", alt);
    setPageJsonLd(jsonLdText);
  }, [title, description, path, image, imageAlt, noindex, jsonLdText]);
}
