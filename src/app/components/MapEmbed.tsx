type MapEmbedProps = {
  src: string;
  title: string;
  className?: string;
};

/**
 * Mapa de Google Maps que empieza a cargar en cuanto se abre la página (no
 * espera a que el usuario llegue a esa sección). El iframe va en el HTML
 * prerenderizado, así el navegador lo pide desde el primer momento y los
 * buscadores ven el mapa de la ubicación.
 */
export function MapEmbed({ src, title, className }: MapEmbedProps) {
  return (
    <div className="h-full w-full bg-[#e5e7e3]">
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
    </div>
  );
}
