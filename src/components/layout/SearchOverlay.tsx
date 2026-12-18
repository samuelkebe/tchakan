"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { searchProducts } from "@/lib/catalog";
import { useCatalog } from "@/context/CatalogContext";
import { formatPrice } from "@/lib/format";
import { Visual } from "@/components/ui/Visual";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { products } = useCatalog();
  const results = useMemo(() => (q.trim() ? searchProducts(q, products).slice(0, 6) : []), [q, products]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Recherche"
            className="bg-cream pb-6 shadow-2xl"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <form
              role="search"
              className="container-x flex h-20 items-center gap-3 border-b border-ink/10"
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
                router.push(`/boutique${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
              }}
            >
              <Search className="h-5 w-5 shrink-0 text-ink/50" aria-hidden />
              <label htmlFor="site-search" className="sr-only">
                Rechercher un produit
              </label>
              <input
                ref={inputRef}
                id="site-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Casquette, t-shirt, hoodie…"
                className="h-full flex-1 bg-transparent text-lg outline-none placeholder:text-ink/35 md:text-2xl"
                autoComplete="off"
              />
              <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Fermer la recherche">
                <X className="h-5 w-5" />
              </button>
            </form>
            <div className="container-x pt-5">
              {q.trim() && results.length === 0 && (
                <p className="py-6 text-ink/60">Aucun produit ne correspond à « {q} ».</p>
              )}
              {results.length > 0 && (
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/boutique/${p.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-mist/50"
                      >
                        <Visual
                          src={p.images[0]}
                          alt={p.name}
                          kind={p.category}
                          tone="mist"
                          productColor={p.colors[0]?.hex}
                          showLabel={false}
                          sizes="64px"
                          className="h-16 w-16 shrink-0 rounded-xl"
                        />
                        <span className="min-w-0">
                          <span className="block truncate font-semibold">{p.name}</span>
                          <span className="text-sm text-ink/60">{formatPrice(p.price)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {!q.trim() && (
                <div className="flex flex-wrap gap-2 py-2">
                  {["Casquette", "T-shirt", "Hoodie", "Sweat"].map((s) => (
                    <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:border-ink">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {q.trim() && (
                <Link
                  href={`/boutique?q=${encodeURIComponent(q.trim())}`}
                  onClick={onClose}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-forest"
                >
                  Voir tous les résultats <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
