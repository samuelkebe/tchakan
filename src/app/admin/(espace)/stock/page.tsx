import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftRight, Search, SlidersHorizontal } from "lucide-react";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { Badge, Card, EmptyState, Field, FilterTabs, NoAccess, PageHeader } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { createMovement, updateStockSettings } from "@/lib/admin/actions/stock";
import { MOVEMENT, formatDateTime, timestamp } from "@/lib/admin/labels";
import type { MovementType, Stock, StockMovement } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Stock" };

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const variantName = (s: Stock | StockMovement) => [s.variant.color, s.variant.size].filter(Boolean).join(" · ") || "Modèle unique";

function MovementForm({ stock }: { stock: Stock }) {
  return (
    <ActionForm action={createMovement}>
      <input type="hidden" name="variantId" value={stock.variant.id} />
      <p className="mb-4 rounded-lg bg-paper px-3 py-2 text-sm">
        Stock actuel : <strong className="tabular-nums">{stock.quantity}</strong>
      </p>
      <fieldset className="mb-4">
        <legend className="adm-label">Type de mouvement</legend>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(MOVEMENT) as MovementType[]).map((type, i) => (
            <label key={type} className="flex cursor-pointer items-start gap-2 rounded-lg border border-ink/15 p-3 text-sm has-[:checked]:border-forest has-[:checked]:bg-mist/40">
              <input type="radio" name="type" value={type} defaultChecked={i === 0} className="mt-0.5 accent-[var(--color-forest)]" />
              <span>
                <span className="font-semibold">{MOVEMENT[type].label}</span>
                <span className="block text-xs text-ink/55">
                  {type === "IN" && "Réception de marchandise"}
                  {type === "RETURN" && "Article rendu par un client"}
                  {type === "OUT" && "Perte, casse, don…"}
                  {type === "ADJUSTMENT" && "Fixe la quantité comptée"}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Quantité" hint="Pour un inventaire : la quantité réellement comptée.">
          <input name="quantity" type="number" min={0} required className="adm-input" />
        </Field>
        <Field label="Réf. commande (facultatif)">
          <input name="orderReference" maxLength={50} className="adm-input" placeholder="CMD-…" />
        </Field>
        <Field label="Motif" className="sm:col-span-2">
          <input name="reason" className="adm-input" placeholder="Réassort fournisseur, inventaire du mois…" />
        </Field>
      </div>
      <div className="mt-5 flex justify-end">
        <Submit>Enregistrer le mouvement</Submit>
      </div>
    </ActionForm>
  );
}

export default async function StockPage({
  searchParams,
}: {
  searchParams: Promise<{ filtre?: string; q?: string; variante?: string }>;
}) {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_STOCK")) return <NoAccess />;
  const manage = can(user, "GERER_STOCK");
  const { filtre = "all", q = "", variante } = await searchParams;
  const variantId = variante && /^\d+$/.test(variante) ? Number(variante) : null;

  const [stocks, movements] = await Promise.all([
    api<Stock[]>("/stocks"),
    api<StockMovement[]>(variantId ? `/stock-movements?variantId=${variantId}` : "/stock-movements"),
  ]);

  const query = normalize(q.trim());
  const shown = stocks
    .filter((s) => (filtre === "low" ? s.lowStock : filtre === "out" ? s.outOfStock : true))
    .filter((s) => !variantId || s.variant.id === variantId)
    .filter((s) => !query || normalize(`${s.variant.productName} ${variantName(s)}`).includes(query))
    .sort((a, b) => a.variant.productName.localeCompare(b.variant.productName, "fr") || variantName(a).localeCompare(variantName(b), "fr"));
  const recent = [...movements].sort((a, b) => timestamp(b.movementDate) - timestamp(a.movementDate)).slice(0, 25);
  const units = stocks.reduce((n, s) => n + s.quantity, 0);
  const selected = variantId ? stocks.find((s) => s.variant.id === variantId) : undefined;

  const href = (key: string) => `/admin/stock?${new URLSearchParams({ filtre: key, ...(q ? { q } : {}) })}`;

  return (
    <>
      <PageHeader
        title="Stock"
        description={`${units} article${units > 1 ? "s" : ""} en stock sur ${stocks.length} variante${stocks.length > 1 ? "s" : ""}. Les commandes confirmées déduisent le stock automatiquement.`}
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <FilterTabs
          active={variantId ? "" : filtre}
          items={[
            { key: "all", label: "Tout", href: href("all"), count: stocks.length },
            { key: "low", label: "Stock bas", href: href("low"), count: stocks.filter((s) => s.lowStock).length },
            { key: "out", label: "Rupture", href: href("out"), count: stocks.filter((s) => s.outOfStock).length },
          ]}
        />
        <form className="relative mb-4 w-full sm:w-64" role="search">
          <input type="hidden" name="filtre" value={filtre} />
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input name="q" defaultValue={q} placeholder="Produit, couleur, taille" className="adm-input pl-9" aria-label="Rechercher une variante" />
        </form>
      </div>

      {selected && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-forest/20 bg-mist/40 px-4 py-2.5 text-sm">
          <span>
            Variante : <strong>{selected.variant.productName}</strong> — {variantName(selected)}
          </span>
          <Link href="/admin/stock" className="font-medium text-forest hover:underline">
            Voir tout le stock
          </Link>
        </div>
      )}

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card flush>
          {shown.length ? (
            <div className="overflow-x-auto">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Produit</th>
                    <th>Variante</th>
                    <th className="num">Quantité</th>
                    <th className="num">Seuil</th>
                    <th>État</th>
                    {manage && <th />}
                  </tr>
                </thead>
                <tbody>
                  {shown.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <Link href={`/admin/produits/${s.variant.productId}`} className="font-medium hover:text-forest hover:underline">
                          {s.variant.productName}
                        </Link>
                      </td>
                      <td>
                        <Link href={`/admin/stock?variante=${s.variant.id}`} className="text-ink/75 hover:text-forest hover:underline">
                          {variantName(s)}
                        </Link>
                      </td>
                      <td className="num text-base font-semibold">{s.quantity}</td>
                      <td className="num text-ink/55">{s.lowStockThreshold}</td>
                      <td>
                        {s.outOfStock ? <Badge tone="red">Rupture</Badge> : s.lowStock ? <Badge tone="amber">Stock bas</Badge> : <Badge tone="leaf">OK</Badge>}
                        {!s.variant.available && <span className="ml-1.5 text-xs text-ink/45">hors vente</span>}
                      </td>
                      {manage && (
                        <td>
                          <div className="flex justify-end gap-1">
                            <Dialog
                              trigger={
                                <>
                                  <ArrowLeftRight className="h-3.5 w-3.5" /> Mouvement
                                </>
                              }
                              triggerClassName="adm-btn adm-btn-ghost adm-btn-sm"
                              title={`${s.variant.productName} — ${variantName(s)}`}
                              description="Entrée, sortie, retour ou inventaire."
                            >
                              <MovementForm stock={s} />
                            </Dialog>
                            <Dialog
                              trigger={<SlidersHorizontal className="h-4 w-4" />}
                              triggerClassName="rounded-md p-1.5 text-ink/55 hover:bg-ink/5 hover:text-ink"
                              title="Seuils d'alerte"
                              description={`${s.variant.productName} — ${variantName(s)}`}
                            >
                              <ActionForm action={updateStockSettings}>
                                <input type="hidden" name="id" value={s.id} />
                                <div className="grid gap-4 sm:grid-cols-2">
                                  <Field label="Seuil de stock bas" hint="Alerte quand la quantité descend à ce niveau.">
                                    <input name="lowStockThreshold" type="number" min={0} defaultValue={s.lowStockThreshold} className="adm-input" />
                                  </Field>
                                  <Field label="Quantité de réassort" hint="Quantité conseillée à recommander.">
                                    <input name="reorderQuantity" type="number" min={0} defaultValue={s.reorderQuantity} className="adm-input" />
                                  </Field>
                                </div>
                                <div className="mt-5 flex justify-end">
                                  <Submit>Enregistrer</Submit>
                                </div>
                              </ActionForm>
                            </Dialog>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState title="Rien à afficher">
              {filtre === "out" ? "Aucune rupture de stock." : filtre === "low" ? "Aucune variante sous son seuil." : "Aucune variante ne correspond."}
            </EmptyState>
          )}
        </Card>

        <Card title={selected ? "Historique de la variante" : "Derniers mouvements"} flush>
          {recent.length ? (
            <ul className="divide-y divide-ink/[0.06]">
              {recent.map((m) => (
                <li key={m.id} className="flex items-start gap-3 px-5 py-3">
                  <Badge tone={MOVEMENT[m.type].tone}>{MOVEMENT[m.type].label}</Badge>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {m.variant.productName} <span className="font-normal text-ink/55">— {variantName(m)}</span>
                    </p>
                    <p className="truncate text-xs text-ink/50">
                      {formatDateTime(m.movementDate)}
                      {m.reason ? ` · ${m.reason}` : ""}
                      {m.orderReference ? ` · ${m.orderReference}` : ""}
                    </p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">
                    {MOVEMENT[m.type].sign}
                    {m.quantity}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Aucun mouvement" />
          )}
        </Card>
      </div>
    </>
  );
}
