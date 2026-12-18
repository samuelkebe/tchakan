import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { Card, EmptyState, NoAccess, PageHeader } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { createCustomer } from "@/lib/admin/actions/customers";
import { formatDate, timestamp } from "@/lib/admin/labels";
import type { Customer, Order } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";
import { CustomerFields } from "./CustomerFields";

export const metadata: Metadata = { title: "Clients" };

export default async function CustomersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_CLIENTS")) return <NoAccess />;
  const { q = "" } = await searchParams;
  const seeOrders = can(user, "CONSULTER_COMMANDES");

  const [customers, orders] = await Promise.all([
    api<Customer[]>(q.trim() ? `/customers?search=${encodeURIComponent(q.trim())}` : "/customers"),
    seeOrders ? api<Order[]>("/orders") : Promise.resolve([] as Order[]),
  ]);

  const stats = new Map<number, { count: number; spent: number; last: string | null }>();
  for (const o of orders) {
    const s = stats.get(o.customer.id) ?? { count: 0, spent: 0, last: null };
    s.count += 1;
    if (o.status !== "CANCELLED") s.spent += Number(o.totalAmount);
    if (timestamp(o.orderDate) > timestamp(s.last)) s.last = o.orderDate;
    stats.set(o.customer.id, s);
  }
  const shown = [...customers].sort((a, b) => timestamp(stats.get(b.id)?.last ?? b.createdAt) - timestamp(stats.get(a.id)?.last ?? a.createdAt));

  return (
    <>
      <PageHeader
        title="Clients"
        description="Créés automatiquement à chaque commande du site (retrouvés par leur numéro de téléphone)."
        actions={
          can(user, "GERER_CLIENTS") && (
            <Dialog
              trigger={
                <>
                  <Plus className="h-4 w-4" /> Nouveau client
                </>
              }
              title="Nouveau client"
            >
              <ActionForm action={createCustomer}>
                <CustomerFields />
                <div className="mt-5 flex justify-end">
                  <Submit>Créer</Submit>
                </div>
              </ActionForm>
            </Dialog>
          )
        }
      />

      <form className="relative mb-4 w-full sm:w-80" role="search">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
        <input name="q" defaultValue={q} placeholder="Nom, téléphone ou e-mail" className="adm-input pl-9" aria-label="Rechercher un client" />
      </form>

      <Card flush>
        {shown.length ? (
          <div className="overflow-x-auto">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Téléphone</th>
                  <th>Ville</th>
                  {seeOrders && (
                    <>
                      <th className="num">Commandes</th>
                      <th className="num">Dépensé</th>
                      <th>Dernière commande</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {shown.map((c) => {
                  const s = stats.get(c.id);
                  return (
                    <tr key={c.id}>
                      <td>
                        <Link href={`/admin/clients/${c.id}`} className="font-semibold hover:text-forest hover:underline">
                          {c.name}
                        </Link>
                        {c.email && <span className="block text-xs text-ink/50">{c.email}</span>}
                      </td>
                      <td className="whitespace-nowrap">{c.phone}</td>
                      <td className="text-ink/70">{[c.district, c.city].filter(Boolean).join(", ") || "—"}</td>
                      {seeOrders && (
                        <>
                          <td className="num">{s?.count ?? 0}</td>
                          <td className="num font-medium">{formatPrice(s?.spent ?? 0)}</td>
                          <td className="text-ink/70">{formatDate(s?.last)}</td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title={q ? "Aucun client ne correspond" : "Aucun client"}>
            {q ? "Essaie avec une partie du nom ou du numéro." : "Les clients apparaîtront à leur première commande."}
          </EmptyState>
        )}
      </Card>
    </>
  );
}
