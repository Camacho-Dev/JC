import { ProjectsGallery } from "@/components/ProjectsGallery";

export const metadata = { title: "Proyectos" };

export default function ProyectosPage() {
  return (
    <div data-reveal className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">Portafolio</p>
      <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">Proyectos</h1>
      <p className="mt-4 max-w-2xl text-ink/75">
        Galería con filtros por tipo. Incluye fotos en alta resolución, estados de obra y enlaces a ficha detallada con galería completa y video tipo drone (embed).
      </p>
      <div className="mt-10">
        <ProjectsGallery />
      </div>
    </div>
  );
}
