import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, href = "/", size = "sm" }: { className?: string; href?: string; size?: "sm" | "lg" }) {
  return (
    <Link
      href={href}
      aria-label="Essência Blog — página inicial"
      className={cn("inline-flex items-baseline gap-2 font-serif select-none", className)}
    >
      <span
        className={cn(
          "leading-none tracking-[-0.01em] italic",
          size === "lg" ? "text-[2.6rem] md:text-[3.25rem]" : "text-[26px]",
        )}
      >
        Essência
      </span>
    </Link>
  );
}
