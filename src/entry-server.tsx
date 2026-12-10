// Entrada para el prerender en build (ver scripts/prerender.mjs).
// Genera el HTML de cada ruta para que la página se vea antes de que cargue el JS.
import { Writable } from "node:stream";
import { StrictMode } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./app/App";
import { FloatingWhatsApp } from "./app/components/FloatingWhatsApp";
import { takeServerMeta, type PageMeta } from "./app/seo";

export function render(url: string): Promise<{ html: string; meta: PageMeta | null }> {
  return new Promise((resolve, reject) => {
    // Se juntan los bytes y se decodifican al final. React 18 deja a veces un byte
    // nulo cuando una letra acentuada cae justo en el borde de su búfer de 2 KB:
    // se quita, porque nunca es parte de un HTML válido.
    const chunks: Buffer[] = [];
    const sink = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        callback();
      },
      final(callback) {
        resolve({ html: Buffer.concat(chunks).toString("utf8").replace(/\0/g, ""), meta: takeServerMeta() });
        callback();
      },
    });

    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
          <FloatingWhatsApp />
        </StaticRouter>
      </StrictMode>,
      {
        // Esperar a que carguen las páginas lazy para tener el HTML completo.
        onAllReady() {
          pipe(sink);
        },
        onShellError: reject,
        onError: reject,
      },
    );
  });
}
