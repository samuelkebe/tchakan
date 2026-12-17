"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/data/types";
import { useCart } from "@/context/CartContext";
import { Visual } from "@/components/ui/Visual";
import { Price, ProductBadges, categoryTone } from "@/components/ui/ProductBits";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const { addItem } = useCart();
  const needsChoice = product.sizes.length > 1 || product.colors.length > 1;
  const soldOut = product.stock <= 0;
  const href = `/boutique/${product.slug}`;

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden rounded-[1.4rem]">
        <Link href={href} tabIndex={-1} aria-hidden className="block">
          <Visual
            src={product.images[0]}
            alt={product.name}
            kind={product.category}
            tone={categoryTone(product.category)}
            productColor={product.colors[0]?.hex}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
            priority={priority}
            className="aspect-[4/5] w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
            imgClassName={product.images[1] ? "transition-opacity duration-500 group-hover:opacity-0" : undefined}
          />
          {product.images[1] && (
            <Visual
              src={product.images[1]}
              alt=""
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>
        <ProductBadges product={product} className="absolute left-3 top-3 z-[3]" />

        {/* Ajout rapide : direct si aucune variante à choisir, sinon renvoie vers la fiche. */}
        {!soldOut &&
          (needsChoice ? (
            <Link
              href={href}
              className="absolute bottom-3 right-3 z-[3] flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-cream shadow-lg transition-all duration-300 hover:bg-forest md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
              aria-label={`Choisir les options de ${product.name}`}
            >
              <Plus className="h-4 w-4" /> <span className="hidden sm:inline">Choisir</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() =>
                addItem(product, { quantity: 1, size: product.sizes[0], color: product.colors[0]?.name }, false)
              }
              className="absolute bottom-3 right-3 z-[3] flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-cream shadow-lg transition-all duration-300 hover:bg-forest md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
              aria-label={`Ajouter ${product.name} au panier`}
            >
              <Plus className="h-4 w-4" /> <span className="hidden sm:inline">Ajouter</span>
            </button>
          ))}
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-1 px-1">
        <h3 className="text-[0.95rem] font-semibold leading-snug">
          <Link href={href} className="hover:text-forest">
            {product.name}
          </Link>
        </h3>
        <Price product={product} />
        {product.colors.length > 1 && (
          <div className="mt-1 flex gap-1.5" aria-label={`${product.colors.length} couleurs disponibles`}>
            {product.colors.map((c) => (
              <span key={c.name} title={c.name} className="h-3.5 w-3.5 rounded-full ring-1 ring-ink/20" style={{ background: c.hex }} />
            ))}
          </div>
        )}
        <Link
          href={href}
          className="mt-3 inline-flex w-fit items-center text-[0.7rem] font-bold uppercase tracking-[0.16em] underline decoration-sage decoration-2 underline-offset-[6px] transition-colors hover:decoration-forest"
        >
          Voir le produit
        </Link>
      </div>
    </article>
  );
}
