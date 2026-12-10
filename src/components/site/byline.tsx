import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  author: string;
  date: string | null;
  readingTime?: number;
  className?: string;
};

/** Linha de autoria editorial: "por Fulano · 7 de dezembro de 2026 · leitura de 3 minutos". */
export function Byline({ author, date, readingTime, className }: Props) {
  return (
    <p className={cn("text-[15px] text-muted-foreground", className)}>
      <span className="italic">por</span> <span className="text-foreground">{author}</span>
      <span aria-hidden className="mx-2">·</span>
      {date ? <time dateTime={date}>{formatDate(date)}</time> : "não publicado"}
      {readingTime ? (
        <>
          <span aria-hidden className="mx-2">·</span>
          leitura de {readingTime} {readingTime === 1 ? "minuto" : "minutos"}
        </>
      ) : null}
    </p>
  );
}
