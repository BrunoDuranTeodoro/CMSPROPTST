import "server-only";
import { createClient } from "@/lib/supabase/server";

/** Garante que a ação foi disparada por um administrador. O RLS reforça a regra no banco. */
export async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, error: "Sua sessão expirou. Entre novamente." } as const;

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) return { supabase, user: null, error: "Você não tem permissão para esta ação." } as const;

  return { supabase, user, error: null } as const;
}
