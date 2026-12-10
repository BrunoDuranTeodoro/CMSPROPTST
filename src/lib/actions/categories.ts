"use server";

import { updateTag } from "next/cache";
import { slugify } from "@/lib/format";
import type { ActionResult } from "@/lib/types";
import { categorySchema, fieldErrorsFrom } from "@/lib/validations";
import { requireAdmin } from "./guard";

function invalidate() {
  updateTag("categories");
  updateTag("posts");
}

export async function createCategory(name: string): Promise<ActionResult> {
  const parsed = categorySchema.safeParse({ name });
  if (!parsed.success) {
    return { ok: false, message: "Revise o nome da categoria.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const slug = slugify(parsed.data.name);
  if (!slug) return { ok: false, message: "Nome inválido.", fieldErrors: { name: "Use letras ou números." } };

  const { error } = await supabase.from("categories").insert({ name: parsed.data.name, slug });
  if (error) {
    return error.code === "23505"
      ? { ok: false, message: "Já existe uma categoria com esse nome.", fieldErrors: { name: "Escolha outro nome." } }
      : { ok: false, message: "Não foi possível criar a categoria." };
  }

  invalidate();
  return { ok: true, message: "Categoria criada." };
}

export async function updateCategory(id: string, name: string): Promise<ActionResult> {
  const parsed = categorySchema.safeParse({ name });
  if (!parsed.success) {
    return { ok: false, message: "Revise o nome da categoria.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const slug = slugify(parsed.data.name);
  const { error } = await supabase
    .from("categories")
    .update({ name: parsed.data.name, slug })
    .eq("id", id);
  if (error) {
    return error.code === "23505"
      ? { ok: false, message: "Já existe uma categoria com esse nome.", fieldErrors: { name: "Escolha outro nome." } }
      : { ok: false, message: "Não foi possível atualizar a categoria." };
  }

  invalidate();
  return { ok: true, message: "Categoria atualizada." };
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { error, count } = await supabase.from("categories").delete({ count: "exact" }).eq("id", id);
  if (error || count === 0) return { ok: false, message: "Não foi possível excluir a categoria." };

  invalidate();
  return { ok: true, message: "Categoria excluída." };
}
