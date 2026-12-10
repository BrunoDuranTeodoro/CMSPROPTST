export function EditorSkeleton() {
  return (
    <div className="animate-pulse" aria-busy aria-label="Carregando editor">
      <div className="mb-8 h-12 border-b" />
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-6">
          <div className="h-12 w-3/4 rounded-lg bg-muted" />
          <div className="h-24 rounded-lg bg-muted" />
          <div className="h-[480px] rounded-xl bg-muted" />
        </div>
        <div className="space-y-6">
          <div className="h-56 rounded-xl bg-muted" />
          <div className="h-64 rounded-xl bg-muted" />
        </div>
      </div>
    </div>
  );
}
