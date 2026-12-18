import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, Card, EmptyState, NoAccess, PageHeader, Stat } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { ORDER_STATUS, formatDateTime, timestamp } from "@/lib/admin/labels";
import type { Order, Stock } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Tableau de bord" };

const IN_PROGRESS = new Set(["CONFIRMED", "PROCESSING", "READY", "SHIPPED"]);

function greeting(): string {
  const hour = Number(new Intl.DateTimeFormat("fr-FR", { hour: "numeric", timeZone: "Africa/Abidjan" }).format(new Date()));
  return hour < 18 ? "Bonjour" : "Bonsoir";
}

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!can(user, "TABLEAU_DE_BORD")) return <NoAccess />;

  const seeOrders = can(user, "CONSULTER_COMMANDES");
  const seeStock = can(user, "CONSULTER_STOCK");
  const [orders, lowStock] = await Promise.all([
    seeOrders ? api<Order[]>("/orders") : Promise.resolve([] as Order[]),
    seeStock ? api<Stock[]>("/stocks?filter=low") : Promise.resolve([] as Stock[]),
  ]);

  const sorted = [...orders].sort((a, b) => timestamp(b.orderDate) - timestamp(a.orderDate));
  const pending = orders.filter((o) => o.status === "PENDING_CONFIRMATION");
  const inProgress = orders.filter((o) => IN_PROGRESS.has(o.status));
  const monthKey = new Date().toISOString().slice(0, 7);
  const monthOrders = orders.filter((o) => o.status !== "CANCELLED" && o.orderDate?.startsWith(monthKey));
  const monthRevenue = monthOrders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
  const outOfStock = lowStock.filter((s) => s.outOfStock);
  const watchList = [...lowStock].sort((a, b) => a.quantity - b.quantity).slice(0, 8);

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${user.prenom || user.login}`}
        description={new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeZone: "Africa/Abidjan" }).format(new Date())}
      />

      {seeOrders || seeStock ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {seeOrders && (
            <>
              <Stat
                label="À confirmer"
                value={pending.length}
                hint={pending.length ? "Appelle le client puis confirme pour réserver le stock" : "Aucune commande en attente"}
                href="/admin/commandes?statut=PENDING_CONFIRMATION"
                tone={pending.length ? "alert" : "neutral"}
              />
              <Stat label="En cours" value={inProgress.length} hint="Confirmées → livrées" href="/admin/commandes?statut=EN_COURS" />
              <Stat
                label="Ventes du mois"
                value={<span className="text-3xl">{formatPrice(monthRevenue)}</span>}
                hint={`${monthOrders.length} commande${monthOrders.length > 1 ? "s" : ""} hors annulations`}
                tone="good"
              />
            </>
          )}
          {seeStock && (
            <Stat
              label="Stock à surveiller"
              value={lowStock.length}
              hint={outOfStock.length ? `dont ${outOfStock.length} en rupture` : "Aucune rupture"}
              href="/admin/stock?filtre=low"
              tone={outOfStock.length ? "alert" : "neutral"}
            />
          )}
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {seeOrders && (
          <Card
            title="Dernières commandes"
            flush
            actions={
              <Link href="/admin/commandes" className="inline-flex items-center gap-1 text-sm font-medium text-forest hover:underline">
                Toutes <ArrowRight className="h-4 w-4" />
              </Link>
            }
          >
            {sorted.length ? (
              <div className="overflow-x-auto">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Commande</th>
                      <th>Client</th>
                      <th>Statut</th>
                      <th className="num">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sorted.slice(0, 8).map((o) => (
                      <tr key={o.id}>
                        <td>
                          <Link href={`/admin/commandes/${o.id}`} className="font-semibold hover:text-forest hover:underline">
                            {o.orderNumber}
                          </Link>
                          <span className="block text-xs text-ink/50">{formatDateTime(o.orderDate)}</span>
                        </td>
                        <td>
                          {o.customer.name}
                          <span className="block text-xs text-ink/50">{o.customer.city ?? o.customer.phone}</span>
                        </td>
                        <td>
                          <Badge tone={ORDER_STATUS[o.status].tone}>{ORDER_STATUS[o.status].label}</Badge>
                        </td>
                        <td className="num font-medium">{formatPrice(Number(o.totalAmount))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState title="Aucune commande pour l'instant">Les commandes passées sur le site apparaîtront ici.</EmptyState>
            )}
          </Card>
        )}

        {seeStock && (
          <Card
            title="Stock à surveiller"
            flush
            actions={
              <Link href="/admin/stock?filtre=low" className="inline-flex items-center gap-1 text-sm font-medium text-forest hover:underline">
                Gérer <ArrowRight className="h-4 w-4" />
              </Link>
            }
          >
            {watchList.length ? (
              <ul className="divide-y divide-ink/[0.06]">
                {watchList.map((s) => (
                  <li key={s.id} className="flex items-center justify-between gap-3 px-5 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{s.variant.productName}</p>
                      <p className="truncate text-xs text-ink/55">
                        {[s.variant.color, s.variant.size].filter(Boolean).join(" · ") || "Modèle unique"}
                      </p>
                    </div>
                    {s.outOfStock ? (
                      <Badge tone="red">Rupture</Badge>
                    ) : (
                      <span className="text-sm tabular-nums">
                        <strong className="text-amber-700">{s.quantity}</strong>
                        <span className="text-ink/45"> / seuil {s.lowStockThreshold}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="Tout est en stock">Aucune variante sous son seuil d&apos;alerte.</EmptyState>
            )}
          </Card>
        )}
      </div>
    </>
  );
}
