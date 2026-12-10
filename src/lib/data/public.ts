import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { readingTime } from "@/lib/format";
import { sanitizeContent } from "@/lib/sanitize";
import { createPublicClient } from "@/lib/supabase/public";
import type { Category, Post, PostSummary } from "@/lib/types";

/*
 * Leituras públicas com cache. Cada consulta recebe a tag "posts" ou "categories";
 * as Server Actions do painel invalidam essas tags, então um artigo publicado
 * aparece no blog imediatamente, sem novo deploy.
 */

const SUMMARY_FIELDS =
  "id, title, slug, excerpt, content, cover_image_url, author_name, published_at, created_at, category:categories(id, name, slug)";

type SummaryRow = Omit<PostSummary, "reading_time"> & { content: string };

function toSummary({ content, ...row }: SummaryRow): PostSummary {
  return { ...row, reading_time: readingTime(content) };
}

function fail(context: string, message: string): never {
  throw new Error(`Falha ao carregar ${context}: ${message}`);
}

export async function getPublishedPosts(limit = 24): Promise<PostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  if (!isSupabaseConfigured) return [];

  const { data, error } = await createPublicClient()
    .from("posts")
    .select(SUMMARY_FIELDS)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) fail("artigos", error.message);
  return (data as unknown as SummaryRow[]).map(toSummary);
}

export async function getPostsByCategory(categoryId: string): Promise<PostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  if (!isSupabaseConfigured) return [];

  const { data, error } = await createPublicClient()
    .from("posts")
    .select(SUMMARY_FIELDS)
    .eq("status", "published")
    .eq("category_id", categoryId)
    .order("published_at", { ascending: false });

  if (error) fail("artigos da categoria", error.message);
  return (data as unknown as SummaryRow[]).map(toSummary);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  if (!isSupabaseConfigured) return null;

  const { data, error } = await createPublicClient()
    .from("posts")
    .select("*, category:categories(id, name, slug)")
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (error) fail("o artigo", error.message);
  if (!data) return null;
  const post = data as unknown as Post;
  return { ...post, content: sanitizeContent(post.content) };
}

/** Artigos relacionados: primeiro da mesma categoria, completando com os mais recentes. */
export async function getRelatedPosts(
  postId: string,
  categoryId: string | null,
  limit = 3,
): Promise<PostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  if (!isSupabaseConfigured) return [];

  const sameCategory = categoryId ? await getPostsByCategory(categoryId) : [];
  const recent = await getPublishedPosts(limit + 1);

  const seen = new Set<string>([postId]);
  const related: PostSummary[] = [];
  for (const post of [...sameCategory, ...recent]) {
    if (seen.has(post.id)) continue;
    seen.add(post.id);
    related.push(post);
    if (related.length === limit) break;
  }
  return related;
}

export async function searchPosts(query: string): Promise<PostSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  if (!isSupabaseConfigured) return [];

  // Remove caracteres com significado especial nos filtros do PostgREST.
  const term = query.replace(/[%_,()"'\\*]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  if (term.length < 2) return [];

  const { data, error } = await createPublicClient()
    .from("posts")
    .select(SUMMARY_FIELDS)
    .eq("status", "published")
    .or(`title.ilike."%${term}%",excerpt.ilike."%${term}%",content.ilike."%${term}%"`)
    .order("published_at", { ascending: false })
    .limit(30);

  if (error) fail("a busca", error.message);
  return (data as unknown as SummaryRow[]).map(toSummary);
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  if (!isSupabaseConfigured) return [];

  const { data, error } = await createPublicClient()
    .from("categories")
    .select("id, name, slug, created_at")
    .order("name");

  if (error) fail("categorias", error.message);
  return data as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((category) => category.slug === slug) ?? null;
}
