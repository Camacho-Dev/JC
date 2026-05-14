"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { company, WHATSAPP } from "@/lib/data";

type Props = { heroImages: string[] };

function useHeroSlide(images: string[]) {
  const slidesKey = useMemo(() => images.join("|"), [images]);
  const count = images.length;
  const [i, setI] = useState(0);

  useEffect(() => {
    setI(0);
  }, [slidesKey]);

  useEffect(() => {
    if (count < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % count), 6500);
    return () => clearInterval(t);
  }, [count, slidesKey]);

  if (count < 1) return { i: 0, src: "", thumb: "" };
  const safe = i % count;
  return { i: safe, src: images[safe]!, thumb: images[(safe + 1) % count]! };
}

function ConnectorWeb({ reduce }: { reduce: boolean }) {
  if (reduce) return null;
  return (
    <svg
      className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[115%] w-[130%] -translate-x-1/2 -translate-y-1/2 text-brand/25 lg:block"
      viewBox="0 0 520 560"
      fill="none"
      aria-hidden
    >
      <motion.path
        d="M 120 380 Q 40 260 100 140"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="6 7"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.35, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M 400 120 Q 480 220 420 360"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="6 7"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.35, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M 260 480 Q 200 400 260 300"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="5 8"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.65 }}
        transition={{ duration: 1.2, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export function HomeShowcaseHero({ heroImages }: Props) {
  const reduce = useReducedMotion() ?? false;
  const { i, src, thumb } = useHeroSlide(heroImages);
  const floatClass = reduce ? "" : "motion-safe:animate-home-hero-float";
  const floatAltClass = reduce ? "" : "motion-safe:animate-home-hero-float-alt";

  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
  const enter = reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 };
  const enterVis = reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 };

  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-[min(90vw,520px)] w-[min(90vw,520px)] rounded-full bg-brand/[0.09] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-brand-light/[0.07] blur-3xl"
        aria-hidden
      />

      <div className="relative grid gap-14 pb-4 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,440px)] lg:items-center lg:gap-10 lg:pt-10">
        {/* Columna texto */}
        <div>
          <motion.div
            className="flex items-center gap-2"
            initial={enter}
            animate={enterVis}
            transition={{ duration: reduce ? 0 : 0.55, ease }}
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-ink" aria-hidden />
            <span
              className="-ml-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-brand ring-2 ring-cream"
              aria-hidden
            />
          </motion.div>

          <motion.p
            className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-ink/45"
            initial={enter}
            animate={enterVis}
            transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.06, ease }}
          >
            — Del taller a la obra completa
          </motion.p>

          <motion.h1
            className="mt-3 max-w-[16ch] font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:max-w-none sm:text-5xl sm:leading-[1.05] lg:text-[3.15rem]"
            initial={enter}
            animate={enterVis}
            transition={{ duration: reduce ? 0 : 0.58, delay: reduce ? 0 : 0.1, ease }}
          >
            Ingeniería y obra con trazo claro
            <span className="text-brand" aria-hidden>
              .
            </span>
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-ink/65 sm:text-[17px]"
            initial={enter}
            animate={enterVis}
            transition={{ duration: reduce ? 0 : 0.58, delay: reduce ? 0 : 0.16, ease }}
          >
            {company.summary}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={enter}
            animate={enterVis}
            transition={{ duration: reduce ? 0 : 0.58, delay: reduce ? 0 : 0.22, ease }}
          >
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-12px_rgba(30,90,140,0.45)] transition hover:bg-brand-dark"
            >
              Ver portafolio
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/cotizar"
              className="inline-flex rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-semibold text-ink/85 shadow-sm transition hover:border-brand/30 hover:text-brand"
            >
              Cotizar
            </Link>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink/55"
            initial={enter}
            animate={enterVis}
            transition={{ duration: reduce ? 0 : 0.58, delay: reduce ? 0 : 0.28, ease }}
          >
            <Link href="/nosotros" className="font-medium text-ink/70 underline-offset-4 hover:text-brand hover:underline">
              Conócenos
            </Link>
            <span className="text-ink/25" aria-hidden>
              ·
            </span>
            <Link href="/servicios" className="font-medium hover:text-brand">
              Servicios
            </Link>
            <span className="text-ink/25" aria-hidden>
              ·
            </span>
            <a href={WHATSAPP} className="font-medium text-brand hover:underline" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <span className="text-ink/25" aria-hidden>
              ·
            </span>
            <Link href="/ingreso" className="hover:text-brand">
              Clientes
            </Link>
          </motion.div>

          <motion.div
            className="mt-12 grid max-w-md grid-cols-2 gap-3 sm:gap-4"
            initial={enter}
            animate={enterVis}
            transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.34, ease }}
          >
            <div className="rounded-2xl bg-ink px-5 py-5 text-white shadow-lg shadow-ink/10">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">Hasta</p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums sm:text-4xl">15+</p>
              <p className="mt-1 text-xs leading-snug text-white/70">Obras y remodelaciones con residente en sitio</p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white/90 px-5 py-5 shadow-sm backdrop-blur-sm">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">En menos de</p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-ink sm:text-4xl">24h</p>
              <p className="mt-1 text-xs leading-snug text-ink/60">Primera respuesta en cotizaciones y consultas</p>
            </div>
          </motion.div>
        </div>

        {/* Columna visual */}
        <div className="relative mx-auto w-full max-w-[340px] lg:mx-0 lg:max-w-none">
          <ConnectorWeb reduce={reduce} />

          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[min(100%,420px)] w-[min(100%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/[0.12]"
            aria-hidden
          />

          {/* Mini tarjeta imagen */}
          {thumb ? (
            <motion.div
              className={`absolute -left-2 top-[12%] z-20 hidden w-[72px] overflow-hidden rounded-2xl border border-white shadow-lg sm:block lg:-left-4 lg:w-[88px] ${floatAltClass}`}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.45, ease }}
              aria-hidden
            >
              <div className="relative aspect-square">
                <Image src={thumb} alt="" fill className="object-cover" sizes="88px" />
              </div>
            </motion.div>
          ) : null}

          {/* Badge estrellas */}
          <motion.div
            className={`absolute -left-1 bottom-[28%] z-20 flex items-center gap-1 rounded-xl bg-ink px-2.5 py-1.5 shadow-lg sm:left-0 ${floatClass}`}
            style={{ animationDelay: "0.4s" }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : 0.55 }}
            aria-label="Valoración destacada"
          >
            {[0, 1, 2, 3, 4].map((k) => (
              <span key={k} className="text-[11px] leading-none text-brand-light" aria-hidden>
                ★
              </span>
            ))}
          </motion.div>

          {/* Pills derecha */}
          <motion.div
            className={`absolute -right-1 top-[22%] z-20 hidden max-w-[11rem] flex-col gap-2 sm:flex lg:right-0 ${floatClass}`}
            style={{ animationDelay: "0.2s" }}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.4 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/8 bg-white/95 px-3 py-2 text-[11px] font-semibold text-ink/80 shadow-md backdrop-blur-sm">
              <span className="text-brand">✓</span> Seguimiento en obra
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/8 bg-white/95 px-3 py-2 text-[11px] font-semibold text-ink/80 shadow-md backdrop-blur-sm">
              <span className="text-brand">✓</span> Plazos acordados
            </span>
          </motion.div>

          {/* Tarjeta marca */}
          <motion.div
            className={`absolute -right-2 bottom-[14%] z-20 max-w-[200px] rounded-2xl bg-brand p-4 text-white shadow-xl shadow-brand/25 sm:right-0 lg:max-w-[220px] ${floatAltClass}`}
            style={{ animationDelay: "0.6s" }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.5 }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">— JC</p>
            <p className="mt-2 text-sm font-medium leading-snug">
              Más claridad en cada etapa: presupuesto, obra y entrega.
            </p>
          </motion.div>

          {/* Marco central */}
          <motion.div
            className="relative z-10 mx-auto aspect-[9/16] w-[58%] max-w-[260px] overflow-hidden rounded-[2.35rem] border-[10px] border-white bg-ink shadow-[0_28px_60px_-20px_rgba(26,45,66,0.35)] sm:w-[55%] lg:max-w-[280px]"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.65, delay: reduce ? 0 : 0.12, ease }}
          >
            {src ? (
              heroImages.map((img, idx) => (
                <motion.div
                  key={`${idx}-${img}`}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: idx === i ? 1 : 0,
                    scale: idx === i ? 1 : 1.03,
                  }}
                  transition={{ duration: reduce ? 0 : 1.1, ease: [0.45, 0, 0.55, 1] }}
                >
                  <Image
                    src={img}
                    alt={`Obra ${idx + 1} — JC Constructora`}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width:1024px) 45vw, 280px"
                    priority={idx === 0}
                  />
                </motion.div>
              ))
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-brand/30 to-ink p-6 text-center text-sm text-white/80">
                Añade imágenes en la configuración del sitio
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-white/10"
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
