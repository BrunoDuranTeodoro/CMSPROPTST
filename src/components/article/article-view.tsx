import Image from "next/image";
import Link from "next/link";
import { Byline } from "@/components/site/byline";
import { readingTime } from "@/lib/format";
import type { CategoryRef } from "@/lib/types";
import { ShareButtons } from "./share-buttons";

export type ArticleData = {
  title: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  author_name: string;
  published_at: string | null;
  category: CategoryRef | null;
};

type Props = {
  post: ArticleData;
  /** URL absoluta para o compartilhamento. Ausente na pré-visualização. */
  shareUrl?: string;
  contentId?: string;
};

/** Layout editorial do artigo, usado no blog público e na pré-visualização do painel. */
export function ArticleView({ post, shareUrl, contentId = "conteudo" }: Props) {
  const minutes = readingTime(post.content);

  return (
    <article className="font-serif">
      <header className="container-narrow pt-14 text-center md:pt-20">
        <div className="mx-auto max-w-[44rem]">
          <p className="smallcaps animate-rise">
            {post.category ? (
              <Link href={`/categoria/${post.category.slug}`} className="text-ornament hover:underline">
                {post.category.name}
              </Link>
            ) : (
              <span className="text-muted-foreground">Avulso</span>
            )}
          </p>

          <h1 className="title-serif mt-6 text-[2.5rem] sm:text-5xl md:text-[4rem] animate-rise [animation-delay:60ms]">
            {post.title || "Sem título"}
          </h1>

          {post.excerpt && (
            <p className="mx-auto mt-7 max-w-[38rem] text-[1.25rem] leading-relaxed text-muted-foreground italic md:text-[1.4rem] animate-rise [animation-delay:120ms]">
              {post.excerpt}
            </p>
          )}

          <Byline
            author={post.author_name || "Autor"}
            date={post.published_at}
            readingTime={minutes}
            className="mt-8 animate-rise [animation-delay:180ms]"
          />
        </div>
      </header>

      {post.cover_image_url && (
        <figure className="container-narrow mt-14 md:mt-16 animate-rise [animation-delay:220ms]">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2px] bg-muted md:aspect-[16/9]">
            <Image
              src={post.cover_image_url}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 1080px) 984px, 100vw"
              className="object-cover saturate-[0.9]"
            />
          </div>
        </figure>
      )}

      <div className="container-narrow mt-14 md:mt-20">
        <div
          id={contentId}
          className="prose-essencia dropcap mx-auto max-w-[38rem]"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mx-auto mt-16 max-w-[38rem]">
          <p className="text-center text-xl text-ornament" aria-hidden>
            ❦
          </p>
          {shareUrl && (
            <div className="mt-10 flex flex-col items-center gap-3 border-y py-6 text-center">
              <p className="text-[15px] text-muted-foreground">
                Escrito por <span className="text-foreground">{post.author_name}</span>
              </p>
              <ShareButtons url={shareUrl} title={post.title} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function ArticleSkeleton() {
  return (
    <div className="container-narrow animate-pulse pt-14 md:pt-20" aria-busy aria-label="Carregando artigo">
      <div className="mx-auto flex max-w-[44rem] flex-col items-center">
        <div className="h-3 w-28 rounded-sm bg-muted" />
        <div className="mt-6 h-12 w-full rounded-sm bg-muted" />
        <div className="mt-3 h-12 w-2/3 rounded-sm bg-muted" />
        <div className="mt-7 h-5 w-4/5 rounded-sm bg-muted" />
        <div className="mt-8 h-4 w-72 rounded-sm bg-muted" />
      </div>
      <div className="mt-14 aspect-[16/9] rounded-[2px] bg-muted" />
    </div>
  );
}
