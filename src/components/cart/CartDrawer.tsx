"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { CartGroupItem } from "./CartGroupItem";

export function CartDrawer() {
  const { isOpen, closeCart, groups, subtotal, count } = useCart();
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

            {groups.length === 0 ? (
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
                  {groups.map((g) => (
                    <CartGroupItem key={g.product.id} group={g} onNavigate={closeCart} />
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
