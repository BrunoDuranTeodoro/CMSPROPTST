"use client";

import { ExternalLink, FileText, LayoutGrid, Loader2, LogOut, PenLine, Tags } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useFormStatus } from "react-dom";
import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Visão geral", icon: LayoutGrid, exact: true },
  { href: "/admin/posts", label: "Publicações", icon: FileText, exact: true },
  { href: "/admin/posts/novo", label: "Novo artigo", icon: PenLine, exact: true },
  { href: "/admin/categorias", label: "Categorias", icon: Tags, exact: false },
];

function isActive(pathname: string, href: string, exact: boolean) {
  if (href === "/admin/posts") return pathname === href || (/^\/admin\/posts\/[^/]+/.test(pathname) && pathname !== "/admin/posts/novo");
  return exact ? pathname === href : pathname.startsWith(href);
}

function SignOutButton({ compact }: { compact?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="ghost"
      size={compact ? "icon" : "sm"}
      disabled={pending}
      aria-label="Sair da conta"
      className={cn(!compact && "w-full justify-start")}
    >
      {pending ? <Loader2 className="animate-spin" /> : <LogOut />}
      {!compact && "Sair"}
    </Button>
  );
}

/** O item ativo depende da URL; por isso a navegação é resolvida dentro de um Suspense. */
function PanelNav({ variant }: { variant: "desktop" | "mobile" }) {
  return (
    <Suspense fallback={<NavList variant={variant} pathname={null} />}>
      <ActiveNav variant={variant} />
    </Suspense>
  );
}

function ActiveNav({ variant }: { variant: "desktop" | "mobile" }) {
  return <NavList variant={variant} pathname={usePathname()} />;
}

function NavList({ variant, pathname }: { variant: "desktop" | "mobile"; pathname: string | null }) {
  if (variant === "mobile") {
    return (
      <ul className="flex w-max gap-1 pb-2">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const active = pathname !== null && isActive(pathname, href, exact);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-8 items-center gap-2 rounded-full px-3 text-[13px] text-muted-foreground",
                  active && "bg-muted text-foreground",
                )}
              >
                <Icon className="size-3.5" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <ul className="space-y-0.5">
      {NAV.map(({ href, label, icon: Icon, exact }) => {
        const active = pathname !== null && isActive(pathname, href, exact);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-9 items-center gap-3 rounded-lg px-3 text-[14px] text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground",
                active && "bg-sidebar-accent font-medium text-foreground",
              )}
            >
              <Icon className="size-4" strokeWidth={1.7} />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function AdminShell({ account, children }: { account: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="min-h-svh md:grid md:grid-cols-[248px_minmax(0,1fr)]">
      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-svh flex-col border-r bg-sidebar md:flex">
        <div className="flex h-16 items-center justify-between px-5">
          <Logo href="/admin" />
          <span className="label text-muted-foreground">Painel</span>
        </div>
        <nav aria-label="Painel" className="flex-1 px-3 pt-4">
          <PanelNav variant="desktop" />
          <Link
            href="/"
            target="_blank"
            className="mt-6 flex h-9 items-center gap-3 rounded-lg px-3 text-[14px] text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
          >
            <ExternalLink className="size-4" strokeWidth={1.7} />
            Ver blog
          </Link>
        </nav>
        <div className="space-y-2 border-t p-3">
          {account}
          <div className="flex items-center gap-1">
            <form action={signOut} className="flex-1">
              <SignOutButton />
            </form>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* Barra superior (mobile) */}
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur md:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Logo href="/admin" />
          <div className="flex items-center">
            <ThemeToggle />
            <form action={signOut}>
              <SignOutButton compact />
            </form>
          </div>
        </div>
        <nav aria-label="Painel" className="overflow-x-auto px-2 [scrollbar-width:none]">
          <PanelNav variant="mobile" />
        </nav>
      </header>

      <main className="min-w-0 px-5 py-8 md:px-10 md:py-10">{children}</main>
    </div>
  );
}

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="label text-muted-foreground">{eyebrow}</p>}
        <h1 className="headline mt-2 text-3xl md:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-xl text-[15px] text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}
