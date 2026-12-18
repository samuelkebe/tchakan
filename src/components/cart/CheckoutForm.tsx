"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, Info, MessageCircle, PackageCheck, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCatalog } from "@/context/CatalogContext";
import { placeOrder } from "@/app/actions/commande";
import { variantKey } from "@/lib/variants";
import { formatPrice, cn } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppUrl, isWhatsAppConfigured, openPendingWindow, openWhatsApp, type CustomerInfo } from "@/lib/whatsapp";
import { Visual } from "@/components/ui/Visual";
import { WhatsAppIcon } from "@/components/ui/Icons";

type Field = keyof CustomerInfo;
const empty: CustomerInfo = { fullName: "", phone: "", city: "", district: "", address: "", notes: "" };

const fields: { name: Field; label: string; autoComplete: string; required: boolean; type?: string; placeholder?: string; full?: boolean; textarea?: boolean }[] = [
  { name: "fullName", label: "Nom et prénom", autoComplete: "name", required: true, full: true },
  { name: "phone", label: "Numéro de téléphone", autoComplete: "tel", required: true, type: "tel", placeholder: "Avec l'indicatif pays" },
  { name: "city", label: "Ville", autoComplete: "address-level2", required: true },
  { name: "district", label: "Commune ou quartier", autoComplete: "address-level3", required: true },
  { name: "address", label: "Adresse de livraison", autoComplete: "street-address", required: true, placeholder: "Rue, repère, bâtiment…" },
  { name: "notes", label: "Informations complémentaires", autoComplete: "off", required: false, full: true, textarea: true, placeholder: "Créneau préféré, précisions sur l'adresse… (facultatif)" },
];

function validate(v: CustomerInfo): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (v.fullName.trim().length < 3) e.fullName = "Indique ton nom et ton prénom.";
  if (v.phone.replace(/\D/g, "").length < 8) e.phone = "Indique un numéro de téléphone valide.";
  if (!v.city.trim()) e.city = "Indique ta ville.";
  if (!v.district.trim()) e.district = "Indique ta commune ou ton quartier.";
  if (v.address.trim().length < 3) e.address = "Indique ton adresse de livraison.";
  return e;
}

