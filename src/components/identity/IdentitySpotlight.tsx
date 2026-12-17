"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSessionIdentity } from "@/context/IdentityRotation";
import { cn } from "@/lib/format";
import { IdentityComposition } from "./IdentityComposition";

/**
 * Section éditoriale « Identity Collection » insérée dans une rubrique du site.
 * L'identité affichée est attribuée à la rubrique pour toute la session (voir IdentityRotation).
 */
export function IdentitySpotlight({
  slot,
  tone = "paper",
  className,
}: {
  /** Identifiant de la rubrique (ex. "accueil", "boutique") : une identité différente par rubrique. */
  slot: string;
  tone?: "paper" | "cream" | "ink";
  className?: string;
}) {
  const identity = useSessionIdentity(slot);
  const dark = tone === "ink";

  return (
    <section
      className={cn(
        "py-16 md:py-24",
        tone === "paper" && "bg-paper",
        tone === "cream" && "bg-cream",
        dark && "bg-ink text-cream",
        className,
      )}
      aria-label="TCHAKAN Identity Collection"
    >
      <div className="container-x grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-sm md:max-w-none">
          <div className="overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(23,26,23,0.45)]">
            <AnimatePresence mode="wait">
              {identity ? (
                <motion.div key={identity.slug} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
                  <IdentityComposition identity={identity} />
                </motion.div>
              ) : (
                <div key="skeleton" className={cn("aspect-[4/5] w-full animate-pulse", dark ? "bg-cream/10" : "bg-ink/5")} />
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="min-h-[16rem]">
          <p className={cn("eyebrow", dark ? "text-sage" : "text-leaf")}>TCHAKAN — Identity Collection</p>
          {identity ? (
            <motion.div key={identity.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <h2 className="mt-4 font-condensed text-[clamp(3rem,9vw,5.5rem)] uppercase leading-[0.9]">
                Le peuple {identity.name}
              </h2>
              <p className={cn("mt-3 text-xs font-semibold uppercase tracking-[0.18em]", dark ? "text-cream/60" : "text-ink/55")}>
                Groupe {identity.family}
                {identity.regions && <> · {identity.regions}</>}
              </p>
              {identity.presentation && (
                <p className={cn("mt-6 line-clamp-4 max-w-xl text-lg leading-relaxed", dark ? "text-cream/80" : "text-ink/75")}>
                  {identity.presentation}
                </p>
              )}
              {identity.centralElement && (
                <p className={cn("mt-4 text-sm", dark ? "text-cream/65" : "text-ink/60")}>
                  Élément culturel documenté : <strong className={dark ? "text-cream" : "text-ink"}>{identity.centralElement.name}</strong>
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/identites/${identity.slug}`} className={cn("btn", dark ? "btn-light" : "btn-primary")}>
                  Découvrir <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/identites" className={cn("btn", dark ? "btn-outline-light" : "btn-outline-dark")}>
                  Toutes nos identités
                </Link>
              </div>
            </motion.div>
          ) : (
            <div className="mt-4 space-y-4" aria-hidden>
              <div className={cn("h-16 w-3/4 rounded-lg", dark ? "bg-cream/10" : "bg-ink/5")} />
              <div className={cn("h-24 w-full rounded-lg", dark ? "bg-cream/10" : "bg-ink/5")} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
