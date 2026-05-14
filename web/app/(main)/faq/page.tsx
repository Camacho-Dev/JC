import { faqExtended } from "@/lib/data";

export const metadata = { title: "Preguntas frecuentes" };

export default function FaqPage() {
  return (
    <div data-reveal className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl text-ink md:text-5xl">Preguntas frecuentes</h1>
      <p className="mt-3 text-ink/75">Respuestas claras para búsquedas y soporte comercial.</p>
      <div className="mt-10 space-y-3">
        {faqExtended.map((item) => (
          <details key={item.q} className="rounded-xl border border-brand/10 bg-white p-4 shadow-sm">
            <summary className="cursor-pointer font-semibold text-ink">{item.q}</summary>
            <p className="mt-2 text-sm text-ink/70">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
