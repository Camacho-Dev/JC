import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookies y almacenamiento",
  description: "Uso de cookies y almacenamiento local en el sitio demo JC Constructora.",
};

export default function CookiesPage() {
  return (
    <article data-reveal className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">Legal</p>
      <h1 className="mt-2 font-display text-4xl text-ink">Cookies y almacenamiento local</h1>
      <p className="mt-4 text-sm text-ink/70">
        Resumen para la <strong>demo</strong>. En producción conviene un banner de consentimiento y categorización de
        cookies según tu proveedor de analítica o chat.
      </p>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-ink/80">
        <h2 className="font-display text-xl text-ink">1. Cookies propias</h2>
        <p>
          Next.js puede establecer cookies técnicas necesarias para el funcionamiento del sitio (por ejemplo, enrutado
          o preferencias de la plataforma). No usamos cookies de publicidad comportamental en esta demo.
        </p>

        <h2 className="mt-8 font-display text-xl text-ink">2. Almacenamiento local (demo)</h2>
        <p>
          La sesión de usuario de demostración puede persistir en <strong>sessionStorage</strong> o almacenamiento
          similar del navegador para mantener el inicio de sesión entre recargas mientras dure la pestaña.
        </p>

        <h2 className="mt-8 font-display text-xl text-ink">3. Cómo borrar</h2>
        <p>
          Puedes borrar datos del sitio desde la configuración del navegador (cookies y datos de sitio) o usar la opción
          &quot;Salir&quot; en el menú cuando hay sesión iniciada.
        </p>

        <h2 className="mt-8 font-display text-xl text-ink">4. Más información</h2>
        <p>
          Consulta también la <Link href="/privacidad" className="font-semibold text-brand hover:underline">política de privacidad</Link>.
        </p>
      </section>

      <p className="mt-12 text-sm text-ink/55">
        <Link href="/" className="text-brand hover:underline">← Volver al inicio</Link>
      </p>
    </article>
  );
}
