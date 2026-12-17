import type { Product } from "@/data/types";

/** Une variante choisie : couleur + taille + quantité. */
export interface VariantSelection {
  color?: string;
  size?: string;
  quantity: number;
}

/** Une combinaison couleur/taille est-elle disponible pour ce produit ? */
export function isVariantAvailable(product: Product, color?: string, size?: string): boolean {
  if (product.stock <= 0) return false;
  if (color && product.colors.length && !product.colors.some((c) => c.name === color)) return false;
  if (size && product.sizes.length && !product.sizes.includes(size)) return false;
  return !(product.unavailableVariants ?? []).some(
    (u) => (u.color === undefined || u.color === color) && (u.size === undefined || u.size === size),
  );
}

/** Une variante est complète quand chaque option existante du produit est renseignée. */
export function isVariantComplete(product: Product, v: Pick<VariantSelection, "color" | "size">): boolean {
  if (product.sizes.length > 0 && !v.size) return false;
  if (product.colors.length > 0 && !v.color) return false;
  return true;
}

export const variantKey = (v: Pick<VariantSelection, "color" | "size">) => `${v.color ?? "-"}|${v.size ?? "-"}`;

/** Regroupe les variantes identiques (même couleur + même taille) en additionnant les quantités. */
export function mergeVariants<T extends VariantSelection>(list: T[]): T[] {
  const map = new Map<string, T>();
  for (const v of list) {
    const k = variantKey(v);
    const prev = map.get(k);
    map.set(k, prev ? { ...prev, quantity: prev.quantity + v.quantity } : { ...v });
  }
  return [...map.values()];
}

/** Libellé lisible : « Noir — Taille M ». */
export function variantLabel(v: Pick<VariantSelection, "color" | "size">): string {
  return [v.color, v.size && `Taille ${v.size}`].filter(Boolean).join(" — ") || "Modèle unique";
}

export const totalQuantity = (list: VariantSelection[]) => list.reduce((s, v) => s + v.quantity, 0);
