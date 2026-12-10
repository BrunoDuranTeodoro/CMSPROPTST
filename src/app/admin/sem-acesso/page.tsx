import type { Metadata } from "next";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/actions/auth";

export const metadata: Metadata = { title: "Acesso não autorizado" };

export default function NoAccessPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-5 px-6 text-center">
      <Logo />
      <p className="label mt-8 text-muted-foreground">Acesso restrito</p>
      <h1 className="headline text-4xl">Esta conta não tem permissão.</h1>
      <p className="max-w-md text-muted-foreground">
        Apenas administradores podem gerenciar o conteúdo. Peça para incluir sua conta na tabela
        <code className="mx-1 rounded bg-muted px-1.5 py-0.5 font-mono text-[13px]">admins</code>
        do Supabase.
      </p>
      <form action={signOut}>
        <Button type="submit" variant="outline" size="lg" className="mt-2">
          Sair e usar outra conta
        </Button>
      </form>
    </main>
  );
}
