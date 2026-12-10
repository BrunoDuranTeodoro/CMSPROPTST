import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryFilter } from "@/components/site/category-filter";
import { EmptyState } from "@/components/site/empty-state";
import { PostList, PostListSkeleton } from "@/components/site/post-list";
import { getCategories, getCategoryBySlug, getPostsByCategory } from "@/lib/data/public";

export async function generateMetadata({ params }: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Categoria não encontrada" };
  return {
    title: category.name,
    description: `Artigos sobre ${category.name.toLowerCase()} no Essência Blog.`,
    alternates: { canonical: `/categoria/${category.slug}` },
  };
}

export default function CategoryPage({ params }: PageProps<"/categoria/[slug]">) {
  return (
    <Suspense fallback={<CategoryFallback />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Pick<PageProps<"/categoria/[slug]">, "params">) {
  const { slug } = await params;
  const [category, categories] = await Promise.all([getCategoryBySlug(slug), getCategories()]);
  if (!category) notFound();

  const posts = await getPostsByCategory(category.id);

  return (
    <div className="container-narrow pt-16 md:pt-24">
      <header className="mb-14 flex flex-col items-center text-center">
        <p className="smallcaps text-muted-foreground">Estante</p>
        <h1 className="title-serif mt-4 text-5xl italic md:text-7xl animate-rise">{category.name}</h1>
        <p className="mt-4 text-[17px] text-muted-foreground">
          {posts.length} {posts.length === 1 ? "ensaio" : "ensaios"} nesta estante
        </p>
        <div className="mt-9">
          <CategoryFilter categories={categories} active={category.slug} />
        </div>
      </header>
      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <EmptyState
          title="Esta estante ainda está vazia"
          description="Nenhum ensaio foi guardado aqui por enquanto. Que tal explorar as outras?"
          action={{ href: "/", label: "Voltar ao acervo" }}
        />
      )}
    </div>
  );
}

function CategoryFallback() {
  return (
    <div className="container-narrow pt-16 md:pt-24">
      <div className="mb-14 flex animate-pulse flex-col items-center">
        <div className="h-3 w-20 rounded-sm bg-muted" />
        <div className="mt-5 h-14 w-72 rounded-sm bg-muted" />
        <div className="mt-9 h-5 w-full max-w-xl rounded-sm bg-muted" />
      </div>
      <PostListSkeleton />
    </div>
  );
}
