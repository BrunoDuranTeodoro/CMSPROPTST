"use client";

import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { createCategory, deleteCategory, updateCategory } from "@/lib/actions/categories";
import type { CategoryWithCount } from "@/lib/data/admin";
import { slugify } from "@/lib/format";

export function CategoriesManager({ categories }: { categories: CategoryWithCount[] }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const [editing, setEditing] = useState<CategoryWithCount | null>(null);
  const [deleting, setDeleting] = useState<CategoryWithCount | null>(null);

  function create(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await createCategory(name);
      if (!result.ok) {
        setError(result.fieldErrors?.name ?? result.message);
        toast.error(result.message);
        return;
      }
      setName("");
      setError("");
      toast.success(result.message);
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
      <form onSubmit={create} className="h-fit space-y-4 rounded-xl border bg-card p-5" noValidate>
        <h2 className="label text-muted-foreground">Nova categoria</h2>
        <div className="grid gap-2">
          <Label htmlFor="category-name">Nome</Label>
          <Input
            id="category-name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
            placeholder="Ex.: Fotografia"
            maxLength={60}
            aria-invalid={Boolean(error)}
          />
          {error ? (
            <p className="text-[13px] text-destructive">{error}</p>
          ) : (
            <p className="text-[12px] text-muted-foreground">
              URL: /categoria/{slugify(name) || "…"}
            </p>
          )}
        </div>
        <Button type="submit" className="w-full" disabled={pending || name.trim().length < 2}>
          {pending ? <Loader2 className="animate-spin" /> : <Plus />}
          Adicionar categoria
        </Button>
      </form>

      <div className="overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-5">Nome</TableHead>
              <TableHead className="hidden sm:table-cell">Slug</TableHead>
              <TableHead className="text-right">Artigos</TableHead>
              <TableHead className="w-24 pr-5"><span className="sr-only">Ações</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={4} className="py-16 text-center text-muted-foreground">
                  Nenhuma categoria cadastrada.
                </TableCell>
              </TableRow>
            ) : (
              categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="py-3 pl-5 font-medium">{category.name}</TableCell>
                  <TableCell className="hidden font-mono text-[12px] text-muted-foreground sm:table-cell">{category.slug}</TableCell>
                  <TableCell className="text-right tabular-nums">{category.post_count}</TableCell>
                  <TableCell className="pr-5">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon-sm" aria-label={`Renomear ${category.name}`} onClick={() => setEditing(category)}>
                        <Pencil />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Excluir ${category.name}`}
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => setDeleting(category)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <RenameDialog category={editing} onClose={() => setEditing(null)} />
      <DeleteCategoryDialog category={deleting} onClose={() => setDeleting(null)} />
    </div>
  );
}

function RenameDialog({ category, onClose }: { category: CategoryWithCount | null; onClose: () => void }) {
  return (
    <Dialog open={Boolean(category)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        {category && <RenameForm key={category.id} category={category} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

function RenameForm({ category, onClose }: { category: CategoryWithCount; onClose: () => void }) {
  const [name, setName] = useState(category.name);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await updateCategory(category.id, name);
      if (!result.ok) {
        setError(result.fieldErrors?.name ?? result.message);
        return;
      }
      toast.success(result.message);
      onClose();
    });
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <DialogHeader>
        <DialogTitle>Renomear categoria</DialogTitle>
        <DialogDescription>A URL da categoria será atualizada automaticamente.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <Label htmlFor="rename">Nome</Label>
        <Input id="rename" autoFocus value={name} maxLength={60} onChange={(e) => { setName(e.target.value); setError(""); }} aria-invalid={Boolean(error)} />
        {error ? <p className="text-[13px] text-destructive">{error}</p> : <p className="text-[12px] text-muted-foreground">/categoria/{slugify(name)}</p>}
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose} disabled={pending}>Cancelar</Button>
        <Button type="submit" disabled={pending || name.trim().length < 2}>
          {pending && <Loader2 className="animate-spin" />}
          Salvar
        </Button>
      </DialogFooter>
    </form>
  );
}

function DeleteCategoryDialog({ category, onClose }: { category: CategoryWithCount | null; onClose: () => void }) {
  const [pending, startTransition] = useTransition();

  function confirm(event: React.MouseEvent) {
    event.preventDefault();
    if (!category) return;
    startTransition(async () => {
      const result = await deleteCategory(category.id);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      onClose();
    });
  }

  return (
    <AlertDialog open={Boolean(category)} onOpenChange={(open) => !open && !pending && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir “{category?.name}”?</AlertDialogTitle>
          <AlertDialogDescription>
            {category?.post_count
              ? `${category.post_count} ${category.post_count === 1 ? "artigo ficará" : "artigos ficarão"} sem categoria. Os artigos não serão excluídos.`
              : "Nenhum artigo usa esta categoria."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancelar</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={confirm} disabled={pending}>
            {pending && <Loader2 className="animate-spin" />}
            Excluir
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
