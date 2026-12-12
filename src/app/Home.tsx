import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Link } from "react-router-dom";
import PhotoMosaicSection from "./components/PhotoMosaicSection";
import { usePageMeta } from "./seo";
import { LazyImg, usePreloadImages } from "./components/LazyImg";

// ─── DATA & CONSTANTS ────────────────────────────────────────────────────────

type HeroSlide = {
  image: string;
  title: string;
  titleLines: { text: string; accent?: boolean }[][];
  subtitle: string;
  align?: "left" | "right";
  focus?: string; // object-position de la imagen
  alt: string; // descripción de la foto (no el titular)
};

const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/imagen-hero-1-uca.webp",
    alt: "Letras corpóreas UCA en el edificio de la Universidad Católica Argentina, trabajo de Visione Publicidad",
    // En celulares el logo UCA queda contra el borde derecho: correr el recorte hacia él.
    focus: "78% center",
    title: "MÁS DE 25 AÑOS DE EXPERIENCIA",
    titleLines: [
      [{ text: "MÁS DE" }],
      [{ text: "25 AÑOS", accent: true }, { text: " DE" }],
      [{ text: "EXPERIENCIA" }],
    ],
    subtitle:
      "Soluciones combinando conocimiento, calidad y compromiso en cada proyecto.",
  },
  {
    image: "/images/imagen-hero-2-ivess.webp",
    alt: "Logo corpóreo de IVESS en la fachada de una planta industrial, trabajo de Visione Publicidad",
    // El cartel está a la izquierda de la foto: el texto va del lado derecho.
    align: "right",
    // En pantallas angostas el recorte centrado corta el logo: lo corremos hacia la izquierda.
    focus: "18% center",
    title: "TRANSFORMAMOS ESPACIOS POTENCIAMOS MARCAS",
    titleLines: [
      [{ text: "TRANS-" }],
      [{ text: "FORMAMOS", accent: true}],
      [{ text: "POTENCIAMOS" }],
    ],
    subtitle:
      "Revestimientos y cartelería que transforman fachadas y destacan tu marca.",
  },
  {
    image: "/images/imagen-hero-3-continental.webp",
    alt: "Letras corpóreas amarillas de Continental sobre un frente revestido en ACM, trabajo de Visione Publicidad",
    title: "UNA MARCA, LA MISMA CALIDAD EN CADA PUNTO DEL PAÍS",
    titleLines: [
      [{ text: "UNA MARCA," }],
      [{ text: "CALIDAD", accent: true }, {text: " EN"}],
      [{text: "TODO EL PAIS"}]
    ],
    subtitle:
      "Llegamos a cada destino con la misma dedicación y excelencia.",
  },
];

