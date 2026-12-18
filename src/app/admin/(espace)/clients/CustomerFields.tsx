import { Field } from "@/components/admin/ui";
import type { Customer } from "@/lib/admin/types";

export function CustomerFields({ customer }: { customer?: Customer }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Nom complet" className="sm:col-span-2">
        <input name="name" required maxLength={255} defaultValue={customer?.name} className="adm-input" />
      </Field>
      <Field label="Téléphone">
        <input name="phone" type="tel" required maxLength={50} defaultValue={customer?.phone} className="adm-input" placeholder="07 00 00 00 00" />
      </Field>
      <Field label="E-mail">
        <input name="email" type="email" maxLength={100} defaultValue={customer?.email ?? ""} className="adm-input" />
      </Field>
      <Field label="Ville">
        <input name="city" maxLength={100} defaultValue={customer?.city ?? ""} className="adm-input" placeholder="Abidjan" />
      </Field>
      <Field label="Commune / quartier">
        <input name="district" maxLength={100} defaultValue={customer?.district ?? ""} className="adm-input" placeholder="Cocody" />
      </Field>
      <Field label="Adresse" className="sm:col-span-2">
        <textarea name="address" defaultValue={customer?.address ?? ""} className="adm-input min-h-16" placeholder="Repères pour le livreur" />
      </Field>
      <Field label="Pays">
        <input name="country" maxLength={100} defaultValue={customer?.country ?? ""} className="adm-input" placeholder="Côte d'Ivoire" />
      </Field>
    </div>
  );
}
