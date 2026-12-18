"use server";

import { api, json } from "../api";
import { attempt, fail, id, text, type ActionState } from "../action-utils";
import type { OrderStatus } from "../types";

// Confirmer ou annuler réserve / libère du stock : le site public est relu aussi.
const site = { site: true };

export async function confirmOrder(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(() => api(`/orders/${id(fd)}/confirm`, { method: "POST" }), "Commande confirmée, stock réservé.", site);
}

export async function revertConfirmation(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(
    () => api(`/orders/${id(fd)}/revert-confirmation`, { method: "POST" }),
    "Confirmation annulée, stock rendu.",
    site,
  );
}

const ADVANCE: OrderStatus[] = ["PROCESSING", "READY", "SHIPPED", "DELIVERED"];

export async function advanceOrder(_p: ActionState, fd: FormData): Promise<ActionState> {
  const status = text(fd, "status") as OrderStatus | null;
  if (!status || !ADVANCE.includes(status)) return fail("Étape inconnue.");
  return attempt(
    () => api(`/orders/${id(fd)}/status`, { method: "PUT", body: json({ status, adminNotes: text(fd, "adminNotes") }) }),
    "Commande mise à jour.",
  );
}

export async function cancelOrder(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(
    () => api(`/orders/${id(fd)}/cancel`, { method: "POST", body: json({ reason: text(fd, "reason") }) }),
    "Commande annulée.",
    site,
  );
}
