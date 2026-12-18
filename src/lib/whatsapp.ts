import { siteConfig } from "@/config/site";
import { formatPrice } from "./format";

export interface OrderLine {
  name: string;
  quantity: number;
  unitPrice: number;
  size?: string;
  color?: string;
}

export interface CustomerInfo {
  fullName: string;
  phone: string;
  city: string;
  district: string;
  address: string;
  notes: string;
}

/** Construit le lien Click to Chat : https://wa.me/NUMERO?text=MESSAGE_ENCODE */
export function buildWhatsAppUrl(message: string, number: string = siteConfig.whatsappNumber): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function isWhatsAppConfigured(): boolean {
  return siteConfig.whatsappNumber.length >= 8;
}

/** Regroupe les lignes par article (même nom + même prix), dans l'ordre d'apparition. */
export function groupOrderLines(lines: OrderLine[]) {
  const map = new Map<string, { name: string; unitPrice: number; variants: OrderLine[] }>();
  for (const l of lines) {
    const k = `${l.name}|${l.unitPrice}`;
    const g = map.get(k) ?? { name: l.name, unitPrice: l.unitPrice, variants: [] };
    g.variants.push(l);
    map.set(k, g);
  }
  return [...map.values()];
}

/** Génère le message de commande structuré (gras WhatsApp avec *…*), une ligne par variante. */
export function buildOrderMessage(lines: OrderLine[], customer: CustomerInfo, orderNumber?: string): string {
  const total = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);

  const items = groupOrderLines(lines)
    .map((g) => {
      const qty = g.variants.reduce((s, v) => s + v.quantity, 0);
      const variants = g.variants.map((v) => {
        const parts = [v.color, v.size && `Taille ${v.size}`].filter(Boolean);
        return `- ${parts.length ? parts.join(" — ") + " — " : ""}Quantité : ${v.quantity}`;
      });
      return [
        `*ARTICLE : ${g.name.toUpperCase()}*`,
        "",
        ...variants,
        "",
        `Prix unitaire : ${formatPrice(g.unitPrice)}`,
        `Quantité totale : ${qty}`,
        `Sous-total : ${formatPrice(g.unitPrice * qty)}`,
      ].join("\n");
    })
    .join("\n\n");

  const client = [
    `Nom : ${customer.fullName.trim()}`,
    `Téléphone : ${customer.phone.trim()}`,
    `Ville : ${customer.city.trim()}`,
    `Quartier : ${customer.district.trim()}`,
    `Adresse : ${customer.address.trim()}`,
  ];
  if (customer.notes.trim()) client.push(`Informations complémentaires : ${customer.notes.trim()}`);

  return [
    "Bonjour TCHAKAN !",
    "",
    orderNumber ? `Je souhaite passer la commande *n° ${orderNumber}*.` : "Je souhaite passer une commande.",
    "",
    items,
    "",
    `*TOTAL ESTIMÉ : ${formatPrice(total)}*`,
    "_(hors frais de livraison)_",
    "",
    "*INFORMATIONS CLIENT*",
    "",
    client.join("\n"),
    "",
    "Merci de confirmer la disponibilité des articles et les modalités de livraison.",
  ].join("\n");
}

/**
 * Ouvre tout de suite un onglet vide, pendant le clic, pour qu'il ne soit pas bloqué :
 * WhatsApp y est chargé une fois la commande enregistrée (voir CheckoutForm).
 */
export function openPendingWindow(): Window | null {
  const win = window.open("", "_blank");
  if (win) win.opener = null;
  return win;
}

/** Ouvre WhatsApp dans un nouvel onglet (desktop) ou l'application (mobile). */
export function openWhatsApp(url: string, pending?: Window | null) {
  if (pending && !pending.closed) {
    pending.location.href = url;
    return;
  }
  // Pas de "noopener" dans les options : window.open renverrait toujours null
  // et l'on ne pourrait plus détecter un bloqueur de fenêtres.
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url;
}
