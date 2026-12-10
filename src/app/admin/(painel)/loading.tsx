export default function Loading() {
  return (
    <div className="animate-pulse" aria-busy aria-label="Carregando">
      <div className="h-3 w-24 rounded bg-muted" />
      <div className="mt-3 h-9 w-72 rounded-lg bg-muted" />
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-28 rounded-xl bg-muted" />
        ))}
      </div>
      <div className="mt-8 h-72 rounded-xl bg-muted" />
    </div>
  );
}
