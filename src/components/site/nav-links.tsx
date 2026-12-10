"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/utils";

export type NavItem = { href: string; label: string };

type Props = { items: NavItem[]; className?: string; onNavigate?: () => void };

/** O link ativo depende da URL, então ele é resolvido dentro de um Suspense. */
export function NavLinks(props: Props) {
  return (
    <Suspense fallback={<LinkList {...props} pathname={null} />}>
      <ActiveLinks {...props} />
    </Suspense>
  );
}

function ActiveLinks(props: Props) {
  const pathname = usePathname();
  return <LinkList {...props} pathname={pathname} />;
}

function LinkList({ items, className, onNavigate, pathname }: Props & { pathname: string | null }) {
  return (
    <ul className={className}>
      {items.map((item) => {
        const active = pathname !== null && (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href));
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative text-muted-foreground transition-colors hover:text-foreground",
                active && "text-foreground",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
