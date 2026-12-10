import { useEffect, useState } from "react";

type MapEmbedProps = {
  src: string;
  title: string;
  className?: string;
};

// Servidores de Google Maps: conectarse antes de pedir el mapa ahorra varias idas y vueltas.
const MAP_ORIGINS = ["https://www.google.com", "https://maps.gstatic.com", "https://maps.googleapis.com"];

/**
 * Mapa de Google Maps que empieza a cargar en cuanto se abre la página (no
 * espera a que el usuario llegue a esa sección). El iframe se agrega después
 * del primer render para no meterlo en el HTML prerenderizado.
 */
export function MapEmbed({ src, title, className }: MapEmbedProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const links = MAP_ORIGINS.map((href) => {
      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = href;
      link.crossOrigin = "";
      document.head.appendChild(link);
      return link;
    });
    setReady(true);
    return () => links.forEach((link) => link.remove());
  }, []);

  return (
    <div className="h-full w-full bg-[#e5e7e3]">
      {ready && (
        <iframe
          src={src}
          title={title}
          className={className}
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
          // iframe "credentialless": Google Maps se carga en un almacenamiento
          // efímero, sin leer ni guardar cookies de terceros.
          {...{ credentialless: "" }}
        />
      )}
    </div>
  );
}
