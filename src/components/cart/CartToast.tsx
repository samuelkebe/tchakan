"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

/** Retour visuel discret lors d'un ajout au panier (quand le tiroir ne s'ouvre pas). */
export function CartToast() {
  const { lastAdded, isOpen } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!lastAdded) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2600);
    return () => clearTimeout(t);
  }, [lastAdded]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[60] flex justify-center px-4 md:top-24">
      <AnimatePresence>
        {visible && !isOpen && lastAdded && (
          <motion.p
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            className="flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm text-cream shadow-xl"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>
              <strong>{lastAdded.name}</strong> ajouté au panier
            </span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
