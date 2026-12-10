import { Suspense } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { initials } from "@/lib/format";
import { getAdminContext } from "@/lib/data/admin";
import { isSupabaseConfigured } from "@/lib/env";

/*
 * O shell do painel é estático; os dados da conta chegam por streaming.
 * A autorização acontece em três camadas: proxy (sessão), ensureAdmin() em cada
 * leitura do servidor e, por fim, as políticas RLS do banco.
 */
export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <AdminShell
      account={
        <Suspense fallback={<AccountSkeleton />}>
          <Account />
        </Suspense>
      }
    >
      {children}
    </AdminShell>
  );
}

async function Account() {
  if (!isSupabaseConfigured) return null;
  const context = await getAdminContext();
  if (context.status !== "admin") return null;

  return (
    <div className="flex items-center gap-3 px-2 py-1.5">
      <span className="grid size-8 shrink-0 place-items-center rounded-full border bg-background font-mono text-[10px]">
        {initials(context.name)}
      </span>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[13px] font-medium">{context.name}</p>
        <p className="truncate text-[12px] text-muted-foreground">{context.email}</p>
      </div>
    </div>
  );
}

function AccountSkeleton() {
  return (
    <div className="flex animate-pulse items-center gap-3 px-2 py-1.5">
      <span className="size-8 rounded-full bg-muted" />
      <span className="h-3 w-28 rounded bg-muted" />
    </div>
  );
}
