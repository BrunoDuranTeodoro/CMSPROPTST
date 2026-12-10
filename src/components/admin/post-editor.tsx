"use client";

import { ArrowLeft, ExternalLink, Eye, Loader2, Send, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { ArticleView } from "@/components/article/article-view";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { savePost } from "@/lib/actions/posts";
import { formatDate, slugify } from "@/lib/format";
import type { Category, Post, PostStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CoverUpload } from "./cover-upload";
import { DeletePostDialog } from "./delete-post-dialog";
import { RichTextEditor } from "./editor/rich-text-editor";
import { StatusBadge } from "./status-badge";

type Props = {
  post?: Post | null;
  categories: Pick<Category, "id" | "name" | "slug">[];
  defaultAuthor: string;
};

const NO_CATEGORY = "none";

export function PostEditor({ post, categories, defaultAuthor }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [pendingAction, setPendingAction] = useState<PostStatus | null>(null);

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [cover, setCover] = useState<string | null>(post?.cover_image_url ?? null);
  const [categoryId, setCategoryId] = useState<string>(post?.category_id ?? NO_CATEGORY);
  const [author, setAuthor] = useState(post?.author_name ?? defaultAuthor);
  const [status, setStatus] = useState<PostStatus>(post?.status ?? "draft");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);

  // Avisa antes de sair com alterações não salvas.
  useEffect(() => {
    if (!dirty) return;
    const handler = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  function change<T>(setter: (value: T) => void, field?: string) {
    return (value: T) => {
      setter(value);
      setDirty(true);
      if (field && errors[field]) setErrors((current) => Object.fromEntries(Object.entries(current).filter(([key]) => key !== field)));
    };
  }

  const onTitle = change<string>((value) => {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }, "title");

  function save(nextStatus: PostStatus) {
    setPendingAction(nextStatus);
    startTransition(async () => {
      const result = await savePost({
        id: post?.id,
        title,
        slug,
        excerpt,
        content,
        cover_image_url: cover ?? "",
        category_id: categoryId === NO_CATEGORY ? "" : categoryId,
        author_name: author,
        status: nextStatus,
      });
      setPendingAction(null);

      if (!result.ok) {
        setErrors(result.fieldErrors ?? {});
        toast.error(result.message);
        return;
      }

      setErrors({});
      setDirty(false);
      setSlug(result.data.slug);
      setStatus(result.data.status);

      const publicUrl = `/artigo/${result.data.slug}`;
      toast.success(result.message, {
        action:
          result.data.status === "published"
            ? { label: "Ver no blog", onClick: () => window.open(publicUrl, "_blank", "noopener") }
            : undefined,
      });

      if (!post) router.replace(`/admin/posts/${result.data.id}`);
      else router.refresh();
    });
  }

  const isPublished = status === "published";
  const category = categories.find((c) => c.id === categoryId) ?? null;

  return (
    <div className="pb-24">
      {/* Barra de ações */}
      <div className="sticky top-0 z-20 -mx-5 mb-8 flex flex-wrap items-center justify-between gap-3 border-b bg-background/90 px-5 py-3 backdrop-blur md:-mx-10 md:px-10">
        <div className="flex min-w-0 items-center gap-3">
          <Button asChild variant="ghost" size="icon-sm" aria-label="Voltar para publicações">
            <Link href="/admin/posts">
              <ArrowLeft />
            </Link>
          </Button>
          <StatusBadge status={status} />
          <span className="hidden truncate text-[13px] text-muted-foreground sm:inline">
            {dirty ? "Alterações não salvas" : post ? `Atualizado em ${formatDate(post.updated_at, "short")}` : "Novo artigo"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" onClick={() => setPreviewOpen(true)}>
            <Eye /> <span className="hidden sm:inline">Pré-visualizar</span>
          </Button>
          <Button type="button" variant="outline" onClick={() => save("draft")} disabled={pending}>
            {pendingAction === "draft" && <Loader2 className="animate-spin" />}
            {isPublished ? "Mover para rascunho" : "Salvar rascunho"}
          </Button>
          <Button type="button" onClick={() => save("published")} disabled={pending}>
            {pendingAction === "published" ? <Loader2 className="animate-spin" /> : <Send />}
            {isPublished ? "Atualizar" : "Publicar"}
          </Button>
        </div>
      </div>

      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_300px]">
        {/* Coluna principal */}
        <div className="min-w-0 space-y-8">
          <Field error={errors.title}>
            <Label htmlFor="title" className="sr-only">Título</Label>
            <Textarea
              id="title"
              value={title}
              onChange={(event) => onTitle(event.target.value)}
              placeholder="Título do artigo"
              rows={1}
              maxLength={160}
              aria-invalid={Boolean(errors.title)}
              className="min-h-0 resize-none border-0 bg-transparent px-0 py-0 text-[2.1rem] leading-[1.1] font-semibold tracking-[-0.03em] shadow-none focus-visible:ring-0 md:text-[2.6rem] dark:bg-transparent"
            />
          </Field>

          <Field
            label="Resumo / subtítulo"
            htmlFor="excerpt"
            error={errors.excerpt}
            hint={`${excerpt.length}/320 · aparece nos cards e abaixo do título`}
          >
            <Textarea
              id="excerpt"
              value={excerpt}
              onChange={(event) => change(setExcerpt, "excerpt")(event.target.value)}
              placeholder="Uma ou duas frases que convidem à leitura."
              maxLength={320}
              rows={3}
              aria-invalid={Boolean(errors.excerpt)}
              className="text-[15px] leading-relaxed"
            />
          </Field>

          <Field error={errors.content}>
            <RichTextEditor value={content} onChange={change(setContent, "content")} invalid={Boolean(errors.content)} />
          </Field>
        </div>

        {/* Coluna lateral */}
        <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
          <Panel title="Imagem de capa">
            <CoverUpload value={cover} onChange={change(setCover, "cover_image_url")} error={errors.cover_image_url} />
          </Panel>

          <Panel title="Detalhes">
            <Field label="Categoria" htmlFor="category" error={errors.category_id}>
              <Select value={categoryId} onValueChange={change(setCategoryId, "category_id")}>
                <SelectTrigger id="category" className="w-full">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NO_CATEGORY}>Sem categoria</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field label="Autor" htmlFor="author" error={errors.author_name}>
              <Input
                id="author"
                value={author}
                onChange={(event) => change(setAuthor, "author_name")(event.target.value)}
                maxLength={80}
                aria-invalid={Boolean(errors.author_name)}
              />
            </Field>

            <Field label="URL amigável" htmlFor="slug" error={errors.slug} hint="Gerada a partir do título.">
              <div className="flex items-center rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30">
                <span className="pl-3 text-[13px] text-muted-foreground">/artigo/</span>
                <input
                  id="slug"
                  value={slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    change(setSlug, "slug")(
                      event.target.value
                        .normalize("NFD")
                        .replace(/[̀-ͯ]/g, "")
                        .toLowerCase()
                        .replace(/[^a-z0-9-]+/g, "-"),
                    );
                  }}
                  onBlur={() => setSlug((value) => slugify(value))}
                  maxLength={100}
                  aria-invalid={Boolean(errors.slug)}
                  className="h-10 min-w-0 flex-1 bg-transparent pr-3 text-[13px] outline-none"
                />
              </div>
            </Field>
          </Panel>

          {post && (
            <Panel title="Publicação">
              <dl className="space-y-2 text-[13px]">
                <Row term="Criado em" value={formatDate(post.created_at)} />
                <Row term="Publicado em" value={post.published_at ? formatDate(post.published_at) : "—"} />
              </dl>
              <div className="flex flex-col gap-2 pt-1">
                {isPublished && (
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <a href={`/artigo/${slug}`} target="_blank" rel="noopener">
                      <ExternalLink /> Ver no blog
                    </a>
                  </Button>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => setDeleteTarget({ id: post.id, title: post.title })}
                >
                  <Trash2 /> Excluir artigo
                </Button>
              </div>
            </Panel>
          )}
        </aside>
      </div>

      {/* Pré-visualização com o estado atual do formulário */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="flex h-[calc(100svh-2rem)] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-[min(1200px,calc(100vw-4rem))]">
          <div className="flex items-center justify-between border-b px-5 py-3 pr-14">
            <div>
              <DialogTitle className="text-[14px] font-medium">Pré-visualização</DialogTitle>
              <DialogDescription className="text-[12px]">Assim o artigo aparecerá para os leitores.</DialogDescription>
            </div>
            <StatusBadge status={status} />
          </div>
          <div className="flex-1 overflow-y-auto bg-background pb-24">
            <ArticleView
              post={{
                title,
                excerpt,
                content: content || "<p>O conteúdo do artigo aparecerá aqui.</p>",
                cover_image_url: cover,
                author_name: author,
                published_at: post?.published_at ?? null,
                category,
              }}
              contentId="preview-conteudo"
            />
          </div>
        </DialogContent>
      </Dialog>

      <DeletePostDialog
        post={deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        onDeleted={() => {
          setDirty(false);
          router.push("/admin/posts");
        }}
      />
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-xl border bg-card p-5">
      <h2 className="label text-muted-foreground">{title}</h2>
      {children}
    </section>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label?: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      {label && (
        <Label htmlFor={htmlFor} className="text-[13px]">
          {label}
        </Label>
      )}
      {children}
      {error ? (
        <p role="alert" className="text-[13px] text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p className={cn("text-[12px] text-muted-foreground")}>{hint}</p>
      ) : null}
    </div>
  );
}

function Row({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{term}</dt>
      <dd>{value}</dd>
    </div>
  );
}
