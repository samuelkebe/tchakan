"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { api, json } from "../api";
import { attempt, fail, text, type ActionState } from "../action-utils";
import { ACCESS_COOKIE, REFRESH_COOKIE, apiBase, sessionCookies } from "../tokens";
import type { LoginResponse } from "../types";

async function storeSession(login: LoginResponse) {
  const store = await cookies();
  for (const c of sessionCookies(login)) store.set(c.name, c.value, c.options);
}

/** Seules les pages de l'admin sont des destinations valides après connexion. */
function safeDestination(value: string | null, fallback: string | null): string {
  for (const candidate of [value, fallback]) {
    if (candidate && /^\/admin(\/[\w\-/]*)?$/.test(candidate) && !candidate.startsWith("/admin/connexion")) return candidate;
  }
  return "/admin";
}

export async function login(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const base = apiBase();
  if (!base) return fail("TCHAKAN_API_URL n'est pas défini : le back-office n'a pas d'API.");
  const identifiant = text(fd, "login");
  const motDePasse = typeof fd.get("motDePasse") === "string" ? (fd.get("motDePasse") as string) : "";
  if (!identifiant || !motDePasse) return fail("Renseigne ton identifiant et ton mot de passe.");

  const forwardedFor = (await headers()).get("x-forwarded-for");
  let res: Response;
  try {
    res = await fetch(`${base}/api/v1/auth/login`, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json", ...(forwardedFor ? { "X-Forwarded-For": forwardedFor } : {}) },
      body: JSON.stringify({ login: identifiant, motDePasse }),
    });
  } catch {
    return fail("L'API est injoignable. Vérifie que le service backend tourne.");
  }
  const body = (await res.json().catch(() => null)) as (LoginResponse & { message?: string }) | null;
  if (!res.ok || !body?.accessToken) {
    return fail(body?.message ?? "Identifiant ou mot de passe incorrect.");
  }

  await storeSession(body);
  if (body.changementMotDePasseRequis) redirect("/admin/compte?obligatoire=1");
  redirect(safeDestination(text(fd, "next"), body.pageAccueil));
}

export async function logout(): Promise<void> {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
  redirect("/admin/connexion");
}

export async function changePassword(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const ancien = fd.get("ancienMotDePasse");
  const nouveau = fd.get("nouveauMotDePasse");
  const confirmation = fd.get("confirmation");
  if (typeof ancien !== "string" || typeof nouveau !== "string" || typeof confirmation !== "string") {
    return fail("Formulaire incomplet.");
  }
  if (nouveau !== confirmation) return fail("La confirmation ne correspond pas au nouveau mot de passe.");
  return attempt(async () => {
    const res = await api<LoginResponse>("/auth/change-password", {
      method: "POST",
      body: json({ ancienMotDePasse: ancien, nouveauMotDePasse: nouveau, confirmation }),
    });
    // Les anciens jetons sont révoqués par le changement : on garde les nouveaux.
    await storeSession(res);
  }, "Mot de passe modifié.");
}
