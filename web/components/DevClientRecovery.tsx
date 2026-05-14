"use client";

import { useEffect } from "react";

/**
 * En desarrollo: si falla la carga de chunks (948.js, ChunkLoadError, etc.),
 * muestra instrucciones en pantalla en lugar de dejar el canvas en blanco.
 */
export function DevClientRecovery() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const show = (detail: string) => {
      if (document.getElementById("__jc-dev-recovery")) return;
      const esc = (s: string) =>
        s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      const d = document.createElement("div");
      d.id = "__jc-dev-recovery";
      d.setAttribute(
        "style",
        [
          "position:fixed",
          "inset:0",
          "z-index:2147483647",
          "background:#1a2d42",
          "color:#faf8f4",
          "padding:1.5rem",
          "font:14px/1.5 system-ui,Segoe UI,sans-serif",
          "overflow:auto",
        ].join(";"),
      );
      d.innerHTML = `
        <p style="font-weight:700;margin:0 0 .75rem;font-size:1rem">No se cargó bien el sitio (JS/CSS)</p>
        <p style="opacity:.92;margin:0 0 1rem;max-width:42rem">${esc(detail.slice(0, 400))}</p>
        <p style="margin:0 0 .5rem;font-size:13px;opacity:.9">Si ves la página <strong>sin estilos</strong> o un error tipo <code style="background:#ffffff18;padding:.1rem .35rem">948.js</code> / <code style="background:#ffffff18;padding:.1rem .35rem">882.js</code>, suele ser la carpeta <code style="background:#ffffff18;padding:.1rem .35rem">.next</code> desincronizada.</p>
        <p style="margin:0 0 .5rem">En la carpeta <code style="background:#ffffff18;padding:.15rem .4rem;border-radius:.25rem">web</code>:</p>
        <ol style="margin:.5rem 0 1rem 1.1rem;padding:0;max-width:40rem;opacity:.95">
          <li>Detén este servidor (Ctrl+C).</li>
          <li>Ejecuta: <code style="background:#ffffff18;padding:.15rem .35rem">npm run clean</code></li>
          <li>Luego: <code style="background:#ffffff18;padding:.15rem .35rem">npm run dev</code> (Webpack). Opcional, tras <code style="background:#ffffff18;padding:.15rem .35rem">npm run clean</code>: <code style="background:#ffffff18;padding:.15rem .35rem">npm run dev:turbo</code></li>
          <li>Cierra todas las pestañas de <code style="background:#ffffff18;padding:.15rem .35rem">127.0.0.1:3000</code> y abre una nueva (Ctrl+Shift+R).</li>
        </ol>
        <p style="opacity:.85;margin:0;font-size:12px">Alternativa estable: <code style="background:#ffffff18;padding:.15rem .35rem">npm run preview</code> (build + producción local).</p>
      `;
      document.body.appendChild(d);
    };

    const chunkish = (s: string) =>
      /chunk|ChunkLoadError/i.test(s) ||
      /\b\d{3}\.js\b/.test(s) ||
      s.includes("Cannot find module") ||
      s.includes("missing required error components");

    const onErr = (e: ErrorEvent) => {
      const m = `${e.message}\n${e.filename ?? ""}`;
      if (chunkish(m)) show(e.message || "Error al cargar script");
    };

    const onRej = (e: PromiseRejectionEvent) => {
      const r = e.reason;
      const msg = r instanceof Error ? r.message : String(r ?? "");
      if (chunkish(msg)) show(msg);
    };

    window.addEventListener("error", onErr);
    window.addEventListener("unhandledrejection", onRej);
    return () => {
      window.removeEventListener("error", onErr);
      window.removeEventListener("unhandledrejection", onRej);
    };
  }, []);

  return null;
}
