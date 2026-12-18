import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { ACCESS_COOKIE, apiBase } from "./tokens";
import type { Permission, User } from "./types";

/**
 * Client de l'API Java pour le back-office, côté serveur uniquement (composants serveur et
 * actions serveur). Le jeton vient du cookie httpOnly ; src/proxy.ts le rafraîchit avant expiration.
 */

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

interface ApiErrorBody {
  message?: string;
  data?: unknown;
}

/** Message lisible à partir de la réponse d'erreur de l'API (GlobalExceptionHandler). */
function messageFrom(body: ApiErrorBody | null, status: number): string {
  const details =
    body?.data && typeof body.data === "object" && !Array.isArray(body.data)
      ? Object.values(body.data as Record<string, unknown>).filter((v) => typeof v === "string")
      : [];
  if (body?.message && details.length) return `${body.message} : ${details.join(" · ")}`;
  if (body?.message) return body.message;
  if (status === 403) return "Accès refusé : droits insuffisants.";
  if (status === 404) return "Élément introuvable.";
  if (status >= 500) return "L'API a rencontré une erreur. Réessaie dans un instant.";
  return `Requête refusée (HTTP ${status}).`;
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const base = apiBase();
  if (!base) throw new ApiError("TCHAKAN_API_URL n'est pas défini : le back-office n'a pas d'API.", 503);

  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!token) redirect("/admin/connexion");

  const forwardedFor = (await headers()).get("x-forwarded-for");
  const isForm = init.body instanceof FormData;
  let res: Response;
  try {
    res = await fetch(`${base}/api/v1${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        Accept: "application/json",
        ...(init.body && !isForm ? { "Content-Type": "application/json" } : {}),
        ...(forwardedFor ? { "X-Forwarded-For": forwardedFor } : {}),
        ...init.headers,
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    throw new ApiError("L'API est injoignable. Vérifie que le service backend tourne.", 503);
  }

  if (res.status === 401) redirect("/admin/connexion?session=expiree");
  const text = await res.text();
  const body = text ? (JSON.parse(text) as unknown) : undefined;
  if (!res.ok) throw new ApiError(messageFrom(body as ApiErrorBody | null, res.status), res.status);
  return body as T;
}

export const json = (data: unknown): RequestInit["body"] => JSON.stringify(data);

/** Utilisateur connecté (un seul appel par rendu). */
export const getCurrentUser = cache(() => api<User>("/auth/me"));

export function can(user: User, permission: Permission): boolean {
  return user.fonctionnalites.includes(permission);
}
