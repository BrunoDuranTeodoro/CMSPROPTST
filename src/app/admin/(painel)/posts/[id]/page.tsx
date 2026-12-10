import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PostEditor } from "@/components/admin/post-editor";
import { EditorSkeleton } from "@/components/admin/editor-skeleton";
import { getAdminCategories, getAdminContext, getAdminPost } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Editar artigo" };

export default function EditPostPage({ params }: PageProps<"/admin/posts/[id]">) {
  return (
    <>
      <Suspense fallback={<EditorSkeleton />}>
        <EditPost params={params} />
      </Suspense>
    </>
  );
}

async function EditPost({ params }: Pick<PageProps<"/admin/posts/[id]">, "params">) {
  const { id } = await params;
  const [post, categories, context] = await Promise.all([getAdminPost(id), getAdminCategories(), getAdminContext()]);
  if (!post) notFound();

  const author = context.status === "admin" ? context.name : "";
  return <PostEditor key={post.id + post.updated_at} post={post} categories={categories} defaultAuthor={author} />;
}
