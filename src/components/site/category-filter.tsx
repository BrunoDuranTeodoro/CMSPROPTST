import Link from "next/link";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Filtro por estante: links de texto separados por pontos, o ativo em itálico. */
export function CategoryFilter({ categories, active }: { categories: Category[]; active?: string | null }) {
  const items = [
    { slug: null, name: "Todas", href: "/#acervo" },
    ...categories.map((c) => ({ slug: c.slug, name: c.name, href: `/categoria/${c.slug}` })),
  ];

  return (
    <nav aria-label="Filtrar por estante">
      <ul className="flex flex-wrap items-baseline gap-x-1 gap-y-2 text-[16px]">
        {items.map((item, index) => {
          const isActive = (active ?? null) === item.slug;
          return (
            <li key={item.href} className="flex items-baseline">
              {index > 0 && <span aria-hidden className="mr-1 text-muted-foreground/50">·</span>}
              <Link
                href={item.href}
                scroll={item.slug === null ? undefined : false}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "px-1 underline-offset-4 transition-colors",
                  isActive ? "text-foreground italic underline decoration-ornament" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
