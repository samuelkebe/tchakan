import { products } from "@/data/products";
import type { CategorySlug, Product } from "@/data/types";

/**
 * Point d'accès unique au catalogue. Pour brancher un back-office plus tard,
 * il suffira de remplacer l'implémentation de ces fonctions.
 */

export function getPublishedProducts(): Product[] {
  return products.filter((p) => p.published);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getPublishedProducts().find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return getPublishedProducts().find((p) => p.id === id);
}

export function sortByNewest(list: Product[]): Product[] {
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getLatestProducts(limit = 4): Product[] {
  return sortByNewest(getPublishedProducts()).slice(0, limit);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return getPublishedProducts().filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const others = getPublishedProducts().filter((p) => p.id !== product.id);
  const same = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...same, ...sortByNewest(rest)].slice(0, limit);
}

export function isOnSale(p: Product): boolean {
  return p.onSale && typeof p.compareAtPrice === "number" && p.compareAtPrice > p.price;
}

export function searchProducts(query: string, list = getPublishedProducts()): Product[] {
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
