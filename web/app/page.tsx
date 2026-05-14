import { Suspense } from "react";
import { GuestLanding } from "@/components/GuestLanding";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { fetchSiteContent } from "@/lib/siteContent";

/** Evita HTML/RSC cacheado desfasado respecto a los chunks en dev (pantalla en blanco). */
export const dynamic = "force-dynamic";

function HomeLoading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 bg-cream px-4 text-center text-ink">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">JC Constructora</p>
      <p className="text-sm text-ink/70">Cargando contenido del sitio…</p>
    </div>
  );
}

async function HomeWithSite() {
  const site = await fetchSiteContent();
  return <GuestLanding heroImages={site.heroImages} />;
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<HomeLoading />}>
        <HomeWithSite />
      </Suspense>
      <SiteFooter />
    </>
  );
}
