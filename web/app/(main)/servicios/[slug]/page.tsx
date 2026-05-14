import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getService, services } from "@/lib/data";
import { CotizarMiniForm } from "@/components/CotizarMiniForm";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props) {
  const s = getService(params.slug);
  return { title: s?.title ?? "Servicio" };
}

export default function ServicioDetallePage({ params }: Props) {
  const s = getService(params.slug);
  if (!s) notFound();
  const related = s.relatedProjectSlugs.map((slug) => getProject(slug)).filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div data-reveal className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-brand/10">
        <Image src={s.image} alt={`${s.title} — servicio JC Constructora`} fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-white md:p-10">
          <h1 className="font-display text-4xl md:text-5xl">{s.title}</h1>
          <p className="mt-2 max-w-2xl text-white/90">{s.short}</p>
        </div>
      </div>

      <div data-reveal className="mt-12 grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-ink">Descripción</h2>
          <p className="mt-3 text-ink/75">{s.description}</p>
          <h2 className="mt-10 text-xl font-bold text-ink">Beneficios</h2>
          <ul className="mt-3 list-inside list-disc space-y-2 text-ink/75">
            {s.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <h2 className="mt-10 text-xl font-bold text-ink">Proceso de trabajo</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink/75">
            {s.process.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
          <p className="mt-6 text-sm font-medium text-brand">Tiempo estimado: {s.estimatedWeeks}</p>
          <h2 className="mt-10 text-xl font-bold text-ink">Preguntas frecuentes</h2>
          <div className="mt-4 space-y-3">
            {s.faq.map((f) => (
              <details key={f.q} className="rounded-xl border border-brand/10 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-ink">{f.q}</summary>
                <p className="mt-2 text-sm text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-brand/10 bg-cream-deep p-6">
            <h3 className="font-bold text-ink">Cotización rápida</h3>
            <p className="mt-2 text-sm text-ink/65">Indica tu proyecto y te respondemos en menos de 24 h hábiles.</p>
            <CotizarMiniForm serviceLabel={s.title} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section data-reveal className="mt-16">
          <h2 className="text-xl font-bold text-ink">Proyectos relacionados</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((p) =>
              p ? (
                <Link key={p.slug} href={`/proyecto/${p.slug}`} className="group overflow-hidden rounded-xl border border-brand/10 bg-white shadow-sm">
                  <div className="relative aspect-video">
                    <Image src={p.gallery[0]} alt={`${p.name} — proyecto relacionado`} fill className="object-cover transition group-hover:scale-105" sizes="50vw" />
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="text-sm text-ink/60">{p.location}</p>
                  </div>
                </Link>
              ) : null
            )}
          </div>
        </section>
      )}
    </div>
  );
}
