"use client";

import { Check } from "lucide-react";
import type { Product } from "@/data/types";
import { cn } from "@/lib/format";
import { isVariantAvailable, variantKey } from "@/lib/variants";

/** Quantités de la panoplie, indexées par `variantKey` (couleur|taille). */
export type PanoplieQuantities = Record<string, number>;

/**
 * Grille couleurs × tailles : une case = une combinaison, on y saisit la quantité.
 * Permet de composer d'un coup un lot de même couleur / tailles différentes,
 * de couleurs différentes / même taille, ou tout mélange.
 */
export function PanoplieGrid({
  product,
  quantities,
  onChange,
  maxTotal,
}: {
  product: Product;
  quantities: PanoplieQuantities;
  onChange: (next: PanoplieQuantities) => void;
  maxTotal: number;
}) {
  const colors: (string | undefined)[] = product.colors.length ? product.colors.map((c) => c.name) : [undefined];
  const sizes: (string | undefined)[] = product.sizes.length ? product.sizes : [undefined];
  const hexOf = (name?: string) => product.colors.find((c) => c.name === name)?.hex;

  const total = Object.values(quantities).reduce((s, n) => s + n, 0);
  const qty = (color?: string, size?: string) => quantities[variantKey({ color, size })] ?? 0;

  function set(color: string | undefined, size: string | undefined, n: number) {
    const k = variantKey({ color, size });
    const others = total - (quantities[k] ?? 0);
    const value = Math.max(0, Math.min(n, maxTotal - others));
    const next = { ...quantities };
    if (value > 0) next[k] = value;
    else delete next[k];
    onChange(next);
  }

  /** Ajoute 1 à chaque combinaison disponible d'une ligne (couleur) ou d'une colonne (taille). */
  function addOneTo(cells: [string | undefined, string | undefined][]) {
    const next = { ...quantities };
    let room = maxTotal - total;
    for (const [c, s] of cells) {
      if (room <= 0) break;
      if (!isVariantAvailable(product, c, s)) continue;
      const k = variantKey({ color: c, size: s });
      next[k] = (next[k] ?? 0) + 1;
      room--;
    }
    onChange(next);
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white">
      <table className="w-full border-collapse text-sm">
        {product.sizes.length > 0 && (
          <thead>
            <tr>
              <th className="p-2 text-left text-xs font-normal text-ink/60">
                {product.colors.length > 0 ? "Couleur \\ Taille" : "Taille"}
              </th>
              {sizes.map((s) => (
                <th key={s} className="p-1.5 text-center">
                  <button
                    type="button"
                    onClick={() => addOneTo(colors.map((c) => [c, s]))}
                    className="min-w-10 rounded-full border border-ink/20 px-2 py-1 text-xs font-semibold hover:border-ink"
                    title={product.colors.length > 1 ? `+1 en taille ${s} dans chaque couleur` : `+1 en taille ${s}`}
                  >
                    {s}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {colors.map((c) => (
            <tr key={c ?? "-"} className="border-t border-ink/10">
              <th scope="row" className="p-2 text-left font-normal">
                {c ? (
                  <button
                    type="button"
                    onClick={() => addOneTo(sizes.map((s) => [c, s]))}
                    className="flex items-center gap-2 rounded-full py-0.5 pr-2 text-xs font-semibold hover:bg-ink/5"
                    title={product.sizes.length > 1 ? `+1 en ${c} dans chaque taille` : `+1 en ${c}`}
                  >
                    <span className="h-5 w-5 shrink-0 rounded-full ring-1 ring-ink/15" style={{ background: hexOf(c) }} />
                    <span className="whitespace-nowrap">{c}</span>
                  </button>
                ) : (
                  <span className="text-xs text-ink/60">Quantité</span>
                )}
              </th>
              {sizes.map((s) => {
                const available = isVariantAvailable(product, c, s);
                const n = qty(c, s);
                const label = [c, s && `taille ${s}`].filter(Boolean).join(", ");
                return (
                  <td key={s ?? "-"} className="p-1.5 text-center">
                    {available ? (
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={n ? String(n) : ""}
                        placeholder="0"
                        onChange={(e) => set(c, s, Number(e.target.value.replace(/\D/g, "") || 0))}
                        onFocus={(e) => e.target.select()}
                        aria-label={`Quantité ${label}`}
                        className={cn(
                          "h-10 w-12 rounded-lg border text-center font-semibold tabular-nums outline-none transition-colors placeholder:text-ink/25 focus:ring-2 focus:ring-sage/60",
                          n ? "border-ink bg-ink text-cream" : "border-ink/15 bg-white",
                        )}
                      />
                    ) : (
                      <span className="inline-grid h-10 w-12 place-items-center rounded-lg border border-dashed border-ink/15 text-xs text-ink/30" title={`${label} : indisponible`}>
                        —
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="flex items-center gap-1.5 border-t border-ink/10 px-3 py-2 text-[0.7rem] text-ink/55">
        <Check className="h-3 w-3" />
        Saisis une quantité par case. Clique sur une couleur ou une taille pour ajouter 1 pièce à toute la ligne ou la colonne.
      </p>
    </div>
  );
}
