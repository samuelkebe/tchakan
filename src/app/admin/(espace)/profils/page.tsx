import type { Metadata } from "next";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { Badge, Card, Field, NoAccess, PageHeader, Toggle } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { deleteProfile, saveProfile, updatePolicy } from "@/lib/admin/actions/security";
import type { AccessProfile, AccountPolicy, Feature, User } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Profils & sécurité" };

const GROUPS: { title: string; url: string }[] = [
  { title: "Accueil", url: "/admin" },
  { title: "Commandes", url: "/admin/commandes" },
  { title: "Produits & catégories", url: "/admin/produits" },
  { title: "Stock", url: "/admin/stock" },
  { title: "Clients", url: "/admin/clients" },
  { title: "Administration", url: "" },
];

function groupOf(f: Feature): string {
  return GROUPS.find((g) => g.url && g.url === f.pageUrl)?.title ?? "Administration";
}

function ProfileFields({
  profile,
  features,
  policies,
}: {
  profile?: AccessProfile;
  features: Feature[];
  policies: AccountPolicy[];
}) {
  const owned = new Set(profile?.fonctionnalites.map((f) => f.code) ?? []);
  const locked = profile?.code === "SUPER_ADMIN";
  return (
    <>
      {profile && <input type="hidden" name="id" value={profile.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Libellé">
          <input name="libelle" required maxLength={150} defaultValue={profile?.libelle} className="adm-input" placeholder="Vendeur boutique" />
        </Field>
        <Field label="Code" hint="Majuscules, chiffres et souligné.">
          <input
            name="code"
            required
            maxLength={50}
            pattern="[A-Za-z0-9_]+"
            defaultValue={profile?.code}
            readOnly={locked}
            className="adm-input font-mono uppercase"
            placeholder="VENDEUR"
          />
        </Field>
        <Field label="Description" className="sm:col-span-2">
          <input name="description" maxLength={500} defaultValue={profile?.description ?? ""} className="adm-input" />
        </Field>
        <Field label="Stratégie de mot de passe">
          <select name="strategieCompteId" defaultValue={profile?.strategieCompte?.id ?? ""} className="adm-input">
            <option value="">Par défaut</option>
            {policies.map((p) => (
              <option key={p.id} value={p.id}>
                {p.libelle} — {p.longueurMinimale} caractères min.
              </option>
            ))}
          </select>
        </Field>
        <Field label="Page d'accueil">
          <select name="fonctionnaliteAccueil" defaultValue={profile?.fonctionnaliteAccueil?.code ?? "TABLEAU_DE_BORD"} className="adm-input">
            {features
              .filter((f) => f.pageUrl)
              .map((f) => (
                <option key={f.code} value={f.code}>
                  {f.libelle} ({f.pageUrl})
                </option>
              ))}
          </select>
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="adm-label">Droits</legend>
        <div className="grid gap-4 md:grid-cols-2">
          {GROUPS.map((g) => {
            const items = features.filter((f) => groupOf(f) === g.title);
            if (!items.length) return null;
            return (
              <div key={g.title} className="rounded-lg border border-ink/10 p-3">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-ink/55">{g.title}</p>
                <div className="space-y-1.5">
                  {items.map((f) => (
                    <label key={f.code} className="flex cursor-pointer items-start gap-2 text-sm">
                      <input
                        type="checkbox"
                        name="fonctionnalites"
                        value={f.code}
                        defaultChecked={locked || owned.has(f.code)}
                        className="mt-0.5 accent-[var(--color-forest)]"
                      />
                      <span>
                        {f.libelle}
                        {f.description && <span className="block text-xs text-ink/50">{f.description}</span>}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <Toggle name="actif" label="Profil actif" defaultChecked={profile?.statutActif ?? true} />
      </div>
      <div className="mt-5 flex justify-end">
        <Submit>{profile ? "Enregistrer" : "Créer le profil"}</Submit>
      </div>
    </>
  );
}

function PolicyCard({ policy, editable }: { policy: AccountPolicy; editable: boolean }) {
  const fields: { name: string; label: string; value: number; min: number; max: number; hint?: string }[] = [
    { name: "longueurMinimale", label: "Longueur minimale", value: policy.longueurMinimale, min: 8, max: 128 },
    { name: "nbMajuscules", label: "Majuscules", value: policy.nbMajuscules, min: 0, max: 20 },
    { name: "nbChiffres", label: "Chiffres", value: policy.nbChiffres, min: 0, max: 20 },
    { name: "nbCaracteresSpeciaux", label: "Caractères spéciaux", value: policy.nbCaracteresSpeciaux, min: 0, max: 20 },
    { name: "nbTentativesMax", label: "Échecs avant verrouillage", value: policy.nbTentativesMax, min: 0, max: 100, hint: "0 = jamais" },
    { name: "dureeVerrouillageMinutes", label: "Verrouillage (min)", value: policy.dureeVerrouillage, min: 0, max: 10080 },
    { name: "dureeValiditeJours", label: "Validité (jours)", value: policy.dureeValiditeJours, min: 0, max: 3650, hint: "0 = illimitée" },
    { name: "dureeAlerteJours", label: "Alerte avant expiration (j)", value: policy.dureeAlerteJours, min: 0, max: 365 },
  ];
  return (
    <Card title={policy.libelle === "DEFAUT" ? "Stratégie par défaut" : policy.libelle === "RENFORCEE" ? "Stratégie renforcée" : policy.libelle}>
      <ActionForm action={updatePolicy}>
        <input type="hidden" name="id" value={policy.id} />
        <fieldset disabled={!editable} className="grid grid-cols-2 gap-3">
          {fields.map((f) => (
            <Field key={f.name} label={f.label} hint={f.hint}>
              <input name={f.name} type="number" min={f.min} max={f.max} defaultValue={f.value} className="adm-input" />
            </Field>
          ))}
        </fieldset>
        {editable && (
          <div className="mt-4 flex justify-end">
            <Submit size="sm">Enregistrer</Submit>
          </div>
        )}
      </ActionForm>
    </Card>
  );
}

export default async function ProfilesPage() {
  const user: User = await getCurrentUser();
  if (!can(user, "GERER_PROFILS")) return <NoAccess />;
  const [profiles, features, policies] = await Promise.all([
    api<AccessProfile[]>("/access-profiles"),
    api<Feature[]>("/features"),
    api<AccountPolicy[]>("/account-policies"),
  ]);
  const activeFeatures = features.filter((f) => f.actif);

  return (
    <>
      <PageHeader
        title="Profils & sécurité"
        description="Un profil regroupe des droits ; chaque utilisateur reçoit un ou plusieurs profils."
        actions={
          <Dialog
            trigger={
              <>
                <Plus className="h-4 w-4" /> Nouveau profil
              </>
            }
            title="Nouveau profil d'accès"
            wide
          >
            <ActionForm action={saveProfile}>
              <ProfileFields features={activeFeatures} policies={policies} />
            </ActionForm>
          </Dialog>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {profiles.map((p) => {
          const locked = p.code === "SUPER_ADMIN";
          return (
            <section key={p.id} className="adm-card flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{p.libelle}</h2>
                  <p className="font-mono text-xs text-ink/50">{p.code}</p>
                </div>
                {p.statutActif ? <Badge tone={locked ? "forest" : "leaf"}>Actif</Badge> : <Badge>Inactif</Badge>}
              </div>
              {p.description && <p className="mt-2 text-sm text-ink/65">{p.description}</p>}
              <p className="mt-3 text-xs text-ink/55">
                {p.fonctionnalites.length} droit{p.fonctionnalites.length > 1 ? "s" : ""} · mot de passe {p.strategieCompte?.libelle.toLowerCase() ?? "par défaut"}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {[...p.fonctionnalites]
                  .sort((a, b) => a.libelle.localeCompare(b.libelle, "fr"))
                  .slice(0, 6)
                  .map((f) => (
                    <span key={f.code} className="rounded bg-ink/[0.05] px-1.5 py-0.5 text-[0.7rem] text-ink/70">
                      {f.libelle}
                    </span>
                  ))}
                {p.fonctionnalites.length > 6 && <span className="px-1.5 py-0.5 text-[0.7rem] text-ink/50">+{p.fonctionnalites.length - 6}</span>}
              </div>
              <div className="mt-auto flex justify-end gap-1 pt-4">
                {locked ? (
                  <p className="text-xs text-ink/45">Maintenu par les migrations : tous les droits.</p>
                ) : (
                  <>
                    <Dialog
                      trigger={
                        <>
                          <Pencil className="h-3.5 w-3.5" /> Modifier
                        </>
                      }
                      triggerClassName="adm-btn adm-btn-ghost adm-btn-sm"
                      title={`Profil ${p.libelle}`}
                      wide
                    >
                      <ActionForm action={saveProfile}>
                        <ProfileFields profile={p} features={activeFeatures} policies={policies} />
                      </ActionForm>
                    </Dialog>
                    <ActionForm action={deleteProfile} quiet confirm={`Supprimer le profil « ${p.libelle} » ?`}>
                      <input type="hidden" name="id" value={p.id} />
                      <button type="submit" className="adm-btn adm-btn-danger adm-btn-sm" aria-label={`Supprimer ${p.libelle}`}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </ActionForm>
                  </>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <h2 className="mb-1 mt-10 font-condensed text-2xl uppercase tracking-wide">Stratégies de mot de passe</h2>
      <p className="mb-4 text-sm text-ink/60">
        Règles appliquées aux mots de passe selon le profil (longueur, complexité, verrouillage, expiration).
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        {policies.map((p) => (
          <PolicyCard key={p.id} policy={p} editable />
        ))}
      </div>
    </>
  );
}