const CLIENT_LOGOS = [
  { name: "ADIDAS", src: "/images/imagenes-clientes/logo-adidas.png", width: 256, height: 256 },
  { name: "BAYER S.A.", src: "/images/imagenes-clientes/logo-bayer.png", width: 256, height: 256 },
  { name: "MERCEDES BENZ", src: "/images/imagenes-clientes/logo-mercedes-benz.png", width: 256, height: 256 },
  { name: "BRIDGESTONE", src: "/images/imagenes-clientes/logo-bridgestone.png", width: 256, height: 256 },
  { name: "GALENO", src: "/images/imagenes-clientes/logo-galeno.webp", width: 218, height: 51 },
  { name: "RENAULT", src: "/images/imagenes-clientes/logo-renault.png", width: 308, height: 270 },
  { name: "ROYAL ENFIELD", src: "/images/imagenes-clientes/logo-royal-enfield.webp", width: 992, height: 177 },
  { name: "MARKOVA", src: "/images/imagenes-clientes/logo-markova.svg", width: 150, height: 21 },
  { name: "ICBC", src: "/images/imagenes-clientes/logo-icbc.svg", width: 103, height: 39 },
  { name: "LEVIS", src: "/images/imagenes-clientes/logo-levis.svg", width: 77, height: 32 },
  { name: "SAO", src: "/images/imagenes-clientes/sao-logo.svg", width: 100, height: 68 },
  { name: "MONTAGNE", src: "/images/imagenes-clientes/montagne-logo.svg", width: 320, height: 137 },
  
  // logos nuevos
  { name: "AEROLINEAS ARGENTINAS", src: "/images/imagenes-clientes/logo-aerolineas-argentinas.svg", width: 550, height: 138 },
  { name: "ANDREANI", src: "/images/imagenes-clientes/logo-andreani.svg" },
  { name: "BAIC", src: "/images/imagenes-clientes/logo-baic.png", width: 256, height: 256 },
  { name: "CONTINENTAL", src: "/images/imagenes-clientes/logo-continental.svg", width: 3768, height: 2220 },
  { name: "HONDA", src: "/images/imagenes-clientes/logo-honda.png", width: 256, height: 256 },
  { name: "KAWASAKI", src: "/images/imagenes-clientes/logo-kawasaki.png", width: 256, height: 256 },
  { name: "MADIFE", src: "/images/imagenes-clientes/logo-medife.svg", width: 100, height: 37 },
  { name: "MEGATLON", src: "/images/imagenes-clientes/logo-megatlon.svg", width: 200, height: 50 },
  { name: "PATAGONIA FLOORING", src: "/images/imagenes-clientes/logo-patagonia-flooring.png", width: 1341, height: 139 },
];

const SERVICE_CARDS = [
  {
    num: "01",
    title: "REVESTIMIENTO DE FACHADAS",
    desc: "Renovamos fachadas con soluciones de revestimiento que combinan diseño, calidad y durabilidad.",
    tags: "ACM · CHAPA · PLEGADOS · CALADOS",
    photo: "/images/imagen-servicio-revestimiento.webp",
    width: 1024,
    height: 1024,
    page: "/soluciones/revestimientos",
  },
  {
    num: "02",
    title: "CARTELERÍA Y LETRAS CORPOREAS",
    desc: "Diseñamos y producimos carteles y letras con y sin iluminación para destacar cada marca.",
    tags: "ACM · ACRÍLICO · CHAPA · ACERO · LED",
    photo: "/images/imagen-servicio-carteleria.webp",
    width: 768,
    height: 633,
    page: "/soluciones/carteleria",
  },
  {
    num: "03",
    title: "GRÁFICA CORPORATIVA",
    desc: "Soluciones gráficas para comunicar la identidad de empresas e instituciones.",
    tags: "SEÑALETICA · VINILOS · PLOTEO ",
    photo: "/images/imagen-servicio-grafica.webp",
    width: 1688,
    height: 800,
    page: "/soluciones/grafica",
  },
];

// Perfil de Google de Visione: las reseñas de esta sección salen de ahí.
const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=13464736612900752052";

