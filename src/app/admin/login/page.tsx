import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/site/logo";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-foreground p-12 text-background lg:flex">
        <Logo className="[&_span]:text-background" />
        <blockquote className="max-w-md">
          <p className="font-serif text-[2.6rem] leading-[1.08] tracking-[-0.01em] italic">
            “Escrever é a arte de cortar palavras.”
          </p>
          <footer className="label mt-6 opacity-60">Carlos Drummond de Andrade</footer>
        </blockquote>
        <p className="label opacity-50">Painel editorial · acesso restrito</p>
      </aside>

      <main className="flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between lg:justify-end">
          <Logo className="lg:hidden" />
          <Link href="/" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
            ← Voltar ao blog
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-16">
          <p className="label text-muted-foreground">Área do editor</p>
          <h1 className="headline mt-3 text-4xl">Bem-vindo de volta</h1>
          <p className="mt-3 mb-10 text-[15px] text-muted-foreground">
            Entre com seu e-mail e senha para gerenciar os artigos.
          </p>
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
