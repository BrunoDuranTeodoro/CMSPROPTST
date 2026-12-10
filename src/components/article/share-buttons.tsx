"use client";

import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

/** Compartilhamento discreto, em texto, no tom editorial do site. */
export function ShareButtons({ url, title, className }: { url: string; title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    { label: "X", href: `https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copiado.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Não foi possível copiar o link.");
    }
  }

  const linkClass = "underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-ornament";

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-4 gap-y-1 font-serif text-[15px] text-muted-foreground", className)}>
      <span className="italic">Compartilhar:</span>
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`Compartilhar no ${link.label}`}>
          {link.label}
        </a>
      ))}
      <button type="button" onClick={copy} className={linkClass}>
        {copied ? "link copiado ✓" : "copiar link"}
      </button>
    </div>
  );
}
