import { NextResponse, type NextRequest } from "next/server";
import { get } from "@vercel/edge-config";
import { ACCESS_COOKIE, REFRESH_COOKIE, apiBase, sessionCookies, tokenExpiry } from "@/lib/admin/tokens";
import type { LoginResponse } from "@/lib/admin/types";

/**
 * 1. Back-office (/admin) : garde la session. Le jeton d'accès (30 min) est renouvelé ici avec le
 *    jeton de rafraîchissement avant d'expirer, pour que les pages et actions serveur trouvent
 *    toujours un jeton valide. Sans session, les pages renvoient vers /admin/connexion.
 *    Le back-office n'est jamais mis en maintenance.
 *
 * 2. Site : mode maintenance automatique pendant les déploiements.
 *    L'interrupteur est la clé `maintenance` (true/false) de l'Edge Config Vercel reliée au projet
 *    (variable EDGE_CONFIG). Le workflow .github/workflows/maintenance.yml la passe à true au push
 *    sur main, puis à false quand Vercel a fini de déployer. Tant qu'elle vaut true, toutes les
 *    pages affichent /maintenance (l'URL ne change pas).
 *    En cas de doute (pas d'Edge Config, erreur, lenteur), le site reste accessible.
 */
const TIMEOUT_MS = 800;
/** Renouvelle le jeton d'accès s'il expire dans moins de 2 minutes. */
const REFRESH_MARGIN_S = 120;
const LOGIN_PATH = "/admin/connexion";

async function isMaintenance(): Promise<boolean> {
  if (!process.env.EDGE_CONFIG) return false;
  try {
    const value = await Promise.race([
      get<boolean>("maintenance"),
      new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), TIMEOUT_MS)),
    ]);
    return value === true;
  } catch {
    return false;
  }
}

async function refreshTokens(refreshToken: string): Promise<LoginResponse | null> {
  const base = apiBase();
  if (!base) return null;
  try {
    const res = await fetch(`${base}/api/v1/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const body = (await res.json()) as LoginResponse;
    return body.accessToken ? body : null;
  } catch {
    return null;
  }
}

function toLogin(request: NextRequest, reason?: string): NextResponse {
  const url = new URL(LOGIN_PATH, request.url);
  const { pathname, search } = request.nextUrl;
  if (pathname !== "/admin") url.searchParams.set("next", pathname + search);
  if (reason) url.searchParams.set("session", reason);
  const res = NextResponse.redirect(url);
  res.cookies.delete(ACCESS_COOKIE);
  res.cookies.delete(REFRESH_COOKIE);
  return res;
}

async function adminSession(request: NextRequest): Promise<NextResponse> {
  const isLoginPage = request.nextUrl.pathname.startsWith(LOGIN_PATH);
  const isPageRequest = request.method === "GET";
  const access = request.cookies.get(ACCESS_COOKIE)?.value;
  const refresh = request.cookies.get(REFRESH_COOKIE)?.value;
  const now = Date.now() / 1000;
  const exp = tokenExpiry(access);

  if (access && exp && exp - now > REFRESH_MARGIN_S) {
    return isLoginPage && isPageRequest ? NextResponse.redirect(new URL("/admin", request.url)) : NextResponse.next();
  }
  if (!refresh) {
    return isLoginPage || !isPageRequest ? NextResponse.next() : toLogin(request);
  }

  const renewed = await refreshTokens(refresh);
  if (!renewed) {
    return isLoginPage || !isPageRequest ? NextResponse.next() : toLogin(request, "expiree");
  }
  const cookies = sessionCookies(renewed);
  // Le rendu de cette requête voit déjà les nouveaux jetons…
  for (const c of cookies) request.cookies.set(c.name, c.value);
  const res = isLoginPage && isPageRequest
    ? NextResponse.redirect(new URL("/admin", request.url))
    : NextResponse.next({ request: { headers: request.headers } });
  // … et le navigateur les garde pour les suivantes.
  for (const c of cookies) res.cookies.set(c.name, c.value, c.options);
  return res;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return adminSession(request);

  if (!(await isMaintenance())) return NextResponse.next();
  const res = NextResponse.rewrite(new URL("/maintenance", request.url));
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Retry-After", "60");
  return res;
}

export const config = {
  // Pages uniquement : ni les fichiers de Next, ni les images, ni la page de maintenance elle-même.
  matcher: ["/((?!maintenance|_next/|images/|icon|favicon|robots.txt|sitemap.xml|.*\\.[a-z0-9]+$).*)"],
};
