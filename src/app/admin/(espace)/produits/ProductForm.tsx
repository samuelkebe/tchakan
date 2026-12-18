import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Field, Toggle } from "@/components/admin/ui";
import type { ActionState } from "@/lib/admin/action-utils";
import type { Category, Product } from "@/lib/admin/types";

/** Fiche produit (création et modification). */
export function ProductForm({
  action,
  categories,
  product,
  readOnly = false,
}: {
  action: (p: ActionState, fd: FormData) => Promise<ActionState>;
  categories: Category[];
  product?: Product;
  readOnly?: boolean;
}) {
  return (
    <ActionForm action={action}>
      {product && <input type="hidden" name="id" value={product.id} />}
      <fieldset disabled={readOnly} className="grid gap-4 md:grid-cols-2">
        <Field label="Nom" className="md:col-span-2">
          <input name="name" required maxLength={255} defaultValue={product?.name} className="adm-input" placeholder="Hoodie TCHAKAN Identité" />
        </Field>
        <Field label="Prix de base (FCFA)">
          <input name="price" type="number" min={0} step={100} required defaultValue={product ? Number(product.price) : undefined} className="adm-input" />
        </Field>
        <Field label="Catégorie">
          <select name="categoryId" defaultValue={product?.category?.id ?? ""} className="adm-input">
            <option value="">— Aucune —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
                {c.active ? "" : " (masquée)"}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Référence interne">
          <input name="reference" maxLength={100} defaultValue={product?.reference ?? ""} className="adm-input" placeholder="facultatif" />
        </Field>
        <Field label="Adresse de la page" hint="Laisse vide pour la générer depuis le nom.">
          <input
            name="slug"
            maxLength={255}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            title="Minuscules, chiffres et tirets"
            defaultValue={product?.slug ?? ""}
            className="adm-input font-mono text-sm"
            placeholder="hoodie-tchakan-identite"
          />
        </Field>
        <Field label="Description" hint="Le premier paragraphe sert d'accroche ; sépare les paragraphes par une ligne vide." className="md:col-span-2">
          <textarea name="description" defaultValue={product?.description ?? ""} className="adm-input min-h-40" />
        </Field>
        <div className="md:col-span-2">
          <Toggle name="available" label="En vente sur le site" hint="Décoche pour masquer le produit sans le supprimer." defaultChecked={product?.available ?? true} />
        </div>
      </fieldset>
      {!readOnly && (
        <div className="mt-5 flex justify-end">
          <Submit>{product ? "Enregistrer" : "Créer le produit"}</Submit>
        </div>
      )}
    </ActionForm>
  );
}
