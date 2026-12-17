"use client";

import Link from "next/link";
import { Trash2, X } from "lucide-react";
import { useCart, type CartGroup } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { isVariantAvailable } from "@/lib/variants";
import { Visual } from "@/components/ui/Visual";
import { QuantityInput } from "./QuantityInput";

/**
 * Un article du panier avec toutes ses variantes (couleur, taille, quantité) :
 * modification de la couleur / taille / quantité, suppression d'une variante ou de l'article.
 */
export function CartGroupItem({ group, onNavigate }: { group: CartGroup; onNavigate?: () => void }) {
  const { setQuantity, updateVariant, removeItem, removeProduct, maxFor } = useCart();
  const { product, lines } = group;
  const hasColors = product.colors.length > 0;
  const hasSizes = product.sizes.length > 0;

  return (
    <li className="py-5">
      <div className="flex gap-4">
        <Link href={`/boutique/${product.slug}`} onClick={onNavigate} className="shrink-0">
          <Visual
            src={product.images[0]}
            alt={product.name}
            kind={product.category}
            tone="mist"
            productColor={product.colors.find((c) => c.name === lines[0]?.color)?.hex}
            showLabel={false}
            sizes="80px"
            className="h-24 w-20 rounded-xl"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <Link href={`/boutique/${product.slug}`} onClick={onNavigate} className="font-semibold uppercase leading-snug hover:text-forest">
              {product.name}
            </Link>
            <button
              type="button"
              onClick={() => removeProduct(product.id)}
              className="-mr-2 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/50 hover:bg-ink/5 hover:text-ink"
              aria-label={`Retirer complètement ${product.name} du panier`}
              title="Retirer l'article"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-0.5 text-xs text-ink/60">Prix unitaire : {formatPrice(product.price)}</p>
          <p className="mt-2 text-sm">
            <span className="text-ink/60">Sous-total ({group.quantity}) : </span>
            <span className="font-bold tabular-nums">{formatPrice(group.subtotal)}</span>
          </p>
        </div>
      </div>

      {(hasColors || hasSizes || lines.length > 1) && (
        <div className="mt-3 overflow-hidden rounded-xl border border-ink/10 bg-white">
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-2 border-b border-ink/10 bg-paper/60 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-ink/55">
            <span>{[hasColors && "Couleur", hasSizes && "Taille"].filter(Boolean).join(" / ") || "Variante"}</span>
            <span className="pr-1">Quantité</span>
            <span className="sr-only">Supprimer</span>
          </div>
          <ul className="divide-y divide-ink/5">
            {lines.map((l, i) => (
              <li key={l.key} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-2 px-3 py-2">
                <div className="flex min-w-0 gap-1.5">
                  {hasColors && (
                    <select
                      value={l.color ?? ""}
                      onChange={(e) => updateVariant(l.key, { color: e.target.value, size: l.size })}
                      aria-label={`Couleur de la variante ${i + 1}`}
                      className="h-9 min-w-0 flex-1 rounded-lg border border-ink/15 bg-white px-1.5 text-xs font-medium"
                    >
                      {product.colors.map((c) => (
                        <option key={c.name} value={c.name} disabled={!isVariantAvailable(product, c.name, l.size)}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  )}
                  {hasSizes && (
                    <select
                      value={l.size ?? ""}
                      onChange={(e) => updateVariant(l.key, { color: l.color, size: e.target.value })}
                      aria-label={`Taille de la variante ${i + 1}`}
                      className="h-9 w-[3.75rem] shrink-0 rounded-lg border border-ink/15 bg-white px-1.5 text-xs font-semibold"
                    >
                      {product.sizes.map((s) => (
                        <option key={s} value={s} disabled={!isVariantAvailable(product, l.color, s)}>
                          {s}
                        </option>
                      ))}
                    </select>
                  )}
                  {!hasColors && !hasSizes && <span className="text-xs text-ink/60">Modèle unique</span>}
                </div>
                <QuantityInput
                  size="sm"
                  value={l.quantity}
                  max={maxFor(l.key)}
                  onChange={(n) => setQuantity(l.key, n)}
                  label={`Quantité de la variante ${i + 1}`}
                />
                <button
                  type="button"
                  onClick={() => removeItem(l.key)}
                  className="grid h-8 w-8 place-items-center rounded-full text-ink/45 hover:bg-ink/5 hover:text-ink"
                  aria-label={`Supprimer la variante ${[l.color, l.size].filter(Boolean).join(" ")}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}
