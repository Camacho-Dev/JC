import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";

export const metadata = { title: "Servicios de construcción" };

export default function ServiciosPage() {
  return (
    <div data-reveal className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">Construcción y obra</p>
      <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">Servicios de construcción</h1>
      <p className="mt-4 max-w-2xl text-ink/75">
        Catálogo de disciplinas que integran una obra: ejecución, proyecto, ingeniería, supervisión, instalaciones y
        acabados. Cada línea tiene página propia con proceso, tiempos orientativos y preguntas frecuentes.
      </p>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={`/servicios/${s.slug}`}
            className="group flex overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm transition hover:shadow-md"
          >
            <div className="relative w-2/5 min-h-[180px] shrink-0">
              <Image src={s.image} alt={`${s.title} — servicio`} fill className="object-cover transition group-hover:scale-105" sizes="40vw" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-lg font-bold text-ink group-hover:text-brand">{s.title}</h2>
              <p className="mt-2 flex-1 text-sm text-ink/70">{s.short}</p>
              <span className="mt-3 text-sm font-semibold text-brand">Ver detalle →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
