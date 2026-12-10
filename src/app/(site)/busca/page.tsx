import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyState } from "@/components/site/empty-state";
import { PostList, PostListSkeleton } from "@/components/site/post-list";
import { searchPosts } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Pesquisar",
  description: "Encontre artigos do Essência Blog por título, tema ou ideia.",
  robots: { index: false, follow: true },
};

export default function SearchPage({ searchParams }: PageProps<"/busca">) {
  return (
    <div className="container-narrow pt-16 md:pt-24">
      <p className="smallcaps text-center text-muted-foreground">Consulta ao acervo</p>
      <Suspense fallback={<SearchFallback />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Results({ searchParams }: Pick<PageProps<"/busca">, "searchParams">) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const results = query.length >= 2 ? await searchPosts(query) : [];

  return (
    <>
      <form action="/busca" className="mx-auto mt-6 mb-16 max-w-2xl border-b pb-4">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="O que você quer ler hoje?"
          aria-label="Termo de pesquisa"
          minLength={2}
          maxLength={80}
          className="title-serif w-full bg-transparent text-center text-3xl italic outline-none placeholder:text-muted-foreground/50 md:text-5xl"
        />
      </form>

      {query.length < 2 ? (
        <p className="text-center text-muted-foreground italic">Digite ao menos duas letras e pressione Enter.</p>
      ) : results.length > 0 ? (
        <>
          <p className="mb-10 text-center text-[16px] text-muted-foreground italic">
            {results.length} {results.length === 1 ? "resultado" : "resultados"} para “{query}”
          </p>
          <PostList posts={results} />
        </>
      ) : (
        <EmptyState
          title={`Nada encontrado para “${query}”`}
          description="Tente outro termo ou navegue pelas categorias na página inicial."
          action={{ href: "/", label: "Ver todo o acervo" }}
        />
      )}
    </>
  );
}

function SearchFallback() {
  return (
    <>
      <div className="mx-auto mt-6 mb-16 h-14 max-w-2xl animate-pulse rounded-sm bg-muted" />
      <PostListSkeleton count={3} />
    </>
  );
}
