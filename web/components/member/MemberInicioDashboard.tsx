"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { company, heroImages, projects, services, testimonials } from "@/lib/data";

function formatMemberDate(ms: number) {
  return new Intl.DateTimeFormat("es-DO", { day: "numeric", month: "short", year: "numeric" }).format(ms);
}

function formatLastSeen(ms: number) {
  const s = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (s < 40) return "hace unos segundos";
  const m = Math.floor(s / 60);
  if (m < 1) return "hace menos de un minuto";
  if (m < 60) return `hace ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.floor(h / 24);
  if (d === 1) return "ayer";
  if (d < 14) return `hace ${d} días`;
  return formatMemberDate(ms);
}

function IconProyectos({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 9v.01M9 12v.01M9 15v.01" strokeLinecap="round" />
    </svg>
  );
}

function IconServicios({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconCotizar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconContacto({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m22 6-10 7L2 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconNosotros({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconBlog({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2zM8 7h8M8 11h8M8 15h4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconFaq({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconTestimonios({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconAliados({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 7.87 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconShield({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconSpark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="m12 3-1.9 5.8-6.1.1 4.8 3.5-1.8 5.7 5-3.6 5 3.6-1.8-5.7 4.8-3.5-6.1-.1L12 3z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PROYECTOS_HERO_IMG =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80&auto=format&fit=crop";

const PANEL_AMBIENT =
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80&auto=format&fit=crop";

const ease = [0.22, 1, 0.36, 1] as const;

function buildVariants(reduce: boolean): { section: Variants; staggerParent: Variants; staggerChild: Variants } {
  return {
    section: {
      hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 36 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: reduce ? 0 : 0.72, ease },
      },
    },
    staggerParent: {
      hidden: {},
      visible: {
        transition: { staggerChildren: reduce ? 0 : 0.11, delayChildren: reduce ? 0 : 0.06 },
      },
    },
    staggerChild: {
      hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 22 },
      visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.52, ease } },
    },
  };
}

const viewPort = { once: true, margin: "-72px" as const, amount: 0.22 as const };

type SpotlightLinkProps = {
  href: string;
  className?: string;
  /** Clases extra en el <Link> (p. ej. `text-white` en tarjetas sobre imagen). */
  linkClassName?: string;
  children: ReactNode;
  reduceMotion: boolean;
};

function SpotlightLink({ href, className = "", linkClassName = "", children, reduceMotion }: SpotlightLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [glow, setGlow] = useState<{ x: string; y: string }>({ x: "50%", y: "40%" });

  const onMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setGlow({ x: `${e.clientX - r.left}px`, y: `${e.clientY - r.top}px` });
  }, []);

  return (
    <motion.div
      className={`block h-full overflow-hidden ${className}`}
      whileHover={reduceMotion ? undefined : { y: -6, transition: { type: "spring", stiffness: 420, damping: 28 } }}
      whileTap={reduceMotion ? undefined : { scale: 0.988 }}
    >
      <Link
        ref={ref}
        href={href}
        onMouseMove={onMove}
        className={`group relative block h-full overflow-hidden border border-brand/10 bg-white shadow-member-card transition-colors duration-300 hover:border-brand/25 hover:shadow-member-glow motion-reduce:transform-none ${linkClassName}`}
      >
        <span
          aria-hidden
          className="member-motion pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:opacity-0"
          style={{
            background: `radial-gradient(520px circle at ${glow.x} ${glow.y}, rgba(30, 90, 140, 0.14), transparent 52%)`,
          }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        {children}
      </Link>
    </motion.div>
  );
}

type QuickTileDef = {
  href: string;
  title: string;
  description: string;
  cta: string;
  image: string;
  imageAlt: string;
  badge?: string;
  priority?: boolean;
  Icon: ComponentType<{ className?: string }>;
};

function QuickAccessTile({ tile, reduceMotion }: { tile: QuickTileDef; reduceMotion: boolean }) {
  const Icon = tile.Icon;
  return (
    <SpotlightLink
      href={tile.href}
      reduceMotion={reduceMotion}
      className="rounded-[1.35rem]"
      linkClassName="text-white visited:text-white hover:text-white"
    >
      <div className="relative flex min-h-[260px] h-full flex-col justify-end overflow-hidden p-6 sm:min-h-[272px] sm:p-7">
        <Image
          src={tile.image}
          alt={tile.imageAlt}
          fill
          priority={tile.priority}
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/65 to-black/40" aria-hidden />
        <div className="relative z-10 flex flex-col text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.55)]">
          {tile.badge ? (
            <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-lg bg-black/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white ring-1 ring-white/35 backdrop-blur-md">
              <Icon className="h-3.5 w-3.5 shrink-0 text-white" />
              {tile.badge}
            </span>
          ) : (
            <div className="mb-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black/35 text-white ring-1 ring-white/35 backdrop-blur-md [&>svg]:text-white">
              <Icon className="h-5 w-5 text-white" />
            </div>
          )}
          <p className="font-display text-xl tracking-tight text-white sm:text-2xl">{tile.title}</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/95">{tile.description}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white underline decoration-white/50 underline-offset-4 transition group-hover:gap-2.5 group-hover:decoration-white">
            {tile.cta}
            <span aria-hidden className="text-white">
              →
            </span>
          </span>
        </div>
      </div>
    </SpotlightLink>
  );
}

export function MemberInicioDashboard() {
  const { user } = useAuth();
  const reduce = useReducedMotion();
  const v = useMemo(() => buildVariants(!!reduce), [reduce]);

  const first = user?.nombre?.trim().split(/\s+/)[0] ?? "Cliente";
  const fullName = user?.nombre?.trim() ?? "Cliente";
  const cliente = user?.clienteAsociado?.trim();
  const email = user?.email?.trim() ?? "—";
  const edad = user?.edad;
  const createdAt = user?.createdAt ?? Date.now();
  const lastSeen = user?.lastSeen ?? Date.now();

  const steps = useMemo(() => {
    const imgProyectos = projects[0]?.gallery[0] ?? PROYECTOS_HERO_IMG;
    const imgCotizar =
      services.find((x) => x.slug === "construccion-residencial")?.image ?? heroImages[0];
    const imgContacto = services.find((x) => x.slug === "remodelaciones")?.image ?? heroImages[1];
    const imgFaq = services.find((x) => x.slug === "arquitectura")?.image ?? heroImages[2];
    return [
      {
        n: "01",
        t: "Explorá el portafolio",
        d: "Fichas con galerías, ubicación y estado. Con cliente de obra asociado, el listado puede priorizar obras relacionadas.",
        href: "/proyectos",
        thumb: imgProyectos,
      },
      {
        n: "02",
        t: "Pedí una cotización formal",
        d: "Tipo de proyecto, presupuesto orientativo y mensaje: el equipo prepara una respuesta alineada a tu necesidad.",
        href: "/cotizar",
        thumb: imgCotizar,
      },
      {
        n: "03",
        t: "Coordiná comunicación",
        d: "Formulario y datos directos; combiná con WhatsApp desde la home pública cuando necesites una respuesta ágil.",
        href: "/contacto",
        thumb: imgContacto,
      },
      {
        n: "04",
        t: "Profundizá en recursos",
        d: "FAQ, testimonios y aliados: contexto sobre cómo trabajamos con clientes y proveedores.",
        href: "/faq",
        thumb: imgFaq,
      },
    ];
  }, []);

  const [mosaicMain, mosaicA, mosaicB] = useMemo(() => {
    const a = projects[0];
    const b = projects[1] ?? a;
    const c = projects[2] ?? a;
    return [a, b, c] as const;
  }, []);

  const featuredTestimonial = testimonials[0];

  const quickTiles = useMemo((): QuickTileDef[] => {
    const svc = (slug: string) => services.find((x) => x.slug === slug)?.image ?? heroImages[0];
    return [
      {
        href: "/proyectos",
        title: "Proyectos",
        description:
          "Galerías, ubicación, estado de obra y descripciones técnicas resumidas. Ideal para alinear expectativas antes de una reunión o una cotización.",
        cta: "Ver portafolio",
        image: projects[0]?.gallery[0] ?? PROYECTOS_HERO_IMG,
        imageAlt: "Portafolio de obras — JC Constructora",
        badge: "Portafolio",
        priority: true,
        Icon: IconProyectos,
      },
      {
        href: "/servicios",
        title: "Servicios",
        description:
          "Cobertura de construcción de punta a punta: obra nueva y comercial, remodelaciones, proyecto y cálculo, supervisión en sitio, instalaciones y acabados — cada línea con proceso y plazos orientativos.",
        cta: "Ver capacidades",
        image: svc("construccion-comercial"),
        imageAlt: "Servicios de construcción JC",
        Icon: IconServicios,
      },
      {
        href: "/cotizar",
        title: "Cotizar",
        description:
          "Tipo de proyecto, ubicación aproximada, presupuesto y mensaje. Cuanta más precisión, mejor el primer retorno del equipo.",
        cta: "Nueva solicitud",
        image: svc("construccion-residencial"),
        imageAlt: "Solicitud de cotización",
        Icon: IconCotizar,
      },
      {
        href: "/contacto",
        title: "Contacto",
        description:
          "Formulario, correo y teléfonos. Para mensajes breves también podés usar WhatsApp desde la home pública.",
        cta: "Escribinos",
        image: svc("remodelaciones"),
        imageAlt: "Contacto JC Constructora",
        Icon: IconContacto,
      },
      {
        href: "/nosotros",
        title: "Nosotros",
        description:
          "Historia, valores y forma de trabajo. Útil para compartir con comités familiares o socios que evalúan constructora.",
        cta: "Conocer al equipo",
        image: company.team[1]?.img ?? company.team[0]?.img ?? heroImages[1],
        imageAlt: "Equipo JC Constructora",
        Icon: IconNosotros,
      },
      {
        href: "/blog",
        title: "Blog",
        description: "Artículos sobre costos, plazos, tendencias de fachada y buenas prácticas en obra.",
        cta: "Leer artículos",
        image: svc("arquitectura"),
        imageAlt: "Blog — JC Constructora",
        Icon: IconBlog,
      },
    ];
  }, []);

  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-brand/[0.09] blur-3xl member-motion motion-reduce:animate-none motion-safe:animate-member-orb"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 top-40 h-[360px] w-[360px] rounded-full bg-brand-light/[0.08] blur-3xl member-motion motion-reduce:animate-none motion-safe:animate-member-orb-slow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] motion-reduce:opacity-0"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(26,45,66,0.07) 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-12 md:pb-32">
        <motion.section
          className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,440px)] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(280px,480px)] xl:gap-16"
          variants={v.staggerParent}
          initial="hidden"
          animate="visible"
        >
          <div className="flex max-w-2xl flex-col gap-5 md:gap-7 lg:max-w-none">
            <motion.div variants={v.staggerChild} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-brand shadow-sm backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/40 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Área privada
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/10 bg-cream-deep/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink/55">
                <IconShield className="h-3.5 w-3.5 text-brand/70" />
                Sesión en este dispositivo
              </span>
            </motion.div>

            <motion.div variants={v.staggerChild} className="relative">
              {!reduce && (
                <motion.div
                  className="absolute -left-2 top-[0.65em] hidden h-[0.1em] w-12 origin-left rounded-full bg-gradient-to-r from-brand to-brand-light md:block"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.35, duration: 0.65, ease }}
                />
              )}
              <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[3.35rem]">
                Hola,{" "}
                <span className="bg-gradient-to-br from-brand via-brand-light to-brand-dark bg-clip-text text-transparent">
                  {first}
                </span>
                <span className="text-ink">.</span>
                <br />
                <span className="text-ink/90">Tu centro de control JC</span>
              </h1>
            </motion.div>

            <motion.p
              variants={v.staggerChild}
              className="max-w-3xl text-balance text-lg leading-relaxed text-ink/72 md:text-xl md:leading-relaxed"
            >
              Este espacio resume lo esencial de tu relación con JC Constructora: accesos directos, datos de tu cuenta y
              una guía clara de próximos pasos. Todo el sitio público (servicios, obras, blog) sigue disponible desde el
              menú superior; aquí priorizamos lo que un cliente suele necesitar primero.
            </motion.p>

            <motion.div variants={v.staggerChild} className="flex flex-wrap gap-2 md:gap-3">
              {cliente ? (
                <span className="rounded-xl border border-brand/12 bg-white/85 px-4 py-3 text-sm text-ink/85 shadow-sm backdrop-blur-sm">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">Cliente de obra</span>
                  <span className="mt-1 block font-semibold text-ink">{cliente}</span>
                  <span className="mt-1 block text-xs text-ink/55">
                    Cuando aplica, el equipo puede cruzar tu cuenta con obras en curso o entregadas.
                  </span>
                </span>
              ) : (
                <span className="max-w-md rounded-xl border border-dashed border-brand/22 bg-cream-deep/45 px-4 py-3 text-sm text-ink/68">
                  <span className="font-semibold text-ink/80">Aún sin cliente de obra vinculado.</span>{" "}
                  <span className="text-ink/60">
                    Igual tenés acceso completo al portafolio; la vinculación se usa para personalizar seguimiento cuando
                    el equipo la registra en sistema.
                  </span>
                </span>
              )}
              <span className="flex max-w-xs flex-1 flex-col justify-center rounded-xl border border-brand/10 bg-white/90 px-4 py-3 text-sm text-ink/70 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand/85">Navegación</span>
                <span className="mt-1 leading-snug">
                  Usá el menú para Blog, FAQ, testimonios y el resto de secciones sin salir de tu sesión.
                </span>
              </span>
            </motion.div>
          </div>

          <motion.div variants={v.staggerChild} className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="relative rounded-3xl border border-brand/12 bg-gradient-to-br from-white/90 to-cream-deep/50 p-2 shadow-xl shadow-brand/[0.07] backdrop-blur-sm">
              {mosaicMain ? (
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <Link
                    href={`/proyecto/${mosaicMain.slug}`}
                    className="group relative col-span-2 block aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-black/5"
                  >
                    <Image
                      src={mosaicMain.gallery[0] ?? PROYECTOS_HERO_IMG}
                      alt={`Obra ${mosaicMain.name}`}
                      fill
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 1024px) 100vw, 440px"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">Obra destacada</p>
                      <p className="mt-1 font-display text-lg text-white sm:text-xl">{mosaicMain.name}</p>
                      <p className="mt-0.5 text-xs text-white/80">{mosaicMain.location}</p>
                    </div>
                  </Link>
                  {[mosaicA, mosaicB].map((p, tileIdx) =>
                    p ? (
                      <Link
                        key={`${p.slug}-${tileIdx}`}
                        href={`/proyecto/${p.slug}`}
                        className="group relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-black/5"
                      >
                        <Image
                          src={p.gallery[0] ?? PROYECTOS_HERO_IMG}
                          alt={`Obra ${p.name}`}
                          fill
                          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                          sizes="(max-width: 1024px) 50vw, 220px"
                        />
                        <div className="absolute inset-0 bg-ink/15 transition duration-500 group-hover:bg-ink/0" />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-3 pt-10">
                          <p className="truncate text-xs font-semibold text-white">{p.name}</p>
                          <p className="truncate text-[10px] text-white/75">{p.location}</p>
                        </div>
                      </Link>
                    ) : null,
                  )}
                </div>
              ) : (
                <Link href="/proyectos" className="group relative block aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={PROYECTOS_HERO_IMG}
                    alt="Portafolio de obras"
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 440px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 text-sm font-semibold text-white">Ver proyectos</p>
                </Link>
              )}
              <p className="mt-3 px-1 text-center text-[11px] leading-snug text-ink/48">
                Galerías reales del portafolio · tocá una obra para ver detalle y estado
              </p>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          className="mt-12 md:mt-16"
          variants={v.section}
          initial="hidden"
          whileInView="visible"
          viewport={viewPort}
        >
          <div className="mb-6 flex flex-col gap-2 border-b border-brand/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex max-w-3xl flex-col gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand/85">Construcción y obra</p>
              <h2 className="font-display text-2xl text-ink md:text-3xl">Disciplinas de construcción que cubrimos</h2>
              <p className="text-sm leading-relaxed text-ink/60 md:text-base">
                No es una sola especialidad: son todas las ramas que suelen intervenir en una obra — desde el proyecto y la
                ejecución estructural hasta instalaciones, supervisión y acabados. Elegí una ficha para ver proceso y FAQ, o
                abrí el catálogo completo para comparar en conjunto.
              </p>
            </div>
            <div className="hidden shrink-0 items-center gap-2 rounded-full border border-brand/12 bg-white/90 px-3 py-2 text-[11px] font-semibold text-brand/90 shadow-sm sm:flex">
              <IconServicios className="h-4 w-4" />
              {services.length + 1} líneas de obra
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <motion.div
              className="h-full min-h-[220px]"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={viewPort}
              transition={{ duration: reduce ? 0 : 0.45, ease }}
            >
              <Link
                href="/servicios"
                className="flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-brand/25 bg-gradient-to-br from-brand via-brand-dark to-ink p-6 text-white shadow-md shadow-brand/15 transition hover:border-white/25 hover:shadow-lg"
              >
                <IconServicios className="h-9 w-9 text-white/90" aria-hidden />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/75">Catálogo de construcción</p>
                  <p className="mt-1 font-display text-xl leading-snug">Todas las líneas de obra</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/88">
                    {services.length} fichas técnicas alineadas al ciclo de una obra: proyecto, ejecución, especialidades,
                    dirección en sitio y cierre de acabados. Una sola vista para ubicarte antes de cotizar.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-white underline decoration-white/45 underline-offset-4">
                    Comparar en detalle →
                  </span>
                </div>
              </Link>
            </motion.div>

            {services.map((svc, i) => (
              <motion.div
                key={svc.slug}
                className="h-full min-h-[220px]"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={viewPort}
                transition={{ delay: reduce ? 0 : 0.04 + i * 0.03, duration: reduce ? 0 : 0.45, ease }}
              >
                <Link
                  href={`/servicios/${svc.slug}`}
                  className="group flex h-full min-h-[220px] flex-col overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm transition hover:border-brand/28 hover:shadow-md"
                >
                  <div className="relative h-[7.5rem] shrink-0">
                    <Image
                      src={svc.image}
                      alt=""
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 18vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/82 via-ink/25 to-transparent" aria-hidden />
                    <p className="absolute bottom-2.5 left-3 right-3 font-display text-base leading-snug text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                      {svc.title}
                    </p>
                  </div>
                  <p className="flex flex-1 flex-col justify-center p-3.5 text-xs leading-relaxed text-ink/65">{svc.short}</p>
                  <span className="px-3.5 pb-3.5 text-[10px] font-bold uppercase tracking-wider text-brand">Ver ficha →</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {featuredTestimonial ? (
          <motion.section
            className="mt-12 md:mt-16"
            variants={v.section}
            initial="hidden"
            whileInView="visible"
            viewport={viewPort}
          >
            <div className="relative overflow-hidden rounded-3xl border border-brand/12 shadow-lg shadow-brand/[0.06]">
              <div className="absolute inset-0">
                <Image
                  src={PANEL_AMBIENT}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="100vw"
                  aria-hidden
                />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/[0.94] via-ink/[0.82] to-ink/55" />
              </div>
              <div className="relative z-10 flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:gap-12 md:p-10 lg:p-12">
                <div className="max-w-xl">
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-brand-light/90">Clientes</p>
                  <blockquote className="mt-3 font-serif text-xl italic leading-snug text-white/95 md:text-2xl">
                    &ldquo;{featuredTestimonial.quote}&rdquo;
                  </blockquote>
                  <p className="mt-4 text-sm text-white/70">
                    <span className="font-semibold text-white/90">{featuredTestimonial.name}</span>
                    <span className="text-white/50"> · </span>
                    {featuredTestimonial.role}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3 md:flex-col md:items-end">
                  <div className="flex -space-x-2.5">
                    {testimonials.slice(0, 3).map((t) => (
                      <div
                        key={t.name}
                        className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-white/90 sm:h-14 sm:w-14"
                      >
                        <Image src={t.image} alt="" fill className="object-cover" sizes="56px" />
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/testimonios"
                    className="text-[11px] font-bold uppercase tracking-wider text-brand-light hover:text-white"
                  >
                    Más testimonios →
                  </Link>
                </div>
              </div>
            </div>
          </motion.section>
        ) : null}

        <motion.section
          className="mt-14 md:mt-20"
          variants={v.section}
          initial="hidden"
          whileInView="visible"
          viewport={viewPort}
        >
          <div className="mb-5 flex flex-col gap-2 border-b border-brand/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand/85">Tu cuenta en detalle</p>
              <p className="mt-1 max-w-2xl text-sm text-ink/58">
                Datos almacenados en esta sesión (demo). En producción, la misma idea alimenta soporte y seguimiento
                comercial.
              </p>
            </div>
            <motion.span
              className="inline-flex items-center gap-2 rounded-full bg-brand/[0.07] px-3 py-1.5 text-[11px] font-medium text-brand"
              whileHover={reduce ? undefined : { scale: 1.02 }}
            >
              <IconSpark className="h-3.5 w-3.5" />
              Portal cliente
            </motion.span>
          </div>

          <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-brand/10 bg-gradient-to-br from-white/95 to-cream-deep/35 p-5 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
            <div className="max-w-md">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand/85">Equipo directivo</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/62">
                Las personas que coordinan obra y oficina; mismo criterio que en campo, visible también en tu portal.
              </p>
            </div>
            <div className="flex flex-wrap gap-5 sm:justify-end">
              {company.team.map((m) => (
                <div key={m.name} className="flex min-w-0 flex-col items-center text-center">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-brand/15 shadow-md shadow-brand/10">
                    <Image src={m.img} alt={m.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <p className="mt-2 max-w-[7rem] truncate text-xs font-semibold text-ink">{m.name}</p>
                  <p className="max-w-[7rem] truncate text-[10px] text-ink/50">{m.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Nombre", value: fullName },
              { label: "Correo", value: email, mono: true },
              { label: "Edad registrada", value: edad != null ? `${edad} años` : "No indicada en esta cuenta" },
              {
                label: "Miembro desde",
                value: formatMemberDate(createdAt),
                hint: `Última actividad en portal: ${formatLastSeen(lastSeen)}`,
              },
            ].map((row, i) => (
              <motion.div
                key={row.label}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={viewPort}
                transition={{ delay: reduce ? 0 : i * 0.06, duration: reduce ? 0 : 0.45, ease }}
                className="rounded-2xl border border-brand/10 bg-white/90 p-5 shadow-sm backdrop-blur-sm"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-brand/75">{row.label}</p>
                <p
                  className={`mt-2 text-sm font-semibold leading-snug text-ink ${row.mono ? "break-all font-mono text-[13px] font-normal text-ink/85" : ""}`}
                >
                  {row.value}
                </p>
                {"hint" in row && row.hint ? <p className="mt-2 text-xs leading-relaxed text-ink/50">{row.hint}</p> : null}
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mt-14 md:mt-20"
          variants={v.section}
          initial="hidden"
          whileInView="visible"
          viewport={viewPort}
        >
          <div className="mb-6 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand/85">Cómo sacarle provecho</p>
            <h2 className="mt-2 font-display text-2xl text-ink md:text-3xl">Flujo recomendado para clientes</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/60 md:text-base">
              No es obligatorio seguir este orden, pero refleja cómo el equipo suele acompañar una obra: conocimiento
              previo del portafolio, pedido de propuesta, comunicación formal y consulta de dudas recurrentes.
            </p>
          </div>

          <ol className="grid gap-4 md:grid-cols-2">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={reduce ? false : { opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                viewport={viewPort}
                transition={{ delay: reduce ? 0 : 0.08 + i * 0.07, duration: reduce ? 0 : 0.5, ease }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm sm:flex-row"
              >
                <div className="relative h-40 w-full shrink-0 sm:h-auto sm:w-36 sm:min-h-[188px] lg:w-44">
                  <Image
                    src={s.thumb}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    sizes="(max-width: 640px) 100vw, 176px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-white/90" />
                </div>
                <div className="relative flex flex-1 flex-col bg-gradient-to-br from-white to-cream-deep/35 p-5 sm:p-6">
                  <span className="font-display text-3xl tabular-nums text-brand/18">{s.n}</span>
                  <h3 className="mt-0.5 font-display text-lg text-ink">{s.t}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/62">{s.d}</p>
                  <Link
                    href={s.href}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand hover:underline"
                  >
                    Ir a la sección
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </motion.li>
            ))}
          </ol>
        </motion.section>

        <motion.section
          className="mt-14 md:mt-20"
          variants={v.section}
          initial="hidden"
          whileInView="visible"
          viewport={viewPort}
        >
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-brand/10 pb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand/85">Accesos rápidos</p>
              <p className="mt-1 max-w-2xl text-sm text-ink/55">
                Cuadrícula equilibrada: cada acceso con la misma altura y vista previa. Pasá el cursor para resaltar.
              </p>
            </div>
            <div className="hidden h-8 w-36 overflow-hidden rounded-full bg-brand/[0.06] sm:block">
              <motion.div
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-brand/28 to-transparent"
                animate={reduce ? undefined : { x: ["-30%", "130%"] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:gap-6">
            {quickTiles.map((tile, i) => (
              <motion.div
                key={tile.href}
                className="h-full"
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={viewPort}
                transition={{ delay: reduce ? 0 : 0.06 + i * 0.05, duration: reduce ? 0 : 0.48, ease }}
              >
                <QuickAccessTile tile={tile} reduceMotion={!!reduce} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mt-14 md:mt-20"
          variants={v.section}
          initial="hidden"
          whileInView="visible"
          viewport={viewPort}
        >
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand/85">Más en el sitio</p>
            <h2 className="mt-2 font-display text-2xl text-ink md:text-3xl">Recursos y confianza</h2>
            <p className="mt-2 text-sm text-ink/58 md:text-base">
              Tres secciones que suelen visitarse después del portafolio: respuestas cortas (FAQ), experiencias de
              clientes (Testimonios) y red de apoyo (Aliados).
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                href: "/faq",
                title: "Preguntas frecuentes",
                body: "Plazos, permisos, pagos por hitos y alcance de servicios — explicado en formato breve.",
                Icon: IconFaq,
              },
              {
                href: "/testimonios",
                title: "Testimonios",
                body: "Relatos de quienes ya confiaron en JC para obra nueva o remodelación.",
                Icon: IconTestimonios,
              },
              {
                href: "/aliados",
                title: "Aliados",
                body: "Proveedores y profesionales con los que coordinamos calidad y tiempos.",
                Icon: IconAliados,
              },
            ].map((item, i) => (
              <motion.div
                key={item.href}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={viewPort}
                transition={{ delay: reduce ? 0 : 0.1 + i * 0.08, duration: reduce ? 0 : 0.5, ease }}
                whileHover={reduce ? undefined : { y: -4 }}
                whileTap={reduce ? undefined : { scale: 0.99 }}
              >
                <Link
                  href={item.href}
                  className="flex h-full flex-col rounded-2xl border border-brand/10 bg-white p-6 shadow-sm transition-colors hover:border-brand/25 hover:bg-cream-deep/30"
                >
                  <item.Icon className="h-9 w-9 text-brand" />
                  <p className="mt-4 font-display text-lg text-ink">{item.title}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/62">{item.body}</p>
                  <span className="mt-4 text-xs font-bold uppercase tracking-wider text-brand">Abrir →</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.footer
          className="mt-16 rounded-2xl border border-brand/12 bg-gradient-to-br from-ink/[0.03] via-white to-brand/[0.04] p-6 md:mt-20 md:p-8"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={viewPort}
          transition={{ duration: reduce ? 0 : 0.55, ease }}
        >
          <p className="font-display text-lg text-ink md:text-xl">¿Primera sesión en el portal?</p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/68 md:columns-2 md:gap-8">
            <li className="break-inside-avoid">
              <strong className="text-ink/90">Sesión y seguridad:</strong> cerrá sesión con &quot;Salir&quot; cuando uses una
              computadora compartida. Tu cuenta demo vive en este navegador hasta que la borres.
            </li>
            <li className="break-inside-avoid">
              <strong className="text-ink/90">Proyectos filtrados:</strong> si en el futuro tu perfil trae cliente de obra,
              el listado puede resaltar obras vinculadas; mientras tanto ves el catálogo completo.
            </li>
            <li className="break-inside-avoid md:col-span-2">
              <strong className="text-ink/90">Próximo contacto:</strong> si ya tenés una idea de metraje y ubicación,
              conviene combinar <Link className="font-semibold text-brand underline-offset-2 hover:underline" href="/cotizar">Cotizar</Link>{" "}
              con una revisión de <Link className="font-semibold text-brand underline-offset-2 hover:underline" href="/proyectos">Proyectos</Link>{" "}
              similares para alinear expectativas de acabados y plazos.
            </li>
          </ul>
        </motion.footer>
      </div>
    </div>
  );
}
