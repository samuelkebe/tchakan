import { cache } from "react";
import { connection } from "next/server";
import { unstable_rethrow } from "next/navigation";
import { categoryPresentation } from "@/data/categories";
import type { Category, Product } from "@/data/types";
import { colorHex } from "@/lib/colors";
import { variantKey } from "@/lib/variants";

/**
 * Source du catalogue, côté serveur uniquement : l'API Java (TCHAKAN_API_URL, ex.
 * http://localhost:8080), via /api/v1/public/…, relue au plus toutes les 60 secondes. Les pages
 * sont rendues à la demande, jamais figées au build (l'API n'est pas joignable pendant le build
 * Docker). Sans API, ou si elle ne répond pas, la boutique est vide : il n'y a pas de catalogue
 * de démonstration.
 */

export interface Catalog {
  products: Product[];
  categories: Category[];
}

const EMPTY: Catalog = { products: [], categories: [] };

const REVALIDATE_SECONDS = 60;

export function apiUrl(): string | null {
  const url = process.env.TCHAKAN_API_URL?.trim();
  return url ? url.replace(/\/$/, "") : null;
}

interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

interface ApiVariant {
  id: number;
  size: string | null;
  color: string | null;
  price: number;
  available: boolean;
  stock: number;
}

interface ApiProduct {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  categorySlug: string | null;
  images: string[];
  variants: ApiVariant[];
  stock: number;
  createdAt: string | null;
}

async function fetchJson<T>(base: string, path: string): Promise<T> {
  const res = await fetch(`${base}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`API ${path} : HTTP ${res.status}`);
  return (await res.json()) as T;
}

const distinct = (values: (string | null)[]) => [...new Set(values.filter((v): v is string => !!v))];

function toProduct(p: ApiProduct): Product {
  const [description = "", ...longDescription] = (p.description ?? "")
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const colors = distinct(p.variants.map((v) => v.color));
  const sizes = distinct(p.variants.map((v) => v.size));

  const variantIds: Record<string, number> = {};
  const sellable = new Set<string>();
  for (const v of p.variants) {
    const key = variantKey({ color: v.color ?? undefined, size: v.size ?? undefined });
    variantIds[key] = v.id;
    if (v.available && v.stock > 0) sellable.add(key);
  }
  // Toute combinaison couleur × taille sans variante vendable est bloquée.
  const unavailableVariants: { color?: string; size?: string }[] = [];
  for (const color of colors.length ? colors : [undefined]) {
    for (const size of sizes.length ? sizes : [undefined]) {
      if (!sellable.has(variantKey({ color, size }))) unavailableVariants.push({ color, size });
    }
  }

  return {
    id: String(p.id),
    name: p.name,
    slug: p.slug,
    description,
    longDescription: longDescription.length ? longDescription : description ? [description] : [],
    features: [],
    price: Number(p.price),
    images: p.images,
    category: p.categorySlug ?? "",
    sizes,
    colors: colors.map((name) => ({ name, hex: colorHex(name) })),
    stock: p.stock,
    unavailableVariants,
    published: true,
    onSale: false,
    createdAt: p.createdAt ?? "",
    variantIds,
  };
}

/** Les textes d'accroche et visuels des catégories restent gérés par le site. */
function toCategory(c: ApiCategory): Category {
  const presentation = categoryPresentation[c.slug];
  return {
    slug: c.slug,
    name: c.name,
    tagline: presentation?.tagline ?? "",
    description: c.description ?? presentation?.description ?? "",
    image: presentation?.image ?? null,
  };
}

/** Catalogue de la requête en cours (un seul appel à l'API par rendu). */
export const getCatalog = cache(async (): Promise<Catalog> => {
  const base = apiUrl();
  if (!base) {
    console.error("TCHAKAN_API_URL n'est pas défini : la boutique est affichée sans produits.");
    return EMPTY;
  }
  await connection();
  try {
    const [categories, products] = await Promise.all([
      fetchJson<ApiCategory[]>(base, "/api/v1/public/categories"),
      fetchJson<ApiProduct[]>(base, "/api/v1/public/products"),
    ]);
    return { products: products.map(toProduct), categories: categories.map(toCategory) };
  } catch (e) {
    unstable_rethrow(e);
    // Le catalogue est chargé par le layout racine : une API en panne ne doit pas faire tomber
    // tout le site (Identités, contact…), seulement vider la boutique.
    console.error("Catalogue indisponible :", e);
    return EMPTY;
  }
});

export function getCategoryBySlug(catalog: Catalog, slug: string): Category | undefined {
  return catalog.categories.find((c) => c.slug === slug);
}
