"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { fieldErrorsFrom, loginSchema } from "@/lib/validations";

export type LoginState = {
  message?: string;
  fieldErrors?: Record<string, string>;
  email?: string;
};

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const raw = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error), email: raw.email };
  }

  if (!isSupabaseConfigured) {
    return { message: "Supabase não configurado. Verifique as variáveis de ambiente.", email: raw.email };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    const message =
      error.code === "invalid_credentials"
        ? "E-mail ou senha incorretos."
        : error.code === "email_not_confirmed"
          ? "Confirme seu e-mail antes de entrar."
          : "Não foi possível entrar agora. Tente novamente.";
    return { message, email: raw.email };
  }

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return {
      message: "Esta conta não tem permissão para acessar o painel.",
      email: raw.email,
    };
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