export function CheckoutForm() {
  const { lines, groups, subtotal, hydrated, openCart, clear } = useCart();
  const { source } = useCatalog();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [values, setValues] = useState<CustomerInfo>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [confirmed, setConfirmed] = useState(false);
  const [confirmError, setConfirmError] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const message = useMemo(
    () =>
      buildOrderMessage(
        lines.map((l) => ({ name: l.product.name, quantity: l.quantity, unitPrice: l.product.price, size: l.size, color: l.color })),
        values,
        orderNumber ?? undefined,
      ),
    [lines, values, orderNumber],
  );

  if (!hydrated) return <div className="container-x min-h-[50vh]" aria-busy="true" />;

  if (sentUrl) {
    return (
      <div className="container-x pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl rounded-[2rem] bg-white p-8 text-center md:p-12"
        >
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mist">
            <MessageCircle className="h-7 w-7 text-forest" />
          </div>
          <h2 className="brush-title mt-6 text-4xl md:text-5xl">Plus qu&apos;une étape</h2>
          <p className="mt-4 text-lg text-ink/75">
            {orderNumber && (
              <>
                Commande <strong>n° {orderNumber}</strong> enregistrée.{" "}
              </>
            )}
            Ton récapitulatif est prêt dans WhatsApp. <strong>Envoie le message</strong> pour transmettre ta demande à
            TCHAKAN.
          </p>
          <p className="mx-auto mt-4 flex max-w-lg items-start gap-2 rounded-2xl bg-cream px-4 py-3 text-left text-sm text-ink/75">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            Ta commande n&apos;est pas encore confirmée : l&apos;équipe vérifie la disponibilité des articles puis te confirme
            sur WhatsApp le total, la livraison et les modalités de paiement.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WhatsAppIcon className="h-5 w-5" /> Rouvrir WhatsApp
            </a>
            <button type="button" onClick={() => setSentUrl(null)} className="btn btn-outline-dark">
              Modifier mes informations
            </button>
          </div>
          <div className="mt-8 border-t border-ink/10 pt-6 text-sm text-ink/60">
            <p>Message bien envoyé ?</p>
            <button
              type="button"
              onClick={() => {
                clear();
                setSentUrl(null);
                setOrderNumber(null);
              }}
              className="mt-2 font-semibold text-forest underline underline-offset-4"
            >
              Vider mon panier
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-x pb-24">
        <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-10 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-forest" />
          <p className="brush-title mt-5 text-4xl">Ton panier est vide</p>
          <p className="mt-3 text-ink/60">Ajoute des pièces à ton panier pour préparer ta commande WhatsApp.</p>
          <Link href="/boutique" className="btn btn-primary mt-7">
            Découvrir la boutique
          </Link>
        </div>
      </div>
    );
  }

  function set(name: Field, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setConfirmError(!confirmed);
    const firstInvalid = (Object.keys(errs) as Field[])[0];
    if (firstInvalid) {
      document.getElementById(`checkout-${firstInvalid}`)?.focus();
      return;
    }
    if (!confirmed) {
      document.getElementById("checkout-confirm")?.focus();
      return;
    }
    if (submitting) return;
    setSubmitError(null);

    let text = message;
    let pending: Window | null = null;
    // Catalogue de l'API : la commande est d'abord enregistrée dans le back-office
    // (une seule fois : après « Modifier mes informations », on garde le même numéro).
    if (source === "api" && !orderNumber) {
      const items = lines.map((l) => ({
        variantId: l.product.variantIds?.[variantKey({ color: l.color, size: l.size })] ?? NaN,
        quantity: l.quantity,
      }));
      if (items.some((i) => Number.isNaN(i.variantId))) {
        setSubmitError("Un article de ton panier n'est plus disponible : retire-le puis réessaie.");
        return;
      }
      pending = openPendingWindow();
      setSubmitting(true);
      const result = await placeOrder(values, items);
      setSubmitting(false);
      if (!result.ok) {
        pending?.close();
        setSubmitError(result.message);
        return;
      }
      setOrderNumber(result.orderNumber);
      text = buildOrderMessage(
        lines.map((l) => ({ name: l.product.name, quantity: l.quantity, unitPrice: l.product.price, size: l.size, color: l.color })),
        values,
        result.orderNumber,
      );
    }
    const url = buildWhatsAppUrl(text);
    openWhatsApp(url, pending);
    setSentUrl(url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="container-x grid gap-10 pb-24 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      {/* Informations client */}
      <div>
        {!isWhatsAppConfigured() && (
          <p className="mb-6 flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="note">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <strong>Configuration :</strong> le numéro WhatsApp de la boutique n&apos;est pas encore défini
              (NEXT_PUBLIC_WHATSAPP_NUMBER). WhatsApp s&apos;ouvrira en demandant de choisir le destinataire.
            </span>
          </p>
        )}

        <fieldset className="rounded-[1.75rem] bg-white p-6 md:p-8">
          <legend className="sr-only">Tes informations de livraison</legend>
          <p className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-sm font-bold text-cream">1</span>
            <span className="text-lg font-bold uppercase tracking-tight">Tes informations</span>
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {fields.map((f) => {
              const id = `checkout-${f.name}`;
              const err = errors[f.name];
              const common = {
                id,
                name: f.name,
                value: values[f.name],
                autoComplete: f.autoComplete,
                placeholder: f.placeholder,
                required: f.required,
                "aria-invalid": !!err,
                "aria-describedby": err ? `${id}-error` : undefined,
                className: cn("input", f.textarea && "min-h-24 resize-y"),
              };
              return (
                <div key={f.name} className={cn(f.full && "sm:col-span-2")}>
                  <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
                    {f.label} {f.required ? <span className="text-leaf" aria-hidden>*</span> : <span className="font-normal text-ink/50">(facultatif)</span>}
                  </label>
                  {f.textarea ? (
                    <textarea {...common} rows={3} onChange={(e) => set(f.name, e.target.value)} />
                  ) : (
                    <input {...common} type={f.type ?? "text"} inputMode={f.type === "tel" ? "tel" : undefined} onChange={(e) => set(f.name, e.target.value)} />
                  )}
                  {err && (
                    <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6 rounded-[1.75rem] bg-white p-6 md:p-8">
          <p className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-sm font-bold text-cream">2</span>
            <span className="text-lg font-bold uppercase tracking-tight">Confirmation</span>
          </p>
          <label className={cn("mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed", confirmError ? "border-red-400 bg-red-50" : "border-ink/10")}>
            <input
              id="checkout-confirm"
              type="checkbox"
              checked={confirmed}
              onChange={(e) => {
                setConfirmed(e.target.checked);
                if (e.target.checked) setConfirmError(false);
              }}
              className="mt-0.5 h-5 w-5 shrink-0 accent-forest"
              aria-invalid={confirmError}
            />
            <span>
              Je confirme l&apos;exactitude de mes informations et j&apos;ai compris que ma commande sera validée avec
              TCHAKAN sur WhatsApp (disponibilité, livraison et paiement).
            </span>
          </label>
          {confirmError && (
            <p className="mt-2 text-sm text-red-700" role="alert">
              Coche la case de confirmation pour continuer.
            </p>
          )}

          {submitError && (
            <p className="mt-4 flex items-start gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              {submitError}
            </p>
          )}
          <button type="submit" disabled={submitting} aria-busy={submitting} className="btn btn-whatsapp mt-6 min-h-14 w-full text-[0.82rem] disabled:opacity-60">
            <WhatsAppIcon className="h-5 w-5" /> {submitting ? "Enregistrement de la commande…" : "Passer commande sur WhatsApp"}
          </button>
          <p className="mt-3 text-center text-xs text-ink/55">
            WhatsApp s&apos;ouvre avec ton récapitulatif prérempli. Rien n&apos;est payé ni confirmé à cette étape.
          </p>

          <button type="button" onClick={() => setShowPreview((s) => !s)} className="mt-5 text-sm font-semibold underline underline-offset-4" aria-expanded={showPreview}>
            {showPreview ? "Masquer" : "Voir"} l&apos;aperçu du message
          </button>
          <AnimatePresence>
            {showPreview && (
              <motion.pre
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 overflow-hidden whitespace-pre-wrap rounded-2xl bg-[#e7f5dc] p-5 font-sans text-[0.85rem] leading-relaxed text-ink/85"
              >
                {message}
              </motion.pre>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Récapitulatif */}
      <aside className="lg:sticky lg:top-28 lg:self-start" aria-labelledby="summary-title">
        <div className="rounded-[1.75rem] bg-ink p-6 text-cream md:p-8">
          <div className="flex items-center justify-between">
            <h2 id="summary-title" className="brush-title text-3xl">Récapitulatif</h2>
            <button type="button" onClick={openCart} className="text-xs font-semibold uppercase tracking-[0.14em] text-sage underline underline-offset-4">
              Modifier
            </button>
          </div>
          <ul className="mt-6 divide-y divide-cream/10">
            {groups.map((g) => (
              <li key={g.product.id} className="py-4">
                <div className="flex gap-4">
                  <div className="relative shrink-0">
                    <Visual
                      src={g.product.images[0]}
                      alt={g.product.name}
                      kind={g.product.category}
                      tone="mist"
                      productColor={g.product.colors.find((c) => c.name === g.lines[0]?.color)?.hex}
                      showLabel={false}
                      sizes="64px"
                      className="h-20 w-16 rounded-xl"
                    />
                    <span className="absolute -right-2 -top-2 z-[3] grid h-6 min-w-6 place-items-center rounded-full bg-sage px-1 text-xs font-bold text-ink">
                      {g.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold uppercase leading-snug">{g.product.name}</p>
                    <p className="mt-1 text-xs text-cream/60">Prix unitaire : <span className="whitespace-nowrap">{formatPrice(g.product.price)}</span></p>
                  </div>
                  <p className="shrink-0 font-semibold tabular-nums">{formatPrice(g.subtotal)}</p>
                </div>
                {(g.product.colors.length > 0 || g.product.sizes.length > 0) && (
                  <table className="mt-3 w-full text-xs">
                    <thead className="text-left text-[0.62rem] uppercase tracking-[0.12em] text-cream/45">
                      <tr>
                        {g.product.colors.length > 0 && <th className="pb-1 font-semibold">Couleur</th>}
                        {g.product.sizes.length > 0 && <th className="pb-1 font-semibold">Taille</th>}
                        <th className="pb-1 text-right font-semibold">Quantité</th>
                      </tr>
                    </thead>
                    <tbody className="text-cream/85">
                      {g.lines.map((l) => (
                        <tr key={l.key} className="border-t border-cream/10">
                          {g.product.colors.length > 0 && <td className="py-1.5">{l.color}</td>}
                          {g.product.sizes.length > 0 && <td className="py-1.5">{l.size}</td>}
                          <td className="py-1.5 text-right tabular-nums">{l.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </li>
            ))}
          </ul>
          <dl className="mt-2 space-y-2 border-t border-cream/15 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-cream/65">Sous-total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cream/65">Livraison</dt>
              <dd className="text-cream/65">À confirmer sur WhatsApp</dd>
            </div>
            <div className="flex items-baseline justify-between pt-3 text-lg">
              <dt className="font-bold">Total estimé</dt>
              <dd className="font-bold text-sage">{formatPrice(subtotal)}</dd>
            </div>
          </dl>
        </div>
        <ul className="mt-5 space-y-3 px-2 text-sm text-ink/70">
          <li className="flex gap-3">
            <PackageCheck className="h-5 w-5 shrink-0 text-forest" /> La disponibilité est vérifiée par l&apos;équipe avant toute confirmation.
          </li>
          <li className="flex gap-3">
            <MessageCircle className="h-5 w-5 shrink-0 text-forest" /> Les frais de livraison et le moyen de paiement sont convenus ensemble sur WhatsApp.
          </li>
        </ul>
        <Link href="/boutique" className="mt-6 inline-flex items-center gap-2 px-2 text-sm font-semibold hover:text-forest">
          <ArrowLeft className="h-4 w-4" /> Continuer mes achats
        </Link>
      </aside>
    </form>
  );
}
