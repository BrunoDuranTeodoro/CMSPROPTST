"use client";

import { Button } from "@/components/ui/button";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-start justify-center gap-4">
      <p className="label text-muted-foreground">Erro</p>
      <h1 className="headline text-3xl">Algo não saiu como esperado.</h1>
      <p className="max-w-md text-muted-foreground">
        {error.message || "Não foi possível carregar esta página."}
      </p>
      <Button onClick={reset}>Tentar novamente</Button>
    </div>
  );
}
