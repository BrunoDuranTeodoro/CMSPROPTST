import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleSkeleton, ArticleView } from "@/components/article/article-view";
import { ReadingProgress } from "@/components/article/reading-progress";
import { PostShelf } from "@/components/site/post-list";
import { getPostBySlug, getRelatedPosts } from "@/lib/data/public";
import { siteUrl } from "@/lib/env";

export async function generateMetadata({ params }: PageProps<"/artigo/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Artigo não encontrado" };

  const images = post.cover_image_url ? [{ url: post.cover_image_url, alt: post.title }] : undefined;
  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author_name }],
    alternates: { canonical: `/artigo/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/artigo/${post.slug}`,
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      authors: [post.author_name],
      section: post.category?.name,
      images,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images },
  };
}

export default function ArticlePage({ params }: PageProps<"/artigo/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: Pick<PageProps<"/artigo/[slug]">, "params">) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post.id, post.category_id);
  const url = `${siteUrl}/artigo/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.cover_image_url ? [post.cover_image_url] : undefined,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: { "@type": "Person", name: post.author_name },
    publisher: { "@type": "Organization", name: "Essência Blog" },
    mainEntityOfPage: url,
    articleSection: post.category?.name,
  };

  return (
    <>
      <ReadingProgress targetId="conteudo" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ArticleView post={post} shareUrl={url} />

      {related.length > 0 && (
        <section className="container-narrow mt-28 md:mt-36" aria-labelledby="relacionados">
          <div className="mb-12 text-center">
            <p className="smallcaps text-muted-foreground">Na mesma estante</p>
            <h2 id="relacionados" className="title-serif mt-3 text-4xl">
              Continue lendo
            </h2>
          </div>
          <PostShelf posts={related} />
        </section>
      )}
    </>
  );
}
