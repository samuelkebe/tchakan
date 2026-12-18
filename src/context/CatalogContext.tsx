"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Category, Product } from "@/data/types";
import type { CatalogSource } from "@/lib/catalog-source";

export interface CatalogValue {
  source: CatalogSource;
  products: Product[];
  categories: Category[];
}

const CatalogContext = createContext<CatalogValue | null>(null);

/** Transmet aux composants client le catalogue chargé côté serveur (layout racine). */
export function CatalogProvider({ value, children }: { value: CatalogValue; children: ReactNode }) {
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog doit être utilisé dans <CatalogProvider>");
  return ctx;
}
