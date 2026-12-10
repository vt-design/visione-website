// Guía: permisos para carteles, salientes y marquesinas en la Ciudad de Buenos Aires.
// Resume la Ley 2936 de Publicidad Exterior (texto actualizado publicado por la Ciudad, con las
// modificaciones de las Leyes 6513 y 6616).
// No está en el menú: se llega desde las páginas de cartelería y desde las preguntas frecuentes.
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Navbar } from "./components/Navbar"
import { Footer } from "./components/Footer"
import { Photo, SUB_SERVICES } from "./components/SubServicePage"
import { FaqList, SectionTitle, faqJsonLd, type FaqItem } from "./components/Faq"
import { SITE_URL, usePageMeta } from "./seo"

const PATH = "/guias/permisos-carteles-caba"
const TITLE = "Permisos para carteles en CABA"
const HERO = "https://res.cloudinary.com/uxddjova/image/upload/v1795740199/carteleria-frente-acm-rojo-lepore-cartel-bandera-1um3al.webp"
const LAW_URL =
  "https://buenosaires.gob.ar/sites/default/files/2026-07/Ley%202936-2008.pdf"
const BO_URL = "https://boletinoficial.buenosaires.gob.ar/normativaba/norma/123093"

const cld = (url: string, width: number) =>
  url.includes("res.cloudinary.com") ? url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`) : url

// Medidas de la Ley 2936 (art. 5.1 frontales, 5.2 salientes, 5.3 toldos, 5.9 marquesinas).
const MEASURES: { type: string; rows: [string, string][] }[] = [
  {
    type: "Cartel frontal",
    rows: [
      ["Ubicación", "Paralelo a la fachada, en planta baja (o en el 1.er piso si el local está habilitado ahí)"],
      ["Separación de la pared", "Hasta 0,30 m"],
      ["Altura mínima desde la vereda", "2,20 m en todos sus puntos"],
      ["Alto máximo del cartel", "0,60 m (R1) · 0,80 m (R2) · 1 m (zonas comerciales C, E, I)"],
      ["Cantidad", "Uno por fachada; los locales en esquina, uno por frente"],
    ],
  },
  {
    type: "Cartel saliente (bandera)",
    rows: [
      ["Ubicación", "Perpendicular a la fachada, en planta baja"],
      ["Ancho máximo", "0,40 m"],
      ["Cuánto puede sobresalir", "0,80 m (R1 y R2) · 1 m (zonas comerciales C, E, I)"],
      ["Altura de instalación", "Desde los 2,50 m medidos desde la vereda"],
      ["Distancias", "1 m de los linderos; si es luminoso, 1,50 m de ventanas de viviendas y centros de salud"],
      ["Dónde no se permite", "Distritos AE y APH, y Av. Corrientes entre San Martín y Leandro N. Alem"],
    ],
  },
  {
    type: "Marquesina",
    rows: [
      ["Dónde se permite", "Zonas comerciales (C, E, I). La ley admite una excepción de hasta 1 m de alto en ciertos distritos R2a II dentro de un polígono que define"],
      ["Alto máximo", "1 m. Hasta 2 m en zonas C, E e I dentro del polígono que fija la ley (entre Av. General Paz, Av. Cabildo, Av. Santa Fe y el Riachuelo, entre otras), con publicidad en hasta el 50% de cada cara"],
      ["Altura de instalación", "Por encima de los 3 m desde la vereda (2,50 m si hay un balcón arriba)"],
      ["Cuánto puede sobresalir", "Hasta 1 m, y nunca más allá de la línea del balcón"],
      ["Iluminación", "Mínimo 25 lux, medidos a 1 m de la línea oficial y a 1,65 m de altura"],
      ["Dónde no se permite", "Distritos R1 y R2 (salvo la excepción anterior), APH y AE"],
    ],
  },
  {
    type: "Toldo con publicidad",
    rows: [
      ["Qué puede llevar", "Solo el nombre del local y un sponsor relacionado, en la falda del toldo"],
      ["Altura de paso", "Al menos 2,50 m en todos sus puntos"],
      ["Cuánto puede sobresalir", "Hasta un tercio del ancho de la vereda, sin apoyos en la acera"],
    ],
  },
]

const FAQ: FaqItem[] = [
  {
    q: "¿Necesito permiso para poner un cartel en mi local en CABA?",
    a: "Sí. La Ley 2936 de Publicidad Exterior regula todos los anuncios que se ven desde el espacio público, incluidos los carteles frontales, salientes, toldos y marquesinas del propio local. El permiso se puede tramitar junto con el permiso de obra o la habilitación del local, o por separado.",
  },
  {
    q: "¿Cuánto tarda en salir el permiso?",
    a: "La Ley 2936 fija que la oficina tiene 20 días hábiles para revisar la documentación y pedir lo que falte, y que la resolución debe llegar en un plazo de hasta 60 días hábiles desde que el expediente se inicia con la documentación completa.",
  },
  {
    q: "¿Cuánto dura el permiso de una marquesina?",
    a: "Cinco años desde que se otorga. Las marquesinas sí tienen ese plazo de vigencia (a diferencia de los carteles frontales, salientes y toldos del propio local, que la ley exceptúa), y la prórroga se pide al menos 30 días hábiles antes del vencimiento.",
  },
  {
    q: "¿Qué carteles se permiten en un Área de Protección Histórica (APH)?",
    a: "Solo anuncios frontales simples que no ocupen más del 5% de la fachada, con dictamen favorable del Consejo Asesor de Asuntos Patrimoniales. No se admiten carteles salientes ni marquesinas. Las letras sueltas corpóreas son la solución más usada en estos frentes.",
    link: { to: "/soluciones/letras-corporeas", label: "Ver letras corpóreas" },
  },
  {
    q: "¿Cómo sé en qué zona está mi local?",
    a: "La Ley 2936 usa los distritos del Código de Planeamiento Urbano (R1, R2, C, E, I, AE, APH) y asimila a ellos las zonas especiales. Como la normativa urbanística de la Ciudad se actualizó, conviene confirmar la zona de cada dirección con el Gobierno de la Ciudad antes de diseñar el cartel.",
  },
  {
    q: "¿Hace falta un seguro?",
    a: "Sí. Cuando la instalación requiere permiso de obra, la ley exige presentar una póliza de responsabilidad civil que cubra daños a personas o cosas durante el montaje, la permanencia y el desmonte del cartel.",
  },
]

const RELATED = ["letras-corporeas", "marquesinas-y-carteles-salientes", "carteles-led"]

function guideJsonLd() {
  const url = `${SITE_URL}${PATH}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: "Permisos para carteles, salientes y marquesinas en la Ciudad de Buenos Aires (Ley 2936)",
        description:
          "Qué permite la Ley 2936 de Publicidad Exterior de CABA para carteles frontales, salientes, toldos y marquesinas: medidas, zonas, trámite y vigencia.",
        inLanguage: "es-AR",
        url,
        image: cld(HERO, 1200),
        datePublished: "2026-12-10",
        dateModified: "2026-12-10",
        author: { "@id": `${SITE_URL}/#empresa` },
        publisher: { "@id": `${SITE_URL}/#empresa` },
        about: { "@type": "Legislation", name: "Ley 2936 de Publicidad Exterior de la Ciudad de Buenos Aires", url: LAW_URL },
      },
      faqJsonLd(`${url}#faq`, FAQ),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Cartelería y Corpóreos", item: `${SITE_URL}/soluciones/carteleria` },
          { "@type": "ListItem", position: 3, name: TITLE, item: url },
        ],
      },
    ],
  }
}

