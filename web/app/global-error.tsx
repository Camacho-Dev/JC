"use client";

import { useEffect, type CSSProperties } from "react";

/** Sin import de CSS global: en Client Components Next no procesa bien `globals.css` y puede romper el resto del sitio. */
const s = {
  body: {
    margin: 0,
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    padding: "1rem",
    fontFamily: 'system-ui, "Segoe UI", sans-serif',
    background: "#faf8f4",
    color: "#1a2d42",
    WebkitFontSmoothing: "antialiased" as const,
  },
  kicker: {
    fontSize: "0.7rem",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    color: "#1e5a8c",
  },
  h1: { margin: "0.5rem 0 0", fontSize: "1.75rem", fontWeight: 700 },
  p: { margin: "0.75rem 0 0", maxWidth: "28rem", textAlign: "center" as const, fontSize: "0.875rem", opacity: 0.75 },
  btn: {
    marginTop: "2rem",
    padding: "0.75rem 1.5rem",
    fontSize: "0.875rem",
    fontWeight: 600,
    color: "#fff",
    background: "#1e5a8c",
    border: "none",
    borderRadius: "0.5rem",
    cursor: "pointer",
  },
} satisfies Record<string, CSSProperties>;

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="es">
      <body style={s.body}>
        <p style={s.kicker}>Error crítico</p>
        <h1 style={s.h1}>Algo salió mal</h1>
        <p style={s.p}>La aplicación encontró un fallo grave. Intenta recargar la página.</p>
        <button type="button" style={s.btn} onClick={() => reset()}>
          Reintentar
        </button>
      </body>
    </html>
  );
}
