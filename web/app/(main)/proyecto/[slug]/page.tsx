import Image from "next/image";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/data";
import { mergeProjectClients } from "@/lib/mergeProjects";
import { fetchProjectClientRows } from "@/lib/projectClientsApi";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const p = getProject(params.slug);
  return { title: p?.name ?? "Proyecto" };
}

export default async function ProyectoDetallePage({ params }: Props) {
  const base = getProject(params.slug);
  if (!base) notFound();
  const rows = await fetchProjectClientRows();
  const [p] = mergeProjectClients([base], rows);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div data-reveal className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-brand/10">
        <Image src={p.gallery[0]} alt={`${p.name} — imagen principal del proyecto`} fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-white md:p-10">
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs capitalize">{p.status.replace("-", " ")}</span>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">{p.name}</h1>
          <p className="mt-1 text-white/85">{p.location}</p>
        </div>
      </div>

      <div data-reveal className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-lg font-bold text-ink">Descripción técnica</h2>
            <p className="mt-2 text-ink/75">{p.description}</p>
          </section>
          {p.before && p.after && (
            <section>
              <h2 className="text-lg font-bold text-ink">Antes y después</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <figure>
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-brand/10">
                    <Image src={p.before} alt={`${p.name} — estado antes de la intervención`} fill className="object-cover" sizes="50vw" />
                  </div>
                  <figcaption className="mt-1 text-center text-xs text-ink/60">Antes</figcaption>
                </figure>
                <figure>
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-brand/10">
                    <Image src={p.after} alt={`${p.name} — estado después de la intervención`} fill className="object-cover" sizes="50vw" />
                  </div>
                  <figcaption className="mt-1 text-center text-xs text-ink/60">Después</figcaption>
                </figure>
              </div>
            </section>
          )}
          <section>
            <h2 className="text-lg font-bold text-ink">Galería</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {p.gallery.map((src) => (
                <div key={src} className="relative aspect-video overflow-hidden rounded-xl border border-brand/10">
                  <Image src={src} alt={`${p.name} — galería de obra`} fill className="object-cover" sizes="50vw" />
                </div>
              ))}
            </div>
          </section>
          {p.videoDrone && (
            <section>
              <h2 className="text-lg font-bold text-ink">Video / recorrido</h2>
              <p className="mt-1 text-sm text-ink/60">Placeholder de embed (reemplazar por video real del proyecto).</p>
              <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-brand/10 bg-ink/5">
                <iframe title="Video proyecto" src={p.videoDrone} className="h-full w-full" allowFullScreen />
              </div>
            </section>
          )}
        </div>
        <aside className="space-y-4 rounded-2xl border border-brand/10 bg-cream-deep p-6">
          <div>
            <p className="text-xs font-bold uppercase text-brand">Cliente</p>
            <p className="text-ink">{p.client}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-brand">Duración</p>
            <p className="text-ink">{p.duration}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-brand">Servicios realizados</p>
            <ul className="mt-1 list-inside list-disc text-sm text-ink/75">
              {p.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-brand">Categoría</p>
            <p className="capitalize text-ink">{p.category}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
