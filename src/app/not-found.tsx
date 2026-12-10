import Link from "next/link";
import { Logo } from "@/components/site/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col font-serif">
      <header className="flex justify-center pt-10">
        <Logo />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
        <p className="smallcaps text-ornament">Página não encontrada</p>
        <h1 className="title-serif mt-6 max-w-2xl text-5xl italic md:text-6xl">Este volume não está na estante.</h1>
        <p className="mt-6 max-w-md text-lg text-muted-foreground">
          O endereço pode ter mudado, ou o ensaio foi recolhido do acervo.
        </p>
        <Link href="/" className="mt-10 border-b border-foreground pb-1 text-[17px] italic hover:border-ornament hover:text-ornament">
          Voltar ao acervo →
        </Link>
      </main>
    </div>
  );
}
