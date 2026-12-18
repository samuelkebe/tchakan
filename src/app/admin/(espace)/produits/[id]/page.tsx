import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, ImageOff, Pencil, Plus, Star, Trash2, Upload } from "lucide-react";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { Badge, Card, EmptyState, Field, NoAccess, PageHeader, Toggle } from "@/components/admin/ui";
import { ApiError, api, can, getCurrentUser } from "@/lib/admin/api";
import {
  addVariant,
  deleteImage,
  deleteProduct,
  deleteVariant,
  setMainImage,
  updateProduct,
  updateVariant,
  uploadImage,
} from "@/lib/admin/actions/catalog";
import type { Category, Product, Stock, Variant } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";
import { ProductForm } from "../ProductForm";

export const metadata: Metadata = { title: "Produit" };

async function loadProduct(id: string): Promise<Product> {
  if (!/^\d+$/.test(id)) notFound();
  try {
    return await api<Product>(`/products/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
}

function VariantFields({ variant, isNew }: { variant?: Variant; isNew?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Couleur">
        <input name="color" maxLength={50} defaultValue={variant?.color ?? ""} className="adm-input" placeholder="Noir" />
      </Field>
      <Field label="Taille">
        <input name="size" maxLength={50} defaultValue={variant?.size ?? ""} className="adm-input" placeholder="M" />
      </Field>
      <Field label="Prix spécifique (FCFA)" hint="Vide = prix du produit.">
        <input name="priceOverride" type="number" min={0} step={100} defaultValue={variant?.priceOverride ?? ""} className="adm-input" />
      </Field>
      <Field label="Référence">
        <input name="reference" maxLength={100} defaultValue={variant?.reference ?? ""} className="adm-input" placeholder="facultatif" />
      </Field>
      {isNew && (
        <>
          <Field label="Stock initial">
            <input name="initialStock" type="number" min={0} defaultValue={0} className="adm-input" />
          </Field>
          <Field label="Seuil d'alerte">
            <input name="lowStockThreshold" type="number" min={0} defaultValue={5} className="adm-input" />
          </Field>
        </>
      )}
      <div className="sm:col-span-2">
        <Toggle name="available" label="Disponible à la vente" defaultChecked={variant?.available ?? true} />
      </div>
    </div>
  );
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ cree?: string }>;
}) {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_PRODUITS")) return <NoAccess />;
  const seeStock = can(user, "CONSULTER_STOCK");
  const manage = can(user, "GERER_PRODUITS");
  const remove = can(user, "SUPPRIMER_PRODUITS");

  const [product, categories, stocks] = await Promise.all([
    loadProduct((await params).id),
    api<Category[]>("/categories"),
    seeStock ? api<Stock[]>("/stocks") : Promise.resolve([] as Stock[]),
  ]);
  const { cree } = await searchParams;
  const stockByVariant = new Map(stocks.map((s) => [s.variant.id, s]));
  const images = [...product.images].sort((a, b) => Number(b.main) - Number(a.main) || a.displayOrder - b.displayOrder);

  return (
    <>
      <PageHeader
        back={{ href: "/admin/produits", label: "Produits" }}
        title={product.name}
        description={
          <span className="inline-flex flex-wrap items-center gap-2">
            {product.available ? <Badge tone="leaf">En vente</Badge> : <Badge>Masqué</Badge>}
            {product.category?.name ?? "Sans catégorie"} · {formatPrice(Number(product.price))}
          </span>
        }
        actions={
          <>
            {product.available && (
              <Link href={`/boutique/${product.slug}`} target="_blank" className="adm-btn adm-btn-ghost">
                <ExternalLink className="h-4 w-4" /> Voir sur le site
              </Link>
            )}
            {remove && (
              <ActionForm action={deleteProduct} confirm={`Supprimer définitivement « ${product.name} », ses variantes et ses photos ?`}>
                <input type="hidden" name="id" value={product.id} />
                <Submit variant="danger">
                  <Trash2 className="h-4 w-4" /> Supprimer
                </Submit>
              </ActionForm>
            )}
          </>
        }
      />

      {cree && (
        <div className="mb-6 rounded-xl border border-forest/20 bg-mist/50 px-4 py-3 text-sm text-forest">
          Produit créé. Ajoute maintenant ses variantes (couleurs, tailles, stock) et ses photos.
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <Card
            title={`Variantes (${product.variants.length})`}
            flush
            actions={
              manage && (
                <Dialog
                  trigger={
                    <>
                      <Plus className="h-4 w-4" /> Ajouter
                    </>
                  }
                  triggerClassName="adm-btn adm-btn-primary adm-btn-sm"
                  title="Nouvelle variante"
                  description="Une variante = une combinaison couleur × taille, avec son propre stock."
                >
                  <ActionForm action={addVariant}>
                    <input type="hidden" name="productId" value={product.id} />
                    <VariantFields isNew />
                    <div className="mt-5 flex justify-end">
                      <Submit>Ajouter la variante</Submit>
                    </div>
                  </ActionForm>
                </Dialog>
              )
            }
          >
            {product.variants.length ? (
              <div className="overflow-x-auto">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Couleur</th>
                      <th>Taille</th>
                      <th className="num">Prix</th>
                      {seeStock && <th className="num">Stock</th>}
                      <th>Vente</th>
                      {(manage || remove) && <th />}
                    </tr>
                  </thead>
                  <tbody>
                    {product.variants.map((v) => {
                      const stock = stockByVariant.get(v.id);
                      return (
                        <tr key={v.id}>
                          <td className="font-medium">{v.color ?? "—"}</td>
                          <td>{v.size ?? "—"}</td>
                          <td className="num">
                            {formatPrice(Number(v.effectivePrice))}
                            {v.priceOverride !== null && <span className="block text-[0.7rem] text-ink/45">prix spécifique</span>}
                          </td>
                          {seeStock && (
                            <td className="num">
                              {stock ? (
                                <Link
                                  href={`/admin/stock?variante=${v.id}`}
                                  className={stock.outOfStock ? "font-semibold text-red-700" : stock.lowStock ? "font-semibold text-amber-700" : ""}
                                >
                                  {stock.quantity}
                                </Link>
                              ) : (
                                "—"
                              )}
                            </td>
                          )}
                          <td>{v.available ? <Badge tone="leaf">Oui</Badge> : <Badge>Non</Badge>}</td>
                          {(manage || remove) && (
                            <td>
                              <div className="flex justify-end gap-1">
                                {manage && (
                                  <Dialog
                                    trigger={<Pencil className="h-4 w-4" />}
                                    triggerClassName="rounded-md p-1.5 text-ink/55 hover:bg-ink/5 hover:text-ink"
                                    title={`Modifier ${v.label}`}
                                  >
                                    <ActionForm action={updateVariant}>
                                      <input type="hidden" name="id" value={v.id} />
                                      <VariantFields variant={v} />
                                      <div className="mt-5 flex justify-end">
                                        <Submit>Enregistrer</Submit>
                                      </div>
                                    </ActionForm>
                                  </Dialog>
                                )}
                                {remove && (
                                  <ActionForm action={deleteVariant} confirm={`Supprimer la variante « ${v.label} » ?`} quiet>
                                    <input type="hidden" name="id" value={v.id} />
                                    <button type="submit" className="rounded-md p-1.5 text-ink/55 hover:bg-red-50 hover:text-red-700" aria-label={`Supprimer ${v.label}`}>
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </ActionForm>
                                )}
                              </div>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState title="Aucune variante">
                Sans variante, le produit ne peut pas être commandé. Ajoute au moins une couleur ou une taille.
              </EmptyState>
            )}
          </Card>

          <Card title="Informations">
            <ProductForm action={updateProduct} categories={categories} product={product} readOnly={!manage} />
          </Card>
        </div>

        <Card title={`Photos (${images.length})`}>
          {images.length ? (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
              {images.map((img) => (
                <li key={img.id} className="group relative overflow-hidden rounded-lg border border-ink/10 bg-paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt="" className="aspect-square w-full object-cover" />
                  {img.main && (
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2 py-0.5 text-[0.65rem] font-semibold text-cream">
                      <Star className="h-3 w-3 fill-current" /> Principale
                    </span>
                  )}
                  {(manage || remove) && (
                    <div className="absolute inset-x-2 bottom-2 flex justify-end gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                      {manage && !img.main && (
                        <ActionForm action={setMainImage} quiet>
                          <input type="hidden" name="productId" value={product.id} />
                          <input type="hidden" name="id" value={img.id} />
                          <button type="submit" className="rounded-md bg-white/95 p-1.5 text-ink shadow hover:text-forest" title="Définir comme principale" aria-label="Définir comme photo principale">
                            <Star className="h-4 w-4" />
                          </button>
                        </ActionForm>
                      )}
                      {remove && (
                        <ActionForm action={deleteImage} confirm="Supprimer cette photo ?" quiet>
                          <input type="hidden" name="productId" value={product.id} />
                          <input type="hidden" name="id" value={img.id} />
                          <button type="submit" className="rounded-md bg-white/95 p-1.5 text-red-700 shadow hover:bg-red-600 hover:text-white" title="Supprimer" aria-label="Supprimer la photo">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </ActionForm>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid place-items-center rounded-lg border border-dashed border-ink/15 py-10 text-center text-sm text-ink/55">
              <ImageOff className="mb-2 h-6 w-6 text-ink/30" />
              Pas encore de photo : le site affiche un visuel « Photo à venir ».
            </div>
          )}

          {manage && (
            <ActionForm action={uploadImage} resetOnSuccess className="mt-5 border-t border-ink/[0.07] pt-5">
              <input type="hidden" name="productId" value={product.id} />
              <Field label="Ajouter une photo" hint="JPG, PNG ou WebP, 8 Mo maximum. Stockée sur Cloudinary.">
                <input
                  name="file"
                  type="file"
                  accept="image/*"
                  required
                  className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:font-semibold file:text-cream hover:file:bg-forest"
                />
              </Field>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <Toggle name="main" label="Photo principale" defaultChecked={!images.length} />
                <Submit size="sm">
                  <Upload className="h-4 w-4" /> Envoyer
                </Submit>
              </div>
            </ActionForm>
          )}
        </Card>
      </div>
    </>
  );
}
