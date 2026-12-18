import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { ApiError, api, can, getCurrentUser } from "@/lib/admin/api";
import type { Order, Permission, Stock, User } from "@/lib/admin/types";

/** Compteurs de la navigation ; une erreur ici ne doit jamais empêcher la page de s'afficher. */
async function countOf<T>(allowed: boolean, path: string): Promise<number> {
  if (!allowed) return 0;
  try {
    return (await api<T[]>(path)).length;
  } catch (e) {
    unstable_rethrow(e);
    return 0;
  }
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  let user: User;
  try {
    user = await getCurrentUser();
  } catch (e) {
    unstable_rethrow(e);
    return (
      <div className="grid min-h-dvh place-items-center bg-cream p-6">
        <div className="adm-card max-w-md p-8 text-center">
          <h1 className="text-lg font-semibold">Back-office indisponible</h1>
          <p className="mt-2 text-sm text-ink/65">{e instanceof ApiError ? e.message : "L'API ne répond pas."}</p>
          <Link href="/admin" className="adm-btn adm-btn-dark mt-5">
            Réessayer
          </Link>
        </div>
      </div>
    );
  }

  const [orders, stock] = await Promise.all([
    countOf<Order>(can(user, "CONSULTER_COMMANDES"), "/orders?status=PENDING_CONFIRMATION"),
    countOf<Stock>(can(user, "CONSULTER_STOCK"), "/stocks?filter=low"),
  ]);

  return (
    <AdminShell
      user={{
        name: `${user.prenom} ${user.nom}`.trim() || user.login,
        login: user.login,
        profiles: user.profils,
        permissions: user.fonctionnalites as Permission[],
      }}
      counts={{ orders, stock }}
    >
      {user.changementMotDePasseRequis && (
        <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Ton mot de passe est provisoire.{" "}
          <Link href="/admin/compte?obligatoire=1" className="font-semibold underline">
            Choisis-en un nouveau
          </Link>{" "}
          avant de continuer.
        </div>
      )}
      {children}
    </AdminShell>
  );
}
