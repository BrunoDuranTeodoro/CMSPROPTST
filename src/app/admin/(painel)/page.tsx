import type { Metadata } from "next";
import { ArrowRight, PenLine } from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-shell";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { getAdminContext, getAdminPosts, getDashboardStats } from "@/lib/data/admin";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Visão geral" };

export default async function DashboardPage() {
  const [stats, recent, context] = await Promise.all([getDashboardStats(), getAdminPosts(6), getAdminContext()]);
  const firstName = context.status === "admin" ? context.name.split(" ")[0] : "";

  const cards = [
    { label: "Artigos publicados", value: stats.published, href: "/admin/posts" },
    { label: "Rascunhos", value: stats.drafts, href: "/admin/posts" },
    { label: "Categorias", value: stats.categories, href: "/admin/categorias" },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow="Visão geral"
        title={firstName ? `Olá, ${firstName}.` : "Olá."}
        description="Acompanhe o conteúdo do blog e continue de onde parou."
        action={
          <Button asChild size="lg">
            <Link href="/admin/posts/novo">
              <PenLine /> Novo artigo
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group rounded-xl border bg-card p-6 transition-colors hover:border-foreground/25"
          >
            <p className="label text-muted-foreground">{card.label}</p>
            <p className="headline mt-6 text-5xl tabular-nums">{card.value}</p>
          </Link>
        ))}
      </div>

      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[15px] font-semibold">Atividade recente</h2>
          <Link href="/admin/posts" className="inline-flex items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground">
            Ver todas <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="divide-y rounded-xl border bg-card">
          {recent.length === 0 ? (
            <p className="px-5 py-12 text-center text-muted-foreground">Nenhum artigo ainda.</p>
          ) : (
            recent.map((post) => (
              <Link
                key={post.id}
                href={`/admin/posts/${post.id}`}
                className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/50"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{post.title}</p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    {post.category?.name ?? "Sem categoria"} · editado em {formatDate(post.updated_at, "short")}
                  </p>
                </div>
                <StatusBadge status={post.status} />
              </Link>
            ))
          )}
        </div>
      </section>
    </>
  );
}
