import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/**
 * `<img>` que se pide de inmediato (las imágenes del sitio ya están optimizadas,
 * así que no tiene sentido esperar a que entren en pantalla). Opcionalmente
 * aparece con un fundido al terminar de cargar.
 */
export function LazyImg({
  eager = false,
  fade = false,
  className,
  onLoad,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & {
  /** Imagen visible al cargar la página: no aplica el fundido, porque ya
   *  viene visible en el HTML prerenderizado. */
  eager?: boolean;
  /** Aparecer con un fundido al terminar de cargar. */
  fade?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const fading = fade && !eager;

  // Si la imagen ya estaba en caché, puede terminar antes de que React escuche onLoad.
  useEffect(() => {
    const img = ref.current;
    if (fading && img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [fading]);

  return (
    <img
      ref={ref}
      // Se piden todas de inmediato, pero después de las imágenes principales (hero).
      {...{ fetchpriority: eager ? undefined : "low" } /* React 18: atributo en minúsculas */}
      {...props}
      className={fading ? `${className ?? ""} lazy-fade` : className}
      data-loaded={fading && loaded ? "" : undefined}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      loading="eager"
      decoding="async"
    />
  );
}

/** Pide imágenes por adelantado (por ejemplo, las fotos que un carrusel todavía
 *  no muestra), para que al llegar a ellas ya estén en caché. */
export function usePreloadImages(srcs: string[]) {
  const key = srcs.join("|");
  useEffect(() => {
    for (const src of srcs) {
      const img = new Image();
      img.decoding = "async";
      img.fetchPriority = "low";
      img.src = src;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
