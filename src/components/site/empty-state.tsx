import Link from "next/link";

export function EmptyState({ title, description, action }: { title: string; description: string; action?: { href: string; label: string } }) {
  return (
    <div className="flex flex-col items-center border-y px-6 py-20 text-center font-serif">
      <span aria-hidden className="text-2xl text-ornament">❧</span>
      <h2 className="title-serif mt-5 text-3xl italic">{title}</h2>
      <p className="mt-3 max-w-md text-[17px] text-muted-foreground">{description}</p>
      {action && (
        <Link href={action.href} className="mt-6 border-b border-foreground pb-0.5 text-[16px] italic hover:border-ornament hover:text-ornament">
          {action.label}
        </Link>
      )}
    </div>
  );
}
