"use client";

import { ImagePlus, Loader2, RefreshCw, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ACCEPTED_IMAGE_TYPES, uploadImage } from "@/lib/upload";
import { cn } from "@/lib/utils";

type Props = {
  value: string | null;
  onChange: (url: string | null) => void;
  error?: string;
};

export function CoverUpload({ value, onChange, error }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file, "covers");
      onChange(url);
      toast.success("Imagem de capa enviada.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Falha no envio da imagem.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES}
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => handleFile(event.target.files?.[0])}
      />

      {value ? (
        <div className="group relative aspect-[16/10] overflow-hidden rounded-lg border bg-muted">
          <Image src={value} alt="Capa do artigo" fill sizes="320px" className="object-cover" />
          {uploading && (
            <div className="absolute inset-0 grid place-items-center bg-background/70 backdrop-blur-sm">
              <Loader2 className="size-5 animate-spin" />
            </div>
          )}
          <div className="absolute inset-x-2 bottom-2 flex justify-end gap-1.5 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            <Button type="button" size="sm" variant="secondary" onClick={() => inputRef.current?.click()} disabled={uploading}>
              <RefreshCw /> Trocar
            </Button>
            <Button type="button" size="icon-sm" variant="secondary" onClick={() => onChange(null)} aria-label="Remover capa" disabled={uploading}>
              <Trash2 />
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            handleFile(event.dataTransfer.files?.[0]);
          }}
          disabled={uploading}
          aria-describedby={error ? "cover-error" : undefined}
          className={cn(
            "flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground",
            dragging && "border-foreground bg-muted text-foreground",
            error && "border-destructive",
          )}
        >
          {uploading ? <Loader2 className="size-5 animate-spin" /> : <ImagePlus className="size-5" strokeWidth={1.5} />}
          <span className="text-[13px] font-medium">{uploading ? "Enviando…" : "Enviar imagem de capa"}</span>
          <span className="text-[12px]">Arraste ou clique · até 5 MB</span>
        </button>
      )}
      {error && <p id="cover-error" className="mt-2 text-[13px] text-destructive">{error}</p>}
    </div>
  );
}
