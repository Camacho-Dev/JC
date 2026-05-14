"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { fetchSite, patchSite } from "@/lib/api";
import type { SiteContent } from "@/lib/types";
import { publicSiteUrl } from "@/lib/urls";

export default function AdminContenidoPage() {
  const [site, setSite] = useState<SiteContent | null>(null);
  const [hero, setHero] = useState<string[]>(() => Array.from({ length: 6 }, () => ""));
  const [nosotrosCover, setNosotrosCover] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const s = await fetchSite();
        if (!cancelled) {
          setSite(s);
          const slots = 6;
          const h = [...s.heroImages];
          while (h.length < slots) h.push("");
          setHero(h.slice(0, slots));
          setNosotrosCover(s.nosotrosCover);
        }
      } catch {
        if (!cancelled) setMsg("No se pudo cargar el contenido. ¿Está demo-server (3040) en marcha?");
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSave(e: FormEvent) {
    e.preventDefault();
    setMsg("");
    setBusy(true);
    try {
      const urls = hero.map((x) => x.trim()).filter((u) => /^https?:\/\//i.test(u));
      if (urls.length < 1) {
        setMsg("Añade al menos una URL de imagen válida (http o https).");
        setBusy(false);
        return;
      }
      if (!/^https?:\/\//i.test(nosotrosCover.trim())) {
        setMsg("La imagen de Nosotros debe ser una URL http o https.");
        setBusy(false);
        return;
      }
      const next = await patchSite({ heroImages: urls, nosotrosCover: nosotrosCover.trim() });
      setSite(next);
      const h = [...next.heroImages];
      while (h.length < 3) h.push("");
      setHero(h.slice(0, 6));
      setNosotrosCover(next.nosotrosCover);
      setMsg("Guardado. El sitio público refrescará en unos segundos (revalidación ~8 s).");
    } catch {
      setMsg("Error al guardar.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
        URLs de imágenes almacenadas en la API demo (memoria). Se reflejan en el carrusel del inicio y en la página
        Nosotros.{" "}
        <a href={publicSiteUrl()} className="font-semibold text-sky-700 hover:underline">
          Abrir sitio →
        </a>
      </p>

      <form onSubmit={onSave} className="space-y-8">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-admin-card">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Inicio — carrusel (1 a 6 URLs)</h2>
          <p className="mt-1 text-xs text-slate-500">Deja filas vacías si no las necesitas. Rotación cada 6 s.</p>
          <div className="mt-4 space-y-3">
            {hero.map((url, idx) => (
              <div key={idx} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="w-28 shrink-0 text-xs font-semibold text-slate-500">Imagen {idx + 1}</label>
                <input
                  value={url}
                  onChange={(e) => {
                    const next = [...hero];
                    next[idx] = e.target.value;
                    setHero(next);
                  }}
                  placeholder="https://…"
                  className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>
          {site && site.heroImages[0] && (
            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-500">Vista previa (primera)</p>
              <div className="relative mt-2 aspect-[21/9] w-full max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <Image src={site.heroImages[0]} alt="" fill className="object-cover" unoptimized sizes="(max-width:768px) 100vw, 576px" />
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-admin-card">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Nosotros — foto principal</h2>
          <input
            value={nosotrosCover}
            onChange={(e) => setNosotrosCover(e.target.value)}
            placeholder="https://…"
            className="mt-4 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
          {/^https?:\/\//i.test(nosotrosCover.trim()) && (
            <div className="relative mt-4 aspect-video max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <Image src={nosotrosCover.trim()} alt="" fill className="object-cover" unoptimized sizes="448px" />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {busy ? "Guardando…" : "Guardar y publicar"}
          </button>
          {msg && <p className="text-sm text-slate-600">{msg}</p>}
        </div>
      </form>
    </div>
  );
}
