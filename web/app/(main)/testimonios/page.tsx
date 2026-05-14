import Image from "next/image";
import { testimonials } from "@/lib/data";

export const metadata = { title: "Testimonios" };

export default function TestimoniosPage() {
  return (
    <div data-reveal className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl text-ink md:text-5xl">Testimonios</h1>
      <p className="mt-3 max-w-2xl text-ink/75">Opiniones, fotos y espacio para videos de clientes (embed cuando tengas material).</p>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm">
            <div className="relative aspect-video bg-cream-deep">
              <Image src={t.image} alt={`Retrato de ${t.name}`} fill className="object-cover" sizes="33vw" />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/30 text-sm font-semibold text-white">
                Video testimonial (placeholder)
              </div>
            </div>
            <figcaption className="p-6">
              <blockquote className="text-ink/80">&ldquo;{t.quote}&rdquo;</blockquote>
              <p className="mt-4 font-semibold text-ink">{t.name}</p>
              <p className="text-sm text-ink/55">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
