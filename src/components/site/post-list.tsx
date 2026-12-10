import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { PostSummary } from "@/lib/types";

/** Lista de leituras no formato de catálogo, com numeração e miniatura discreta. */
export function PostList({ posts, start = 1 }: { posts: PostSummary[]; start?: number }) {
  return (
    <ol className="border-t">
      {posts.map((post, index) => (
        <li key={post.id} className="border-b animate-rise" style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}>
          <Link
            href={`/artigo/${post.slug}`}
            className="group grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 py-9 sm:grid-cols-[3.5rem_minmax(0,1fr)_10rem] sm:gap-x-8 md:py-11"
          >
            <span className="pt-1 text-[1.35rem] text-muted-foreground italic tabular-nums" aria-hidden>
              {String(start + index).padStart(2, "0")}
            </span>

            <div className="min-w-0">
              <p className="smallcaps text-muted-foreground">
                {post.category?.name ?? "Avulso"}
              </p>
              <h3 className="title-serif mt-3 text-[1.65rem] leading-[1.18] decoration-1 underline-offset-[5px] group-hover:underline md:text-[2rem]">
                {post.title}
              </h3>
              <p className="mt-3 max-w-2xl text-[1.07rem] leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <p className="mt-4 text-[14px] text-muted-foreground">
                <span className="italic">por</span> {post.author_name}
                <span aria-hidden className="mx-2">·</span>
                {formatDate(post.published_at)}
                <span aria-hidden className="mx-2">·</span>
                {post.reading_time} min
              </p>
            </div>

            <div className="relative col-start-2 mt-6 aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-muted sm:col-start-3 sm:mt-1">
              {post.cover_image_url && (
                <Image
                  src={post.cover_image_url}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 160px, 90vw"
                  className="object-cover saturate-[0.8] transition duration-700 group-hover:saturate-100"
                />
              )}
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Estante de três leituras, usada em "Continue lendo". */
export function PostShelf({ posts }: { posts: PostSummary[] }) {
  return (
    <div className="grid gap-x-10 gap-y-12 sm:grid-cols-3">
      {posts.map((post) => (
        <Link key={post.id} href={`/artigo/${post.slug}`} className="group block">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-muted">
            {post.cover_image_url && (
              <Image
                src={post.cover_image_url}
                alt=""
                fill
                sizes="(min-width: 1080px) 320px, (min-width: 640px) 30vw, 100vw"
                className="object-cover saturate-[0.8] transition duration-700 group-hover:saturate-100"
              />
            )}
          </div>
          <p className="smallcaps mt-5 text-muted-foreground">{post.category?.name ?? "Avulso"}</p>
          <h3 className="title-serif mt-2 text-[1.4rem] leading-[1.2] decoration-1 underline-offset-4 group-hover:underline">
            {post.title}
          </h3>
          <p className="mt-2 text-[14px] text-muted-foreground italic">por {post.author_name}</p>
        </Link>
      ))}
    </div>
  );
}

export function PostListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="border-t" aria-busy aria-label="Carregando leituras">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="grid animate-pulse grid-cols-[3.5rem_minmax(0,1fr)] gap-8 border-b py-11 sm:grid-cols-[3.5rem_minmax(0,1fr)_10rem]">
          <div className="h-6 w-8 rounded-sm bg-muted" />
          <div className="space-y-3">
            <div className="h-3 w-24 rounded-sm bg-muted" />
            <div className="h-8 w-4/5 rounded-sm bg-muted" />
            <div className="h-4 w-full rounded-sm bg-muted" />
          </div>
          <div className="hidden aspect-[4/3] rounded-sm bg-muted sm:block" />
        </div>
      ))}
    </div>
  );
}
