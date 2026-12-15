// Página de detalle de un servicio puntual (ej. /soluciones/letras-corporeas).
// No está en el menú: se llega desde el botón "Leer más" de cada solución.
// El contenido de cada página está en src/data/subservicios.json; las secciones
// "options", "scale" y "projects" son opcionales y las fotos de las tarjetas también.
import type { ReactNode } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { FaqList, SectionTitle, faqJsonLd, type FaqItem } from "./Faq"
import { Link, useParams } from "react-router-dom"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { PhotoCarousel } from "./ServicePage"
import NotFoundPage from "../NotFoundPage"
import { SITE_URL, usePageMeta } from "../seo"
import subServiceData from "@/data/subservicios.json"

type Item = { title: string; text: string; image?: string; imageAlt?: string }
type ItemGroup = { title: string; lead: string; items: Item[] }

type SubServiceData = {
  parent: string
  parentTitle: string
  title: string
  subtitle: string
  seoH1: string // título real (h1) para buscadores; no se ve
  seoTitle: string
  seoDescription: string
  heroImg: string
  heroFocus?: string
  images: string[]
  intro: { title: string; paragraphs: string[] }
  cards: ItemGroup // tarjetas numeradas (materiales, tipos…)
  options?: ItemGroup // segunda lista, con foto arriba (iluminación, aplicaciones…)
  scale?: { title: string; text: string; image: string; imageAlt: string }
  projects?: { title: string; items: { name: string; place: string; text: string; image: string }[] }
  faq: FaqItem[]
  related?: string[] // otras páginas de detalle para "Servicios relacionados"
  price?: { amount: number; currency: string; unit: string } // precio de referencia sin IVA (solo para buscadores)
}

export const SUB_SERVICES = subServiceData as Record<string, SubServiceData>

export const SERVICE_LABEL: Record<string, string> = {
  carteleria: "Cartelería y Corpóreos",
  revestimientos: "Revestimientos",
  grafica: "Gráfica corporativa",
}

// Fotos de Cloudinary: tamaño y formato (AVIF/WebP) según el lugar donde se muestran.
const cld = (url: string, width: number) =>
  url.includes("res.cloudinary.com") ? url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`) : url
const cldSrcSet = (url: string, widths: number[]) => widths.map((w) => `${cld(url, w)} ${w}w`).join(", ")

// Columnas según la cantidad de elementos (2, 3 o 4).
const gridCols = (n: number) =>
  n === 2 ? "md:grid-cols-2" : n === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : n === 1 ? "" : "md:grid-cols-3"
const imgSizes = (n: number) => (n === 4 ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" : n === 2 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw")

export default function SubServicePage() {
  const { servicio = "" } = useParams()
  const data = SUB_SERVICES[servicio]
  if (!data) return <NotFoundPage />
  return <SubServiceContent slug={servicio} data={data} />
}

function subServiceJsonLd(slug: string, d: SubServiceData) {
  const url = `${SITE_URL}/soluciones/${slug}`
  const parentUrl = `${SITE_URL}/soluciones/${d.parent}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: d.title,
        serviceType: d.seoH1,
        description: d.seoDescription,
        url,
        image: cld(d.heroImg, 1200),
        provider: { "@id": `${SITE_URL}/#empresa` },
        areaServed: { "@type": "Country", name: "Argentina" },
        ...(d.related ? { isSimilarTo: d.related.map((s) => ({ "@id": `${SITE_URL}/soluciones/${s}#service` })) } : {}),
        isRelatedTo: { "@id": `${parentUrl}#service` },
        ...(d.price
          ? {
              offers: {
                "@type": "Offer",
                url,
                price: d.price.amount,
                priceCurrency: d.price.currency,
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price: d.price.amount,
                  priceCurrency: d.price.currency,
                  unitCode: "MTK",
                  unitText: d.price.unit,
                  valueAddedTaxIncluded: false,
                },
              },
            }
          : {}),
      },
      faqJsonLd(`${url}#faq`, d.faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: d.parentTitle, item: parentUrl },
          { "@type": "ListItem", position: 3, name: d.title, item: url },
        ],
      },
    ],
  }
}

export function Photo({ src, alt, widths, sizes, zoom }: { src: string; alt: string; widths: number[]; sizes: string; zoom?: boolean }) {
  return (
    <img
      src={cld(src, widths[1] ?? widths[0])}
      srcSet={cldSrcSet(src, widths)}
      sizes={sizes}
      alt={alt}
      loading="eager"
      decoding="async"
      width={widths[widths.length - 1]}
      height={Math.round((widths[widths.length - 1] * 3) / 4)}
      className={`h-full w-full object-cover${zoom ? " group-hover:scale-105 transition-transform duration-500" : ""}`}
    />
  )
}

