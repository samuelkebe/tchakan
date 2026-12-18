import type { Metadata } from "next";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Badge, Card, Field, PageHeader } from "@/components/admin/ui";
import { getCurrentUser } from "@/lib/admin/api";
import { changePassword } from "@/lib/admin/actions/auth";
import { formatDate, formatDateTime } from "@/lib/admin/labels";

export const metadata: Metadata = { title: "Mon compte" };

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ obligatoire?: string }> }) {
  const user = await getCurrentUser();
  const { obligatoire } = await searchParams;

  return (
    <>
      <PageHeader title="Mon compte" description={`${user.prenom} ${user.nom} · ${user.login}`} />

      <div className="grid max-w-5xl gap-6 lg:grid-cols-2">
        <Card title="Changer de mot de passe">
          {obligatoire && user.changementMotDePasseRequis && (
            <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
              Ton mot de passe actuel est provisoire : choisis-en un personnel pour continuer.
            </p>
          )}
          <ActionForm action={changePassword} resetOnSuccess>
            <div className="space-y-4">
              <Field label="Mot de passe actuel">
                <input name="ancienMotDePasse" type="password" required autoComplete="current-password" className="adm-input" />
              </Field>
              <Field label="Nouveau mot de passe">
                <input name="nouveauMotDePasse" type="password" required autoComplete="new-password" maxLength={100} className="adm-input" />
              </Field>
              <Field label="Confirmation">
                <input name="confirmation" type="password" required autoComplete="new-password" maxLength={100} className="adm-input" />
              </Field>
            </div>
            <div className="mt-5 flex justify-end">
              <Submit>Modifier le mot de passe</Submit>
            </div>
          </ActionForm>
        </Card>

        <Card title="Mes informations">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
            <dt className="text-ink/55">E-mail</dt>
            <dd>{user.email}</dd>
            <dt className="text-ink/55">Téléphone</dt>
            <dd>{user.telephone ?? "—"}</dd>
            <dt className="text-ink/55">Profils</dt>
            <dd className="flex flex-wrap gap-1">
              {user.profils.map((p) => (
                <Badge key={p} tone={p === "SUPER_ADMIN" ? "forest" : "neutral"}>
                  {p.replace(/_/g, " ").toLowerCase()}
                </Badge>
              ))}
            </dd>
            <dt className="text-ink/55">Dernière connexion</dt>
            <dd>{formatDateTime(user.dateDerniereConnexion)}</dd>
            <dt className="text-ink/55">Mot de passe valable jusqu&apos;au</dt>
            <dd>{user.dateExpirationMotDePasse ? formatDate(user.dateExpirationMotDePasse) : "Sans expiration"}</dd>
          </dl>
        </Card>
      </div>
    </>
  );
}
