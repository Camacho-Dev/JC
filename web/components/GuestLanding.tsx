"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { HomeShowcaseHero } from "@/components/HomeShowcaseHero";
import { company, projects, services } from "@/lib/data";

type Props = { heroImages: string[] };

const featuredServices = services.slice(0, 4);
const featuredProjects = projects.slice(0, 3);

export function GuestLanding({ heroImages }: Props) {
  const { ready, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready || !user) return;
    router.replace("/inicio");
  }, [ready, user, router]);

  if (!ready) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-2 px-4 text-center text-sm text-ink/60">
        <p>Cargando…</p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-2 px-4 text-center text-sm text-ink/60">
        <p>Abriendo tu espacio de cliente…</p>
        <p className="text-xs text-ink/45">Si no redirige, entra a /inicio</p>
      </div>
    );
  }

  return (
    <div className="bg-cream">
      <section className="relative min-h-[min(92svh,52rem)] overflow-hidden border-b border-brand/10 bg-cream">
        <HomeShowcaseHero heroImages={heroImages} />
      </section>

      <section className="border-t border-brand/15 bg-gradient-to-b from-cream-deep/90 to-cream py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,280px)] lg:items-start lg:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand">{company.founders.eyebrow}</p>
              <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">{company.founders.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-ink/85 sm:text-lg">{company.founders.lead}</p>
              <p className="mt-4 leading-relaxed text-ink/75">{company.founders.paragraphs[0]}</p>
              <Link
                href="/nosotros"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand underline-offset-4 hover:underline"
              >
                Historia completa y equipo →
              </Link>
            </div>
            <aside className="rounded-2xl border border-brand/15 bg-white/80 p-6 text-sm leading-relaxed text-ink/70 shadow-sm backdrop-blur-sm">
              <p className="font-display text-lg italic leading-snug text-ink/90">“{company.founders.homeAside}”</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand/90">Juan y Carolina</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-brand/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-wider text-brand">Por qué JC</p>
          <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Un solo equipo de proyecto a fin</h2>
          <p className="mt-3 max-w-2xl text-ink/75">{company.mission}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {company.values.map((v) => (
              <li
                key={v}
                className="rounded-2xl border border-brand/10 bg-cream-deep/60 px-5 py-4 text-sm font-medium text-ink/85"
              >
                <span className="mr-2 text-brand">✓</span>
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand">Servicios</p>
              <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Capacidades con imagen real</h2>
            </div>
            <Link href="/servicios" className="text-sm font-semibold text-brand hover:underline">
              Ver todos →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((s) => (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                className="group overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm transition hover:border-brand/30 hover:shadow-md"
              >
                <div className="relative aspect-[5/4]">
                  <Image
                    src={s.image}
                    alt={`${s.title} — servicio JC Constructora`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width:1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 font-display text-lg text-white drop-shadow">{s.title}</p>
                </div>
                <p className="line-clamp-2 p-4 text-sm text-ink/70">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-brand/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand">Portafolio</p>
              <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Obras destacadas</h2>
              <p className="mt-2 max-w-xl text-sm text-ink/70">
                Galerías, estados de obra y fichas técnicas. Tras iniciar sesión podrás abrir cada proyecto; si tu cuenta
                tiene cliente de obra asociado, el listado se filtra automáticamente.
              </p>
            </div>
            <Link href="/proyectos" className="text-sm font-semibold text-brand hover:underline">
              Ver todos los proyectos →
            </Link>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/proyecto/${p.slug}`}
                className="group overflow-hidden rounded-2xl border border-brand/10 bg-cream-deep/40 shadow-sm transition hover:border-brand/25"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={p.gallery[0]}
                    alt={`${p.name} — portafolio JC Constructora`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="33vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">{p.location}</p>
                  <h3 className="mt-1 font-display text-xl text-ink">{p.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-ink/70">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-cream sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl text-white sm:text-4xl">¿Listo para hablar de tu proyecto?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/75">
            Cotización sin compromiso o agenda por WhatsApp. Si ya trabajamos contigo, usa tu cuenta para seguimiento
            personalizado.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/cotizar"
              className="inline-flex rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Pedir cotización
            </Link>
            <Link
              href="/contacto"
              className="inline-flex rounded-full border border-white/35 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Contacto
            </Link>
            <Link
              href="/ingreso"
              className="inline-flex rounded-full border border-transparent px-6 py-3 text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
            >
              Acceso clientes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
