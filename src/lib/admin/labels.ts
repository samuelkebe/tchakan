import type { LogType, MovementType, OrderStatus } from "./types";

/** L'API renvoie des dates locales d'Abidjan (UTC+0) sans fuseau. */
function parse(value: string | null | undefined): Date | null {
  if (!value) return null;
  const d = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(value) ? value : `${value}Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

const dateFmt = new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", year: "numeric", timeZone: "Africa/Abidjan" });
const dateTimeFmt = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Abidjan",
});

export function formatDate(value: string | null | undefined): string {
  const d = parse(value);
  return d ? dateFmt.format(d) : "—";
}

export function formatDateTime(value: string | null | undefined): string {
  const d = parse(value);
  return d ? dateTimeFmt.format(d) : "—";
}

export function timestamp(value: string | null | undefined): number {
  return parse(value)?.getTime() ?? 0;
}

export const ORDER_STATUS: Record<OrderStatus, { label: string; tone: Tone }> = {
  PENDING_CONFIRMATION: { label: "À confirmer", tone: "amber" },
  CONFIRMED: { label: "Confirmée", tone: "blue" },
  PROCESSING: { label: "En préparation", tone: "blue" },
  READY: { label: "Prête", tone: "leaf" },
  SHIPPED: { label: "En livraison", tone: "leaf" },
  DELIVERED: { label: "Livrée", tone: "forest" },
  CANCELLED: { label: "Annulée", tone: "red" },
};

/** Parcours d'une commande, dans l'ordre. */
export const ORDER_FLOW: OrderStatus[] = ["PENDING_CONFIRMATION", "CONFIRMED", "PROCESSING", "READY", "SHIPPED", "DELIVERED"];

/** Étapes suivantes autorisées par l'API (Order.canAdvanceTo). */
export const NEXT_STEPS: Partial<Record<OrderStatus, { status: OrderStatus; label: string }[]>> = {
  CONFIRMED: [
    { status: "PROCESSING", label: "Passer en préparation" },
    { status: "READY", label: "Marquer prête" },
  ],
  PROCESSING: [{ status: "READY", label: "Marquer prête" }],
  READY: [{ status: "SHIPPED", label: "Remettre au livreur" }],
  SHIPPED: [{ status: "DELIVERED", label: "Marquer livrée" }],
};

export const MOVEMENT: Record<MovementType, { label: string; sign: string; tone: Tone }> = {
  IN: { label: "Entrée", sign: "+", tone: "leaf" },
  RETURN: { label: "Retour", sign: "+", tone: "blue" },
  OUT: { label: "Sortie", sign: "−", tone: "amber" },
  ADJUSTMENT: { label: "Inventaire", sign: "=", tone: "neutral" },
};

export const LOG_TYPE: Record<LogType, { label: string; tone: Tone }> = {
  ACCES: { label: "Accès", tone: "blue" },
  INFO: { label: "Info", tone: "neutral" },
  ERREUR: { label: "Erreur", tone: "red" },
};

export type Tone = "neutral" | "amber" | "blue" | "leaf" | "forest" | "red";

/** Lien WhatsApp vers un client (numéros ivoiriens à 10 chiffres complétés en +225). */
export function whatsappLink(phone: string, message?: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = `225${digits}`;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
