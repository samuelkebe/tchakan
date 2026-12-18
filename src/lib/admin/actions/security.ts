"use server";

import { api, json } from "../api";
import { attempt, checked, fail, id, int, list, text, type ActionState } from "../action-utils";

/* ------------------------------------------------------------------ utilisateurs */

export async function createUser(_p: ActionState, fd: FormData): Promise<ActionState> {
  const profils = list(fd, "profils");
  if (!profils.length) return fail("Attribue au moins un profil.");
  return attempt(
    () =>
      api("/users", {
        method: "POST",
        body: json({
          login: text(fd, "login"),
          motDePasse: fd.get("motDePasse"),
          email: text(fd, "email"),
          nom: text(fd, "nom"),
          prenom: text(fd, "prenom"),
          telephone: text(fd, "telephone"),
          profils,
        }),
      }),
    "Utilisateur créé. Il devra changer son mot de passe à la première connexion.",
  );
}

export async function updateUser(_p: ActionState, fd: FormData): Promise<ActionState> {
  const profils = list(fd, "profils");
  if (!profils.length) return fail("Attribue au moins un profil.");
  return attempt(
    () =>
      api(`/users/${id(fd)}`, {
        method: "PUT",
        body: json({
          email: text(fd, "email"),
          nom: text(fd, "nom"),
          prenom: text(fd, "prenom"),
          telephone: text(fd, "telephone"),
          actif: checked(fd, "actif"),
          profils,
        }),
      }),
    "Utilisateur enregistré.",
  );
}

export async function unlockUser(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(() => api(`/users/${id(fd)}/unlock`, { method: "POST" }), "Compte déverrouillé.");
}

export async function resetUserPassword(_p: ActionState, fd: FormData): Promise<ActionState> {
  const nouveau = fd.get("nouveauMotDePasse");
  if (typeof nouveau !== "string" || !nouveau) return fail("Saisis le mot de passe provisoire.");
  return attempt(
    () => api(`/users/${id(fd)}/reset-password`, { method: "POST", body: json({ nouveauMotDePasse: nouveau }) }),
    "Mot de passe réinitialisé : à changer à la prochaine connexion.",
  );
}

export async function deleteUser(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(() => api(`/users/${id(fd)}`, { method: "DELETE" }), "Utilisateur supprimé.");
}

/* ------------------------------------------------------------------ profils d'accès */

function profileBody(fd: FormData) {
  return {
    code: text(fd, "code")?.toUpperCase() ?? null,
    libelle: text(fd, "libelle"),
    description: text(fd, "description"),
    actif: checked(fd, "actif"),
    fonctionnalites: list(fd, "fonctionnalites"),
    fonctionnaliteAccueil: text(fd, "fonctionnaliteAccueil"),
    strategieCompteId: int(fd, "strategieCompteId"),
  };
}

export async function saveProfile(_p: ActionState, fd: FormData): Promise<ActionState> {
  const body = profileBody(fd);
  if (!body.fonctionnalites.length) return fail("Coche au moins un droit.");
  const profileId = int(fd, "id");
  return attempt(
    () =>
      profileId
        ? api(`/access-profiles/${profileId}`, { method: "PUT", body: json(body) })
        : api("/access-profiles", { method: "POST", body: json(body) }),
    profileId ? "Profil enregistré." : "Profil créé.",
  );
}

export async function deleteProfile(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(() => api(`/access-profiles/${id(fd)}`, { method: "DELETE" }), "Profil supprimé.");
}

/* ------------------------------------------------------------------ stratégies de mot de passe */

export async function updatePolicy(_p: ActionState, fd: FormData): Promise<ActionState> {
  const field = (k: string) => int(fd, k) ?? 0;
  return attempt(
    () =>
      api(`/account-policies/${id(fd)}`, {
        method: "PUT",
        body: json({
          longueurMinimale: field("longueurMinimale"),
          nbMajuscules: field("nbMajuscules"),
          nbChiffres: field("nbChiffres"),
          nbCaracteresSpeciaux: field("nbCaracteresSpeciaux"),
          nbTentativesMax: field("nbTentativesMax"),
          dureeVerrouillageMinutes: field("dureeVerrouillageMinutes"),
          dureeValiditeJours: field("dureeValiditeJours"),
          dureeAlerteJours: field("dureeAlerteJours"),
        }),
      }),
    "Stratégie enregistrée.",
  );
}