function GoogleG({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

const REVIEWS = [
  {
    quote:
      "Exclente trabajo!! Hemos hecho trabajos con Visione desde el año 2009, siempre excelente y este ultimo recien instalado muestra una empresa con amplia experiencia y profesionalismo. Lo mejor, no solo cumplen los plazos sino que los mejoran. Gracias Cristian por tu impecable atención y trabajo.",
    name: "Sebastián",
    company: "Todo Tartas",
    photo: "/images/imagen-review-1.webp",
    focus: "center 60%",
  },
  {
    quote:
      "Excelente servicio y calidad. Hace años que realizamos trabajos con Visione y cumplen con todo en tiempo y forma. De primera la atención de Cristian y de Ariel, lo recomendamos.",
    name: "Martín",
    company: "Hus Realty",
    photo: "/images/imagen-review-2.webp",
    focus: "center 40%",
  },
  {
    quote:
      "Excepcional servicio como siempre. Completamente agradecidos por el trabajo realizado en nuestra nueva oficina. ¡Muchas gracias Visione Publicidad!",
    name: "Tomas",
    company: "Salaya Romera",
    photo: "/images/imagen-review-3.webp",
    focus: "center 25%",
  },
];


// Cada imagen del hero tiene una versión de 800px para pantallas chicas.
const heroSrcSet = (src: string) =>
  `${src.replace(/\.webp$/, "-800w.webp")} 800w, ${src} 1600w`;

function HeroSlideCopy({
  slide,
}: {
  slide: HeroSlide;
}) {
  const handleNav = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const right = slide.align === "right";

  return (
    <div
      className={`flex w-full max-w-3xl flex-col ${
        right ? "md:ml-auto md:items-end md:text-right" : ""
      }`}
    >
      <div className="h-[11rem] sm:h-[12rem] lg:h-[18rem] flex items-center">
        {/* El titular cambia con cada slide: no es el <h1> (ese es fijo, arriba del carrusel). */}
        <p className="ff-display text-[clamp(2rem,9.5vw,3.4rem)] sm:text-[clamp(1.4rem,6vw,4.5rem)] font-bold tracking-tight text-white uppercase leading-[1.05] font-audiowide">
          {slide.titleLines.map((line, lineIndex) => (
            <span key={lineIndex} className="block whitespace-nowrap">
              {line.map((segment, segmentIndex) => (
                <span
                  key={segmentIndex}
                  className={segment.accent ? "text-[#a5cd38]" : undefined}
                >
                  {segment.text}
                </span>
              ))}
              {/* Espacio real entre renglones, para que el texto no quede pegado ("MÁS DE25 AÑOS"). */}
              {" "}
            </span>
          ))}
        </p>
      </div>
      <div className="h-[4.5rem] sm:h-[3.5rem]">
        <p className="text-base sm:text-xl text-white/90 leading-relaxed font-light max-w-2xl">
          {slide.subtitle}
        </p>
      </div>
       <div className="pt-4 flex items-start">
        <Link
          to="/contacto"
          onClick={handleNav}
          className="btn-wipe btn-wipe-primary px-8 py-4 bg-[#a5cd38] text-[#1a1c18] font-bold text-xs tracking-wider uppercase rounded-xs shadow-lg flex items-center gap-3 whitespace-nowrap cursor-pointer"
        >
          <span>Solicitar Cotización</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

// ─── MAIN APP COMPONENT ───────────────────────────────────────────────────────

export default function HomePage() {
  usePageMeta({
    title: "Cartelería y Revestimientos en CABA, GBA y Argentina | Visione",
    description: "Carteles para negocios, revestimiento de fachadas en ACM y chapa, y gráfica corporativa. Fabricamos e instalamos en CABA, Gran Buenos Aires y toda la Argentina.",
    path: "/",
  });

  // const [activePage, setActivePage] = useState("home");
  const [heroIndex, setHeroIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [incoming, setIncoming] = useState<{ idx: number; key: number } | null>(null);
  const heroIndexRef = useRef(0);
  // Las otras reseñas todavía no se ven: pedir sus fotos ya para que el cambio sea instantáneo.
  usePreloadImages(REVIEWS.map((review) => review.photo));

  const handleNav = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    // if (activePage !== "home") return;
    let cancelled = false;
    const decodeNext = (idx: number) => {
      // Decode the next photo before its wipe starts: decoding a full-screen image
      // on the first frame of the animation made the slide stutter on phones.
      const img = new Image();
      img.sizes = "100vw";
      img.srcset = heroSrcSet(HERO_SLIDES[idx].image);
      img.src = HERO_SLIDES[idx].image;
      return img.decode().catch(() => undefined);
    };
    const interval = setInterval(() => {
      const next = (heroIndexRef.current + 1) % HERO_SLIDES.length;
      decodeNext(next).then(() => {
        if (cancelled) return;
        setIncoming({ idx: next, key: Date.now() });
        setTimeout(() => {
          if (cancelled) return;
          heroIndexRef.current = next;
          setHeroIndex(next);
          setIncoming(null);
        }, 850);
      });
    }, 3800);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  
  /* 
    gradiente del hero

    <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c18] via-transparent to-black/30" />
  */

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1a1c18] ff-body selection:bg-[#a5cd38] selection:text-[#1a1c18] flex flex-col justify-between">
      <div>
        <Navbar activePage="home" />
        <main>

        {/* HERO SECTION */}
        <section className="relative h-[75dvh] lg:h-screen bg-[#1a1c18] overflow-hidden flex items-center">
          <div className="absolute inset-0 overflow-hidden">
            <style>{`
              @keyframes heroWipeIn {
                from { transform: translateX(100%); }
                to   { transform: translateX(0); }
              }
              @keyframes heroCopyWipeIn {
                from { transform: translateX(100vw); }
                to   { transform: translateX(0); }
              }
              @keyframes heroCopyWipeOut {
                from { transform: translateX(0); }
                to   { transform: translateX(-100vw); }
              }
              .hero-wipe-in {
                animation: heroWipeIn 0.82s cubic-bezier(0.77, 0, 0.175, 1) forwards;
              }
              .hero-copy-wipe-in {
                animation: heroCopyWipeIn 0.82s cubic-bezier(0.77, 0, 0.175, 1) forwards;
              }
              .hero-copy-wipe-out {
                animation: heroCopyWipeOut 0.82s cubic-bezier(0.77, 0, 0.175, 1) forwards;
              }
            `}</style>
            {/* Base layer — current image, stays in place */}
            <img
              src={HERO_SLIDES[heroIndex].image}
              srcSet={heroSrcSet(HERO_SLIDES[heroIndex].image)}
              sizes="100vw"
              alt={HERO_SLIDES[heroIndex].alt}
              {...{ fetchpriority: "high" } /* React 18: atributo en minúsculas */}
              style={{ objectPosition: HERO_SLIDES[heroIndex].focus }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Incoming layer — mounts off-screen right, slides in, then unmounts */}
            {incoming && (
              <img
                key={incoming.key}
                src={HERO_SLIDES[incoming.idx].image}
                srcSet={heroSrcSet(HERO_SLIDES[incoming.idx].image)}
                sizes="100vw"
                alt={HERO_SLIDES[incoming.idx].alt}
                style={{ objectPosition: HERO_SLIDES[incoming.idx].focus }}
                className="absolute inset-0 w-full h-full object-cover hero-wipe-in"
              />
            )}
          </div>

          { /* acá iba el gradiente */}
          {/* El gradiente sigue al lado del texto: se cruza al derecho en los slides con align "right". */}
          <div
            className={`absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent transition-opacity duration-700 ${
              HERO_SLIDES[incoming?.idx ?? heroIndex].align === "right" ? "md:opacity-0" : ""
            }`}
          />
          <div
            className={`absolute inset-0 hidden bg-gradient-to-l from-black/45 via-black/10 to-transparent transition-opacity duration-700 md:block ${
              HERO_SLIDES[incoming?.idx ?? heroIndex].align === "right" ? "opacity-100" : "opacity-0"
            }`}
          />


          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-16">
            <div className="w-full">
              { /*<span className="inline-block px-3.5 py-1.5 bg-[#a5cd38]/20 border border-[#a5cd38]/50 text-[#a5cd38] text-xs font-mono font-bold tracking-widest uppercase rounded">
                FABRICANTE INDUSTRIAL EN BUENOS AIRES
              </span> */}

              {/* Título principal para buscadores y lectores de pantalla. No se ve
                  (sr-only): el titular visible cambia con cada slide. */}
              <h1 className="sr-only">
                Visione: cartelería, revestimientos y gráfica en CABA, Gran Buenos Aires y toda la Argentina.
              </h1>

              <div className="relative h-[23.5rem] sm:h-[23.75rem] lg:h-[29.75rem]">
                <div
                  className={`absolute inset-0 flex flex-col ${
                    incoming ? "hero-copy-wipe-out" : ""
                  }`}
                >
                <HeroSlideCopy
                    slide={HERO_SLIDES[heroIndex]}
                  />
                </div>

              {incoming && (
                  <div
                    key={`hero-copy-${incoming.key}`}
                    className="absolute inset-0 flex flex-col hero-copy-wipe-in"
                    aria-hidden="true"
                  >
                  <HeroSlideCopy
                      slide={HERO_SLIDES[incoming.idx]}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 right-8 z-20 flex items-center gap-0">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  heroIndexRef.current = i;
                  setHeroIndex(i);
                  setIncoming(null);
                }}
                className="group/dot flex h-6 min-w-6 cursor-pointer items-center justify-center px-1"
                aria-label={`Ver imagen ${i + 1}`}
              >
                <span aria-hidden="true" className={`block h-2 rounded-full transition-all ${heroIndex === i ? "w-8 bg-[#a5cd38]" : "w-2 bg-white/40 group-hover/dot:bg-white/70"
                  }`} />
              </button>
            ))}
          </div>
        </section>

        {/* TRUST BAR */}
        <section className="bg-white border-y border-black/10 py-8 shadow-sm overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 mb-4 text-center">
            {/*<span className="text-[11px] font-mono font-bold text-[#637f1d] uppercase tracking-widest">
              CONFIAN EN NUESTRA INGENIERÍA VISUAL
            </span>*/}
          </div>

          <div className="relative w-full overflow-hidden">
            <div className="animate-marquee flex items-center gap-12 md:gap-16">
              {/*filter grayscale hover:grayscale-0 opacity-75 hover:opacity-100 transition-all duration-300 shrink-0 */}
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center p-3 bg-[#F8F9FA] border border-black/10 rounded-sm cursor-pointer max-w-[180px] max-h-[90px] h-20 w-44"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    // Tamaño real del archivo: el CSS (w-auto h-auto) decide el tamaño en pantalla.
                    width={"width" in logo ? logo.width : undefined}
                    height={"height" in logo ? logo.height : undefined}
                    decoding="async"
                    {...{ fetchpriority: "low" } /* se piden ya, pero después del hero */}
                    className="max-w-[150px] max-h-[60px] w-auto h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICIOS DESTACADOS SECTION */}
        <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            {/*<span className="text-xs font-mono font-bold text-[#637f1d] uppercase tracking-wider">
              Soluciones Especializadas
            </span>*/}
            <h2 className="ff-display font-audiowide text-3xl md:text-5xl font-bold tracking-tight text-[#1a1c18] uppercase">
              SOLUCIONES
            </h2>
            <div className="w-16 h-1 bg-[#a5cd38] mx-auto"></div>
            <p className="text-[#1a1c18]/80 text-base md:text-lg">
              Integramos diseño, materiales y tecnología para transformar espacios y potenciar marcas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_CARDS.map((card, idx) => (
              <Link
                key={idx}
                to={card.page}
                onClick={handleNav}
                className="group bg-white border border-black/10 rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-black">
                    <LazyImg
                      src={card.photo}
                      alt={card.title}
                      width={card.width}
                      height={card.height}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 ff-display font-['Audiowide'] text-2xl font-bold text-white bg-black/60 backdrop-blur-md px-3 py-1 border border-white/20">
                      {card.num}
                    </span>
                  </div>

                  <div className="p-8 space-y-4">
                    <span className="text-[11px] font-mono font-bold text-[#637f1d] tracking-wider block">
                      {card.tags}
                    </span>
                    <h3 className="ff-display font-['Audiowide'] text-xl font-bold text-[#1a1c18] uppercase leading-tight whitespace-pre-line">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#1a1c18]/80 leading-relaxed font-normal">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="px-8 pb-8 pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#637f1d] group-hover:text-[#1a1c18] inline-flex items-center gap-2 transition-colors">
                    <span>Saber más del servicio</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <hr></hr>

        {/* GALERÍA / PHOTO MOSAIC */}
        <PhotoMosaicSection />

        <hr></hr>

        {/* TESTIMONIOS CAROUSEL */}
        <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            {/*<span className="text-xs font-mono font-bold text-[#637f1d] uppercase tracking-wider">
              Confianza Empresarial
            </span>*/}
            <h2 className="ff-display font-audiowide text-3xl md:text-5xl font-bold text-[#1a1c18] uppercase">
              Lo que dicen nuestros clientes
            </h2>
            <div className="w-16 h-1 bg-[#a5cd38] mx-auto"></div>
          </div>

          <div className="max-w-5xl mx-auto bg-card p-5 md:p-8 border border-border rounded-sm shadow-lg relative flex flex-col md:flex-row items-stretch md:items-center gap-6 md:gap-8">
            {/* Las fotos están recortadas a 3:2: en celulares el marco usa esa misma proporción. */}
            <div className="relative w-full aspect-[3/2] md:aspect-auto md:w-[46%] md:h-72 lg:h-80 shrink-0 overflow-hidden rounded-sm border border-border bg-secondary">
              <img
                src={REVIEWS[reviewIndex].photo}
                alt={`Trabajo para ${REVIEWS[reviewIndex].company}`}
                width={1080}
                height={720}
                decoding="async"
                style={{ objectPosition: REVIEWS[reviewIndex].focus }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              {/* Las tres reseñas van en el HTML (para buscadores); solo se ve la activa. */}
              {REVIEWS.map((review, i) => (
                <blockquote
                  key={review.name}
                  hidden={i !== reviewIndex}
                  className="text-base sm:text-lg text-[#1a1c18]/90 font-light italic leading-relaxed mb-6"
                >
                  "{review.quote}"
                  {i !== reviewIndex && (
                    <footer>
                      {review.name} · {review.company}
                    </footer>
                  )}
                </blockquote>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
                <div>
                  <p className="ff-display font-['Audiowide'] text-base font-bold text-[#1a1c18]">
                    {REVIEWS[reviewIndex].name}
                  </p>
                  <p className="text-xs text-[#637f1d] font-semibold"> · {REVIEWS[reviewIndex].company}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setReviewIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1))
                    }
                    className="p-2 border border-black/15 hover:bg-[#a5cd38] hover:border-[#a5cd38] text-[#1a1c18] transition-colors rounded-xs cursor-pointer"
                    aria-label="Anterior"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setReviewIndex((prev) => (prev + 1) % REVIEWS.length)}
                    className="p-2 border border-black/15 hover:bg-[#a5cd38] hover:border-[#a5cd38] text-[#1a1c18] transition-colors rounded-xs cursor-pointer"
                    aria-label="Siguiente"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5b761a] hover:text-[#1a1c18] transition-colors"
            >
              <GoogleG /> Ver todas las reseñas en Google
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="bg-[#1a1c18] text-white py-20 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
            <h2 className="ff-display font-audiowide text-3xl md:text-5xl font-bold uppercase text-white">
              ¿Listo para renovar la imagen de tu empresa?
            </h2>
            <p className="text-base md:text-xl text-white/70 max-w-2xl mx-auto font-light">
              Coordinemos una visita técnica para evaluar tu proyecto y preparar una propuesta a medida.
            </p>
            <div className="pt-4">
              <Link
                to="/contacto"
                onClick={handleNav}
                className="btn-wipe btn-wipe-light inline-block px-9 py-4 bg-[#a5cd38] text-[#1a1c18] font-bold text-xs uppercase tracking-wider rounded-xs shadow-xl"
              >
                Contactar a Asesor Comercial
              </Link>
            </div>
          </div>
        </section>
      </main>
      </div>

      <Footer />
    </div>
  );
}
