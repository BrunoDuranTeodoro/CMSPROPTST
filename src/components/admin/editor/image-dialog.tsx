"use client";

import { Loader2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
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
import { ACCEPTED_IMAGE_TYPES, uploadImage } from "@/lib/upload";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInsert: (src: string, alt: string) => void;
};

export function ImageDialog({ open, onOpenChange, onInsert }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {open && <ImageForm onInsert={onInsert} onClose={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  );
}

function ImageForm({ onInsert, onClose }: { onInsert: Props["onInsert"]; onClose: () => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const src = await uploadImage(file, "content");
      onInsert(src, alt.trim() || file.name.replace(/\.[^.]+$/, ""));
      toast.success("Imagem inserida.");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha no envio da imagem.");
    } finally {
      setUploading(false);
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!/^https:\/\/\S+$/i.test(url.trim())) {
      setError("Informe uma URL que comece com https://");
      return;
    }
    onInsert(url.trim(), alt.trim());
    onClose();
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <DialogHeader>
        <DialogTitle>Inserir imagem</DialogTitle>
        <DialogDescription>Envie um arquivo ou cole o endereço de uma imagem.</DialogDescription>
      </DialogHeader>

      <div className="grid gap-2">
        <Label htmlFor="image-alt">Texto alternativo</Label>
        <Input
          id="image-alt"
          value={alt}
          onChange={(event) => setAlt(event.target.value)}
          placeholder="Descreva a imagem para leitores de tela"
          maxLength={160}
        />
      </div>

      <input
        ref={fileRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES}
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => handleFile(event.target.files?.[0])}
      />
      <Button type="button" variant="outline" className="h-11" onClick={() => fileRef.current?.click()} disabled={uploading}>
        {uploading ? <Loader2 className="animate-spin" /> : <Upload />}
        {uploading ? "Enviando…" : "Enviar do computador"}
      </Button>

      <div className="flex items-center gap-3 text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        <span className="label">ou</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="image-url">URL da imagem</Label>
        <Input
          id="image-url"
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            setError("");
          }}
          placeholder="https://…"
          aria-invalid={Boolean(error)}
        />
      </div>
      {error && <p className="-mt-2 text-[13px] text-destructive">{error}</p>}

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose} disabled={uploading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={uploading || !url.trim()}>
          Inserir
        </Button>
      </DialogFooter>
    </form>
  );
}
