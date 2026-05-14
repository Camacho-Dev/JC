"use client";

import Link from "next/link";
import { jcAdminUrl } from "@/lib/publicUrls";

const footerCols = [
  {
    title: "Empresa",
    links: [
      { href: "/nosotros", label: "Sobre nosotros" },
      { href: "/atencion", label: "Atención al cliente" },
      { href: "/aliados", label: "Clientes y aliados" },
      { href: "/testimonios", label: "Testimonios" },
      { href: "/faq", label: "Preguntas frecuentes" },
    ],
  },
  {
    title: "Construcción",
    links: [
      { href: "/servicios", label: "Catálogo completo" },
      { href: "/servicios/construccion-residencial", label: "Obra residencial" },
      { href: "/servicios/construccion-comercial", label: "Obra comercial" },
      { href: "/servicios/remodelaciones", label: "Remodelaciones" },
      { href: "/servicios/supervision", label: "Supervisión de obra" },
      { href: "/servicios/ingenieria", label: "Ingeniería" },
    ],
  },
  {
    title: "Proyectos",
    links: [
      { href: "/proyectos", label: "Portafolio" },
      { href: "/proyecto/torre-mirador", label: "Torre Mirador" },
      { href: "/proyecto/casa-punta-cana", label: "Casa Punta Cana" },
    ],
  },
];

export function SiteFooter() {
  const adminLogin = `${jcAdminUrl()}/login`;

  return (
    <footer className="border-t border-brand/10 bg-cream-deep">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="font-display text-3xl text-brand-dark">
              JC<span className="text-brand">.</span>
            </Link>
            <p className="mt-3 text-sm text-ink/70">
              Construcción integral con estándares de calidad y seguridad.
            </p>
          </div>
          {footerCols.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-bold uppercase tracking-wider text-brand">{col.title}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-ink/75 hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Recursos</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/inicio" className="text-sm text-ink/75 hover:text-brand">
                  Panel rápido
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-ink/75 hover:text-brand">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/cotizar" className="text-sm text-ink/75 hover:text-brand">
                  Cotización
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-sm text-ink/75 hover:text-brand">
                  Contacto
                </Link>
              </li>
              <li>
                <a
                  href={adminLogin}
                  suppressHydrationWarning
                  className="text-sm text-ink/75 hover:text-brand"
                >
                  Panel equipo (demo)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-brand/10 pt-8 text-center sm:flex-row sm:text-left">
          <div className="space-y-1 text-xs text-ink/55">
            <p>© {new Date().getFullYear()} JC Constructora. Todos los derechos reservados.</p>
            <p>
              <Link href="/privacidad" className="hover:text-brand hover:underline">
                Privacidad
              </Link>
              {" · "}
              <Link href="/cookies" className="hover:text-brand hover:underline">
                Cookies
              </Link>
              {" · "}
              <span className="text-ink/45">Sitio de demostración</span>
            </p>
          </div>
          <p className="text-xs text-ink/55">
            Developer Brayan Camacho · by Mtro Boty
          </p>
        </div>
      </div>
    </footer>
  );
}
