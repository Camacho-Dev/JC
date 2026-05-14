"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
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
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">Error</p>
      <h1 className="mt-2 font-display text-3xl text-ink">Algo salió mal</h1>
      <p className="mt-3 text-sm text-ink/75">
        No pudimos mostrar esta sección. Puedes intentar de nuevo o volver al inicio.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Reintentar
        </button>
        <Link
          href="/"
          className="rounded-lg border border-brand/20 px-5 py-2.5 text-sm font-semibold text-brand hover:bg-cream-deep"
        >
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
