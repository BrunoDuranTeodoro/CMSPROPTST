import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/lib/types";
import { Byline } from "./byline";

export function FeaturedPost({ post }: { post: PostSummary }) {
  const href = `/artigo/${post.slug}`;

  return (
    <article className="group grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
      <Link href={href} tabIndex={-1} aria-hidden className="block animate-rise">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-muted">
          {post.cover_image_url && (
            <Image
              src={post.cover_image_url}
              alt=""
              fill
              priority
              sizes="(min-width: 1080px) 500px, (min-width: 768px) 48vw, 100vw"
              className="object-cover saturate-[0.85] transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.02]"
            />
          )}
        </div>
      </Link>

      <div className="animate-rise [animation-delay:120ms]">
        <p className="smallcaps text-ornament">Leitura em destaque</p>
        <p className="mt-2 text-[15px] text-muted-foreground italic">{post.category?.name}</p>

        <h1 className="title-serif mt-6 text-[2.5rem] sm:text-5xl lg:text-[3.6rem]">
          <Link href={href} className="decoration-1 underline-offset-[6px] hover:underline">
            {post.title}
          </Link>
        </h1>

        <p className="mt-6 text-[1.2rem] leading-relaxed text-muted-foreground">{post.excerpt}</p>

        <Byline author={post.author_name} date={post.published_at} readingTime={post.reading_time} className="mt-8" />

        <Link
          href={href}
          className="mt-10 inline-flex items-center gap-2 border-b border-foreground pb-1 text-[17px] italic transition-colors hover:border-ornament hover:text-ornament"
        >
          Começar a leitura <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
