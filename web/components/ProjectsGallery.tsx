"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ProjectEditorialModal } from "@/components/ProjectEditorialModal";
import type { ProjectCategory } from "@/lib/data";
import { projects } from "@/lib/data";
import { mergeProjectClients } from "@/lib/mergeProjects";
import { fetchProjectClientRows } from "@/lib/projectClientsApi";

const cats: (ProjectCategory | "todas")[] = ["todas", "casas", "edificios", "oficinas", "remodelaciones"];

const labels: Record<ProjectCategory | "todas", string> = {
  todas: "Todas",
  casas: "Casas",
  edificios: "Edificios",
  oficinas: "Oficinas",
  remodelaciones: "Remodelaciones",
};

export function ProjectsGallery() {
  const { user } = useAuth();
  const [rows, setRows] = useState<{ slug: string; client: string }[]>([]);
  const [cat, setCat] = useState<(typeof cats)[number]>("todas");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetchProjectClientRows().then((r) => {
      if (!cancelled) setRows(r);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const merged = useMemo(() => mergeProjectClients(projects, rows), [rows]);

  const byCat = useMemo(
    () => (cat === "todas" ? merged : merged.filter((p) => p.category === cat)),
    [cat, merged],
  );

  const filtered = useMemo(() => {
    const tag = user?.clienteAsociado?.trim();
    if (!tag) return byCat;
    return byCat.filter(
      (p) => p.client.trim() === tag || p.client.toLowerCase().includes(tag.toLowerCase()),
    );
  }, [byCat, user?.clienteAsociado]);

  useEffect(() => {
    if (openSlug && !filtered.some((p) => p.slug === openSlug)) setOpenSlug(null);
  }, [openSlug, filtered]);

  const openProject = useMemo(
    () => (openSlug ? filtered.find((p) => p.slug === openSlug) ?? null : null),
    [openSlug, filtered],
  );

  const closeModal = useCallback(() => setOpenSlug(null), []);

  return (
    <div>
      {user?.clienteAsociado?.trim() && (
        <p className="mb-4 rounded-xl border border-brand/20 bg-cream-deep px-4 py-3 text-sm text-ink/80">
          Mostrando obras asociadas a tu cuenta como cliente:{" "}
          <strong className="text-brand">{user.clienteAsociado}</strong>. Si no ves proyectos, pide al administrador
          que revise la etiqueta en el panel.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              cat === c ? "bg-brand text-white" : "border border-brand/20 bg-white text-ink hover:border-brand/40"
            }`}
          >
            {labels[c]}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setOpenSlug(p.slug)}
            aria-haspopup="dialog"
            aria-label={`Ver vista editorial del proyecto ${p.name}`}
            className="group overflow-hidden rounded-2xl border border-brand/10 bg-white text-left shadow-sm transition hover:border-brand/25 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={p.gallery[0]}
                alt={`${p.name} — vista previa de proyecto`}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="33vw"
              />
              <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/90 px-2 py-0.5 text-xs capitalize text-brand">{p.category}</span>
                <span className="rounded-full bg-ink/80 px-2 py-0.5 text-xs capitalize text-white">
                  {p.status.replace("-", " ")}
                </span>
              </div>
              <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 shadow-sm transition group-hover:opacity-100">
                Vista editorial
              </span>
            </div>
            <div className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-brand/90">Cliente: {p.client}</p>
              <h2 className="mt-1 font-semibold text-ink group-hover:text-brand">{p.name}</h2>
              <p className="text-sm text-ink/60">{p.location}</p>
              <p className="mt-2 line-clamp-2 text-sm text-ink/70">{p.excerpt}</p>
              <p className="mt-3 text-xs font-medium text-brand/80 underline-offset-2 group-hover:underline">
                Abrir vista · ficha completa dentro
              </p>
            </div>
          </button>
        ))}
      </div>
      {openProject ? <ProjectEditorialModal project={openProject} onClose={closeModal} /> : null}
      {filtered.length === 0 && (
        <p className="mt-8 text-center text-sm text-ink/60">No hay proyectos en esta categoría o para tu cliente asociado.</p>
      )}
    </div>
  );
}
