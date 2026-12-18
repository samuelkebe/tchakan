import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, Phone, Trash2 } from "lucide-react";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Badge, Card, EmptyState, NoAccess, PageHeader, Stat } from "@/components/admin/ui";
import { ApiError, api, can, getCurrentUser } from "@/lib/admin/api";
import { deleteCustomer, updateCustomer } from "@/lib/admin/actions/customers";
import { ORDER_STATUS, formatDate, formatDateTime, timestamp, whatsappLink } from "@/lib/admin/labels";
import type { Customer, Order } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";
import { CustomerFields } from "../CustomerFields";

export const metadata: Metadata = { title: "Client" };

async function loadCustomer(id: string): Promise<Customer> {
  if (!/^\d+$/.test(id)) notFound();
  try {
    return await api<Customer>(`/customers/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
}

export default async function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_CLIENTS")) return <NoAccess />;
  const { id } = await params;
  const seeOrders = can(user, "CONSULTER_COMMANDES");
  const manage = can(user, "GERER_CLIENTS");

  const [customer, orders] = await Promise.all([
    loadCustomer(id),
    seeOrders ? api<Order[]>(`/orders?customerId=${id}`) : Promise.resolve([] as Order[]),
  ]);
  const sorted = [...orders].sort((a, b) => timestamp(b.orderDate) - timestamp(a.orderDate));
  const valid = orders.filter((o) => o.status !== "CANCELLED");
  const spent = valid.reduce((n, o) => n + Number(o.totalAmount), 0);

  return (
    <>
      <PageHeader
        back={{ href: "/admin/clients", label: "Clients" }}
        title={customer.name}
        description={`Client depuis le ${formatDate(customer.createdAt)}`}
        actions={
          <>
            <a href={whatsappLink(customer.phone)} target="_blank" rel="noopener noreferrer" className="adm-btn bg-whatsapp text-white hover:opacity-90">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a href={`tel:${customer.phone.replace(/\s/g, "")}`} className="adm-btn adm-btn-ghost">
              <Phone className="h-4 w-4" /> {customer.phone}
            </a>
            {can(user, "SUPPRIMER_CLIENTS") && !orders.length && (
              <ActionForm action={deleteCustomer} confirm={`Supprimer la fiche de ${customer.name} ?`}>
                <input type="hidden" name="id" value={customer.id} />
                <Submit variant="danger">
                  <Trash2 className="h-4 w-4" />
                </Submit>
              </ActionForm>
            )}
          </>
        }
      />

      {seeOrders && (
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Stat label="Commandes" value={orders.length} hint={orders.length - valid.length ? `dont ${orders.length - valid.length} annulée(s)` : undefined} />
          <Stat label="Total dépensé" value={<span className="text-3xl">{formatPrice(spent)}</span>} tone="good" />
          <Stat label="Panier moyen" value={<span className="text-3xl">{formatPrice(valid.length ? spent / valid.length : 0)}</span>} />
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Card title="Coordonnées">
          <ActionForm action={updateCustomer}>
            <input type="hidden" name="id" value={customer.id} />
            <fieldset disabled={!manage}>
              <CustomerFields customer={customer} />
            </fieldset>
            {manage && (
              <div className="mt-5 flex justify-end">
                <Submit>Enregistrer</Submit>
              </div>
            )}
          </ActionForm>
        </Card>

        {seeOrders && (
          <Card title="Historique des commandes" flush>
            {sorted.length ? (
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Commande</th>
                    <th>Statut</th>
                    <th className="num">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((o) => (
                    <tr key={o.id}>
                      <td>
                        <Link href={`/admin/commandes/${o.id}`} className="font-semibold hover:text-forest hover:underline">
                          {o.orderNumber}
                        </Link>
                        <span className="block text-xs text-ink/50">
                          {formatDateTime(o.orderDate)} · {o.items.reduce((n, i) => n + i.quantity, 0)} article(s)
                        </span>
                      </td>
                      <td>
                        <Badge tone={ORDER_STATUS[o.status].tone}>{ORDER_STATUS[o.status].label}</Badge>
                      </td>
                      <td className="num font-medium">{formatPrice(Number(o.totalAmount))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <EmptyState title="Aucune commande" />
            )}
          </Card>
        )}
      </div>
    </>
  );
}
