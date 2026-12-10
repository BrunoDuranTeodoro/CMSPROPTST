"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, [contenteditable=true]");
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const term = query.trim();
    if (term.length < 2) return;
    setOpen(false);
    router.push(`/busca?q=${encodeURIComponent(term)}`);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 font-serif text-[15px] text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Buscar no acervo"
      >
        <Search className="size-4" strokeWidth={1.5} />
        <span className="hidden italic sm:inline">Buscar</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false} className="top-[18%] translate-y-0 gap-0 rounded-md p-0 font-serif sm:max-w-xl">
          <DialogTitle className="sr-only">Buscar no acervo</DialogTitle>
          <DialogDescription className="sr-only">Digite um termo e pressione Enter.</DialogDescription>
          <form onSubmit={submit} className="px-6 pt-6 pb-5">
            <p className="smallcaps text-muted-foreground">Consultar o acervo</p>
            <input
              autoFocus
              type="search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Um título, um tema, uma ideia…"
              className="mt-3 w-full border-b bg-transparent pb-3 text-2xl italic outline-none placeholder:text-muted-foreground/70 focus:border-foreground/40"
              minLength={2}
              maxLength={80}
            />
            <p className="mt-3 text-[13px] text-muted-foreground">Pressione Enter para buscar · Esc para fechar</p>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
