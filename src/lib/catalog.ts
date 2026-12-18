import type { CategorySlug, Product } from "@/data/types";

/**
 * Fonctions de lecture du catalogue. Elles reçoivent la liste des produits publiés :
 * côté serveur via getCatalog() (src/lib/catalog-source.ts), côté client via useCatalog().
 */

export function getProductBySlug(products: Product[], slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(products: Product[], id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function sortByNewest(list: Product[]): Product[] {
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getLatestProducts(products: Product[], limit = 4): Product[] {
  return sortByNewest(products).slice(0, limit);
}

export function getProductsByCategory(products: Product[], category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

export function getRelatedProducts(products: Product[], product: Product, limit = 4): Product[] {
  const others = products.filter((p) => p.id !== product.id);
  const same = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...same, ...sortByNewest(rest)].slice(0, limit);
}

export function isOnSale(p: Product): boolean {
  return p.onSale && typeof p.compareAtPrice === "number" && p.compareAtPrice > p.price;
}

export function searchProducts(query: string, list: Product[]): Product[] {
  const q = normalize(query);
  if (!q) return list;
  return list.filter((p) => normalize(`${p.name} ${p.description} ${p.category}`).includes(q));
}

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}
