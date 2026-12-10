"use client";

import { useEffect } from "react";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-narrow flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="smallcaps text-ornament">Algo deu errado</p>
      <h1 className="title-serif mt-5 max-w-2xl text-4xl italic md:text-5xl">Não conseguimos carregar este conteúdo.</h1>
      <p className="mt-5 max-w-md text-muted-foreground">
        Pode ser uma instabilidade momentânea. Tente novamente em alguns segundos.
      </p>
      <button type="button" onClick={reset} className="mt-10 border-b border-foreground pb-1 text-[17px] italic hover:border-ornament hover:text-ornament">
        Tentar novamente
      </button>
    </div>
  );
}
