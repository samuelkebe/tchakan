import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle, Phone } from "lucide-react";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { Badge, Card, Field, NoAccess, PageHeader } from "@/components/admin/ui";
import { ApiError, api, can, getCurrentUser } from "@/lib/admin/api";
import { advanceOrder, cancelOrder, confirmOrder, revertConfirmation } from "@/lib/admin/actions/orders";
import { NEXT_STEPS, ORDER_FLOW, ORDER_STATUS, formatDateTime, whatsappLink } from "@/lib/admin/labels";
import type { Order } from "@/lib/admin/types";
import { cn, formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Commande" };

async function loadOrder(id: string): Promise<Order> {
  if (!/^\d+$/.test(id)) notFound();
  try {
    return await api<Order>(`/orders/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
}

function Timeline({ order }: { order: Order }) {
  const dates: Partial<Record<string, string | null>> = {
    PENDING_CONFIRMATION: order.orderDate,
    CONFIRMED: order.confirmedAt,
    SHIPPED: order.shippedAt,
    DELIVERED: order.deliveredAt,
  };
  const reached = ORDER_FLOW.indexOf(order.status);
  return (
    <ol className="grid grid-cols-3 gap-y-4 sm:grid-cols-6">
      {ORDER_FLOW.map((status, i) => {
        const done = order.status !== "CANCELLED" && i <= reached;
        return (
          <li key={status} className="relative pr-2">
            <div className="flex items-center">
              <span
                className={cn(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 text-[0.65rem] font-bold",
                  done ? "border-forest bg-forest text-cream" : "border-ink/15 bg-white text-ink/35",
                  i === reached && order.status !== "CANCELLED" && "ring-4 ring-mist",
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              {i < ORDER_FLOW.length - 1 && <span className={cn("ml-1 h-0.5 flex-1", done && i < reached ? "bg-forest" : "bg-ink/10")} />}
            </div>
            <p className={cn("mt-2 text-xs font-semibold", done ? "text-ink" : "text-ink/45")}>{ORDER_STATUS[status].label}</p>
            {dates[status] && done && <p className="text-[0.7rem] text-ink/50">{formatDateTime(dates[status])}</p>}
          </li>
        );
      })}
    </ol>
  );
}

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_COMMANDES")) return <NoAccess />;
  const order = await loadOrder((await params).id);

  const manage = can(user, "GERER_COMMANDES");
  const cancellable = can(user, "ANNULER_COMMANDES") && !["DELIVERED", "CANCELLED"].includes(order.status);
  const steps = NEXT_STEPS[order.status] ?? [];
  const { customer } = order;
  const firstName = customer.name.split(" ")[0];
  const whatsappMessage =
    order.status === "PENDING_CONFIRMATION"
      ? `Bonjour ${firstName}, ici TCHAKAN. Nous avons bien reçu ta commande ${order.orderNumber} (${formatPrice(Number(order.totalAmount))}). Peux-tu nous confirmer l'adresse et le créneau de livraison ?`
      : `Bonjour ${firstName}, ici TCHAKAN, au sujet de ta commande ${order.orderNumber}.`;

  return (
    <>
      <PageHeader
        back={{ href: "/admin/commandes", label: "Commandes" }}
        title={order.orderNumber}
        description={
          <span className="inline-flex flex-wrap items-center gap-2">
            <Badge tone={ORDER_STATUS[order.status].tone}>{ORDER_STATUS[order.status].label}</Badge>
            Passée le {formatDateTime(order.orderDate)}
            {order.stockReserved && <span className="text-forest">· stock réservé</span>}
          </span>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          {order.status === "CANCELLED" ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
              <p className="font-semibold">Commande annulée le {formatDateTime(order.cancelledAt)}</p>
              {order.cancellationReason && <p className="mt-1">Motif : {order.cancellationReason}</p>}
            </div>
          ) : (
            <Card>
              <Timeline order={order} />
            </Card>
          )}

          <Card title="Articles" flush>
            <div className="overflow-x-auto">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Produit</th>
                    <th>Variante</th>
                    <th className="num">Prix</th>
                    <th className="num">Qté</th>
                    <th className="num">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <Link href={`/admin/produits/${item.variant.productId}`} className="font-medium hover:text-forest hover:underline">
                          {item.variant.productName}
                        </Link>
                      </td>
                      <td className="text-ink/70">{[item.variant.color, item.variant.size].filter(Boolean).join(" · ") || "—"}</td>
                      <td className="num">{formatPrice(Number(item.unitPrice))}</td>
                      <td className="num">{item.quantity}</td>
                      <td className="num font-medium">{formatPrice(Number(item.totalPrice))}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={4} className="px-4 py-3 text-right text-sm font-semibold">
                      Total
                    </td>
                    <td className="num px-4 py-3 font-condensed text-xl">{formatPrice(Number(order.totalAmount))}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>

          {(order.customerNotes || order.adminNotes) && (
            <div className="grid gap-6 md:grid-cols-2">
              {order.customerNotes && (
                <Card title="Note du client">
                  <p className="whitespace-pre-line text-sm text-ink/80">{order.customerNotes}</p>
                </Card>
              )}
              {order.adminNotes && (
                <Card title="Note interne">
                  <p className="whitespace-pre-line text-sm text-ink/80">{order.adminNotes}</p>
                </Card>
              )}
            </div>
          )}
        </div>

        <aside className="space-y-6">
          {(manage || cancellable) && order.status !== "CANCELLED" && order.status !== "DELIVERED" && (
            <Card title="Traiter la commande">
              <div className="space-y-3">
                {manage && order.status === "PENDING_CONFIRMATION" && (
                  <ActionForm action={confirmOrder}>
                    <input type="hidden" name="id" value={order.id} />
                    <Submit className="w-full">Confirmer et réserver le stock</Submit>
                    <p className="mt-2 text-xs text-ink/55">À faire après l&apos;appel au client. Le stock des articles est déduit.</p>
                  </ActionForm>
                )}

                {manage && steps.length > 0 && (
                  <ActionForm action={advanceOrder}>
                    <input type="hidden" name="id" value={order.id} />
                    <Field label="Note interne (facultatif)">
                      <textarea name="adminNotes" className="adm-input min-h-16" defaultValue={order.adminNotes ?? ""} />
                    </Field>
                    <div className="mt-3 grid gap-2">
                      {steps.map((s, i) => (
                        <Submit key={s.status} name="status" value={s.status} variant={i === 0 ? "primary" : "ghost"} className="w-full">
                          {s.label}
                        </Submit>
                      ))}
                    </div>
                  </ActionForm>
                )}

                {manage && order.status === "CONFIRMED" && (
                  <ActionForm action={revertConfirmation} confirm="Remettre la commande « à confirmer » et rendre le stock réservé ?">
                    <input type="hidden" name="id" value={order.id} />
                    <Submit variant="ghost" size="sm" className="w-full">
                      Annuler la confirmation
                    </Submit>
                  </ActionForm>
                )}

                {cancellable && (
                  <Dialog
                    trigger="Annuler la commande"
                    triggerClassName="adm-btn adm-btn-danger adm-btn-sm w-full"
                    title={`Annuler ${order.orderNumber}`}
                    description={order.stockReserved ? "Le stock réservé sera remis en vente." : undefined}
                  >
                    <ActionForm action={cancelOrder}>
                      <input type="hidden" name="id" value={order.id} />
                      <Field label="Motif">
                        <textarea name="reason" className="adm-input" placeholder="Client injoignable, rupture, annulation demandée…" />
                      </Field>
                      <div className="mt-4 flex justify-end">
                        <Submit variant="danger">Annuler la commande</Submit>
                      </div>
                    </ActionForm>
                  </Dialog>
                )}
              </div>
            </Card>
          )}

          <Card title="Client">
            <p className="font-semibold">
              {can(user, "CONSULTER_CLIENTS") ? (
                <Link href={`/admin/clients/${customer.id}`} className="hover:text-forest hover:underline">
                  {customer.name}
                </Link>
              ) : (
                customer.name
              )}
            </p>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-xs text-ink/50">Téléphone</dt>
                <dd>{customer.phone}</dd>
              </div>
              {(customer.city || customer.district || customer.address) && (
                <div>
                  <dt className="text-xs text-ink/50">Livraison</dt>
                  <dd>
                    {[customer.district, customer.city].filter(Boolean).join(", ")}
                    {customer.address && <span className="block text-ink/70">{customer.address}</span>}
                  </dd>
                </div>
              )}
              {customer.email && (
                <div>
                  <dt className="text-xs text-ink/50">E-mail</dt>
                  <dd>{customer.email}</dd>
                </div>
              )}
            </dl>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={whatsappLink(customer.phone, whatsappMessage)} target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn-sm bg-whatsapp text-white hover:opacity-90">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a href={`tel:${customer.phone.replace(/\s/g, "")}`} className="adm-btn adm-btn-ghost adm-btn-sm">
                <Phone className="h-4 w-4" /> Appeler
              </a>
            </div>
          </Card>
        </aside>
      </div>
    </>
  );
}
