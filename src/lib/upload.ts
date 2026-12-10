"use client";

import { MEDIA_BUCKET } from "@/lib/env";
import { createClient } from "@/lib/supabase/client";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
const MAX_SIZE = 5 * 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES = ACCEPTED.join(",");

/**
 * Envia uma imagem ao Supabase Storage (bucket "media") e retorna a URL pública.
 * A permissão de escrita é validada pelas políticas de storage (apenas administradores).
 */
export async function uploadImage(file: File, folder: "covers" | "content"): Promise<string> {
  if (!ACCEPTED.includes(file.type)) {
    throw new Error("Formato não suportado. Use JPG, PNG, WebP, AVIF ou GIF.");
  }
  if (file.size > MAX_SIZE) {
    throw new Error("A imagem deve ter no máximo 5 MB.");
  }

  const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${folder}/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${extension}`;

  const supabase = createClient();
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, {
    cacheControl: "31536000",
    contentType: file.type,
    upsert: false,
  });
  if (error) {
    throw new Error(
      error.message.includes("row-level security")
        ? "Sem permissão para enviar imagens."
        : "Falha no envio da imagem. Tente novamente.",
    );
  }

  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}
