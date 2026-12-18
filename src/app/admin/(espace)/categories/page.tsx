import type { Metadata } from "next";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { Badge, Card, EmptyState, Field, NoAccess, PageHeader, Toggle } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { createCategory, deleteCategory, updateCategory } from "@/lib/admin/actions/catalog";
import type { Category, Product } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Catégories" };

function CategoryFields({ category }: { category?: Category }) {
  return (
    <div className="space-y-4">
      <Field label="Nom">
        <input name="name" required maxLength={255} defaultValue={category?.name} className="adm-input" />
      </Field>
      <Field label="Adresse" hint="Utilisée dans les liens du site (/boutique?categorie=…). Vide = générée depuis le nom.">
        <input
          name="slug"
          maxLength={100}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          title="Minuscules, chiffres et tirets"
          defaultValue={category?.slug}
          className="adm-input font-mono text-sm"
        />
      </Field>
      <Field label="Description">
        <textarea name="description" defaultValue={category?.description ?? ""} className="adm-input" />
      </Field>
      <Toggle name="active" label="Visible sur le site" defaultChecked={category?.active ?? true} />
    </div>
  );
}

export default async function CategoriesPage() {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_PRODUITS")) return <NoAccess />;
  const manage = can(user, "GERER_PRODUITS");
  const remove = can(user, "SUPPRIMER_PRODUITS");
  const [categories, products] = await Promise.all([api<Category[]>("/categories"), api<Product[]>("/products")]);

  return (
    <>
      <PageHeader
        title="Catégories"
        description="Les rayons de la boutique. Le visuel et l'accroche de chaque catégorie restent définis dans le site."
        actions={
          manage && (
            <Dialog
              trigger={
                <>
                  <Plus className="h-4 w-4" /> Nouvelle catégorie
                </>
              }
              title="Nouvelle catégorie"
            >
              <ActionForm action={createCategory}>
                <CategoryFields />
                <div className="mt-5 flex justify-end">
                  <Submit>Créer</Submit>
                </div>
              </ActionForm>
            </Dialog>
          )
        }
      />
      <Card flush className="max-w-4xl">
        {categories.length ? (
          <table className="adm-table">
            <thead>
              <tr>
                <th>Catégorie</th>
                <th className="num">Produits</th>
                <th>Site</th>
                {(manage || remove) && <th />}
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => {
                const count = products.filter((p) => p.category?.id === c.id).length;
                return (
                  <tr key={c.id}>
                    <td>
                      <span className="font-semibold">{c.name}</span>
                      <span className="block font-mono text-xs text-ink/50">{c.slug}</span>
                    </td>
                    <td className="num">
                      <Link href={`/admin/produits?categorie=${c.slug}`} className="hover:text-forest hover:underline">
                        {count}
                      </Link>
                    </td>
                    <td>{c.active ? <Badge tone="leaf">Visible</Badge> : <Badge>Masquée</Badge>}</td>
                    {(manage || remove) && (
                      <td>
                        <div className="flex justify-end gap-1">
                          {manage && (
                            <Dialog
                              trigger={<Pencil className="h-4 w-4" />}
                              triggerClassName="rounded-md p-1.5 text-ink/55 hover:bg-ink/5 hover:text-ink"
                              title={`Modifier ${c.name}`}
                            >
                              <ActionForm action={updateCategory}>
                                <input type="hidden" name="id" value={c.id} />
                                <CategoryFields category={c} />
                                <div className="mt-5 flex justify-end">
                                  <Submit>Enregistrer</Submit>
                                </div>
                              </ActionForm>
                            </Dialog>
                          )}
                          {remove && count > 0 && (
                            <span
                              className="cursor-not-allowed rounded-md p-1.5 text-ink/25"
                              title="Déplace ou supprime d'abord les produits de cette catégorie"
                            >
                              <Trash2 className="h-4 w-4" />
                            </span>
                          )}
                          {remove && count === 0 && (
                            <ActionForm action={deleteCategory} quiet confirm={`Supprimer la catégorie « ${c.name} » ?`}>
                              <input type="hidden" name="id" value={c.id} />
                              <button type="submit" className="rounded-md p-1.5 text-ink/55 hover:bg-red-50 hover:text-red-700" aria-label={`Supprimer ${c.name}`}>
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
        ) : (
          <EmptyState title="Aucune catégorie" />
        )}
      </Card>
    </>
  );
}
