import Link from "next/link";
import { getCategories } from "@/lib/data/public";
import { Logo } from "./logo";

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export async function SiteFooter() {
  const categories = await getCategories();

  return (
    <footer className="mt-32 font-serif md:mt-40">
      <div className="container-narrow">
        <div className="ornament-rule" aria-hidden>
          <span className="text-lg">❦</span>
        </div>

        <div className="flex flex-col items-center py-16 text-center">
          <Logo />
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-muted-foreground italic">
            Ensaios sobre tecnologia, design e o ofício de criar — escritos sem pressa, para serem lidos com calma.
          </p>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px]">
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`} className="underline-offset-4 hover:underline">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-2 border-t py-8 text-muted-foreground sm:flex-row sm:justify-between">
          <p className="smallcaps">© <CurrentYear /> · Essência</p>
          <div className="flex gap-6 text-[14px]">
            <Link href="/busca" className="hover:text-foreground">Buscar</Link>
            <Link href="/admin" className="hover:text-foreground">Área do editor</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