// Secciones con fondo alternado (blanco / gris) según cuáles tenga cada página.
function Band({ tone, children }: { tone: "white" | "gray"; children: ReactNode }) {
  return (
    <section className={`py-24 ${tone === "white" ? "bg-white border-y border-black/5" : ""}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">{children}</div>
    </section>
  )
}

function SubServiceContent({ slug, data }: { slug: string; data: SubServiceData }) {
  const { parent, parentTitle, title, subtitle, seoH1, heroImg, heroFocus, images, intro, cards, options, scale, projects, faq, related } = data
  usePageMeta({
    title: data.seoTitle,
    description: data.seoDescription,
    path: `/soluciones/${slug}`,
    image: `/og/${parent}.jpg`,
    imageAlt: title,
    jsonLd: subServiceJsonLd(slug, data),
  })
  const contactHref = `/contacto?servicio=${encodeURIComponent(SERVICE_LABEL[parent] ?? "")}`
  const toTop = () => window.scrollTo({ top: 0 })
  const carousel = images.map((src) => cld(src, 1400))

  // La introducción va sobre gris; después se alterna blanco / gris.
  let band = 0
  const nextTone = (): "white" | "gray" => (band++ % 2 === 0 ? "white" : "gray")

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1a1c18] ff-body flex flex-col justify-between">
      <div>
        <Navbar activePage={parent} />
        <main>
          {/* HERO (igual al de las soluciones) */}
          <section className="relative min-h-[75dvh] lg:min-h-screen pt-32 pb-16 lg:py-0 flex items-center justify-center bg-[#1a1c18] overflow-hidden">
            <img
              src={cld(heroImg, 1600)}
              srcSet={cldSrcSet(heroImg, [800, 1200, 1600, 2000])}
              sizes="100vw"
              alt={title}
              width={1920}
              height={1080}
              {...{ fetchpriority: "high" }}
              style={{ objectPosition: heroFocus }}
              className="absolute inset-0 w-full h-full object-cover opacity-35 filter brightness-90"
            />
            <Link
              to={`/soluciones/${parent}`}
              onClick={toTop}
              aria-label={`Volver a ${parentTitle}`}
              className="group absolute z-20 top-24 lg:top-28 left-6 md:left-12 inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-white/80 hover:text-[#a5cd38] transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span>Volver</span>
            </Link>
            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center text-white space-y-6">
              <h1 className="sr-only">{seoH1}</h1>
              <p className="ff-display font-['Audiowide'] text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white uppercase leading-tight">
                {title}
              </p>
              <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto font-light leading-relaxed">{subtitle}</p>
              <div className="pt-6">
                <Link
                  to={contactHref}
                  onClick={toTop}
                  className="btn-wipe btn-wipe-light px-8 py-4 bg-[#a5cd38] text-[#1a1c18] font-bold text-sm tracking-wider uppercase rounded-xs shadow-lg inline-flex items-center gap-3 cursor-pointer"
                >
                  <span className="hidden md:block">Solicitar Presupuesto para este Servicio</span>
                  <span className="block md:hidden">Contactanos</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </section>

          {/* INTRODUCCIÓN */}
          <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
              <div className="w-full md:w-1/2 space-y-5">
                <h2 className="ff-display font-['Audiowide'] text-2xl md:text-3xl font-bold uppercase leading-snug">{intro.title}</h2>
                <div className="w-16 h-1 bg-[#a5cd38]"></div>
                {intro.paragraphs.map((p) => (
                  <p key={p} className="text-base text-[#1a1c18]/80 leading-relaxed">{p}</p>
                ))}
              </div>
              <div className="w-full md:w-1/2 overflow-hidden rounded-sm border border-black/10 shadow-lg bg-white">
                <PhotoCarousel images={carousel} title={title} />
              </div>
            </div>
          </section>

          {/* TARJETAS NUMERADAS */}
          <Band tone={nextTone()}>
            <SectionTitle title={cards.title} lead={cards.lead} />
            <div className={`grid grid-cols-1 ${gridCols(cards.items.length)} gap-6`}>
              {cards.items.map((m, idx) => (
                <div
                  key={m.title}
                  className="group bg-white border border-black/10 rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  {m.image ? (
                    <div className="relative aspect-[4/3] overflow-hidden bg-black">
                      <Photo src={m.image} alt={m.imageAlt ?? m.title} widths={[500, 800, 1200]} sizes={imgSizes(cards.items.length)} zoom />
                      <span className="absolute top-4 left-4 ff-display font-['Audiowide'] text-2xl font-bold text-white bg-black/60 backdrop-blur-md px-3 py-1 border border-white/20">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  ) : null}
                  <div className="p-8">
                    {!m.image && <div className="w-8 h-1 bg-[#a5cd38] mb-5"></div>}
                    <h3 className="ff-display font-['Audiowide'] text-lg font-bold uppercase mb-3">{m.title}</h3>
                    <p className="text-sm text-[#1a1c18]/75 leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Band>

          {/* SEGUNDA LISTA (opcional) */}
          {options && (
            <Band tone={nextTone()}>
              <SectionTitle title={options.title} lead={options.lead} />
              <div className={`grid grid-cols-1 ${gridCols(options.items.length)} gap-10 md:gap-8`}>
                {options.items.map((l) => (
                  <div key={l.title} className="group space-y-4">
                    {l.image && (
                      <div className="aspect-[4/3] overflow-hidden rounded-sm border border-black/10 shadow-md group-hover:shadow-xl transition-shadow duration-300 bg-black">
                        <Photo src={l.image} alt={l.imageAlt ?? l.title} widths={[500, 800, 1200]} sizes={imgSizes(options.items.length)} zoom />
                      </div>
                    )}
                    <div className="w-8 h-1 bg-[#a5cd38]"></div>
                    <h3 className="ff-display font-['Audiowide'] text-lg font-bold uppercase">{l.title}</h3>
                    <p className="text-sm text-[#1a1c18]/75 leading-relaxed">{l.text}</p>
                  </div>
                ))}
              </div>
            </Band>
          )}

          {/* BLOQUE CON FOTO (opcional) */}
          {scale && (
            <Band tone={nextTone()}>
              <div className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-16">
                <div className="w-full md:w-1/2 space-y-5">
                  <h2 className="ff-display font-['Audiowide'] text-2xl md:text-3xl font-bold uppercase leading-snug">{scale.title}</h2>
                  <div className="w-16 h-1 bg-[#a5cd38]"></div>
                  <p className="text-base text-[#1a1c18]/80 leading-relaxed">{scale.text}</p>
                </div>
                <div className="w-full md:w-1/2 aspect-[4/3] overflow-hidden rounded-sm border border-black/10 shadow-lg bg-black/5">
                  <Photo src={scale.image} alt={scale.imageAlt} widths={[600, 900, 1200, 1600]} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
              </div>
            </Band>
          )}

          {/* PROYECTOS (opcional) */}
          {projects && (
            <Band tone={nextTone()}>
              <SectionTitle title={projects.title} />
              <div className={`grid grid-cols-1 ${gridCols(projects.items.length)} gap-6`}>
                {projects.items.map((p) => (
                  <article key={p.name} className="group bg-white border border-black/10 rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden bg-black">
                      <Photo src={p.image} alt={`${title} para ${p.name}, ${p.place}`} widths={[400, 700, 1000]} sizes={imgSizes(projects.items.length)} zoom />
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="ff-display font-['Audiowide'] text-base font-bold uppercase">{p.name}</h3>
                      <p className="text-[11px] font-mono font-bold uppercase text-[#5b761a]">{p.place}</p>
                      <p className="text-sm text-[#1a1c18]/75 leading-relaxed">{p.text}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="text-center mt-12">
                <Link
                  to={`/proyectos?filtro=${parent}`}
                  onClick={toTop}
                  className="group text-xs font-bold tracking-wider uppercase text-[#5b761a] hover:text-[#1a1c18] inline-flex items-center gap-2 border-b-2 border-[#5b761a] hover:border-[#1a1c18] pb-1 transition-colors cursor-pointer"
                >
                  <span>Ver más proyectos</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Band>
          )}

          {/* PREGUNTAS FRECUENTES */}
          <Band tone={nextTone()}>
            <FaqList faq={faq} />
          </Band>

          {/* SERVICIOS RELACIONADOS (enlaces entre páginas de detalle) */}
          {related && related.length > 0 && (
            <Band tone={nextTone()}>
              <SectionTitle title="Servicios relacionados" />
              <div className={`grid grid-cols-1 ${gridCols(related.length)} gap-6`}>
                {related.map((s) => {
                  const r = SUB_SERVICES[s]
                  if (!r) return null
                  return (
                    <Link
                      key={s}
                      to={`/soluciones/${s}`}
                      onClick={toTop}
                      className="group bg-white border border-black/10 rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-black">
                        <Photo src={r.heroImg} alt={r.title} widths={[400, 600, 800]} sizes={imgSizes(related.length)} zoom />
                      </div>
                      <div className="p-6 flex items-center justify-between gap-4">
                        <h3 className="ff-display font-['Audiowide'] text-base font-bold uppercase">{r.title}</h3>
                        <ArrowRight size={18} className="shrink-0 text-[#a5cd38] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  )
                })}
              </div>
            </Band>
          )}

          {/* CTA FINAL (igual al de las soluciones) */}
          <section className="bg-[#1a1c18] text-white py-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-2 text-center md:text-left">
                <h2 className="ff-display font-['Audiowide'] text-2xl font-bold uppercase text-white">¿Tenés un proyecto en mente?</h2>
                <p className="text-white/70 text-sm max-w-xl">
                  Nuestro equipo técnico asesora desde el plano inicial hasta el montaje final en cualquier punto del país.
                </p>
              </div>
              <Link
                to={contactHref}
                onClick={toTop}
                className="btn-wipe btn-wipe-light px-8 py-3.5 bg-[#a5cd38] text-[#1a1c18] font-bold text-xs tracking-wider uppercase rounded-xs shadow-md whitespace-nowrap cursor-pointer"
              >
                Contactar Asesor Técnico
              </Link>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  )
}
