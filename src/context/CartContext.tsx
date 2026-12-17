"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import { getProductById } from "@/lib/catalog";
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

type Action =
  | { type: "hydrate"; items: StoredItem[] }
  | { type: "add"; item: StoredItem; max: number }
  | { type: "setQty"; key: string; quantity: number; max: number }
  | { type: "remove"; key: string }
  | { type: "clear" };

export const lineKey = (i: Pick<StoredItem, "productId" | "size" | "color">) =>
  [i.productId, i.size ?? "-", i.color ?? "-"].join("|");

function reducer(state: StoredItem[], action: Action): StoredItem[] {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      const k = lineKey(action.item);
      const existing = state.find((i) => lineKey(i) === k);
      if (existing) {
        return state.map((i) =>
          lineKey(i) === k ? { ...i, quantity: Math.min(action.max, i.quantity + action.item.quantity) } : i,
        );
      }
      return [...state, { ...action.item, quantity: Math.min(action.max, action.item.quantity) }];
    }
    case "setQty":
      return state.map((i) =>
        lineKey(i) === action.key ? { ...i, quantity: Math.max(1, Math.min(action.max, action.quantity)) } : i,
      );
    case "remove":
      return state.filter((i) => lineKey(i) !== action.key);
    case "clear":
      return [];
  }
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  isOpen: boolean;
  lastAdded: { name: string; at: number } | null;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, opts: { size?: string; color?: string; quantity: number }, openDrawer?: boolean) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function isStoredItem(x: unknown): x is StoredItem {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return typeof o.productId === "string" && typeof o.quantity === "number" && o.quantity > 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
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
    for (const i of items) {
      const product = getProductById(i.productId);
      if (!product || product.stock <= 0) continue; // produit retiré ou épuisé
      const quantity = Math.min(i.quantity, product.stock);
      out.push({ ...i, quantity, key: lineKey(i), product, lineTotal: product.price * quantity });
    }
    return out;
  }, [items]);

  const count = lines.reduce((s, l) => s + l.quantity, 0);
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);

  const addItem = useCallback<CartContextValue["addItem"]>((product, opts, openDrawer = true) => {
    if (product.stock <= 0) return;
    dispatch({
      type: "add",
      item: { productId: product.id, size: opts.size, color: opts.color, quantity: opts.quantity },
      max: product.stock,
    });
    setLastAdded({ name: product.name, at: Date.now() });
    if (openDrawer) setIsOpen(true);
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    const productId = key.split("|")[0];
    const max = getProductById(productId)?.stock ?? 1;
    dispatch({ type: "setQty", key, quantity, max });
  }, []);

  const value: CartContextValue = {
    lines,
    count,
    subtotal,
    hydrated,
    isOpen,
    lastAdded,
    openCart: useCallback(() => setIsOpen(true), []),
    closeCart: useCallback(() => setIsOpen(false), []),
    addItem,
    setQuantity,
    removeItem: useCallback((key: string) => dispatch({ type: "remove", key }), []),
    clear: useCallback(() => dispatch({ type: "clear" }), []),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}
