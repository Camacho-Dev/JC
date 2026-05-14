import { Suspense } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { IngresoForm } from "./IngresoForm";

export const metadata = { title: "Iniciar sesión" };

export default function IngresoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <SiteHeader />
      <main className="relative flex min-h-0 flex-1 flex-col">
        <Suspense
          fallback={
            <div className="flex min-h-[50vh] flex-1 items-center justify-center bg-ink px-4 text-sm text-white/70">
              Cargando formulario…
            </div>
          }
        >
          <IngresoForm />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
