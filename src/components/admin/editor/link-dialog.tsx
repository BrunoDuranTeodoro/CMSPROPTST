"use client";

import { useState } from "react";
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

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialUrl: string;
  onSubmit: (href: string) => void;
};

function normalize(url: string) {
  const value = url.trim();
  if (!value) return "";
  if (/^(https?:|mailto:|\/|#)/i.test(value)) return value;
  return `https://${value}`;
}

export function LinkDialog({ open, onOpenChange, initialUrl, onSubmit }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {open && <LinkForm initialUrl={initialUrl} onSubmit={onSubmit} onClose={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  );
}

function LinkForm({ initialUrl, onSubmit, onClose }: { initialUrl: string; onSubmit: (href: string) => void; onClose: () => void }) {
  const [url, setUrl] = useState(initialUrl);
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const href = normalize(url);
    if (href && !/^(https?:\/\/[^\s.]+\.[^\s]+|mailto:\S+@\S+|\/\S*|#\S*)$/i.test(href)) {
      setError("Informe um endereço válido.");
      return;
    }
    onSubmit(href);
    onClose();
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <DialogHeader>
        <DialogTitle>{initialUrl ? "Editar link" : "Inserir link"}</DialogTitle>
        <DialogDescription>Selecione um trecho do texto e informe o endereço de destino.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <Label htmlFor="link-url">URL</Label>
        <Input
          id="link-url"
          autoFocus
          value={url}
          placeholder="https://exemplo.com.br"
          onChange={(event) => {
            setUrl(event.target.value);
            setError("");
          }}
          aria-invalid={Boolean(error)}
        />
        {error && <p className="text-[13px] text-destructive">{error}</p>}
      </div>
      <DialogFooter>
        {initialUrl && (
          <Button
            type="button"
            variant="ghost"
            className="mr-auto"
            onClick={() => {
              onSubmit("");
              onClose();
            }}
          >
            Remover link
          </Button>
        )}
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit">Aplicar</Button>
      </DialogFooter>
    </form>
  );
}
