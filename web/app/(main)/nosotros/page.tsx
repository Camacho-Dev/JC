import Image from "next/image";
import { company } from "@/lib/data";
import { fetchSiteContent } from "@/lib/siteContent";

export const metadata = { title: "Sobre nosotros" };

export default async function NosotrosPage() {
  const site = await fetchSiteContent();
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div data-reveal>
        <p className="text-xs font-bold uppercase tracking-wider text-brand">Institucional</p>
        <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">Sobre JC Constructora</h1>
      </div>

      <section
        data-reveal
        className="mt-12 overflow-hidden rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/[0.06] via-white to-cream-deep/80 p-8 shadow-sm sm:p-10"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-brand">{company.founders.eyebrow}</p>
        <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">{company.founders.title}</h2>
        <p className="mt-4 text-lg font-medium leading-relaxed text-ink/90">{company.founders.lead}</p>
        <div className="mt-6 space-y-4 text-ink/80">
          {company.founders.paragraphs.map((p) => (
            <p key={p.slice(0, 48)} className="leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section data-reveal className="mt-12 grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-ink">Historia</h2>
          <p className="mt-3 text-ink/75">{company.history}</p>
          <h2 className="mt-8 text-xl font-bold text-ink">Quiénes somos</h2>
          <p className="mt-3 text-ink/75">{company.summary}</p>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-brand/10">
          <Image
            src={site.nosotrosCover}
            alt="Equipo de JC Constructora en obra"
            fill
            className="object-cover"
            sizes="(max-width:1024px) 100vw, 50vw"
          />
        </div>
      </section>

      <section data-reveal className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-brand/10 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-bold text-brand">Misión</h2>
          <p className="mt-2 text-ink/75">{company.mission}</p>
        </div>
        <div className="rounded-2xl border border-brand/10 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-bold text-brand">Visión</h2>
          <p className="mt-2 text-ink/75">{company.vision}</p>
        </div>
      </section>

      <section data-reveal className="mt-16">
        <h2 className="text-xl font-bold text-ink">Valores</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {company.values.map((v) => (
            <li key={v} className="rounded-full border border-brand/20 bg-cream px-4 py-2 text-sm font-medium text-ink">
              {v}
            </li>
          ))}
        </ul>
      </section>

      <section data-reveal className="mt-16">
        <h2 className="text-xl font-bold text-ink">Equipo</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {company.team.map((m) => (
            <div key={m.name} className="overflow-hidden rounded-2xl border border-brand/10 bg-white text-center shadow-sm">
              <div className="relative aspect-[4/5]">
                <Image src={m.img} alt={m.name} fill className="object-cover" sizes="33vw" />
              </div>
              <div className="p-4">
                <p className="font-semibold text-ink">{m.name}</p>
                <p className="text-sm text-ink/60">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section data-reveal className="mt-16 rounded-2xl border border-brand/10 bg-cream-deep p-8">
        <h2 className="text-xl font-bold text-ink">Certificaciones y alianzas</h2>
        <ul className="mt-4 list-inside list-disc space-y-2 text-ink/75">
          {company.certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
