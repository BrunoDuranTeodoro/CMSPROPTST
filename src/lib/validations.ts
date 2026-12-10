import { z } from "zod";
import { htmlToText } from "@/lib/format";

const slugRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const loginSchema = z.object({
  email: z.email("Informe um e-mail válido."),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
});

export const postSchema = z.object({
  id: z.uuid().optional(),
  title: z
    .string()
    .trim()
    .min(3, "O título deve ter pelo menos 3 caracteres.")
    .max(160, "O título deve ter no máximo 160 caracteres."),
  slug: z
    .string()
    .trim()
    .max(100, "O slug deve ter no máximo 100 caracteres.")
    .refine((v) => v === "" || slugRegex.test(v), "Use apenas letras minúsculas, números e hifens."),
  excerpt: z
    .string()
    .trim()
    .min(20, "O resumo deve ter pelo menos 20 caracteres.")
    .max(320, "O resumo deve ter no máximo 320 caracteres."),
  content: z
    .string()
    .refine((v) => htmlToText(v).length >= 20 || /<img/i.test(v), "Escreva o conteúdo do artigo."),
  cover_image_url: z
    .union([z.url("URL de imagem inválida."), z.literal("")])
    .nullable()
    .transform((v) => (v ? v : null)),
  category_id: z
    .union([z.uuid("Categoria inválida."), z.literal("")])
    .nullable()
    .transform((v) => (v ? v : null)),
  author_name: z
    .string()
    .trim()
    .min(2, "Informe o nome do autor.")
    .max(80, "O nome do autor deve ter no máximo 80 caracteres."),
  status: z.enum(["draft", "published"]),
});

export type PostInput = z.input<typeof postSchema>;

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "O nome deve ter pelo menos 2 caracteres.")
    .max(60, "O nome deve ter no máximo 60 caracteres."),
});

/** Converte os erros do zod em um objeto { campo: mensagem }. */
export function fieldErrorsFrom(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}
