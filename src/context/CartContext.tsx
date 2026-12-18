"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import { getProductById } from "@/lib/catalog";
import { useCatalog } from "@/context/CatalogContext";
import { isVariantAvailable, type VariantSelection } from "@/lib/variants";
import type { Product } from "@/data/types";

const STORAGE_KEY = "tchakan-cart-v1";

/** Ce qui est stocké : uniquement des références, les prix sont relus dans le catalogue. */
interface StoredItem {
  productId: string;
  size?: string;
  color?: string;
  quantity: number;
}

export interface CartLine extends StoredItem {
  key: string;
  product: Product;
  lineTotal: number;
}

/** Un produit du panier avec toutes ses variantes. */
export interface CartGroup {
  product: Product;
  lines: CartLine[];
  quantity: number;
  subtotal: number;
}

type Action =
  | { type: "hydrate"; items: StoredItem[] }
  | { type: "add"; productId: string; variants: VariantSelection[] }
  | { type: "setQty"; key: string; quantity: number }
  | { type: "update"; key: string; patch: { color?: string; size?: string } }
  | { type: "remove"; key: string }
  | { type: "removeProduct"; productId: string }
  | { type: "clear" };

export const lineKey = (i: Pick<StoredItem, "productId" | "size" | "color">) =>
  [i.productId, i.size ?? "-", i.color ?? "-"].join("|");

type StockOf = (productId: string) => number;
const qtyOfProduct = (state: StoredItem[], productId: string, exceptKey?: string) =>
  state.filter((i) => i.productId === productId && lineKey(i) !== exceptKey).reduce((s, i) => s + i.quantity, 0);

/**
 * Toutes les règles du panier sont centralisées ici :
 * - les variantes identiques sont regroupées (même produit + couleur + taille) ;
 * - la quantité totale d'un produit ne dépasse jamais son stock.
 */
function reducer(state: StoredItem[], action: Action, stockOf: StockOf): StoredItem[] {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      let next = [...state];
      for (const v of action.variants) {
        const room = stockOf(action.productId) - qtyOfProduct(next, action.productId);
        const qty = Math.min(v.quantity, room);
        if (qty <= 0) break;
        const k = lineKey({ productId: action.productId, size: v.size, color: v.color });
        const existing = next.find((i) => lineKey(i) === k);
        next = existing
          ? next.map((i) => (lineKey(i) === k ? { ...i, quantity: i.quantity + qty } : i))
          : [...next, { productId: action.productId, size: v.size, color: v.color, quantity: qty }];
      }
      return next;
    }
    case "setQty": {
      const item = state.find((i) => lineKey(i) === action.key);
      if (!item) return state;
      const max = stockOf(item.productId) - qtyOfProduct(state, item.productId, action.key);
      const quantity = Math.max(1, Math.min(max, action.quantity));
      return state.map((i) => (lineKey(i) === action.key ? { ...i, quantity } : i));
    }
    case "update": {
      const item = state.find((i) => lineKey(i) === action.key);
      if (!item) return state;
      const updated = { ...item, ...action.patch };
      const newKey = lineKey(updated);
      if (newKey === action.key) return state;
      const twin = state.find((i) => lineKey(i) === newKey);
      if (twin) {
        // La variante modifiée devient identique à une autre : on les fusionne.
        return state
          .filter((i) => lineKey(i) !== action.key)
          .map((i) => (lineKey(i) === newKey ? { ...i, quantity: i.quantity + item.quantity } : i));
      }
      return state.map((i) => (lineKey(i) === action.key ? updated : i));
    }
    case "remove":
      return state.filter((i) => lineKey(i) !== action.key);
    case "removeProduct":
      return state.filter((i) => i.productId !== action.productId);
    case "clear":
      return [];
  }
}

