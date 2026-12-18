import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { ApiError } from "./api";

/** Résultat d'une action serveur, affiché par <ActionForm>. `at` distingue deux envois identiques. */
export type ActionState = { ok: boolean; message: string; at: number } | null;

/**
 * Exécute un appel à l'API et le traduit en message pour le formulaire. Les redirections
 * (session expirée) passent au travers. Toutes les pages de l'admin sont relues ensuite, et le
 * site public aussi quand `site` est vrai (catalogue, stock).
 */
export async function attempt(fn: () => Promise<unknown>, success: string, { site = false } = {}): Promise<ActionState> {
  try {
    await fn();
  } catch (e) {
    unstable_rethrow(e);
    const message = e instanceof ApiError ? e.message : "Une erreur inattendue est survenue.";
    return { ok: false, message, at: Date.now() };
  }
  revalidatePath(site ? "/" : "/admin", "layout");
  return { ok: true, message: success, at: Date.now() };
}

export function fail(message: string): ActionState {
  return { ok: false, message, at: Date.now() };
}

/** Texte saisi, ou null s'il est vide. */
export function text(fd: FormData, key: string): string | null {
  const v = fd.get(key);
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t ? t : null;
}

export function num(fd: FormData, key: string): number | null {
  const t = text(fd, key);
  if (t === null) return null;
  const n = Number(t.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

export function int(fd: FormData, key: string): number | null {
  const n = num(fd, key);
  return n === null ? null : Math.trunc(n);
}

export function checked(fd: FormData, key: string): boolean {
  return fd.get(key) === "on" || fd.get(key) === "true";
}

export function list(fd: FormData, key: string): string[] {
  return fd.getAll(key).filter((v): v is string => typeof v === "string" && v.trim() !== "");
}

export function id(fd: FormData, key = "id"): number {
  const n = int(fd, key);
  if (n === null) throw new ApiError("Identifiant manquant.", 400);
  return n;
}
