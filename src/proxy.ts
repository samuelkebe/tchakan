import { NextResponse, type NextRequest } from "next/server";
import { get } from "@vercel/edge-config";

/**
 * Mode maintenance automatique pendant les déploiements.
 *
 * L'interrupteur est la clé `maintenance` (true/false) de l'Edge Config Vercel reliée au projet
 * (variable EDGE_CONFIG). Le workflow .github/workflows/maintenance.yml la passe à true au push
 * sur main, puis à false quand Vercel a fini de déployer. Tant qu'elle vaut true, toutes les
 * pages affichent /maintenance (l'URL ne change pas).
 *
 * En cas de doute (pas d'Edge Config, erreur, lenteur), le site reste accessible.
 */
const TIMEOUT_MS = 800;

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

export async function proxy(request: NextRequest) {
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
