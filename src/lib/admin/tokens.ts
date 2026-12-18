import type { LoginResponse } from "./types";

/**
 * Jetons de l'API gardés dans des cookies httpOnly : le navigateur ne les voit jamais en
 * JavaScript, seul le serveur Next.js les lit pour appeler l'API (modèle « backend for frontend »).
 * Partagé par src/proxy.ts (rafraîchissement) et les actions serveur (connexion, déconnexion).
 */
export const ACCESS_COOKIE = "tchakan_admin_at";
export const REFRESH_COOKIE = "tchakan_admin_rt";

/** Durée de vie côté navigateur ; l'API reste seule juge de la validité du jeton. */
const REFRESH_MAX_AGE = 7 * 24 * 60 * 60;

export interface CookieToSet {
  name: string;
  value: string;
  options: {
    httpOnly: boolean;
    secure: boolean;
    sameSite: "lax";
    path: string;
    maxAge: number;
  };
}

function options(maxAge: number): CookieToSet["options"] {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  };
}

export function sessionCookies(login: Pick<LoginResponse, "accessToken" | "refreshToken" | "expiresIn">): CookieToSet[] {
  return [
    { name: ACCESS_COOKIE, value: login.accessToken, options: options(Math.max(60, login.expiresIn || 1800)) },
    { name: REFRESH_COOKIE, value: login.refreshToken, options: options(REFRESH_MAX_AGE) },
  ];
}

/** Date d'expiration (secondes) lue dans le jeton, sans vérifier la signature : l'API la vérifie. */
export function tokenExpiry(token: string | undefined): number | null {
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const exp = (JSON.parse(json) as { exp?: number }).exp;
    return typeof exp === "number" ? exp : null;
  } catch {
    return null;
  }
}

export function apiBase(): string | null {
  const url = process.env.TCHAKAN_API_URL?.trim();
  return url ? url.replace(/\/$/, "") : null;
}
