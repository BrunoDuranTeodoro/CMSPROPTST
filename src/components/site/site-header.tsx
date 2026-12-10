import { getCategories } from "@/lib/data/public";
import { Logo } from "./logo";
import { NavLinks, type NavItem } from "./nav-links";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";

/** Cabeçalho em forma de frontispício: título ao centro e estantes logo abaixo. */
export async function SiteHeader() {
  const categories = await getCategories();
  const items: NavItem[] = [
    { href: "/", label: "Início" },
    ...categories.map((category) => ({ href: `/categoria/${category.slug}`, label: category.name })),
  ];

  return (
    <header className="font-serif">
      <div className="container-x grid grid-cols-[1fr_auto_1fr] items-center pt-6 pb-5 md:pt-9 md:pb-7">
        <div className="justify-self-start">
          <SearchDialog />
        </div>
        <div className="flex flex-col items-center text-center">
          <Logo size="lg" />
          <p className="mt-2 hidden text-[15px] text-muted-foreground italic sm:block">
            uma pequena biblioteca de ideias
          </p>
        </div>
        <div className="justify-self-end">
          <ThemeToggle />
        </div>
      </div>

      <nav aria-label="Estantes" className="border-y">
        <div className="container-x overflow-x-auto [scrollbar-width:none]">
          <NavLinks
            items={items}
            className="mx-auto flex w-max items-center gap-x-7 py-3 text-[15px] [&_a[aria-current=page]]:italic [&_a[aria-current=page]]:text-foreground"
          />
        </div>
      </nav>
    </header>
  );
}
