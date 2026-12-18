import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { Badge, Card, EmptyState, FilterTabs, NoAccess, PageHeader } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { ORDER_STATUS, formatDateTime, timestamp } from "@/lib/admin/labels";
import type { Order, OrderStatus } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Commandes" };

const FILTERS: { key: string; label: string; statuses?: OrderStatus[] }[] = [
  { key: "TOUTES", label: "Toutes" },
  { key: "PENDING_CONFIRMATION", label: "À confirmer", statuses: ["PENDING_CONFIRMATION"] },
  { key: "EN_COURS", label: "En cours", statuses: ["CONFIRMED", "PROCESSING", "READY", "SHIPPED"] },
  { key: "DELIVERED", label: "Livrées", statuses: ["DELIVERED"] },
  { key: "CANCELLED", label: "Annulées", statuses: ["CANCELLED"] },
];

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ statut?: string; q?: string }> }) {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_COMMANDES")) return <NoAccess />;
  const { statut = "TOUTES", q = "" } = await searchParams;

  const orders = (await api<Order[]>("/orders")).sort((a, b) => timestamp(b.orderDate) - timestamp(a.orderDate));
  const filter = FILTERS.find((f) => f.key === statut) ?? FILTERS[0];
  const query = normalize(q.trim());
  const digits = q.replace(/\D/g, "");
  const shown = orders.filter((o) => {
    if (filter.statuses && !filter.statuses.includes(o.status)) return false;
    if (!query) return true;
    return (
      normalize(o.orderNumber).includes(query) ||
      normalize(o.customer.name).includes(query) ||
      (digits.length >= 3 && o.customer.phone.replace(/\D/g, "").includes(digits))
    );
  });

  const href = (key: string) => `/admin/commandes?${new URLSearchParams({ statut: key, ...(q ? { q } : {}) })}`;

  return (
    <>
      <PageHeader
        title="Commandes"
        description="Les commandes du site arrivent « à confirmer » : appelle le client, puis confirme pour réserver le stock."
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <FilterTabs
          active={filter.key}
          items={FILTERS.map((f) => ({
            key: f.key,
            label: f.label,
            href: href(f.key),
            count: f.statuses ? orders.filter((o) => f.statuses!.includes(o.status)).length : orders.length,
          }))}
        />
        <form className="relative mb-4 w-full sm:w-72" role="search">
          <input type="hidden" name="statut" value={filter.key} />
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input name="q" defaultValue={q} placeholder="N°, client ou téléphone" className="adm-input pl-9" aria-label="Rechercher une commande" />
        </form>
      </div>

      <Card flush>
        {shown.length ? (
          <div className="overflow-x-auto">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Commande</th>
                  <th>Client</th>
                  <th>Articles</th>
                  <th>Statut</th>
                  <th className="num">Total</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((o) => {
                  const qty = o.items.reduce((n, i) => n + i.quantity, 0);
                  return (
                    <tr key={o.id}>
                      <td>
                        <Link href={`/admin/commandes/${o.id}`} className="font-semibold hover:text-forest hover:underline">
                          {o.orderNumber}
                        </Link>
                        <span className="block text-xs text-ink/50">{formatDateTime(o.orderDate)}</span>
                      </td>
                      <td>
                        <span className="font-medium">{o.customer.name}</span>
                        <span className="block text-xs text-ink/50">
                          {o.customer.phone}
                          {o.customer.city ? ` · ${o.customer.city}` : ""}
                        </span>
                      </td>
                      <td className="max-w-xs">
                        <span className="line-clamp-2 text-ink/75">
                          {o.items.map((i) => `${i.quantity}× ${i.variant.label}`).join(", ")}
                        </span>
                        <span className="text-xs text-ink/45">
                          {qty} article{qty > 1 ? "s" : ""}
                        </span>
                      </td>
                      <td>
                        <Badge tone={ORDER_STATUS[o.status].tone}>{ORDER_STATUS[o.status].label}</Badge>
                      </td>
                      <td className="num font-semibold">{formatPrice(Number(o.totalAmount))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title={q ? "Aucune commande ne correspond" : "Aucune commande ici"}>
            {q ? "Essaie avec un autre numéro, nom ou téléphone." : "Change de filtre pour voir les autres commandes."}
          </EmptyState>
        )}
      </Card>
    </>
  );
}
