"use client";

import { ExternalLink, Eye, MoreHorizontal, Pencil, Search, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AdminPostRow } from "@/lib/data/admin";
import { formatDate } from "@/lib/format";
import { DeletePostDialog } from "./delete-post-dialog";
import { StatusBadge } from "./status-badge";

type Filter = "all" | "published" | "draft";

export function PostsTable({ posts }: { posts: AdminPostRow[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);

  const counts = useMemo(
    () => ({
      all: posts.length,
      published: posts.filter((p) => p.status === "published").length,
      draft: posts.filter((p) => p.status === "draft").length,
    }),
    [posts],
  );

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return posts.filter(
      (post) =>
        (filter === "all" || post.status === filter) &&
        (!term || post.title.toLowerCase().includes(term) || post.category?.name.toLowerCase().includes(term)),
    );
  }, [posts, filter, query]);

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={filter} onValueChange={(value) => setFilter(value as Filter)}>
          <TabsList>
            <TabsTrigger value="all">Todos · {counts.all}</TabsTrigger>
            <TabsTrigger value="published">Publicados · {counts.published}</TabsTrigger>
            <TabsTrigger value="draft">Rascunhos · {counts.draft}</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filtrar por título ou categoria"
            aria-label="Filtrar publicações"
            className="pl-9"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-5">Título</TableHead>
              <TableHead className="hidden md:table-cell">Categoria</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden lg:table-cell">Atualizado</TableHead>
              <TableHead className="w-12 pr-5"><span className="sr-only">Ações</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={5} className="py-16 text-center text-muted-foreground">
                  {posts.length === 0 ? (
                    <>
                      Nenhum artigo ainda.{" "}
                      <Link href="/admin/posts/novo" className="font-medium text-foreground underline underline-offset-4">
                        Escreva o primeiro
                      </Link>
                    </>
                  ) : (
                    "Nenhum artigo encontrado com esses filtros."
                  )}
                </TableCell>
              </TableRow>
            ) : (
              visible.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="py-3 pl-5">
                    <Link href={`/admin/posts/${post.id}`} className="group flex items-center gap-4">
                      <span className="relative hidden h-10 w-14 shrink-0 overflow-hidden rounded-md bg-muted sm:block">
                        {post.cover_image_url && (
                          <Image src={post.cover_image_url} alt="" fill sizes="56px" className="object-cover" />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="line-clamp-1 font-medium whitespace-normal group-hover:underline">{post.title}</span>
                        <span className="line-clamp-1 text-[12px] text-muted-foreground">
                          /artigo/{post.slug}
                        </span>
                      </span>
                    </Link>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">{post.category?.name ?? "—"}</TableCell>
                  <TableCell>
                    <StatusBadge status={post.status} />
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">{formatDate(post.updated_at, "short")}</TableCell>
                  <TableCell className="pr-5 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label={`Ações para ${post.title}`}>
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/posts/${post.id}`}>
                            <Pencil /> Editar
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/posts/${post.id}/preview`}>
                            <Eye /> Pré-visualizar
                          </Link>
                        </DropdownMenuItem>
                        {post.status === "published" && (
                          <DropdownMenuItem asChild>
                            <a href={`/artigo/${post.slug}`} target="_blank" rel="noopener">
                              <ExternalLink /> Ver no blog
                            </a>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onSelect={() => setDeleteTarget({ id: post.id, title: post.title })}>
                          <Trash2 /> Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <DeletePostDialog post={deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)} />
    </>
  );
}
