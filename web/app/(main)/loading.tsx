export default function MainLoading() {
  return (
    <div className="mx-auto flex min-h-[40vh] max-w-6xl flex-col gap-4 px-4 py-16 sm:px-6" aria-busy="true" aria-label="Cargando">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-brand/10" />
      <div className="h-12 max-w-xl animate-pulse rounded-lg bg-ink/10" />
      <div className="mt-6 h-24 max-w-2xl animate-pulse rounded-xl bg-cream-deep" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="h-40 animate-pulse rounded-2xl bg-white shadow-sm ring-1 ring-brand/5" />
        <div className="h-40 animate-pulse rounded-2xl bg-white shadow-sm ring-1 ring-brand/5" />
      </div>
    </div>
  );
}
