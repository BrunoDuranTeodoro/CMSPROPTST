import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Category, Post } from "@/lib/types";

export type AdminContext =
  | { status: "anonymous" }
  | { status: "forbidden"; email: string }
  | { status: "admin"; email: string; userId: string; name: string };

/** Usuário atual e verificação de administrador (memorizado por requisição). */
export const getAdminContext = cache(async (): Promise<AdminContext> => {
  await connection(); // depende da sessão: nunca pré-renderizar
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { status: "anonymous" };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  const email = user.email ?? "";
  if (!isAdmin) return { status: "forbidden", email };

  const name =
    (user.user_metadata?.full_name as string | undefined) ??
    (user.user_metadata?.name as string | undefined) ??
    email.split("@")[0];
  return { status: "admin", email, userId: user.id, name };
});

/**
 * Verificação de acesso executada no servidor por todas as leituras do painel.
 * Visitantes vão para o login; contas sem permissão, para a página de acesso negado.
 */
export async function ensureAdmin() {
  await connection(); // sempre por requisição, nunca pré-renderizado
  if (!isSupabaseConfigured) {
    throw new Error("Supabase não configurado: defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  }
  const context = await getAdminContext();
  if (context.status === "anonymous") redirect("/admin/login");
  if (context.status === "forbidden") redirect("/admin/sem-acesso");
  return context;
}

export async function getDashboardStats() {
  await ensureAdmin();
  const supabase = await createClient();
  const [published, drafts, categories] = await Promise.all([
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("status", "draft"),
    supabase.from("categories").select("id", { count: "exact", head: true }),
  ]);

  const error = published.error ?? drafts.error ?? categories.error;
  if (error) throw new Error(`Falha ao carregar estatísticas: ${error.message}`);

  return {
    published: published.count ?? 0,
    drafts: drafts.count ?? 0,
    categories: categories.count ?? 0,
  };
}

export type AdminPostRow = Pick<
  Post,
  "id" | "title" | "slug" | "status" | "cover_image_url" | "updated_at" | "published_at" | "author_name" | "category"
>;

export async function getAdminPosts(limit?: number): Promise<AdminPostRow[]> {
  await ensureAdmin();
  const supabase = await createClient();
  let query = supabase
    .from("posts")
    .select(
      "id, title, slug, status, cover_image_url, updated_at, published_at, author_name, category:categories(id, name, slug)",
    )
    .order("updated_at", { ascending: false });
  if (limit) query = query.limit(limit);

  const { data, error } = await query;
  if (error) throw new Error(`Falha ao carregar publicações: ${error.message}`);
  return data as unknown as AdminPostRow[];
}

export async function getAdminPost(id: string): Promise<Post | null> {
  await ensureAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, category:categories(id, name, slug)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Falha ao carregar o artigo: ${error.message}`);
  return data as unknown as Post | null;
}

export type CategoryWithCount = Category & { post_count: number };

export async function getAdminCategories(): Promise<CategoryWithCount[]> {
  await ensureAdmin();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, created_at, posts(count)")
    .order("name");
  if (error) throw new Error(`Falha ao carregar categorias: ${error.message}`);

  return (data as unknown as (Category & { posts: { count: number }[] })[]).map(
    ({ posts, ...category }) => ({ ...category, post_count: posts?.[0]?.count ?? 0 }),
  );
}
