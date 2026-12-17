"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Ruler, ShoppingBag, Truck } from "lucide-react";
import type { Product } from "@/data/types";
import { useCart } from "@/context/CartContext";
import { getCategory } from "@/data/categories";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/format";
import { Visual } from "@/components/ui/Visual";
import { Price, ProductBadges, categoryTone } from "@/components/ui/ProductBits";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { QuantityInput } from "@/components/cart/QuantityInput";

export function ProductDetails({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [size, setSize] = useState<string | undefined>(product.sizes.length === 1 ? product.sizes[0] : undefined);
  const [color, setColor] = useState<string | undefined>(product.colors[0]?.name);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);

  const soldOut = product.stock <= 0;
  const lowStock = !soldOut && product.stock <= 5;
  const needsSize = product.sizes.length > 0;
  const colorHex = product.colors.find((c) => c.name === color)?.hex;
  const category = getCategory(product.category);

  // Galerie : vraies photos si disponibles, sinon une vue par couleur.
  const gallery: { src: string | null; hex?: string }[] = product.images.length
    ? product.images.map((src) => ({ src }))
    : product.colors.length
      ? product.colors.map((c) => ({ src: null, hex: c.hex }))
      : [{ src: null }];

  function validate() {
    if (needsSize && !size) {
      setSizeError(true);
      document.getElementById("size-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  }

  function handleAdd() {
    if (!validate()) return;
    addItem(product, { size, color, quantity: qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleWhatsApp() {
    if (!validate()) return;
    addItem(product, { size, color, quantity: qty }, false);
    router.push("/commande");
  }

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
                    if (!product.images.length && product.colors[i]) setColor(product.colors[i].name);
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

        <div className="mt-8 space-y-7 border-t border-ink/10 pt-7">
          {product.colors.length > 0 && (
            <fieldset>
              <legend className="mb-3 text-sm">
                <span className="font-semibold">Couleur</span> <span className="text-ink/60">— {color}</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      setColor(c.name);
                      if (!product.images.length) setActiveImg(i);
                    }}
                    aria-pressed={color === c.name}
                    aria-label={c.name}
                    title={c.name}
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-full ring-2 ring-offset-2 ring-offset-cream transition",
                      color === c.name ? "ring-ink" : "ring-ink/10 hover:ring-ink/40",
                    )}
                    style={{ background: c.hex }}
                  >
                    {color === c.name && <Check className={cn("h-4 w-4", isLight(c.hex) ? "text-ink" : "text-cream")} />}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {needsSize && (
            <fieldset id="size-picker">
              <legend className="mb-3 flex w-full items-center justify-between text-sm">
                <span>
                  <span className="font-semibold">Taille</span> {size && <span className="text-ink/60">— {size}</span>}
                </span>
                <Link href="/guide-des-tailles" className="inline-flex items-center gap-1.5 text-ink/70 underline underline-offset-4 hover:text-ink">
                  <Ruler className="h-4 w-4" /> Guide des tailles
                </Link>
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSize(s);
                      setSizeError(false);
                    }}
                    aria-pressed={size === s}
                    className={cn(
                      "h-12 min-w-14 rounded-full border px-4 text-sm font-semibold transition-colors",
                      size === s ? "border-ink bg-ink text-cream" : "border-ink/20 bg-white hover:border-ink",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="mt-2 text-sm font-medium text-red-700" role="alert">
                  Choisis une taille pour continuer.
                </p>
              )}
            </fieldset>
          )}

          {!soldOut && (
            <div>
              <p className="mb-3 text-sm font-semibold">Quantité</p>
              <QuantityInput value={qty} onChange={setQty} max={product.stock} label="Quantité" />
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <button type="button" onClick={handleWhatsApp} disabled={soldOut} className="btn btn-whatsapp min-h-14 w-full text-[0.82rem]">
            <WhatsAppIcon className="h-5 w-5" /> Commander sur WhatsApp
          </button>
          <button type="button" onClick={handleAdd} disabled={soldOut} className="btn btn-outline-dark min-h-14 w-full">
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span key="ok" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                  <Check className="h-4 w-4" /> Ajouté au panier
                </motion.span>
              ) : (
                <motion.span key="add" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                  <ShoppingBag className="h-4 w-4" /> Ajouter au panier
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          {soldOut && (
            <a
              href={buildWhatsAppUrl(`Bonjour TCHAKAN ! Le produit « ${product.name} » sera-t-il bientôt de nouveau disponible ?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm font-semibold underline underline-offset-4"
            >
              Être prévenu du retour en stock (WhatsApp)
            </a>
          )}
          <p className="text-center text-xs text-ink/55">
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
          {needsSize && (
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

function isLight(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 160;
}