function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <h2 className="ff-display font-['Audiowide'] text-2xl md:text-3xl font-bold uppercase leading-snug">{title}</h2>
      <div className="w-16 h-1 bg-[#a5cd38]"></div>
      <div className="space-y-4 text-base text-[#1a1c18]/80 leading-relaxed">{children}</div>
    </div>
  )
}

export default function GuidePermisosPage() {
  usePageMeta({
    title: "Permisos para carteles y marquesinas en CABA (Ley 2936) | Visione",
    description:
      "Guía de la Ley 2936 de CABA: medidas de carteles frontales, salientes y marquesinas, en qué zonas se permiten, cómo se tramita el permiso y cuánto dura.",
    path: PATH,
    image: "/og/carteleria.jpg",
    imageAlt: TITLE,
    jsonLd: guideJsonLd(),
  })
  const toTop = () => window.scrollTo({ top: 0 })

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1a1c18] ff-body flex flex-col justify-between">
      <div>
        <Navbar activePage="carteleria" />
        <main>
          {/* HERO (igual al de los servicios) */}
          <section className="relative min-h-[75dvh] lg:min-h-screen pt-32 pb-16 lg:py-0 flex items-center justify-center bg-[#1a1c18] overflow-hidden">
            <img
              src={cld(HERO, 1600)}
              srcSet={[800, 1200, 1600, 2000].map((w) => `${cld(HERO, w)} ${w}w`).join(", ")}
              sizes="100vw"
              alt="Frente comercial revestido en ACM rojo con cartel saliente tipo bandera"
              width={1920}
              height={1080}
              {...{ fetchpriority: "high" }}
              className="absolute inset-0 w-full h-full object-cover opacity-35 filter brightness-90"
            />
            <Link
              to="/soluciones/carteleria"
              onClick={toTop}
              aria-label="Volver a Cartelería y Corpóreos"
              className="group absolute z-20 top-24 lg:top-28 left-6 md:left-12 inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-white/80 hover:text-[#a5cd38] transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span>Volver</span>
            </Link>
            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center text-white space-y-6">
              <h1 className="sr-only">Permisos para carteles, salientes y marquesinas en la Ciudad de Buenos Aires (Ley 2936)</h1>
              <p className="ff-display font-['Audiowide'] text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white uppercase leading-tight">
                {TITLE}
              </p>
              <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto font-light leading-relaxed">
                Qué permite la Ley 2936 para carteles frontales, salientes, toldos y marquesinas, y cómo se tramita.
              </p>
            </div>
          </section>

          {/* RESUMEN */}
          <section className="py-24 px-6 md:px-12">
            <Prose title="Lo esencial">
              <p>
                En la Ciudad de Buenos Aires, todo cartel que se ve desde la calle está regulado por la Ley 2936 de
                Publicidad Exterior. Eso incluye los carteles del propio local: el frontal sobre la fachada, el saliente
                o cartel bandera, el toldo con el nombre del comercio y la marquesina. Para instalarlos hace falta un
                permiso, que se puede tramitar junto con el permiso de obra o la habilitación del local, o por separado.
              </p>
              <p>
                Lo que se puede instalar depende de la zona. En las zonas comerciales se admiten carteles más grandes,
                salientes de hasta 1 metro y marquesinas; en las zonas residenciales R1 y R2 los carteles son más chicos
                y, salvo una excepción puntual, no se permiten marquesinas; y en las Áreas de Protección Histórica (APH) solo se admiten anuncios
                frontales simples, que no superen el 5% de la fachada y cuenten con aprobación patrimonial. Por eso, en
                los frentes protegidos, las letras sueltas corpóreas suelen ser la mejor solución.
              </p>
            </Prose>
          </section>

          {/* MEDIDAS */}
          <section className="py-24 bg-white border-y border-black/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <SectionTitle title="Medidas por tipo de cartel" lead="Lo que fija la Ley 2936 para los carteles de cada local." />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MEASURES.map((m) => (
                  <div key={m.type} className="bg-white border border-black/10 rounded-sm shadow-md p-8">
                    <div className="w-8 h-1 bg-[#a5cd38] mb-5"></div>
                    <h3 className="ff-display font-['Audiowide'] text-lg font-bold uppercase mb-5">{m.type}</h3>
                    <dl className="divide-y divide-black/10">
                      {m.rows.map(([k, v]) => (
                        <div key={k} className="py-3 grid grid-cols-1 sm:grid-cols-[40%_1fr] gap-1 sm:gap-4">
                          <dt className="text-sm font-bold text-[#1a1c18]">{k}</dt>
                          <dd className="text-sm text-[#1a1c18]/75 leading-relaxed">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TRÁMITE */}
          <section className="py-24 px-6 md:px-12">
            <Prose title="Cómo se tramita el permiso">
              <p>
                La solicitud se presenta ante el Gobierno de la Ciudad con la documentación que pide la ley: planos y
                fotos del frente, datos del titular, permiso del propietario del inmueble y, cuando la instalación
                requiere permiso de obra, una póliza de seguro de responsabilidad civil que cubra el montaje, la
                permanencia y el desmonte del cartel. La ley establece que
                la solicitud se tramita por TAD (Trámites a Distancia), la plataforma online de la Ciudad.
              </p>
              <p>
                Según la ley, la oficina tiene 20 días hábiles para revisar la documentación y pedir lo que falte (el
                solicitante tiene 15 días hábiles para completarla), y la resolución debe llegar en un plazo de hasta 60
                días hábiles desde que el expediente se inicia con la documentación completa. En las Áreas de Protección Histórica se suma el dictamen del Consejo Asesor de Asuntos
                Patrimoniales, que es vinculante.
              </p>
              <p>
                Las autorizaciones duran cinco años, salvo las de los carteles frontales, salientes y toldos del propio
                local, que la ley exceptúa de ese plazo porque están ligadas a la actividad. La prórroga se pide al
                menos 30 días hábiles antes del vencimiento, con fotos actualizadas y el certificado de un profesional
                que confirme que la instalación sigue en condiciones.
              </p>
            </Prose>
          </section>

          {/* PREGUNTAS FRECUENTES */}
          <section className="py-24 bg-white border-y border-black/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <FaqList faq={FAQ} />
            </div>
          </section>

          {/* FUENTES */}
          <section className="py-24 px-6 md:px-12">
            <Prose title="Fuentes">
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <a href={LAW_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-[#5b761a] underline-offset-4 hover:text-[#1a1c18]">
                    Ley 2936 de Publicidad Exterior, texto actualizado (Gobierno de la Ciudad de Buenos Aires)
                  </a>
                </li>
                <li>
                  <a href={BO_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-[#5b761a] underline-offset-4 hover:text-[#1a1c18]">
                    Ley 2936 en el Boletín Oficial de la Ciudad, con notas sobre las Leyes 6513 y 6616 que la modificaron
                  </a>
                </li>
              </ul>
              <p className="text-sm text-[#1a1c18]/70">
                Esta guía es un resumen informativo de la Ley 2936 y no reemplaza el asesoramiento profesional ni la
                consulta con el Gobierno de la Ciudad. La normativa y los procedimientos pueden cambiar: confirmá los
                requisitos vigentes para tu dirección antes de iniciar el trámite. Texto de la ley verificado el 10 de diciembre de 2026.
              </p>
            </Prose>
          </section>

          {/* SERVICIOS RELACIONADOS */}
          <section className="py-24 bg-white border-y border-black/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <SectionTitle title="Servicios relacionados" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {RELATED.map((s) => {
                  const r = SUB_SERVICES[s]
                  return (
                    <Link
                      key={s}
                      to={`/soluciones/${s}`}
                      onClick={toTop}
                      className="group bg-white border border-black/10 rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-black">
                        <Photo src={r.heroImg} alt={r.title} widths={[400, 700, 1000]} sizes="(min-width: 768px) 33vw, 100vw" zoom />
                      </div>
                      <div className="p-6 flex items-center justify-between gap-4">
                        <h3 className="ff-display font-['Audiowide'] text-base font-bold uppercase">{r.title}</h3>
                        <ArrowRight size={18} className="shrink-0 text-[#a5cd38] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>

          {/* CTA FINAL */}
          <section className="bg-[#1a1c18] text-white py-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-2 text-center md:text-left">
                <h2 className="ff-display font-['Audiowide'] text-2xl font-bold uppercase text-white">¿Tenés un proyecto en mente?</h2>
                <p className="text-white/70 text-sm max-w-xl">
                  Diseñamos tu cartel teniendo en cuenta lo que admite la normativa de tu zona.
                </p>
              </div>
              <Link
                to="/contacto?servicio=Carteler%C3%ADa%20y%20Corp%C3%B3reos"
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
