"use server";

import { apiUrl } from "@/lib/catalog-source";
import type { CustomerInfo } from "@/lib/whatsapp";

export interface OrderItemInput {
  variantId: number;
  quantity: number;
}

export type PlaceOrderResult =
  | { ok: true; orderNumber: string; totalAmount: number }
  | { ok: false; message: string };

/**
 * Enregistre la commande dans l'API (POST /api/v1/public/orders) avant l'envoi sur WhatsApp.
 * Les prix sont recalculés par l'API à partir du catalogue : le client n'en transmet aucun.
 */
export async function placeOrder(customer: CustomerInfo, items: OrderItemInput[]): Promise<PlaceOrderResult> {
  const base = apiUrl();
  if (!base) return { ok: false, message: "La boutique en ligne n'est pas reliée à l'API." };

  const valid = items.filter((i) => Number.isInteger(i.variantId) && Number.isInteger(i.quantity) && i.quantity > 0);
  if (!valid.length) return { ok: false, message: "Ton panier est vide." };

  try {
    const res = await fetch(`${base}/api/v1/public/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        fullName: customer.fullName.trim(),
        phone: customer.phone.trim(),
        city: customer.city.trim(),
        district: customer.district.trim(),
        address: customer.address.trim(),
        notes: customer.notes.trim(),
        items: valid,
      }),
    });
    const body = (await res.json().catch(() => null)) as { orderNumber?: string; totalAmount?: number; message?: string } | null;
    if (!res.ok || !body?.orderNumber) {
      return {
        ok: false,
        message: res.status === 400 && body?.message ? body.message : "La commande n'a pas pu être enregistrée. Réessaie dans un instant.",
      };
    }
    return { ok: true, orderNumber: body.orderNumber, totalAmount: Number(body.totalAmount ?? 0) };
  } catch {
    return { ok: false, message: "Le service de commande est injoignable. Réessaie dans un instant." };
  }
}
