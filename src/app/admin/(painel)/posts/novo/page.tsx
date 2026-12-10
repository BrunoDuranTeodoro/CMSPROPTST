import type { Metadata } from "next";
import { PostEditor } from "@/components/admin/post-editor";
import { getAdminCategories, getAdminContext } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Novo artigo" };

export default async function NewPostPage() {
  const [categories, context] = await Promise.all([getAdminCategories(), getAdminContext()]);
  const author = context.status === "admin" ? context.name : "";

  return <PostEditor categories={categories} defaultAuthor={author} />;
}
