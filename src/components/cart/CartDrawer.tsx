"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { Visual } from "@/components/ui/Visual";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { QuantityInput } from "./QuantityInput";

export function CartDrawer() {
  const { isOpen, closeCart, lines, subtotal, count, setQuantity, removeItem } = useCart();
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Fermer le panier" onClick={closeCart} className="absolute inset-0 h-full w-full cursor-default bg-ink/45 backdrop-blur-[2px]" />
          <motion.aside
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl outline-none"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <h2 id="cart-title" className="flex items-baseline gap-3">
                <span className="brush-title text-3xl">Ton panier</span>
                <span className="text-sm text-ink/55">
                  {count} article{count > 1 ? "s" : ""}
                </span>
              </h2>
              <button type="button" onClick={closeCart} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Fermer le panier">
                <X className="h-5 w-5" />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-mist">
                  <ShoppingBag className="h-8 w-8 text-forest" />
                </div>
                <p className="brush-title text-3xl">Ton panier est vide</p>
                <p className="text-sm text-ink/60">Trouve la pièce qui porte ton identité.</p>
                <Link href="/boutique" onClick={closeCart} className="btn btn-primary">
                  Découvrir la boutique
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
                  {lines.map((l) => (
                    <li key={l.key} className="flex gap-4 py-5">
                      <Link href={`/boutique/${l.product.slug}`} onClick={closeCart} className="shrink-0">
                        <Visual
                          src={l.product.images[0]}
                          alt={l.product.name}
                          kind={l.product.category}
                          tone="mist"
                          productColor={l.product.colors.find((c) => c.name === l.color)?.hex}
                          showLabel={false}
                          sizes="96px"
                          className="h-28 w-22 rounded-xl"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link href={`/boutique/${l.product.slug}`} onClick={closeCart} className="font-semibold leading-snug hover:text-forest">
                            {l.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(l.key)}
                            className="-mr-2 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/50 hover:bg-ink/5 hover:text-ink"
                            aria-label={`Retirer ${l.product.name} du panier`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-ink/60">
                          {[l.size && `Taille ${l.size}`, l.color].filter(Boolean).join(" · ") || "Modèle unique"}
                        </p>
                        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                          <QuantityInput
                            size="sm"
                            value={l.quantity}
                            max={l.product.stock}
                            onChange={(n) => setQuantity(l.key, n)}
                            label={`Quantité de ${l.product.name}`}
                          />
                          <p className="text-right">
                            <span className="block font-bold">{formatPrice(l.lineTotal)}</span>
                            {l.quantity > 1 && <span className="text-xs text-ink/50">{formatPrice(l.product.price)} / pièce</span>}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="border-t border-ink/10 bg-paper/60 px-5 pb-6 pt-5">
                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-ink/65">Sous-total</dt>
                      <dd className="font-semibold">{formatPrice(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-ink/65">Livraison</dt>
                      <dd className="text-ink/65">Confirmée sur WhatsApp</dd>
                    </div>
                    <div className="flex justify-between pt-2 text-base">
                      <dt className="font-bold">Total estimé</dt>
                      <dd className="font-bold">{formatPrice(subtotal)}</dd>
                    </div>
                  </dl>
                  <Link href="/commande" onClick={closeCart} className="btn btn-whatsapp mt-5 w-full">
                    <WhatsAppIcon className="h-5 w-5" /> Passer commande sur WhatsApp
                  </Link>
                  <button type="button" onClick={closeCart} className="mt-3 w-full py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/60 hover:text-ink">
                    Continuer mes achats
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
