"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories } from "@/data/categories";
import type { CategorySlug } from "@/data/types";
import { getPublishedProducts, searchProducts, sortByNewest } from "@/lib/catalog";
import { cn, formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";
import { ProductGrid } from "./ProductGrid";

const PAGE_SIZE = 8;
type Sort = "nouveautes" | "prix-asc" | "prix-desc";
const sortLabels: Record<Sort, string> = {
  nouveautes: "Nouveautés",
  "prix-asc": "Prix croissant",
  "prix-desc": "Prix décroissant",
};

export function ShopView() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const all = useMemo(() => getPublishedProducts(), []);
  const priceMin = Math.min(...all.map((p) => p.price));
  const priceMax = Math.max(...all.map((p) => p.price));

  const category = (params.get("categorie") as CategorySlug | null) ?? null;
  const sort = (params.get("tri") as Sort | null) ?? "nouveautes";
  const urlQuery = params.get("q") ?? "";

  const [query, setQuery] = useState(urlQuery);
  const [maxPrice, setMaxPrice] = useState(priceMax);
  const [onlySale, setOnlySale] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => setQuery(urlQuery), [urlQuery]);

  // Recherche synchronisée avec l'URL (après une courte pause de frappe).
  useEffect(() => {
    if (query === urlQuery) return;
    const t = setTimeout(() => updateParams({ q: query.trim() || null }), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  useEffect(() => setVisible(PAGE_SIZE), [category, sort, urlQuery, maxPrice, onlySale, onlyInStock]);

  function updateParams(next: Record<string, string | null>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v) sp.set(k, v);
      else sp.delete(k);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const filtered = useMemo(() => {
    let list = searchProducts(urlQuery, all);
    if (category) list = list.filter((p) => p.category === category);
    list = list.filter((p) => p.price <= maxPrice);
    if (onlySale) list = list.filter((p) => p.onSale);
    if (onlyInStock) list = list.filter((p) => p.stock > 0);
    if (sort === "prix-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "prix-desc") return [...list].sort((a, b) => b.price - a.price);
    return sortByNewest(list);
  }, [all, urlQuery, category, maxPrice, onlySale, onlyInStock, sort]);

  const activeCount = (category ? 1 : 0) + (maxPrice < priceMax ? 1 : 0) + (onlySale ? 1 : 0) + (onlyInStock ? 1 : 0) + (urlQuery ? 1 : 0);
  const hasDemo = all.some((p) => p.isDemo);

  function resetAll() {
    setMaxPrice(priceMax);
    setOnlySale(false);
    setOnlyInStock(false);
    setQuery("");
    router.replace(pathname, { scroll: false });
  }

  const filtersPanel = (
    <div className="space-y-8">
      <fieldset>
        <legend className="eyebrow mb-3 text-ink/60">Catégories</legend>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
          <Chip active={!category} onClick={() => updateParams({ categorie: null })}>
            Tout voir <span className="opacity-50">{all.length}</span>
          </Chip>
          {categories.map((c) => (
            <Chip key={c.slug} active={category === c.slug} onClick={() => updateParams({ categorie: c.slug })}>
              {c.name} <span className="opacity-50">{all.filter((p) => p.category === c.slug).length}</span>
            </Chip>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-3 text-ink/60">Prix maximum</legend>
        <input
          type="range"
          min={priceMin}
          max={priceMax}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-forest"
          aria-label="Prix maximum"
          aria-valuetext={formatPrice(maxPrice)}
        />
        <div className="mt-1 flex justify-between text-sm">
          <span className="text-ink/50">{formatPrice(priceMin)}</span>
          <span className="font-semibold">{formatPrice(maxPrice)}</span>
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="eyebrow mb-3 text-ink/60">Disponibilité</legend>
        <Toggle checked={onlyInStock} onChange={setOnlyInStock} label="En stock uniquement" />
        <Toggle checked={onlySale} onChange={setOnlySale} label="En promotion" />
      </fieldset>

      {activeCount > 0 && (
        <button type="button" onClick={resetAll} className="text-sm font-semibold underline underline-offset-4">
          Réinitialiser les filtres
        </button>
      )}
    </div>
  );

  return (
    <div className="container-x pb-24">
      {/* Barre d'outils */}
      <div className="sticky top-[68px] z-20 -mx-5 mb-8 flex items-center gap-2 border-b border-ink/10 bg-cream/95 px-5 py-3 backdrop-blur md:mx-0 md:px-0">
        <div className="relative flex-1 md:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden />
          <label htmlFor="shop-search" className="sr-only">
            Rechercher dans la boutique
          </label>
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher…"
            className="input min-h-11 rounded-full py-2 pl-10"
          />
        </div>
        <button
          type="button"
          onClick={() => setFiltersOpen(true)}
          className="flex h-11 items-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-sm font-semibold lg:hidden"
          aria-expanded={filtersOpen}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filtres{activeCount > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-forest px-1 text-[0.65rem] text-cream">{activeCount}</span>}
        </button>
        <label htmlFor="shop-sort" className="sr-only">
          Trier par
        </label>
        <select
          id="shop-sort"
          value={sort}
          onChange={(e) => updateParams({ tri: e.target.value === "nouveautes" ? null : e.target.value })}
          className="h-11 rounded-full border border-ink/15 bg-white px-4 text-sm font-semibold md:ml-auto"
        >
          {(Object.keys(sortLabels) as Sort[]).map((s) => (
            <option key={s} value={s}>
              {sortLabels[s]}
            </option>
          ))}
        </select>
      </div>

      {/*{hasDemo && siteConfig.showDemoBadges && (*/}
      {/*  <p className="mb-8 rounded-2xl border border-dashed border-ink/25 bg-white/60 px-4 py-3 text-sm text-ink/70">*/}
      {/*    <strong>Catalogue de démonstration</strong> : produits, prix et stocks sont des exemples à remplacer par le*/}
      {/*    catalogue réel (fichier <code className="text-xs">src/data/products.ts</code>).*/}
      {/*  </p>*/}
      {/*)}*/}

      <div className="grid gap-10 lg:grid-cols-[14rem_1fr]">
        <aside className="hidden lg:block" aria-label="Filtres">
          <div className="sticky top-40">{filtersPanel}</div>
        </aside>

        <div>
          <p className="mb-6 text-sm text-ink/60" aria-live="polite">
            {filtered.length} produit{filtered.length > 1 ? "s" : ""}
            {urlQuery && <> pour « {urlQuery} »</>}
          </p>
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white px-6 py-16 text-center">
              <p className="brush-title text-4xl">Rien trouvé</p>
              <p className="mt-3 text-ink/60">Essaie une autre recherche ou retire quelques filtres.</p>
              <button type="button" onClick={resetAll} className="btn btn-primary mt-6">
                Tout afficher
              </button>
            </div>
          ) : (
            <>
              <ProductGrid products={filtered.slice(0, visible)} priorityCount={4} className="xl:grid-cols-3 2xl:grid-cols-4" />
              {visible < filtered.length && (
                <div className="mt-14 flex flex-col items-center gap-3">
                  <p className="text-sm text-ink/50">
                    {visible} sur {filtered.length} produits
                  </p>
                  <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn btn-outline-dark">
                    Voir plus de produits
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Filtres mobile */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filtres">
          <button type="button" aria-label="Fermer les filtres" className="absolute inset-0 h-full w-full bg-ink/40" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-[2rem] bg-cream px-6 pb-8 pt-5">
            <div className="mb-6 flex items-center justify-between">
              <p className="brush-title text-3xl">Filtres</p>
              <button type="button" onClick={() => setFiltersOpen(false)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Fermer">
                <X className="h-5 w-5" />
              </button>
            </div>
            {filtersPanel}
            <button type="button" onClick={() => setFiltersOpen(false)} className="btn btn-primary mt-8 w-full">
              Voir {filtered.length} produit{filtered.length > 1 ? "s" : ""}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active ? "border-ink bg-ink text-cream" : "border-ink/15 bg-white hover:border-ink",
      )}
    >
      {children}
    </button>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-forest" />
      {label}
    </label>
  );
}
