import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Información sobre datos personales en el sitio y la demo JC Constructora.",
};

export default function PrivacidadPage() {
  return (
    <article data-reveal className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">Legal</p>
      <h1 className="mt-2 font-display text-4xl text-ink">Política de privacidad</h1>
      <p className="mt-4 text-sm text-ink/70">
        Texto orientativo para la <strong>versión demo</strong> del sitio. Antes de producción debe revisarlo un
        asesor legal y adaptarlo a la ley aplicable (p. ej. Ley 172-13 en RD).
      </p>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-ink/80">
        <h2 className="font-display text-xl text-ink">1. Responsable</h2>
        <p>
          JC Constructora (datos de contacto en la sección <Link href="/contacto">Contacto</Link>) es responsable del
          tratamiento de los datos que envíes por formularios o que registres en la cuenta demo.
        </p>

        <h2 className="mt-8 font-display text-xl text-ink">2. Finalidad</h2>
        <p>
          Gestionar solicitudes de cotización y contacto, mejorar la experiencia de navegación y, en la demo, mostrar
          el flujo de registro e inicio de sesión. No se utiliza para decisiones automatizadas con efectos legales.
        </p>

        <h2 className="mt-8 font-display text-xl text-ink">3. Base legal</h2>
        <p>
          Interés legítimo en atender consultas; consentimiento al marcar aceptación en registro y al enviar formularios.
        </p>

        <h2 className="mt-8 font-display text-xl text-ink">4. Conservación</h2>
        <p>
          En la <strong>API de demostración</strong> los datos pueden estar solo en memoria y perderse al reiniciar el
          servidor. No almacenes información confidencial en esta versión.
        </p>

        <h2 className="mt-8 font-display text-xl text-ink">5. Derechos</h2>
        <p>
          Puedes solicitar acceso, rectificación, supresión u oposición según normativa vigente, contactando por los
          canales indicados en el sitio.
        </p>

        <h2 className="mt-8 font-display text-xl text-ink">6. Cookies y almacenamiento local</h2>
        <p>
          La sesión demo puede guardarse en el navegador (p. ej. <code className="rounded bg-cream-deep px-1">sessionStorage</code>
          ). Más detalle en <Link href="/cookies" className="font-semibold text-brand hover:underline">Cookies y almacenamiento</Link>.
        </p>
      </section>

      <p className="mt-12 text-sm text-ink/55">
        <Link href="/" className="text-brand hover:underline">← Volver al inicio</Link>
      </p>
    </article>
  );
}
