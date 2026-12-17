"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, LayoutGrid, List, Plus, Ruler, ShoppingBag, Trash2 } from "lucide-react";
import type { Product } from "@/data/types";
import { useCart } from "@/context/CartContext";
import { cn, formatPrice } from "@/lib/format";
import {
  isVariantAvailable,
  isVariantComplete,
  mergeVariants,
  totalQuantity,
  variantKey,
  variantLabel,
  type VariantSelection,
} from "@/lib/variants";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { QuantityInput } from "@/components/cart/QuantityInput";
import { PanoplieGrid, type PanoplieQuantities } from "./PanoplieGrid";

interface Row {
  id: number;
  color?: string;
  size?: string;
  quantity: number;
}

type Mode = "detail" | "panoplie";

/**
 * Sélecteur multi-variantes, ajouté au panier en une seule opération :
 * - « Article par article » : des lignes couleur + taille + quantité ;
 * - « Panoplie » : une grille couleurs × tailles pour composer un lot d'un coup
 *   (même couleur en plusieurs tailles, plusieurs couleurs en même taille, ou tout mélange).
 */
export function VariantBuilder({ product, onPreviewColor }: { product: Product; onPreviewColor?: (color?: string) => void }) {
  const router = useRouter();
  const { addItems } = useCart();
  const nextId = useRef(2);
  const hasColors = product.colors.length > 0;
  const hasSizes = product.sizes.length > 0;
  const firstColor = product.colors.find((c) => colorHasStock(c.name))?.name;
  const onlySize = product.sizes.length === 1 ? product.sizes[0] : undefined;

  const canPanoplie = product.colors.length > 1 || product.sizes.length > 1;
  const [mode, setMode] = useState<Mode>("detail");
  const [grid, setGrid] = useState<PanoplieQuantities>({});
  const [rows, setRows] = useState<Row[]>([{ id: 1, color: firstColor, size: onlySize, quantity: 1 }]);
  const [showErrors, setShowErrors] = useState(false);
  const [added, setAdded] = useState(false);

  function colorHasStock(color: string) {
    return hasSizes ? product.sizes.some((s) => isVariantAvailable(product, color, s)) : isVariantAvailable(product, color);
  }

  const gridSelection = useMemo(() => gridToSelection(grid), [grid]);
  const rowsTotal = totalQuantity(rows);
  const total = mode === "panoplie" ? totalQuantity(gridSelection) : rowsTotal;
  const merged = useMemo(() => mergeVariants(rows), [rows]);
  const duplicates = merged.length < rows.length;
  const incomplete = rows.filter((r) => !isVariantComplete(product, r));
  const overStock = total > product.stock;
  const emptyPanoplie = mode === "panoplie" && total === 0;
  /** Ce qui part au panier, quel que soit le mode. */
  const selection: VariantSelection[] = mode === "panoplie" ? gridSelection : merged;

  /** Change de mode en reportant la sélection en cours. */
  function switchMode(next: Mode) {
    if (next === mode) return;
    if (next === "panoplie") {
      const g: PanoplieQuantities = {};
      for (const v of merged) if (isVariantComplete(product, v)) g[variantKey(v)] = v.quantity;
      setGrid(g);
    } else if (gridSelection.length) {
      setRows(gridSelection.map((v) => ({ id: nextId.current++, ...v })));
    }
    setMode(next);
    setShowErrors(false);
  }

  function update(id: number, patch: Partial<Row>) {
    setRows((rs) =>
      rs.map((r) => {
        if (r.id !== id) return r;
        const next = { ...r, ...patch };
        // Si la nouvelle couleur rend la taille indisponible, on la retire.
        if (patch.color !== undefined && next.size && !isVariantAvailable(product, next.color, next.size)) next.size = undefined;
        return next;
      }),
    );
    if (patch.color) onPreviewColor?.(patch.color);
  }

  function addRow() {
    setRows((rs) => [...rs, { id: nextId.current++, color: firstColor, size: onlySize, quantity: 1 }]);
    setShowErrors(false);
  }

  function removeRow(id: number) {
    setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.id !== id) : rs));
  }

  function validate() {
    if (mode === "panoplie") {
      if (emptyPanoplie || overStock) {
        setShowErrors(true);
        return false;
      }
      return true;
    }
    if (incomplete.length || overStock) {
      setShowErrors(true);
      document.getElementById(`variant-${(incomplete[0] ?? rows[0]).id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  }

  function handleAdd() {
    if (!validate()) return;
    addItems(product, selection);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    setRows([{ id: nextId.current++, color: firstColor, size: onlySize, quantity: 1 }]);
    setGrid({});
    setShowErrors(false);
  }

  function handleWhatsApp() {
    if (!validate()) return;
    addItems(product, selection, false);
    router.push("/commande");
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">
          {mode === "panoplie"
            ? `Panoplie${gridSelection.length ? ` · ${gridSelection.length} combinaison${gridSelection.length > 1 ? "s" : ""}` : ""}`
            : rows.length > 1
              ? `${rows.length} variantes`
              : "Ta sélection"}
        </p>
        {hasSizes && (
          <Link href="/guide-des-tailles" className="inline-flex items-center gap-1.5 text-sm text-ink/70 underline underline-offset-4 hover:text-ink">
            <Ruler className="h-4 w-4" /> Guide des tailles
          </Link>
        )}
      </div>

      {canPanoplie && (
        <div className="mt-4 grid grid-cols-2 gap-1 rounded-full border border-ink/15 bg-white p-1" role="tablist" aria-label="Mode de sélection">
          {([
            ["detail", "Article par article", List],
            ["panoplie", "Panoplie", LayoutGrid],
          ] as const).map(([m, label, Icon]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => switchMode(m)}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors",
                mode === m ? "bg-ink text-cream" : "text-ink/65 hover:text-ink",
              )}
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </button>
          ))}
        </div>
      )}

      {mode === "panoplie" ? (
        <div className="mt-4">
          <p className="mb-3 text-xs text-ink/65">
            Compose ton lot : même couleur en plusieurs tailles, plusieurs couleurs dans la même taille, ou un mélange des deux.
          </p>
          <PanoplieGrid product={product} quantities={grid} onChange={setGrid} maxTotal={product.stock} />
          {showErrors && emptyPanoplie && (
            <p className="mt-3 text-sm font-medium text-red-700" role="alert">
              Saisis au moins une quantité dans la grille.
            </p>
          )}
          {gridSelection.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {gridSelection.map((v) => (
                <li key={variantKey(v)} className="rounded-full bg-paper px-3 py-1 text-xs">
                  <span className="font-semibold tabular-nums">{v.quantity} ×</span> {variantLabel(v)}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
      <>
      <ol className="mt-4 space-y-3">
        <AnimatePresence initial={false}>
          {rows.map((r, i) => {
            const rowIncomplete = showErrors && !isVariantComplete(product, r);
            const maxQty = Math.max(1, product.stock - (rowsTotal - r.quantity));
            return (
              <motion.li
                key={r.id}
                id={`variant-${r.id}`}
                layout
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "rounded-2xl border bg-white p-4",
                  rowIncomplete ? "border-red-400" : "border-ink/10",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow text-[0.62rem] text-leaf">Variante {String(i + 1).padStart(2, "0")}</p>
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRow(r.id)}
                      className="-mr-2 -mt-1 grid h-9 w-9 place-items-center rounded-full text-ink/45 hover:bg-ink/5 hover:text-ink"
                      aria-label={`Supprimer la variante ${i + 1}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {hasColors && (
                  <fieldset className="mt-3">
                    <legend className="mb-2 text-xs text-ink/60">
                      Couleur{r.color && <> : <span className="font-semibold text-ink">{r.color}</span></>}
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {product.colors.map((c) => {
                        const available = colorHasStock(c.name);
                        const selected = r.color === c.name;
                        return (
                          <button
                            key={c.name}
                            type="button"
                            disabled={!available}
                            onClick={() => update(r.id, { color: c.name })}
                            aria-pressed={selected}
                            aria-label={`${c.name}${available ? "" : " (indisponible)"}`}
                            title={c.name}
                            className={cn(
                              "relative grid h-9 w-9 place-items-center rounded-full ring-2 ring-offset-2 ring-offset-white transition disabled:cursor-not-allowed disabled:opacity-30",
                              selected ? "ring-ink" : "ring-ink/10 hover:ring-ink/40",
                            )}
                            style={{ background: c.hex }}
                          >
                            {selected && <Check className={cn("h-3.5 w-3.5", isLight(c.hex) ? "text-ink" : "text-cream")} />}
                            {!available && <span className="absolute h-[2px] w-10 rotate-45 bg-ink/60" aria-hidden />}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {hasSizes && (
                  <fieldset className="mt-3">
                    <legend className="mb-2 text-xs text-ink/60">
                      Taille{r.size && <> : <span className="font-semibold text-ink">{r.size}</span></>}
                    </legend>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((s) => {
                        const available = isVariantAvailable(product, r.color, s);
                        const selected = r.size === s;
                        return (
                          <button
                            key={s}
                            type="button"
                            disabled={!available}
                            onClick={() => update(r.id, { size: s })}
                            aria-pressed={selected}
                            aria-label={`Taille ${s}${available ? "" : " (indisponible dans cette couleur)"}`}
                            className={cn(
                              "h-10 min-w-11 rounded-full border px-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:border-dashed disabled:text-ink/30 disabled:line-through",
                              selected ? "border-ink bg-ink text-cream" : "border-ink/20 bg-white hover:border-ink",
                            )}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-xs text-ink/60">Quantité</span>
                  <QuantityInput
                    size="sm"
                    value={r.quantity}
                    max={maxQty}
                    onChange={(n) => update(r.id, { quantity: n })}
                    label={`Quantité de la variante ${i + 1}`}
                  />
                </div>

                {rowIncomplete && (
                  <p className="mt-2 text-sm font-medium text-red-700" role="alert">
                    {hasSizes && !r.size ? "Choisis une taille pour cette variante." : "Choisis une couleur pour cette variante."}
                  </p>
                )}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>

      <button
        type="button"
        onClick={addRow}
        disabled={rowsTotal >= product.stock}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/25 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink/75 transition-colors hover:border-ink hover:text-ink disabled:opacity-40"
      >
        <Plus className="h-4 w-4" /> Ajouter une variante
      </button>

      {duplicates && (
        <p className="mt-3 flex items-start gap-2 text-xs text-ink/65">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Les variantes identiques seront regroupées :{" "}
          {merged.filter((m) => rows.filter((r) => r.color === m.color && r.size === m.size).length > 1).map((m) => `${m.quantity} × ${variantLabel(m)}`).join(", ")}
        </p>
      )}
      </>
      )}
      {showErrors && overStock && (
        <p className="mt-3 text-sm font-medium text-red-700" role="alert">
          Stock disponible : {product.stock} pièce{product.stock > 1 ? "s" : ""} au total.
        </p>
      )}

      <dl className="mt-5 space-y-1.5 rounded-2xl bg-paper/70 px-4 py-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-ink/65">Quantité totale</dt>
          <dd className="font-semibold tabular-nums">{total}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink/65">Prix unitaire</dt>
          <dd className="tabular-nums">{formatPrice(product.price)}</dd>
        </div>
        <div className="flex justify-between border-t border-ink/10 pt-2 text-base">
          <dt className="font-bold">Sous-total</dt>
          <dd className="font-bold tabular-nums">{formatPrice(product.price * total)}</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-col gap-3">
        <button type="button" onClick={handleWhatsApp} className="btn btn-whatsapp min-h-14 w-full text-[0.82rem]">
          <WhatsAppIcon className="h-5 w-5" /> Commander sur WhatsApp
        </button>
        <button type="button" onClick={handleAdd} className="btn btn-outline-dark min-h-14 w-full">
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span key="ok" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                <Check className="h-4 w-4" /> Ajouté au panier
              </motion.span>
            ) : (
              <motion.span key="add" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                <ShoppingBag className="h-4 w-4" /> Ajouter au panier{total > 1 ? ` (${total})` : ""}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}

function isLight(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 160;
}

/** Cases de la grille → variantes (quantité > 0), dans l'ordre de saisie. */
function gridToSelection(grid: PanoplieQuantities): VariantSelection[] {
  return Object.entries(grid)
    .filter(([, n]) => n > 0)
    .map(([k, quantity]) => {
      const [color, size] = k.split("|");
      return { color: color === "-" ? undefined : color, size: size === "-" ? undefined : size, quantity };
    });
}
