import { CategoryFilter } from "@/components/site/category-filter";
import { EmptyState } from "@/components/site/empty-state";
import { FeaturedPost } from "@/components/site/featured-post";
import { PostList } from "@/components/site/post-list";
import { getCategories, getPublishedPosts } from "@/lib/data/public";

export default async function HomePage() {
  const [posts, categories] = await Promise.all([getPublishedPosts(), getCategories()]);

  if (posts.length === 0) {
    return (
      <div className="container-narrow pt-20">
        <EmptyState
          title="O acervo ainda está vazio"
          description="Assim que um artigo for publicado pelo painel, ele aparecerá aqui automaticamente."
          action={{ href: "/admin", label: "Ir para a área do editor" }}
        />
      </div>
    );
  }

  const [featured, ...recent] = posts;

  return (
    <>
      <section className="container-narrow pt-14 md:pt-20" aria-label="Leitura em destaque">
        <FeaturedPost post={featured} />
      </section>

      <section id="acervo" className="container-narrow mt-28 scroll-mt-10 md:mt-40" aria-labelledby="acervo-titulo">
        <div className="mb-12 flex flex-col items-center text-center">
          <span aria-hidden className="text-xl text-ornament">❧</span>
          <h2 id="acervo-titulo" className="title-serif mt-4 text-4xl md:text-5xl">
            Do acervo
          </h2>
          <p className="mt-3 text-[17px] text-muted-foreground italic">
            {posts.length} ensaios catalogados, do mais recente ao mais antigo
          </p>
          <div className="mt-8">
            <CategoryFilter categories={categories} />
          </div>
        </div>
        {recent.length > 0 ? (
          <PostList posts={recent} start={2} />
        ) : (
          <p className="text-center text-muted-foreground italic">Novos ensaios em breve.</p>
        )}
      </section>
    </>
  );
}
