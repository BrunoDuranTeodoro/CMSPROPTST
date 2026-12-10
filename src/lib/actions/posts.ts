"use server";

import { updateTag } from "next/cache";
import { slugify } from "@/lib/format";
import { sanitizeContent } from "@/lib/sanitize";
import type { ActionResult, PostStatus } from "@/lib/types";
import { fieldErrorsFrom, postSchema, type PostInput } from "@/lib/validations";
import { requireAdmin } from "./guard";

type SavedPost = { id: string; slug: string; status: PostStatus };

/** Cria ou atualiza um artigo. Ao publicar, invalida o cache do blog público. */
export async function savePost(input: PostInput): Promise<ActionResult<SavedPost>> {
  const parsed = postSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Revise os campos destacados.",
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }

  const { supabase, user, error: authError } = await requireAdmin();
  if (authError || !user) return { ok: false, message: authError ?? "Acesso negado." };

  const { id, ...values } = parsed.data;
  const baseSlug = values.slug || slugify(values.title);
  if (!baseSlug) {
    return { ok: false, message: "Não foi possível gerar o slug.", fieldErrors: { slug: "Informe um slug válido." } };
  }

  // Garante slug único, acrescentando um sufixo numérico se necessário.
  const { data: taken, error: slugError } = await supabase
    .from("posts")
    .select("id, slug")
    .like("slug", `${baseSlug}%`);
  if (slugError) return { ok: false, message: "Não foi possível validar o slug." };

  const used = new Set((taken ?? []).filter((row) => row.id !== id).map((row) => row.slug));
  let slug = baseSlug;
  for (let n = 2; used.has(slug); n++) slug = `${baseSlug}-${n}`;

  const payload = {
    ...values,
    slug,
    content: sanitizeContent(values.content),
  };

  const query = id
    ? supabase.from("posts").update(payload).eq("id", id)
    : supabase.from("posts").insert({ ...payload, author_id: user.id });

  const { data, error } = await query.select("id, slug, status").single();

  if (error || !data) {
    return { ok: false, message: "Não foi possível salvar o artigo. Tente novamente." };
  }

  updateTag("posts");

  const message =
    data.status === "published"
      ? id ? "Artigo atualizado e publicado." : "Artigo publicado."
      : "Rascunho salvo.";

  return { ok: true, message, data: data as SavedPost };
}

export async function deletePost(id: string): Promise<ActionResult> {
  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { error, count } = await supabase.from("posts").delete({ count: "exact" }).eq("id", id);
  if (error || count === 0) {
    return { ok: false, message: "Não foi possível excluir o artigo." };
  }

  updateTag("posts");
  return { ok: true, message: "Artigo excluído." };
}
