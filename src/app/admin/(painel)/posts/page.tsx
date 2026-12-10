import type { Metadata } from "next";
import { PenLine } from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-shell";
import { PostsTable } from "@/components/admin/posts-table";
import { Button } from "@/components/ui/button";
import { getAdminPosts } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Publicações" };

export default async function PostsPage() {
  const posts = await getAdminPosts();

  return (
    <>
      <AdminPageHeader
        eyebrow="Conteúdo"
        title="Publicações"
        description="Todos os artigos do blog, publicados e em rascunho."
        action={
          <Button asChild size="lg">
            <Link href="/admin/posts/novo">
              <PenLine /> Novo artigo
            </Link>
          </Button>
        }
      />
      <PostsTable posts={posts} />
    </>
  );
}
