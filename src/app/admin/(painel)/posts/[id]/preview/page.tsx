import type { Metadata } from "next";
import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleSkeleton, ArticleView } from "@/components/article/article-view";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { getAdminPost } from "@/lib/data/admin";
import { sanitizeContent } from "@/lib/sanitize";

export const metadata: Metadata = { title: "Pré-visualização" };

export default function PreviewPage({ params }: PageProps<"/admin/posts/[id]/preview">) {
  return (
    <div className="-mx-5 -my-8 md:-mx-10 md:-my-10">
      <Suspense fallback={<ArticleSkeleton />}>
        <Preview params={params} />
      </Suspense>
    </div>
  );
}

async function Preview({ params }: Pick<PageProps<"/admin/posts/[id]/preview">, "params">) {
  const { id } = await params;
  const post = await getAdminPost(id);
  if (!post) notFound();

  return (
    <>
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b bg-background/90 px-5 py-3 backdrop-blur md:px-10">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon-sm" aria-label="Voltar">
            <Link href="/admin/posts"><ArrowLeft /></Link>
          </Button>
          <span className="label text-muted-foreground">Pré-visualização</span>
          <StatusBadge status={post.status} />
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href={`/admin/posts/${post.id}`}><Pencil /> Editar</Link>
        </Button>
      </div>
      <div className="pb-24">
        <ArticleView post={{ ...post, content: sanitizeContent(post.content) }} />
      </div>
    </>
  );
}
