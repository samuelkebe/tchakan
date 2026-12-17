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

/** Génère le message de commande structuré (gras WhatsApp avec *…*). */
export function buildOrderMessage(lines: OrderLine[], customer: CustomerInfo): string {
  const total = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);

  const items = lines
    .map((l) => {
      const rows = [`- Produit : ${l.name}`, `- Quantité : ${l.quantity}`];
      if (l.size) rows.push(`- Taille : ${l.size}`);
      if (l.color) rows.push(`- Couleur : ${l.color}`);
      if (l.quantity > 1) {
        rows.push(`- Prix unitaire : ${formatPrice(l.unitPrice)}`);
        rows.push(`- Sous-total : ${formatPrice(l.unitPrice * l.quantity)}`);
      } else {
        rows.push(`- Prix : ${formatPrice(l.unitPrice)}`);
      }
      return rows.join("\n");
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
    "Je souhaite passer une commande.",
    "",
    "*RÉCAPITULATIF DE MA COMMANDE*",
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
    "Merci de me confirmer la disponibilité des articles et les modalités de livraison.",
  ].join("\n");
}

/** Ouvre WhatsApp dans un nouvel onglet (desktop) ou l'application (mobile). */
export function openWhatsApp(url: string) {
  // Pas de "noopener" dans les options : window.open renverrait toujours null
  // et l'on ne pourrait plus détecter un bloqueur de fenêtres.
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url;
}
