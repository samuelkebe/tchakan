import type { Metadata } from "next";
import { KeyRound, Pencil, Plus, Trash2, Unlock } from "lucide-react";
import { ActionForm, Submit } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { Badge, Card, EmptyState, Field, NoAccess, PageHeader, Toggle } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { createUser, deleteUser, resetUserPassword, unlockUser, updateUser } from "@/lib/admin/actions/security";
import { formatDateTime } from "@/lib/admin/labels";
import type { AccessProfile, User } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Utilisateurs" };

function ProfileChoices({ profiles, selected = [] }: { profiles: AccessProfile[]; selected?: string[] }) {
  return (
    <fieldset>
      <legend className="adm-label">Profils d&apos;accès</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {profiles.map((p) => (
          <label key={p.code} className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-ink/15 p-3 text-sm has-[:checked]:border-forest has-[:checked]:bg-mist/40">
            <input type="checkbox" name="profils" value={p.code} defaultChecked={selected.includes(p.code)} className="mt-0.5 accent-[var(--color-forest)]" />
            <span>
              <span className="font-semibold">{p.libelle}</span>
              {p.description && <span className="block text-xs text-ink/55">{p.description}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function IdentityFields({ user }: { user?: User }) {
  return (
    <>
      <Field label="Prénom">
        <input name="prenom" required maxLength={100} defaultValue={user?.prenom} className="adm-input" />
      </Field>
      <Field label="Nom">
        <input name="nom" required maxLength={100} defaultValue={user?.nom} className="adm-input" />
      </Field>
      <Field label="E-mail">
        <input name="email" type="email" required maxLength={100} defaultValue={user?.email} className="adm-input" />
      </Field>
      <Field label="Téléphone">
        <input name="telephone" type="tel" maxLength={30} defaultValue={user?.telephone ?? ""} className="adm-input" />
      </Field>
    </>
  );
}

function status(u: User) {
  if (!u.actif) return <Badge>Désactivé</Badge>;
  if (u.verrouille) return <Badge tone="red">Verrouillé</Badge>;
  if (u.changementMotDePasseRequis) return <Badge tone="amber">Mot de passe provisoire</Badge>;
  return <Badge tone="leaf">Actif</Badge>;
}

export default async function UsersPage() {
  const me = await getCurrentUser();
  if (!can(me, "GERER_UTILISATEURS")) return <NoAccess />;
  const [users, profiles] = await Promise.all([api<User[]>("/users"), api<AccessProfile[]>("/access-profiles")]);
  const activeProfiles = profiles.filter((p) => p.statutActif);
  const label = new Map(profiles.map((p) => [p.code, p.libelle]));

  return (
    <>
      <PageHeader
        title="Utilisateurs"
        description="Les comptes de l'équipe. Les droits viennent des profils attribués."
        actions={
          <Dialog
            trigger={
              <>
                <Plus className="h-4 w-4" /> Nouvel utilisateur
              </>
            }
            title="Nouvel utilisateur"
            description="Communique-lui son mot de passe provisoire : il devra le changer à la première connexion."
            wide
          >
            <ActionForm action={createUser}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Identifiant de connexion" hint="Lettres, chiffres, point, tiret, souligné.">
                  <input name="login" required minLength={3} maxLength={50} pattern="[a-zA-Z0-9._\-]+" autoComplete="off" className="adm-input" />
                </Field>
                <Field label="Mot de passe provisoire" hint="Doit respecter la stratégie du profil choisi.">
                  <input name="motDePasse" type="text" required maxLength={100} autoComplete="new-password" className="adm-input font-mono" />
                </Field>
                <IdentityFields />
              </div>
              <div className="mt-5">
                <ProfileChoices profiles={activeProfiles} />
              </div>
              <div className="mt-5 flex justify-end">
                <Submit>Créer le compte</Submit>
              </div>
            </ActionForm>
          </Dialog>
        }
      />

      <Card flush>
        {users.length ? (
          <div className="overflow-x-auto">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Utilisateur</th>
                  <th>Profils</th>
                  <th>État</th>
                  <th>Dernière connexion</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const isMe = u.id === me.id;
                  return (
                    <tr key={u.id}>
                      <td>
                        <span className="font-semibold">
                          {u.prenom} {u.nom}
                        </span>
                        {isMe && <span className="ml-2 text-xs text-forest">(toi)</span>}
                        <span className="block text-xs text-ink/50">
                          {u.login} · {u.email}
                        </span>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1">
                          {u.profils.map((code) => (
                            <Badge key={code} tone={code === "SUPER_ADMIN" ? "forest" : "neutral"}>
                              {label.get(code) ?? code}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td>
                        {status(u)}
                        {u.nbTentativesEchouees > 0 && !u.verrouille && (
                          <span className="block text-xs text-ink/45">{u.nbTentativesEchouees} échec(s) récent(s)</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap text-ink/70">{formatDateTime(u.dateDerniereConnexion)}</td>
                      <td>
                        <div className="flex justify-end gap-1">
                          {u.verrouille && (
                            <ActionForm action={unlockUser} quiet>
                              <input type="hidden" name="id" value={u.id} />
                              <button type="submit" className="rounded-md p-1.5 text-ink/55 hover:bg-ink/5 hover:text-forest" title="Déverrouiller" aria-label={`Déverrouiller ${u.login}`}>
                                <Unlock className="h-4 w-4" />
                              </button>
                            </ActionForm>
                          )}
                          <Dialog
                            trigger={<Pencil className="h-4 w-4" />}
                            triggerClassName="rounded-md p-1.5 text-ink/55 hover:bg-ink/5 hover:text-ink"
                            title={`Modifier ${u.login}`}
                            wide
                          >
                            <ActionForm action={updateUser}>
                              <input type="hidden" name="id" value={u.id} />
                              <div className="grid gap-4 sm:grid-cols-2">
                                <IdentityFields user={u} />
                              </div>
                              <div className="mt-5">
                                <ProfileChoices profiles={activeProfiles} selected={u.profils} />
                              </div>
                              <div className="mt-5">
                                <Toggle name="actif" label="Compte actif" hint="Un compte désactivé ne peut plus se connecter." defaultChecked={u.actif} />
                              </div>
                              <div className="mt-5 flex justify-end">
                                <Submit>Enregistrer</Submit>
                              </div>
                            </ActionForm>
                          </Dialog>
                          {!isMe && (
                            <Dialog
                              trigger={<KeyRound className="h-4 w-4" />}
                              triggerClassName="rounded-md p-1.5 text-ink/55 hover:bg-ink/5 hover:text-ink"
                              title={`Réinitialiser le mot de passe de ${u.login}`}
                              description="Le compte est aussi déverrouillé. Le nouveau mot de passe devra être changé à la connexion."
                            >
                              <ActionForm action={resetUserPassword}>
                                <input type="hidden" name="id" value={u.id} />
                                <Field label="Mot de passe provisoire">
                                  <input name="nouveauMotDePasse" type="text" required maxLength={100} autoComplete="new-password" className="adm-input font-mono" />
                                </Field>
                                <div className="mt-5 flex justify-end">
                                  <Submit>Réinitialiser</Submit>
                                </div>
                              </ActionForm>
                            </Dialog>
                          )}
                          {!isMe && (
                            <ActionForm action={deleteUser} quiet confirm={`Supprimer le compte ${u.login} ? Il ne pourra plus se connecter.`}>
                              <input type="hidden" name="id" value={u.id} />
                              <button type="submit" className="rounded-md p-1.5 text-ink/55 hover:bg-red-50 hover:text-red-700" aria-label={`Supprimer ${u.login}`}>
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </ActionForm>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="Aucun utilisateur" />
        )}
      </Card>
    </>
  );
}
