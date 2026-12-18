"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Truck } from "lucide-react";
import type { Product } from "@/data/types";
import { useCatalog } from "@/context/CatalogContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/format";
import { Visual } from "@/components/ui/Visual";
import { Price, ProductBadges, categoryTone } from "@/components/ui/ProductBits";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { VariantBuilder } from "./VariantBuilder";

export function ProductDetails({ product }: { product: Product }) {
  const [activeImg, setActiveImg] = useState(0);
  // Couleur affichée dans le visuel (aperçu, pilotée par la galerie et le sélecteur de variantes).
  const color = product.images.length ? undefined : product.colors[activeImg]?.name;
  const colorHex = product.colors.find((c) => c.name === color)?.hex;

  const soldOut = product.stock <= 0;
  const lowStock = !soldOut && product.stock <= 5;
  const category = useCatalog().categories.find((c) => c.slug === product.category);

  // Galerie : vraies photos si disponibles, sinon une vue par couleur.
  const gallery: { src: string | null; hex?: string }[] = product.images.length
    ? product.images.map((src) => ({ src }))
    : product.colors.length
      ? product.colors.map((c) => ({ src: null, hex: c.hex }))
      : [{ src: null }];

  return (
    <div className="container-x grid gap-10 pb-20 pt-4 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* Galerie */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex flex-col-reverse gap-3 md:flex-row">
          {gallery.length > 1 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto md:w-20 md:flex-col" role="tablist" aria-label="Photos du produit">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={activeImg === i}
                  aria-label={`Photo ${i + 1}`}
                  onClick={() => {
                    setActiveImg(i);
                  }}
                  className={cn(
                    "shrink-0 overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-cream transition",
                    activeImg === i ? "ring-ink" : "ring-transparent opacity-70 hover:opacity-100",
                  )}
                >
                  <Visual
                    src={g.src}
                    alt=""
                    kind={product.category}
                    tone={categoryTone(product.category)}
                    productColor={g.hex}
                    showLabel={false}
                    sizes="80px"
                    className="h-20 w-16 md:h-24 md:w-20"
                  />
                </button>
              ))}
            </div>
          )}
          <div className="relative flex-1 overflow-hidden rounded-[1.75rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeImg + (product.images.length ? "" : (colorHex ?? ""))}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Visual
                  src={gallery[activeImg]?.src}
                  alt={`${product.name}${color ? ` — ${color}` : ""}`}
                  kind={product.category}
                  tone={categoryTone(product.category)}
                  productColor={product.images.length ? undefined : colorHex}
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[4/5] w-full"
                />
              </motion.div>
            </AnimatePresence>
            <ProductBadges product={product} className="absolute left-4 top-4 z-[3]" />
          </div>
        </div>
      </div>

      {/* Informations */}
      <div>
        <nav aria-label="Fil d'Ariane" className="text-xs text-ink/55">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="hover:text-ink">Accueil</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/boutique" className="hover:text-ink">Boutique</Link></li>
            <li aria-hidden>/</li>
            <li><Link href={`/boutique?categorie=${product.category}`} className="hover:text-ink">{category?.name}</Link></li>
          </ol>
        </nav>

        <h1 className="mt-5 text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-[2.6rem]">{product.name}</h1>
        <Price product={product} large className="mt-4" />
        <p className="mt-4 text-lg text-ink/75">{product.description}</p>

        <p className={cn("mt-5 flex items-center gap-2 text-sm font-semibold", soldOut ? "text-red-700" : "text-forest")}>
          <span className={cn("h-2 w-2 rounded-full", soldOut ? "bg-red-700" : lowStock ? "bg-amber-500" : "bg-leaf")} />
          {soldOut ? "Épuisé pour le moment" : lowStock ? `Plus que ${product.stock} en stock` : "En stock"}
        </p>

        <div className="mt-8 border-t border-ink/10 pt-7">
          {soldOut ? (
            <a
              href={buildWhatsAppUrl(`Bonjour TCHAKAN ! Le produit « ${product.name} » sera-t-il bientôt de nouveau disponible ?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp min-h-14 w-full text-[0.82rem]"
            >
              <WhatsAppIcon className="h-5 w-5" /> Être prévenu du retour en stock
            </a>
          ) : (
            <VariantBuilder
              product={product}
              onPreviewColor={(c) => {
                const i = product.colors.findIndex((x) => x.name === c);
                if (i >= 0 && !product.images.length) setActiveImg(i);
              }}
            />
          )}
          <p className="mt-3 text-center text-xs text-ink/55">
            Aucun paiement en ligne : la commande est confirmée avec toi sur WhatsApp.
          </p>
        </div>

        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          <Accordion title="Description" defaultOpen>
            {product.longDescription.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Accordion>
          <Accordion title="Caractéristiques">
            <ul>
              {product.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
              {product.colors.length > 0 && <li>Coloris : {product.colors.map((c) => c.name).join(", ")}</li>}
              {product.sizes.length > 0 && <li>Tailles : {product.sizes.join(", ")}</li>}
            </ul>
          </Accordion>
          {product.sizes.length > 0 && (
            <Accordion title="Guide des tailles">
              <p>
                Consulte notre <Link href="/guide-des-tailles">guide des tailles</Link> ou demande conseil sur WhatsApp :
                l&apos;équipe t&apos;aide à choisir la bonne taille avant de confirmer ta commande.
              </p>
            </Accordion>
          )}
          <Accordion title="Livraison" icon={<Truck className="h-4 w-4" />}>
            <p>
              Les frais et délais de livraison dépendent de ta ville et de ton quartier. Ils te sont communiqués sur
              WhatsApp avant toute confirmation de commande.
            </p>
            <p>
              Plus d&apos;informations : <Link href="/livraison-retours">Livraison et retours</Link>.
            </p>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen, icon }: { title: string; children: React.ReactNode; defaultOpen?: boolean; icon?: React.ReactNode }) {
  return (
    <details className="group" open={defaultOpen}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-bold uppercase tracking-[0.14em] [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          {icon}
          {title}
        </span>
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
      </summary>
      <div className="prose-tchakan pb-6 text-[0.95rem]">{children}</div>
    </details>
  );
}