interface CartContextValue {
  lines: CartLine[];
  groups: CartGroup[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  isOpen: boolean;
  lastAdded: { name: string; quantity: number; at: number } | null;
  openCart: () => void;
  closeCart: () => void;
  /** Ajoute une ou plusieurs variantes d'un produit en une seule opération. */
  addItems: (product: Product, variants: VariantSelection[], openDrawer?: boolean) => void;
  addItem: (product: Product, opts: { size?: string; color?: string; quantity: number }, openDrawer?: boolean) => void;
  setQuantity: (key: string, quantity: number) => void;
  /** Change la couleur ou la taille d'une variante déjà dans le panier. */
  updateVariant: (key: string, patch: { color?: string; size?: string }) => void;
  removeItem: (key: string) => void;
  removeProduct: (productId: string) => void;
  /** Quantité maximale encore possible pour une ligne (stock du produit moins ses autres variantes). */
  maxFor: (key: string) => number;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function isStoredItem(x: unknown): x is StoredItem {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return typeof o.productId === "string" && typeof o.quantity === "number" && o.quantity > 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { products } = useCatalog();
  const stockOf = useCallback<StockOf>((id) => getProductById(products, id)?.stock ?? 0, [products]);
  const [items, dispatch] = useReducer((s: StoredItem[], a: Action) => reducer(s, a, stockOf), []);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<CartContextValue["lastAdded"]>(null);

  // Lecture du panier sauvegardé (après le montage, pour éviter les écarts d'hydratation).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) dispatch({ type: "hydrate", items: parsed.filter(isStoredItem) });
    } catch {
      /* stockage indisponible ou corrompu : panier vide */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* navigation privée, quota… */
    }
  }, [items, hydrated]);

  // Synchronisation entre onglets.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try {
        const parsed: unknown = e.newValue ? JSON.parse(e.newValue) : [];
        if (Array.isArray(parsed)) dispatch({ type: "hydrate", items: parsed.filter(isStoredItem) });
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const lines = useMemo<CartLine[]>(() => {
    const out: CartLine[] = [];
    const used = new Map<string, number>();
    for (const i of items) {
      const product = getProductById(products, i.productId);
      if (!product || product.stock <= 0) continue; // produit retiré ou épuisé
      const room = product.stock - (used.get(product.id) ?? 0);
      const quantity = Math.min(i.quantity, room);
      if (quantity <= 0) continue;
      used.set(product.id, (used.get(product.id) ?? 0) + quantity);
      out.push({ ...i, quantity, key: lineKey(i), product, lineTotal: product.price * quantity });
    }
    return out;
  }, [items, products]);

  const groups = useMemo<CartGroup[]>(() => {
    const map = new Map<string, CartGroup>();
    for (const l of lines) {
      const g = map.get(l.productId) ?? { product: l.product, lines: [], quantity: 0, subtotal: 0 };
      g.lines.push(l);
      g.quantity += l.quantity;
      g.subtotal += l.lineTotal;
      map.set(l.productId, g);
    }
    return [...map.values()];
  }, [lines]);

  const count = lines.reduce((s, l) => s + l.quantity, 0);
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);

  const addItems = useCallback<CartContextValue["addItems"]>((product, variants, openDrawer = true) => {
    const valid = variants.filter((v) => v.quantity > 0 && isVariantAvailable(product, v.color, v.size));
    if (!valid.length) return;
    dispatch({ type: "add", productId: product.id, variants: valid });
    setLastAdded({ name: product.name, quantity: valid.reduce((s, v) => s + v.quantity, 0), at: Date.now() });
    if (openDrawer) setIsOpen(true);
  }, []);

  const addItem = useCallback<CartContextValue["addItem"]>(
    (product, opts, openDrawer = true) => addItems(product, [opts], openDrawer),
    [addItems],
  );

  const maxFor = useCallback(
    (key: string) => {
      const item = items.find((i) => lineKey(i) === key);
      if (!item) return 1;
      return Math.max(1, stockOf(item.productId) - qtyOfProduct(items, item.productId, key));
    },
    [items, stockOf],
  );

  const value: CartContextValue = {
    lines,
    groups,
    count,
    subtotal,
    hydrated,
    isOpen,
    lastAdded,
    openCart: useCallback(() => setIsOpen(true), []),
    closeCart: useCallback(() => setIsOpen(false), []),
    addItems,
    addItem,
    setQuantity: useCallback((key: string, quantity: number) => dispatch({ type: "setQty", key, quantity }), []),
    updateVariant: useCallback((key, patch) => dispatch({ type: "update", key, patch }), []),
    removeItem: useCallback((key: string) => dispatch({ type: "remove", key }), []),
    removeProduct: useCallback((productId: string) => dispatch({ type: "removeProduct", productId }), []),
    maxFor,
    clear: useCallback(() => dispatch({ type: "clear" }), []),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}
