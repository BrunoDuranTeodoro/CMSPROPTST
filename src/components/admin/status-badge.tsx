import type { PostStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: PostStatus; className?: string }) {
  const published = status === "published";
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full border px-2.5 text-[12px] font-medium whitespace-nowrap",
        published ? "border-success/25 bg-success/10 text-success" : "text-muted-foreground",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", published ? "bg-success" : "bg-muted-foreground/60")} />
      {published ? "Publicado" : "Rascunho"}
    </span>
  );
}
