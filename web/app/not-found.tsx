import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand">404</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Página no encontrada</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">
        La ruta no existe o fue movida. Revisa la URL o vuelve al inicio para seguir navegando.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-dark"
        >
          Ir al inicio
        </Link>
        <Link href="/contacto" className="rounded-full border border-brand/25 px-6 py-2.5 text-sm font-semibold text-brand hover:bg-cream-deep">
          Contacto
        </Link>
      </div>
    </div>
  );
}
