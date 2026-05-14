import { partners } from "@/lib/data";

export const metadata = { title: "Clientes y aliados" };

export default function AliadosPage() {
  return (
    <div data-reveal className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl text-ink md:text-5xl">Clientes y aliados</h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        Empresas clientes, constructoras asociadas, bancos y proveedores. Sustituye por logos reales en alta resolución.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((name) => (
          <div
            key={name}
            className="flex h-28 items-center justify-center rounded-2xl border border-brand/10 bg-white text-center text-lg font-semibold text-ink/70 shadow-sm"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
