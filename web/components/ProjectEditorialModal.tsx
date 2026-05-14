"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { ProjectCard } from "@/lib/mergeProjects";

type Props = {
  project: ProjectCard;
  onClose: () => void;
};

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

function JcMark({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <svg viewBox="0 0 48 48" fill="none" className="h-12 w-12 text-white md:h-14 md:w-14">
        <path d="M8 38V10h6v11l9-11h7l-10 12 11 16h-7.5L17 24l-3 3.5V38H8z" fill="currentColor" opacity="0.95" />
        <path d="M34 10h6v28h-6V10z" fill="currentColor" opacity="0.85" />
      </svg>
    </div>
  );
}

export function ProjectEditorialModal({ project, onClose }: Props) {
  const reduce = useReducedMotion();
  const router = useRouter();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  const goFull = useCallback(() => {
    onClose();
    router.push(`/proyecto/${project.slug}`);
  }, [project.slug, onClose, router]);

  useLayoutEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const closeBtn = panelRef.current?.querySelector<HTMLButtonElement>("[data-modal-close]");
    closeBtn?.focus();
  }, [project.slug]);

  const imgA = project.gallery[0];
  const imgB = project.gallery[1] ?? project.gallery[0];

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 32, mass: 0.85 };

  if (typeof document === "undefined") {
    return null;
  }

  const node = (
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-2 sm:p-4 md:p-6">
      <motion.button
        type="button"
        aria-label="Cerrar vista de proyecto"
        className="absolute inset-0 bg-ink/45 backdrop-blur-md"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.2 }}
        onClick={onClose}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[min(100dvh,920px)] w-full max-w-[1100px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_32px_80px_-16px_rgba(15,23,42,0.45)] md:flex-row md:rounded-3xl"
        initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={spring}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          data-modal-close
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 bg-white text-ink shadow-md transition hover:bg-cream md:right-4 md:top-4 md:border-white/25 md:bg-white/10 md:text-white md:shadow-none md:backdrop-blur-md md:hover:bg-white/20"
          aria-label="Cerrar"
        >
          <span className="text-xl leading-none" aria-hidden>
            ×
          </span>
        </button>

        <div className="relative flex max-h-[min(100dvh,920px)] min-h-0 flex-1 flex-col md:max-h-[min(92vh,880px)] md:w-[62%]">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-10 pt-14 md:px-10 md:pb-12 md:pt-16">
            <p className="font-serif text-[11px] font-medium uppercase tracking-[0.35em] text-ink/45">
              {project.status.replace("-", " ")} · {project.category}
            </p>
            <h2
              id={titleId}
              className="mt-3 font-serif text-3xl leading-[1.12] tracking-tight text-ink md:text-[2.35rem]"
            >
              {project.name}
            </h2>
            <p className="mt-2 font-serif text-base italic text-ink/55">{project.location}</p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {imgA && (
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-cream-deep sm:rounded-xl">
                  <Image
                    src={imgA}
                    alt={`${project.name} — imagen de galería`}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 45vw, 28vw"
                  />
                </div>
              )}
              {imgB && (
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-cream-deep sm:rounded-xl">
                  <Image
                    src={imgB}
                    alt={`${project.name} — segunda vista`}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 45vw, 28vw"
                  />
                </div>
              )}
            </div>

            <div className="my-8 h-px w-24 bg-gradient-to-r from-ink/25 to-transparent" aria-hidden />

            <p className="font-serif text-[1.05rem] leading-relaxed text-ink/78 md:text-lg">{project.excerpt}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink/65 md:text-base">{project.description}</p>

            <p className="mt-6 text-xs uppercase tracking-wider text-ink/40">
              Cliente · {project.client} · {project.duration}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={goFull}
                className="border border-ink/25 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                Ver ficha completa
              </button>
              <Link
                href="/cotizar"
                onClick={onClose}
                className="inline-flex items-center border border-transparent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand underline-offset-4 transition hover:underline"
              >
                Solicitar información
              </Link>
            </div>
          </div>
        </div>

        <aside className="flex min-h-[260px] shrink-0 flex-col border-t border-white/10 bg-[#121a2e] px-8 py-10 text-white md:min-h-0 md:w-[38%] md:border-l md:border-t-0 md:py-12">
          <div className="flex flex-1 flex-col justify-center gap-8 md:gap-10">
            <div>
              <JcMark />
              <p className="mt-4 font-serif text-xl tracking-[0.12em] text-white/95">JC Constructora</p>
              <p className="mt-2 max-w-[14rem] text-sm leading-relaxed text-white/55">
                Diseño, ingeniería y obra con plazos claros.
              </p>
            </div>

            <nav className="flex flex-col gap-1 border-t border-white/10 pt-8" aria-label="Navegación rápida">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="font-serif text-2xl text-white/88 transition hover:text-white md:text-[1.65rem]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-8 border-t border-white/10 pt-8 md:mt-auto">
            <button
              type="button"
              onClick={goFull}
              className="w-full border border-white/35 px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:border-white hover:bg-white/10"
            >
              Ver proyecto
            </button>
          </div>
        </aside>
      </motion.div>
    </div>
  );

  return createPortal(node, document.body);
}
