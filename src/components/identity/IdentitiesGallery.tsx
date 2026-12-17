"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { identities, families } from "@/data/identities";
import type { LanguageFamily } from "@/data/identity-types";
import { cn } from "@/lib/format";
import { IdentityComposition } from "./IdentityComposition";

export function IdentitiesGallery() {
  const [family, setFamily] = useState<LanguageFamily | "all">("all");
  const list = family === "all" ? identities : identities.filter((i) => i.family === family);

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filtrer par groupe">
        {(["all", ...families.map((f) => f.name)] as const).map((f) => {
          const count = f === "all" ? identities.length : identities.filter((i) => i.family === f).length;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFamily(f)}
              aria-pressed={family === f}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors",
                family === f ? "border-ink bg-ink text-cream" : "border-ink/15 bg-white hover:border-ink",
              )}
            >
              {f === "all" ? "Toutes" : f} <span className="opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((identity, i) => (
            <motion.li
              key={identity.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, delay: Math.min(i, 6) * 0.04 }}
              className="group"
            >
              <Link href={`/identites/${identity.slug}`} className="block overflow-hidden rounded-[1.5rem] shadow-[0_20px_40px_-28px_rgba(23,26,23,0.5)]">
                <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <IdentityComposition identity={identity} priority={i < 3} />
                </div>
              </Link>
              <div className="mt-4 flex items-start justify-between gap-4 px-1">
                <div className="min-w-0">
                  <h3 className="font-condensed text-3xl uppercase leading-none">{identity.name}</h3>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Groupe {identity.family}</p>
                  {identity.presentation && <p className="mt-2 line-clamp-2 text-sm text-ink/70">{identity.presentation}</p>}
                </div>
                <Link
                  href={`/identites/${identity.slug}`}
                  className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-ink"
                  aria-label={`Découvrir l'identité ${identity.name}`}
                >
                  Découvrir <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
